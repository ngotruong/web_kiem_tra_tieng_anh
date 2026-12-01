/**
 * Google Apps Script — Nhận bài nộp từ web_lam_bai/index.html vào Google Sheets
 *
 * Cách dùng (1 lần duy nhất):
 * 1. Tạo 1 Google Sheet mới -> menu Tiện ích mở rộng (Extensions) -> Apps Script.
 * 2. Xóa code cũ, dán toàn bộ đoạn code này vào và bấm Lưu.
 * 3. Bấm Triển khai (Deploy) -> Tùy chọn triển khai mới -> Ứng dụng web (Web app):
 *    - Thực thi với tư cách: Tôi (Me)
 *    - Ai có quyền truy cập: Bất kỳ ai (Anyone)
 * 4. Copy đường link Web App dán vào hằng số APPS_SCRIPT_URL trong web_lam_bai/index.html.
 */
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "Thời gian nộp", "Họ tên", "Mã đề", "Tên đề",
      "Điểm tự chấm (I-IV)", "Số câu đúng", "Các câu sai (I-IV)",
      "Bài tự luận (Phần V-VI)", "Điểm tự luận (GV nhập)", "Tổng điểm"
    ]);
  }
  var data = JSON.parse(e.postData.contents);
  sheet.appendRow([
    data.timestamp || new Date(),
    data.student || "",
    data.examId || "",
    data.examTitle || "",
    data.autoScore || "",
    (data.autoRight || 0) + "/" + (data.autoTotal || 0),
    data.wrongSummary || "",
    data.essayAnswers || "",
    "",
    ""
  ]);
  return ContentService.createTextOutput(JSON.stringify({ status: "ok" }))
    .setMimeType(ContentService.MimeType.JSON);
}
