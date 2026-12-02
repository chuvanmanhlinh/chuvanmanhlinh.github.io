# Hướng Dẫn Vận Hành Web 100% Thật (Chi Phí 0đ)

Toàn bộ hệ thống dùng **Web tĩnh + VietQR + Google Sheets & Apps Script**, không cần thuê server hay database riêng.

## Bước 1: Điền thông tin thật vào `config.js`
Mở file `config.js`:
1. `bank.bankId`: Mã ngân hàng (`MB`, `VCB`, `TCB`, `ACB`, `BIDV`, `VPB`...).
2. `bank.accountNo`: Số tài khoản nhận tiền thật.
3. `bank.accountName`: Tên chủ tài khoản (viết HOA không dấu).
4. `social`: Cập nhật link TikTok Shop, Facebook, YouTube thật (và dán link sản phẩm TikTok Shop / Shopee Affiliate vào `index.html`).

## Bước 2: Cài Database & Gửi Mail Tự Động 0đ (Google Sheets)
1. Tạo 1 **Google Sheet** mới trên Google Drive, đặt tên sheet đầu tiên là `DonHang`.
2. Vào **Tiện ích mở rộng (Extensions) → Apps Script**.
3. Dán toàn bộ code trong `google-apps-script/Code.gs` vào, thay 3 link Google Drive thật của 3 gói vào `PACK_DRIVE_LINKS`.
4. Bấm **Triển khai (Deploy) → New deployment → Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Copy đường link Web App URL dán vào `appsScriptUrl` trong `config.js`.
5. Vào mục **Triggers (hình đồng hồ)** bên trái → **Add Trigger**:
   - Function: `onStatusChange` | Event source: `From spreadsheet` | Event type: `On edit`.

## Quy trình thực tế khi có khách mua
1. Khách chọn gói → nhập Email & Zalo → web tự tạo mã đơn (VD `VLR18492`) + mã **VietQR đúng số tiền**.
2. Khách quét QR chuyển khoản và bấm **Xác Nhận Đã Chuyển Khoản** → đơn tự nhảy vào Google Sheet (`CHO_DUYET`).
3. Bro check app ngân hàng thấy tiền vào → đổi ô `TrangThai` trong Sheet thành `PAID` → Google Sheets **tự động gửi email chứa link Google Drive** cho khách trong 2 giây.

## Bước 3: Đẩy web lên mạng miễn phí (Cloudflare Pages / Vercel / Firebase)
Chỉ cần kéo thả cả thư mục `web-vnxlinh` lên **Cloudflare Pages** hoặc **Netlify Drop** (hoặc `firebase deploy`) là có domain HTTPS chạy 24/7 miễn phí.
