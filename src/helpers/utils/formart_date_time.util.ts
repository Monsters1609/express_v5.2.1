import moment from 'moment';

/**
 * Chuẩn hóa nhiều định dạng ngày về YYYY-MM-DD bằng moment.
 * Trả về null nếu không parse được.
 */
export function formatDateToISO(input: unknown): string | null {
    if (input === null || input === undefined || input === '') return null;

    // Danh sách format chấp nhận (moment sẽ thử lần lượt)
    const formats = [
        'YYYY-MM-DD', // 2000-08-15
        'DD/MM/YYYY', // 15/08/2000
        'DD-MM-YYYY', // 15-08-2000
        'YYYY/MM/DD', // 2000/08/15
        moment.ISO_8601, // ISO 8601 đầy đủ (có giờ)
    ];

    // strict = true: buộc khớp chính xác format, tránh moment tự đoán sai
    const m = moment(input as any, formats, true);

    if (!m.isValid()) return null;

    return m.format('YYYY-MM-DD');
}
