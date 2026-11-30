// src/main.ts
import 'reflect-metadata';
import express from 'express';
import { env } from './configs';
import { App, Server } from './app';
import { loggers, LogType } from './helpers/logs';
import { auth_db_source, initializeDatabase } from './configs/data_source';

const log = loggers[LogType.ROOT];

let httpServer: import('node:http').Server | undefined;
let httpsServer: import('node:https').Server | undefined;
let isShuttingDown = false;

/**
 * Graceful shutdown:
 * - Ngừng nhận request mới
 * - Đợi connection hiện tại xử lý xong
 * - Đóng DB connection
 * - Force exit sau timeout
 */
async function shutdown(signal: string, exitCode = 0): Promise<void> {
    if (isShuttingDown) return;
    isShuttingDown = true;

    log.info({ signal }, 'shutdown_started');

    const forceExitTimer = setTimeout(() => {
        log.error({ signal }, 'shutdown_forced_timeout');
        process.exit(exitCode === 0 ? 1 : exitCode);
    }, 10_000);
    forceExitTimer.unref();

    try {
        const closeServer = (srv?: import('node:http').Server | import('node:https').Server) =>
            new Promise<void>((resolve) => {
                if (!srv) return resolve();
                srv.close(() => resolve());
            });

        await Promise.all([closeServer(httpServer), closeServer(httpsServer)]);

        if (auth_db_source.isInitialized) {
            await auth_db_source.destroy();
            log.info('database_connection_closed');
        }

        log.info('shutdown_completed');
    } catch (err) {
        log.error({ err }, 'shutdown_failed');
        exitCode = 1;
    } finally {
        clearTimeout(forceExitTimer);
        process.exit(exitCode);
    }
}

async function bootstrap(): Promise<void> {
    // 1. Kết nối DB trước khi start server
    await initializeDatabase();

    // 2. Khởi tạo Express app
    const app = express();
    await App(app);

    // 3. Start servers
    const servers = await Server(app);
    httpServer = servers.httpServer;
    httpsServer = servers.httpsServer;

    log.info({ env: env.APP_ENV, httpPort: env.APP_HTTP_PORT, httpsPort: env.APP_HTTPS_PORT }, 'application_started');
}

// ─── Signal handlers ─────────────────────────────────────────
process.on('SIGTERM', () => void shutdown('SIGTERM'));
process.on('SIGINT', () => void shutdown('SIGINT'));

// ─── Safety net ──────────────────────────────────────────────
process.on('unhandledRejection', (reason) => {
    log.error({ reason }, 'unhandled_rejection');
});

process.on('uncaughtException', (err) => {
    log.fatal({ err }, 'uncaught_exception');
    void shutdown('uncaughtException', 1);
});

// ─── Bootstrap ───────────────────────────────────────────────
bootstrap().catch((err) => {
    log.fatal({ err }, 'bootstrap_failed');
    process.exit(1);
});
