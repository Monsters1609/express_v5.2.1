import { ReasonPhrases, StatusCodes } from 'http-status-codes';
import { CodeErrorKey, getMessageByCode } from './code_error.handle';

// ==================== BASE ERROR ====================

class ErrorResponse extends Error {
    public readonly status: number;
    public readonly expose: boolean;
    public readonly is_success: boolean = false;
    /** Mã lỗi business — optional, client dùng để tra bảng `codeError` */
    public readonly code_error?: CodeErrorKey | undefined;

    constructor(message: string, status: number, code_error?: CodeErrorKey) {
        super(message);
        this.status = status;
        this.expose = status < StatusCodes.INTERNAL_SERVER_ERROR;
        this.code_error = code_error;
        this.name = this.constructor.name;

        // Fix prototype chain khi target < ES2015
        Object.setPrototypeOf(this, new.target.prototype);

        // V8: loại bỏ frame constructor khỏi stack cho gọn
        if (typeof (Error as any).captureStackTrace === 'function') {
            (Error as any).captureStackTrace(this, this.constructor);
        }
    }
}

// ==================== 4xx ====================
// region 400: Bad Request
// Request không hợp lệ, thường do dữ liệu đầu vào không đúng định dạng hoặc thiếu thông tin cần thiết.
class BadRequestError extends ErrorResponse {
    constructor(
        message: string = ReasonPhrases.BAD_REQUEST,
        statusCode: number = StatusCodes.BAD_REQUEST,
        code_error?: CodeErrorKey,
    ) {
        super(message, statusCode, code_error);
    }
}
// regionend

// region 401: Unauthorized
// Request không có quyền truy cập, thường do thiếu token hoặc token không hợp lệ.
class UnauthorizedError extends ErrorResponse {
    constructor(
        message: string = ReasonPhrases.UNAUTHORIZED,
        statusCode: number = StatusCodes.UNAUTHORIZED,
        code_error?: CodeErrorKey,
    ) {
        super(message, statusCode, code_error);
    }
}
// regionend

// region 403: Forbidden
// Request bị từ chối, thường do người dùng không có quyền truy cập vào resource.
class ForbiddenError extends ErrorResponse {
    constructor(
        message: string = ReasonPhrases.FORBIDDEN,
        statusCode: number = StatusCodes.FORBIDDEN,
        code_error?: CodeErrorKey,
    ) {
        super(message, statusCode, code_error);
    }
}
// regionend

// region 404: Not Found
// Resource không tồn tại, thường do URL không đúng hoặc resource đã bị xóa.
class NotFoundError extends ErrorResponse {
    constructor(
        message: string = ReasonPhrases.NOT_FOUND,
        statusCode: number = StatusCodes.NOT_FOUND,
        code_error?: CodeErrorKey,
    ) {
        super(message, statusCode, code_error);
    }
}
// regionend

// region 409: Conflict
// Request bị xung đột với trạng thái hiện tại của resource, thường do dữ liệu trùng lặp hoặc vi phạm ràng buộc.
class ConflictRequestError extends ErrorResponse {
    constructor(
        message: string = ReasonPhrases.CONFLICT,
        statusCode: number = StatusCodes.CONFLICT,
        code_error?: CodeErrorKey,
    ) {
        super(message, statusCode, code_error);
    }
}
// regionend

// region 422: Unprocessable Entity
// Request hợp lệ nhưng không thể xử lý được, thường do dữ liệu đầu vào không thỏa mãn các ràng buộc.
class UnprocessableEntityError extends ErrorResponse {
    public readonly errors?: Array<{ field: string; message: string }> | undefined;

    constructor(
        message: string = ReasonPhrases.UNPROCESSABLE_ENTITY,
        errors?: Array<{ field: string; message: string }>,
        statusCode: number = StatusCodes.UNPROCESSABLE_ENTITY,
        code_error?: CodeErrorKey,
    ) {
        super(message, statusCode, code_error);
        this.errors = errors;
    }
}
// regionend

// region 429: Too Many Requests
// Request bị từ chối do vượt quá giới hạn số lần gửi request trong một khoảng thời gian.
class TooManyRequestsError extends ErrorResponse {
    constructor(
        message: string = ReasonPhrases.TOO_MANY_REQUESTS,
        statusCode: number = StatusCodes.TOO_MANY_REQUESTS,
        code_error?: CodeErrorKey,
    ) {
        super(message, statusCode, code_error);
    }
}

// ==================== 5xx ====================
// region 500: Internal Server Error
// Lỗi server, thường do lỗi lập trình hoặc lỗi hệ thống.
class InternalServerError extends ErrorResponse {
    constructor(
        message: string = ReasonPhrases.INTERNAL_SERVER_ERROR,
        statusCode: number = StatusCodes.INTERNAL_SERVER_ERROR,
        code_error?: CodeErrorKey,
    ) {
        super(message, statusCode, code_error);
    }
}
// regionend

// region 501: Not Implemented
// Request không được hỗ trợ bởi server, thường do API chưa được triển khai.
class NotImplementedError extends ErrorResponse {
    constructor(
        message: string = ReasonPhrases.NOT_IMPLEMENTED,
        statusCode: number = StatusCodes.NOT_IMPLEMENTED,
        code_error?: CodeErrorKey,
    ) {
        super(message, statusCode, code_error);
    }
}
// regionend

// region 502: Bad Gateway
// Server nhận được phản hồi không hợp lệ từ server upstream.
class BadGatewayError extends ErrorResponse {
    constructor(
        message: string = ReasonPhrases.BAD_GATEWAY,
        statusCode: number = StatusCodes.BAD_GATEWAY,
        code_error?: CodeErrorKey,
    ) {
        super(message, statusCode, code_error);
    }
}
// regionend

// region 503: Service Unavailable
// Server tạm thời không thể xử lý request do quá tải hoặc bảo trì.
class ServiceUnavailableError extends ErrorResponse {
    constructor(
        message: string = ReasonPhrases.SERVICE_UNAVAILABLE,
        statusCode: number = StatusCodes.SERVICE_UNAVAILABLE,
        code_error?: CodeErrorKey,
    ) {
        super(message, statusCode, code_error);
    }
}
// regionend

// region 504: Gateway Timeout
// Server không nhận được phản hồi kịp thời từ server upstream.
class GatewayTimeoutError extends ErrorResponse {
    constructor(
        message: string = ReasonPhrases.GATEWAY_TIMEOUT,
        statusCode: number = StatusCodes.GATEWAY_TIMEOUT,
        code_error?: CodeErrorKey,
    ) {
        super(message, statusCode, code_error);
    }
}
// regionend

// ==================== HELPER ====================

type ErrorClassCtor = new (message: string, statusCode: number, code_error?: CodeErrorKey) => ErrorResponse;

/**
 * Tạo error từ code — tự fill message từ registry.
 *
 * @example
 *   throw errorFromCode('ERR_IMPORT_HEADER', 400);
 *   throw errorFromCode(10001, 409, ConflictRequestError);
 *   throw errorFromCode(10001, 409, ConflictRequestError, 'Tiêu đề riêng bị trùng');
 */
export function errorFromCode(
    code: CodeErrorKey,
    statusCode: number = StatusCodes.BAD_REQUEST,
    ErrorClass: ErrorClassCtor = BadRequestError,
    customMessage?: string,
): ErrorResponse {
    const message = customMessage ?? getMessageByCode(code);
    return new ErrorClass(message, statusCode, code);
}

export {
    // Base
    ErrorResponse,

    // 4xx
    BadRequestError,
    UnauthorizedError,
    ForbiddenError,
    NotFoundError,
    ConflictRequestError,
    UnprocessableEntityError,
    TooManyRequestsError,

    // 5xx
    InternalServerError,
    NotImplementedError,
    BadGatewayError,
    ServiceUnavailableError,
    GatewayTimeoutError,
};

// Re-export để nơi khác chỉ cần import từ 1 chỗ
export { codeError, CodeErrorKey, DEFAULT_CODE_ERROR, getMessageByCode, isKnownCode } from './code_error.handle';
