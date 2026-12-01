// src/app/app.ts
import express, { type Express, type Request, type Response, type NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import swaggerUi from 'swagger-ui-express';

import swaggerDocument from '../generated/swagger.json';
import { RegisterRoutes } from '../generated/routes';
import { env } from '../configs/env';
import { auth_db_source } from '../configs/data_source';
import { loggerHttp } from '../helpers/logs';
import { ErrorResponse, InternalServerError, NotFoundError } from '../helpers/errors';

export default async function App(app: Express): Promise<void> {
    // ─── 0. Trust proxy (Bắt buộc khi chạy sau Nginx) ────────
    if (env.TRUST_PROXY !== false) {
        app.set('trust proxy', env.TRUST_PROXY);
    }

    // ─── 1. HTTP request logging (Pino) ──────────────────────
    app.use(loggerHttp);

    // ─── 2. Security headers ─────────────────────────────────
    app.use(
        helmet({
            ...(env.APP_ENV !== 'production' && { contentSecurityPolicy: false }),
            crossOriginEmbedderPolicy: false,
            contentSecurityPolicy: false,
        }),
    );

    // ─── 3. CORS ─────────────────────────────────────────────
    // Lưu ý: credentials: true bắt buộc phải đi kèm origin cụ thể (không dùng *)
    app.use(
        cors({
            origin: env.CORS_ORIGINS || true,
            credentials: true,
            methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
        }),
    );

    // ─── 4. Compression ──────────────────────────────────────
    app.use(compression());

    // ─── 5. Data Parsers (Body + Cookie) ─────────────────────
    app.use(express.json({ limit: '1mb' }));
    app.use(express.urlencoded({ extended: false, limit: '1mb' }));
    // Đọc cookie (dùng secret để hỗ trợ signed cookies)
    app.use(cookieParser(env.JWT_SECRET_KEY));

    // ─── 6. Health checks ────────────────────────────────────
    // Liveness
    app.get('/health/live', (_req, res) => {
        res.status(200).json({
            is_success: true,
            status: 200,
            message: 'Server is alive',
            data: {
                timestamp: new Date().toISOString(),
                uptime: process.uptime(),
            },
        });
    });

    // Readiness — check DB
    app.get('/health/ready', (_req, res) => {
        if (!auth_db_source.isInitialized) {
            return res.status(503).json({
                is_success: false,
                status: 503,
                message: 'Database not ready',
            });
        }
        res.status(200).json({
            is_success: true,
            status: 200,
            message: 'Server is ready',
            data: { database: 'up' },
        });
    });

    // Backward-compatible
    app.get('/health', (_req, res) => {
        res.status(200).json({
            is_success: true,
            status: 200,
            message: 'Server is healthy',
            data: { timestamp: new Date().toISOString(), uptime: process.uptime() },
        });
    });

    // ─── 7. Swagger docs ─────────────────────────────────────
    const options = {
        swaggerOptions: {
            url: '/swagger.json',
        },
        customCssUrl: '/swagger-ui.css',
        customJs: ['/swagger-ui-bundle.js', '/swagger-ui-standalone-preset.js'],
    };
    app.use('/docs-swagger-api', swaggerUi.serve, swaggerUi.setup(swaggerDocument, options));

    // ─── 8. TSOA generated routes ────────────────────────────
    RegisterRoutes(app);

    // ─── 9. 404 handler ──────────────────────────────────────
    app.use((req: Request, _res: Response, next: NextFunction) => {
        next(new NotFoundError(`Route not found: ${req.method} ${req.originalUrl}`));
    });

    // ─── 10. Global error handler ────────────────────────────
    app.use((err: unknown, req: Request, res: Response) => {
        const error = err instanceof ErrorResponse ? err : new InternalServerError();

        const logLevel = error.status >= 500 ? 'error' : 'warn';
        req.log[logLevel](
            {
                err,
                code_error: error.code_error,
                status: error.status,
                method: req.method,
                url: req.originalUrl,
            },
            'request_failed',
        );

        res.status(error.status).json({
            is_success: false,
            status: error.status,
            message: error.expose ? error.message : 'Internal Server Error',
            ...(error.code_error !== undefined ? { code_error: error.code_error } : {}),
            ...((err as any)?.errors ? { errors: (err as any).errors } : {}),
        });
    });
}
