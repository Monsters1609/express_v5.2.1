import { ReasonPhrases, StatusCodes } from 'http-status-codes';
import { Response } from 'express';

interface SuccessResponseProps {
    message?: string | undefined;
    statusCode?: number | undefined;
    reasonStatusCode?: string | undefined;
    /**
     * Payload trả về.
     * - Nếu truyền (kể cả `null`, `[]`, `{}`) → response LUÔN có key `data`.
     * - Nếu không truyền → phụ thuộc `includeData`.
     */
    data?: any;
    /**
     * Quyết định có trả key `data` trong response hay không:
     * - `true` + không truyền `data` → `data: []` (mảng rỗng mặc định).
     * - `false` / không set + không truyền `data` → KHÔNG có key `data`.
     * - Nếu caller truyền `data` (khác `undefined`) → LUÔN có key `data`, bất kể `includeData`.
     *
     * @default false
     */
    includeData?: boolean;
    options?: any;
}

interface OKResponseProps {
    message?: string | undefined;
    data?: any;
    includeData?: boolean;
}

type Headers = Record<string, string | number | string[]>;

class SuccessResponse {
    public readonly message: string;
    public readonly status: number;
    public readonly reasonStatusCode: string;
    public readonly data: any;
    public readonly options?: any;
    public readonly is_success: boolean = true;
    /** Internal state: response có gắn key `data` hay không */
    public readonly includeData: boolean;

    constructor(props: SuccessResponseProps = {}) {
        const {
            message,
            statusCode = StatusCodes.OK,
            reasonStatusCode = ReasonPhrases.OK,
            data,
            includeData = false,
            options,
        } = props;

        this.message = message ?? reasonStatusCode;
        this.status = statusCode;
        this.reasonStatusCode = reasonStatusCode;
        this.options = options;

        // Ưu tiên 1: caller TRUYỀN data (khác undefined) → luôn có key data
        // Ưu tiên 2: includeData === true → có key data, mặc định []
        // Còn lại: không có key data
        const hasDataProp = Object.prototype.hasOwnProperty.call(props, 'data') && data !== undefined;

        if (hasDataProp) {
            this.includeData = true;
            this.data = data;
        } else if (includeData === true) {
            this.includeData = true;
            this.data = [];
        } else {
            this.includeData = false;
            this.data = undefined;
        }
    }

    send(res: Response, headers: Headers = {}) {
        if (this.status === StatusCodes.NO_CONTENT) {
            if (Object.keys(headers).length) res.set(headers);
            return res.status(this.status).end();
        }

        if (Object.keys(headers).length) res.set(headers);

        const responseBody: Record<string, any> = {
            is_success: this.is_success,
            message: this.message,
            status: this.status,
        };

        if (this.includeData) {
            responseBody.data = this.data;
        }

        if (this.options !== undefined) {
            responseBody.options = this.options;
        }

        return res.status(this.status).json(responseBody);
    }
}

// region 200: OK
// Request đã được tiếp nhận và xử lý thành công.
class OK extends SuccessResponse {
    constructor(props: SuccessResponseProps = {}) {
        super({ statusCode: StatusCodes.OK, reasonStatusCode: ReasonPhrases.OK, ...props });
    }
}
// regionend

// region 201: Created
// Request đã được tiếp nhận và xử lý thành công, đồng thời tạo ra một resource mới.
class Created extends SuccessResponse {
    constructor(props: SuccessResponseProps = {}) {
        super({ statusCode: StatusCodes.CREATED, reasonStatusCode: ReasonPhrases.CREATED, ...props });
    }
}
// regionend

// region 202: Accepted
// Request đã được tiếp nhận và xử lý thành công, nhưng chưa có kết quả trả về ngay lập tức.
// Thường dùng trong các trường hợp xử lý bất đồng bộ (asynchronous processing).
class Accepted extends SuccessResponse {
    constructor(props: SuccessResponseProps = {}) {
        super({ statusCode: StatusCodes.ACCEPTED, reasonStatusCode: ReasonPhrases.ACCEPTED, ...props });
    }
}
// regionend

// region 204: No Content
// Request đã được tiếp nhận và xử lý thành công, nhưng không có dữ liệu trả về.
// Thường dùng trong các trường hợp xóa resource (DELETE) hoặc cập nhật resource (PUT/PATCH) mà không cần trả về dữ liệu.
class NoContent extends SuccessResponse {
    constructor(props: SuccessResponseProps = {}) {
        super({ statusCode: StatusCodes.NO_CONTENT, reasonStatusCode: ReasonPhrases.NO_CONTENT, ...props });
    }
}
// regionend

// region 206: Partial Content
// Request đã được tiếp nhận và xử lý thành công, nhưng chỉ trả về một phần dữ liệu.
// Thường dùng trong các trường hợp phân trang (pagination) hoặc tải dữ liệu theo từng phần (range requests).
class PartialContent extends SuccessResponse {
    constructor(props: SuccessResponseProps = {}) {
        super({ statusCode: StatusCodes.PARTIAL_CONTENT, reasonStatusCode: ReasonPhrases.PARTIAL_CONTENT, ...props });
    }
}
// regionend
export { SuccessResponse, OK, Created, Accepted, NoContent, PartialContent };
