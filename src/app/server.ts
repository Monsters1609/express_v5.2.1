// src/app/server.ts
import type { Express } from 'express';
import fs from 'node:fs';
import http from 'node:http';
import https from 'node:https';
import path from 'node:path';
import { env } from '../configs/env';
import { loggers, LogType } from '../helpers/logs';

const log = loggers[LogType.ROOT];

export interface ServerBundle {
    httpServer: http.Server;
    httpsServer: https.Server | undefined;
}

function loadSslCredentials(): https.ServerOptions {
    const keyPath = env.SSL_KEY_PATH
        ? path.resolve(process.cwd(), env.SSL_KEY_PATH)
        : path.resolve(process.cwd(), 'certs', 'private.key');

    const certPath = env.SSL_CERT_PATH
        ? path.resolve(process.cwd(), env.SSL_CERT_PATH)
        : path.resolve(process.cwd(), 'certs', 'certificate.crt');

    if (!fs.existsSync(keyPath)) {
        throw new Error(`SSL private key not found at: ${keyPath}`);
    }
    if (!fs.existsSync(certPath)) {
        throw new Error(`SSL certificate not found at: ${certPath}`);
    }

    return {
        key: fs.readFileSync(keyPath),
        cert: fs.readFileSync(certPath),
        minVersion: 'TLSv1.2',
    };
}

function listen(server: http.Server | https.Server, port: number, protocol: 'http' | 'https'): Promise<void> {
    return new Promise<void>((resolve, reject) => {
        const onError = (err: Error) => reject(err);
        server.once('error', onError);

        server.listen(port, () => {
            server.removeListener('error', onError);
            log.info({ port, protocol }, `${protocol}://localhost:${port}/docs-swagger-api`);
            resolve();
        });
    });
}

function closeServer(server: http.Server | https.Server): Promise<void> {
    return new Promise<void>((resolve) => server.close(() => resolve()));
}

export default async function Server(app: Express): Promise<ServerBundle> {
    const httpPort = Number(env.APP_HTTP_PORT) || 2026;
    const httpsPort = Number(env.APP_HTTPS_PORT) || 2027;

    // Kiểm tra xem có bật HTTPS không (mặc định là false nếu chạy qua Nginx)
    const enableHttps = env.ENABLE_HTTPS === true;

    const httpServer = http.createServer(app);

    // ─── Start HTTP Server ───────────────────────────────────
    await listen(httpServer, httpPort, 'http');

    // ─── Start HTTPS Server (Tùy chọn) ───────────────────────
    let httpsServer: https.Server | undefined;

    if (enableHttps) {
        try {
            const credentials = loadSslCredentials();
            httpsServer = https.createServer(credentials, app);
            await listen(httpsServer, httpsPort, 'https');
        } catch (err) {
            log.error({ err }, 'https_server_failed_rolling_back');
            await closeServer(httpServer); // Rollback nếu HTTPS lỗi
            throw err;
        }
    } else {
        log.warn('https_disabled_by_env');
    }

    return { httpServer, httpsServer };
}
