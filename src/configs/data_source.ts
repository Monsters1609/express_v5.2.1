// src/configs/data_source.ts
import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { TypeOrmPinoLogger } from 'typeorm-pino-logger'; // Tên package đúng
import { env } from './env';
import { authModels } from '../models';
import { loggers, LogType } from '../helpers/logs'; // Logger DB của bạn

// Lưu ý: loggers là một hàm, cần gọi hàm để lấy instance logger
const dbLoggerInstance = loggers[LogType.DB];

export const auth_db_source = new DataSource({
    type: env.DB_TYPE,
    host: env.DB_HOST,
    port: env.DB_PORT,
    username: env.DB_USER,
    password: env.DB_PASSWORD,
    database: env.DB_ACCESS,
    entities: authModels,
    synchronize: env.DB_SYNC,
    // Giữ nguyên cấu hình logging của bạn
    logging: env.APP_ENV === 'development' ? ['query', 'error'] : ['error'],
    // Bọc instance Pino của bạn bằng adapter
    logger: new TypeOrmPinoLogger(dbLoggerInstance),
});

// Hàm khởi tạo kết nối (gọi hàm này ở server.ts)
export async function initializeDatabase() {
    try {
        if (!auth_db_source.isInitialized) {
            await auth_db_source.initialize();
            dbLoggerInstance.info('Database connection has been initialized successfully.');
        }
    } catch (error) {
        dbLoggerInstance.error({ err: error }, 'Error during Data Source initialization');
        throw error; // Ném lỗi ra để app dừng lại nếu không kết nối được DB
    }
}
