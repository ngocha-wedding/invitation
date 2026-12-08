/**
 * Lưu xác nhận tham dự + lưu bút của thiệp cưới vào Google Sheet.
 *
 * Cách dùng:
 * 1. Tạo một Google Sheet mới → Tiện ích mở rộng → Apps Script.
 * 2. Dán toàn bộ file này vào, lưu lại.
 * 3. Triển khai → Tùy chọn triển khai mới → Loại: Ứng dụng web
 *    - Thực thi với tư cách: Tôi
 *    - Người có quyền truy cập: Bất kỳ ai
 * 4. Sao chép URL ứng dụng web, dán vào CONFIG.sheetUrl trong index.html.
 */

const SHEETS = {
  rsvp: { name: 'XacNhan', head: ['Thời gian', 'Họ tên', 'Khách nhà', 'Tham dự', 'Số người', 'Lời nhắn', 'Link khách'] },
  wish: { name: 'LuuBut',  head: ['Thời gian', 'Tên', 'Lời chúc', 'Link khách'] }
};

function sheet_(type) {
  const cfg = SHEETS[type];
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(cfg.name);
  if (!sh) { sh = ss.insertSheet(cfg.name); sh.appendRow(cfg.head); sh.setFrozenRows(1); }
  return sh;
}

function doPost(e) {
  const d = JSON.parse(e.postData.contents || '{}');
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    if (d.type === 'rsvp') {
      sheet_('rsvp').appendRow([new Date(), d.name, d.side, d.events, d.people, d.message, d.guestLink]);
    } else if (d.type === 'wish') {
      sheet_('wish').appendRow([new Date(), d.name, d.message, d.guestLink]);
    }
  } finally { lock.releaseLock(); }
  return ContentService.createTextOutput('ok');
}

/** Trả về danh sách lưu bút (gồm cả lời nhắn trong xác nhận) để hiện trên thiệp. */
function doGet(e) {
  const out = [];
  const w = sheet_('wish').getDataRange().getValues().slice(1);
  w.forEach(r => { if (r[2]) out.push({ name: String(r[1]).slice(0, 60), message: String(r[2]).slice(0, 500), t: +new Date(r[0]) }); });
  const r2 = sheet_('rsvp').getDataRange().getValues().slice(1);
  r2.forEach(r => { if (r[5]) out.push({ name: String(r[1]).slice(0, 60), message: String(r[5]).slice(0, 500), t: +new Date(r[0]) }); });
  out.sort((a, b) => a.t - b.t);
  return ContentService.createTextOutput(JSON.stringify(out.slice(-200))).setMimeType(ContentService.MimeType.JSON);
}
