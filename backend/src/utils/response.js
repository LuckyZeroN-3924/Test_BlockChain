// src/utils/response.js

/**
 * Trả về response thành công
 * @param {import("express").Response} res
 * @param {*} data - dữ liệu muốn trả về
 * @param {string} [message="OK"]
 * @param {number} [status=200]
 */
export function ok(res, data = null, message = "OK", status = 200) {
  return res.status(status).json({
    success: true,
    message,
    data,
  });
}

/**
 * Trả về response thất bại
 * @param {import("express").Response} res
 * @param {number} [status=400]
 * @param {string} [message="Error"]
 */
export function fail(res, status = 400, message = "Error") {
  return res.status(status).json({
    success: false,
    message,
  });
}
