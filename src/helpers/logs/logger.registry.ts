// src/helpers/logs/loggers.registry.ts
import { LogType } from './log_types';
import { extend } from './logger';

// Tạo logger theo namespace
export const loggers = {
    [LogType.ROOT]: extend(LogType.ROOT),
    [LogType.DB]: extend(LogType.DB),
};
