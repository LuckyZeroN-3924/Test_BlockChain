// src/utils/validator.js

/**
 * Kiểm tra các field bắt buộc trong body
 * @param {object} body - thường là req.body
 * @param {string[]} fields - danh sách tên trường bắt buộc
 * @returns {string[]} - danh sách trường còn thiếu (length > 0 nghĩa là thiếu)
 */
export function requireFields(body, fields = []) {
  const missing = [];

  for (const field of fields) {
    const value = body[field];

    // undefined, null, "" hoặc chỉ toàn khoảng trắng → coi như thiếu
    if (
      value === undefined ||
      value === null ||
      (typeof value === "string" && value.trim() === "")
    ) {
      missing.push(field);
    }
  }

  return missing;
}
