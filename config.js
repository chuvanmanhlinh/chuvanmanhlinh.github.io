// ========================================================
// CẤU HÌNH TRUNG TÂM VNxLinh VLR (ĐIỀN THÔNG TIN THẬT TẠI ĐÂY)
// ========================================================
window.VNXLINH_CONFIG = {
  // 1. THÔNG TIN NGÂN HÀNG NHẬN TIỀN (VIETQR TỰ ĐỘNG 0Đ)
  // Mã ngân hàng phổ biến: MB, VCB, TCB, ACB, BIDV, VPB, TPB, MBBANK, VIETINBANK
  bank: {
    bankId: 'MB',                 // <-- Đổi thành mã ngân hàng của bro
    accountNo: '',                // <-- Điền Số Tài Khoản thật vào đây (VD: '0987654321')
    accountName: 'NGUYEN VAN LINH', // <-- Tên chủ tài khoản viết HOA không dấu
    template: 'compact2'
  },

  // 2. GOOGLE APPS SCRIPT WEBHOOK (DATABASE GOOGLE SHEETS + TỰ GỬI MAIL 0Đ)
  // Xem file google-apps-script/Code.gs và HUONG_DAN_SETUP_A_Z.md để lấy link này
  appsScriptUrl: '',

  // 3. LINK MẠNG XÃ HỘI & LIÊN HỆ
  social: {
    youtube: 'https://youtube.com/@vnxlinhvlr',
    tiktok: 'https://tiktok.com/@vnxlinhvlr',
    tiktokShop: 'https://www.tiktok.com/@vnxlinhvlr',
    facebook: 'https://www.facebook.com/thinhlang.vlr?locale=vi_VN',
    streamlabs: 'https://streamlabs.com/vnxlinhvlr/tip',
    email: 'contact.vnxlinhvlr@gmail.com'
  },

  // 4. DANH SÁCH 3 GÓI QUY TRÌNH AI (GIÁ SỐ NGUYÊN VNĐ ĐỂ TẠO QR CHÍNH XÁC)
  // Lưu ý: Link Google Drive đặt trong Code.gs (server-side) để khách chưa trả tiền không xem trộm được!
  packs: {
    pack1: {
      id: 'pack1',
      tag: 'GÓI 01 • PHIM & TRUYỆN AI',
      title: 'Quy Trình Phim & Truyện AI Giữ Mặt Nhân Vật',
      price: 199000,
      priceText: '199.000đ',
      codePrefix: 'VLR1',
      desc: 'Gồm bộ Prompt Model Sheet 3 góc nhìn, công thức video chuyển động thật và checklist dựng nhịp trên CapCut cho người mới.'
    },
    pack2: {
      id: 'pack2',
      tag: 'GÓI 02 • KÊNH SHORTS / TIKTOK',
      title: 'Bộ Quy Trình Dựng Kênh TikTok & Shorts Gaming',
      price: 149000,
      priceText: '149.000đ',
      codePrefix: 'VLR2',
      desc: 'Gồm 3 mẫu Hook 3 giây đầu, bộ luật viết Caption Gen-Z chống giọng văn AI và công thức Tag/Mô tả chuẩn SEO YouTube Shorts.'
    },
    pack3: {
      id: 'pack3',
      tag: 'GÓI 03 • COMBO MULTI-AI',
      title: 'Combo "3 AI + 1 Tầm Nhìn" (Full Stack)',
      price: 299000,
      priceText: '299.000đ',
      codePrefix: 'VLR3',
      desc: 'Trọn bộ Gói 01 + Gói 02, kèm khung chia việc Multi-AI, file PROGRESS_STATE và template web Bio + Affiliate hoàn chỉnh.'
    }
  }
};
