// src/helpers/logs/http.logger.ts
import { randomUUID } from 'crypto';
import pinoHttp from 'pino-http';
import { IncomingMessage, ServerResponse } from 'http';
import { logger } from './logger';

/**
 * Middleware log request/response.
 *
 * Đặc điểm:
 * - Tự sinh `X-Request-Id` (UUID) nếu client không gửi.
 * - Log level theo status code: 5xx → error, 4xx → warn, còn lại → info.
 * - Bỏ qua healthcheck để tránh spam log.
 * - Tự gắn `req.log` (child logger có reqId) cho mọi handler.
 * - Tự gắn `req.id` để dùng trong error handler / response header.
 */
export const loggerHttp = pinoHttp({
    logger, // Dùng chung instance → tránh nhân đôi transport

    // 1. Request ID
    genReqId: (req: IncomingMessage, res: ServerResponse) => {
        const existing = (req.headers['x-request-id'] as string) || (req.headers['x-correlation-id'] as string);
        if (existing) return existing;
        const id = randomUUID();
        res.setHeader('X-Request-Id', id);
        return id;
    },

    // 2. Log level theo status
    customLogLevel: (_req, res, err) => {
        if (err || res.statusCode >= 500) return 'error';
        if (res.statusCode >= 400) return 'warn';
        return 'info';
    },

    // 3. Message ngắn gọn, dễ filter
    customSuccessMessage: (req, res) => {
        return `${req.method} ${req.url} → ${res.statusCode}`;
    },
    customErrorMessage: (req, res, err) => {
        return `${req.method} ${req.url} → ${res.statusCode} (${err.message})`;
    },

    // 4. Ẩn field dư thừa trong log HTTP
    serializers: {
        req(req: any) {
            return {
                id: req.id,
                method: req.method,
                url: req.url,
                query: req.query,
                remoteAddress: req.remoteAddress,
                remotePort: req.remotePort,
                userAgent: req.headers['user-agent'],
            };
        },
        res(res: any) {
            return {
                statusCode: res.statusCode,
                // SỬA Ở ĐÂY: Kiểm tra xem hàm getHeader có tồn tại không
                contentLength: typeof res.getHeader === 'function' ? res.getHeader('content-length') : undefined,
            };
        },
    },

    // 5. Bỏ qua healthcheck
    autoLogging: {
        ignore: (req) =>
            req.url === '/health' || req.url === '/healthz' || req.url === '/ready' || req.url === '/metrics',
    },

    // 6. Gắn responseTime dạng ms (dễ đọc hơn mặc định)
    customProps: () => ({
        // Có thể thêm field global, VD: build version
        // version: process.env.APP_VERSION,
    }),
});
