import 'dotenv/config';
import { z } from 'zod';

const envSchema = z.object({
    // APP
    APP_NAME: z.string().min(1),
    APP_HTTP_PORT: z.coerce.number().int().positive(),
    APP_HTTPS_PORT: z.coerce.number().int().positive(),
    APP_VERSION: z.string(),
    APP_ENV: z.enum(['development', 'production']),

    ENABLE_HTTPS: z
        .enum(['true', 'false'])
        .default('false')
        .transform((v) => v === 'true'),

    SSL_KEY_PATH: z.string().optional(),
    SSL_CERT_PATH: z.string().optional(),

    // CORS
    CORS_ORIGINS: z
        .string()
        .transform((val) =>
            val
                .split(',')
                .map((s) => s.trim())
                .filter(Boolean),
        )
        .pipe(z.array(z.string().url()).min(1)),

    // PROXY
    TRUST_PROXY: z
        .string()
        .default('false')
        .transform((val) => {
            if (val === 'true') return true;
            if (val === 'false') return false;
            if (val === 'loopback' || val === 'uniquelocal') {
                return val as 'loopback' | 'uniquelocal';
            }
            if (val.trim() !== '') {
                const num = Number(val);
                if (!isNaN(num) && Number.isInteger(num) && num >= 0) {
                    return num;
                }
            }
            return false;
        }),

    // DATABASE
    DB_ACCESS: z.string(),
    DB_MANAGEMENT: z.string(),
    DB_TYPE: z.enum(['mysql', 'postgres']),
    DB_HOST: z.string(),
    DB_PORT: z.coerce.number().int().positive(),
    DB_USER: z.string(),
    DB_PASSWORD: z.string(),

    // FIX LỖI DB_SYNC TẠI ĐÂY
    DB_SYNC: z
        .enum(['true', 'false'])
        .default('false')
        .transform((v) => v === 'true'),

    // JWT
    // FIX LỖI BẢO MẬT: Nâng lên tối thiểu 32 ký tự
    JWT_SECRET_KEY: z.string().min(32),
    JWT_EXPIRES_IN: z.string().default('15m'),
    JWT_REFRESH_EXPIRES_IN: z.string().default('7d'),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
    console.error('Invalid environment variables:');
    console.error(parsed.error.flatten().fieldErrors);
    process.exit(1);
}

export const env = parsed.data;
