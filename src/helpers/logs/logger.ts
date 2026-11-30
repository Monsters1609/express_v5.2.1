// src/helpers/logs/logger.ts
import pino from 'pino';
import { loggerConfig } from './logger.config';

export const logger = pino(loggerConfig);

/**
 * Mô phỏng react-native-logs: Tạo logger có namespace
 * @param namespace Tên namespace, ví dụ "ROOT", "HOME"
 */
export function extend(namespace: string) {
    // Thông qua child logger thêm trường name, pino-pretty sẽ đọc trường này để render tiền tố
    return logger.child({ name: namespace });
}

// Cũng có thể giữ hàm createChildLogger ban đầu để thêm các context khác
export function createChildLogger(bindings: Record<string, any>) {
    return logger.child(bindings);
}
