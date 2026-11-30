/**
 * Registry mã lỗi business — CHỈ chứa code >= 10000 hoặc string (ERR_*).
 * KHÔNG chứa key trùng HTTP status (400, 403, 404, 500...) — dùng `status` field.
 *
 * Quy ước phân vùng (gợi ý):
 * - 9999          : lỗi không xác định (fallback cuối cùng)
 * - 10000–19999   : user / account
 * - 20000–29999   : topic / chuyên đề
 * - 30000–39999   : ranking / xếp hạng
 * - ERR_*         : lỗi đặc thù (import, upload, business logic phức tạp)
 */
export const codeError = {
    // === Fallback ===
    9999: 'Đã có lỗi xảy ra.',

    // === User / Account ===
    1001: 'Ngày thêm mới không được lớn hơn ngày hiện tại.',
    10001: 'Tiêu đề bị trùng.',

    // === Topic ===
    30001: 'Mã chuyên đề bị trùng.',

    // === String codes ===
    ERR_01002: 'Tên chủ đề đã tồn tại.',
    ERR_01003: 'Trạng thái hết hiệu lực không được cập nhật.',
    ERR_01004: 'Không cho tạo chủ đề con khi đã có câu hỏi.',

    ERR_03001: 'Phân hạng tháng này đã được đồng bộ',
    ERR_03002: 'Phân hạng tháng này chưa có dữ liệu mới',

    ERR_06002: 'Tài khoản đã tồn tại trong danh sách hạn chế',

    ERR_IMPORT_HEADER: 'File mẫu không có header',
    ERR_IMPORT_NUMBER_COLUMN: 'File import không hợp lệ (không đúng mẫu file)',
    ERR_IMPORT_MAX_ROW_COUNT: 'Số lượng data vượt ngưỡng cho phép (200,000 bản ghi)',
    ERR_UPLOAD_FILE: 'Không upload được file',

    NOT_FOUND: 'Tài khoản không hợp lệ.',
    ERR_FORBIDDEN_STATUS: 'Không có quyền chỉnh sửa trạng thái hiệu lực.',
} as const;

/** Union type của tất cả key hợp lệ — dùng để type-safe khi throw lỗi */
export type CodeErrorKey = keyof typeof codeError;

/** Fallback khi code không tồn tại trong registry */
export const DEFAULT_CODE_ERROR: CodeErrorKey = 9999;

/** Lấy message từ code, fallback an toàn về DEFAULT_CODE_ERROR */
export function getMessageByCode(code: CodeErrorKey): string {
    return codeError[code] ?? codeError[DEFAULT_CODE_ERROR];
}

/** Type guard: code có tồn tại trong registry không */
export function isKnownCode(code: unknown): code is CodeErrorKey {
    if (typeof code !== 'number' && typeof code !== 'string') return false;
    return Object.prototype.hasOwnProperty.call(codeError, code);
}
