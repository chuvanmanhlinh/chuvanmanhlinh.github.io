/**
 * GOOGLE APPS SCRIPT - HỆ THỐNG ĐƠN HÀNG & GIAO FILE TỰ ĐỘNG 0Đ (VNxLinh VLR)
 * 
 * Cài đặt:
 * 1. Tạo 1 Google Sheet mới (tên tab đầu tiên đặt là: DonHang)
 * 2. Vào Tiện ích mở rộng (Extensions) -> Apps Script -> dán toàn bộ code này vào.
 * 3. Điền link Google Drive thật của 3 gói vào PACK_DRIVE_LINKS bên dưới.
 * 4. Triển khai (Deploy) -> New deployment -> Web app:
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy Web App URL dán vào `appsScriptUrl` trong file `config.js`.
 * 6. Vào Triggers (hình đồng hồ bên trái) -> Add Trigger:
 *    - Function: onStatusChange
 *    - Event source: From spreadsheet -> On edit
 */

const SHEET_NAME = 'DonHang';

// ĐIỀN LINK GOOGLE DRIVE THẬT CỦA BRO VÀO ĐÂY (BẢO MẬT TUYỆT ĐỐI PHÍA SERVER)
const PACK_DRIVE_LINKS = {
  pack1: 'https://drive.google.com/drive/folders/THAY_LINK_GOI_1_VAO_DAY',
  pack2: 'https://drive.google.com/drive/folders/THAY_LINK_GOI_2_VAO_DAY',
  pack3: 'https://drive.google.com/drive/folders/THAY_LINK_GOI_3_VAO_DAY'
};

// BẢNG GIÁ CHUẨN PHÍA SERVER (CHỐNG SỬA GIÁ TỪ TRÌNH DUYỆT)
const PACK_PRICES = {
  pack1: 199000,
  pack2: 149000,
  pack3: 299000
};

// TÙY CHỌN: Bật thông báo Gmail ngay khi có khách bấm "Tôi đã chuyển khoản"
const NOTIFY_ADMIN_ON_NEW_ORDER = true;
const ADMIN_EMAIL = ''; // Để trống sẽ tự lấy Gmail chủ Google Sheet

// TÙY CHỌN BẢO MẬT CAO: Đặt true nếu muốn chỉ mở quyền xem cho đúng Gmail người mua (chống share lậu)
const AUTO_SHARE_DRIVE_TO_BUYER_ONLY = false;

function getOrInitSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      'ThoiGian', 'MaDon', 'GoiID', 'TenGoi', 'SoTien',
      'EmailKhach', 'ZaloHoacSDT', 'TrangThai', 'GhiChu'
    ]);
    sheet.getRange(1, 1, 1, 9).setFontWeight('bold');
  }
  return sheet;
}

function cleanStr(val, maxLen) {
  return String(val || '').trim().slice(0, maxLen || 200);
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const packId = cleanStr(data.packId, 20);
    const serverPrice = PACK_PRICES[packId] || Number(data.price) || 0;
    const clientPrice = Number(data.price) || 0;
    const orderCode = cleanStr(data.orderCode, 30);
    const packTitle = cleanStr(data.packTitle, 120);
    const customerEmail = cleanStr(data.customerEmail, 120);
    const customerZalo = cleanStr(data.customerZalo, 40);
    let note = cleanStr(data.note, 250);

    if (PACK_PRICES[packId] && clientPrice && clientPrice !== serverPrice) {
      note = `[CANH_BAO_LECH_GIA: client=${clientPrice}] ${note}`.trim();
    }

    const sheet = getOrInitSheet();
    sheet.appendRow([
      new Date(),
      orderCode,
      packId,
      packTitle,
      serverPrice,
      customerEmail,
      customerZalo,
      'CHO_DUYET',
      note
    ]);

    if (NOTIFY_ADMIN_ON_NEW_ORDER) {
      try {
        const adminTo = ADMIN_EMAIL || Session.getActiveUser().getEmail();
        if (adminTo) {
          MailApp.sendEmail(
            adminTo,
            `[Đơn Mới ${orderCode}] ${packId} - ${serverPrice.toLocaleString('vi-VN')}đ`,
            `Có đơn hàng mới chờ kiểm tra chuyển khoản:\n` +
            `- Mã đơn: ${orderCode}\n` +
            `- Gói: ${packTitle} (${packId})\n` +
            `- Số tiền chuẩn: ${serverPrice.toLocaleString('vi-VN')}đ\n` +
            `- Gmail khách: ${customerEmail}\n` +
            `- Zalo/SĐT: ${customerZalo || '(không nhập)'}\n` +
            `- Ghi chú: ${note || '(không có)'}\n\n` +
            `Kiểm tra app ngân hàng, thấy tiền vào thì mở Sheet đổi cột TrangThai -> PAID để tự gửi link Drive!`
          );
        }
      } catch (notifyErr) {
        // Không làm hỏng luồng ghi đơn nếu gửi mail báo admin lỗi
      }
    }

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, orderCode: orderCode }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Trigger chạy tự động khi bro đổi cột H (TrangThai) thành: PAID hoặc DA_THANH_TOAN
 */
function onStatusChange(e) {
  if (!e || !e.range) return;
  if (e.range.getNumRows() > 1 || e.range.getNumColumns() > 1) return;

  const sheet = e.range.getSheet();
  if (sheet.getName() !== SHEET_NAME) return;

  const row = e.range.getRow();
  const col = e.range.getColumn();
  if (row <= 1 || col !== 8) return; // Cột 8 = TrangThai

  const status = String(e.range.getValue()).trim().toUpperCase();
  if (status !== 'PAID' && status !== 'DA_THANH_TOAN') return;

  const rowVals = sheet.getRange(row, 1, 1, 9).getValues()[0];
  const orderCode = rowVals[1];
  const packId = rowVals[2];
  const packTitle = rowVals[3];
  const customerEmail = String(rowVals[5]).trim();
  const existingNote = String(rowVals[8] || '');
  const driveLink = PACK_DRIVE_LINKS[packId];

  if (existingNote.indexOf('Đã gửi mail lúc') !== -1) return; // Chống gửi trùng
  if (!customerEmail || !driveLink) return;

  const subject = `[VNxLinh VLR] Giao Gói Quy Trình AI - Mã Đơn ${orderCode}`;
  const body =
    `Chào bạn,\n\n` +
    `Cảm ơn bạn đã ủng hộ VNxLinh VLR! Đơn hàng ${orderCode} (${packTitle}) đã được xác nhận.\n\n` +
    `Link tải trọn bộ tài liệu & file mẫu của bạn:\n` +
    `${driveLink}\n\n` +
    `Lưu ý: Nếu cần hỗ trợ trong quá trình làm theo, cứ nhắn trực tiếp qua Facebook Fanpage VNxLinh VLR nhé!\n\n` +
    `Trân trọng,\nVNxLinh VLR`;

  if (AUTO_SHARE_DRIVE_TO_BUYER_ONLY) {
    try {
      if (driveLink.indexOf('/folders/') !== -1) {
        const folderId = driveLink.split('/folders/')[1].split(/[?#]/)[0];
        DriveApp.getFolderById(folderId).addViewer(customerEmail);
      } else if (driveLink.indexOf('/file/d/') !== -1) {
        const fileId = driveLink.split('/file/d/')[1].split(/[/?#]/)[0];
        DriveApp.getFileById(fileId).addViewer(customerEmail);
      }
    } catch (shareErr) {
      // Nếu không tách được ID thì vẫn gửi mail bình thường
    }
  }

  MailApp.sendEmail(customerEmail, subject, body);
  sheet.getRange(row, 8).setValue('DA_GUI_LINK');
  sheet.getRange(row, 9).setValue(`Đã gửi mail lúc ${new Date().toLocaleString('vi-VN')}`);
}
