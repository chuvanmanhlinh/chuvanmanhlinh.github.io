// ========================================================
// LOGIC TRANG THANH TOÁN RIÊNG (checkout.html)
// ========================================================
(function () {
  const cfg = window.VNXLINH_CONFIG || {};
  const params = new URLSearchParams(window.location.search);
  const packId = params.get('pack') && cfg.packs?.[params.get('pack')] ? params.get('pack') : 'pack2';
  const pack = cfg.packs?.[packId];

  if (!pack) return;

  const DRAFT_KEY = 'vnxlinh_checkout_draft';
  const LAST_ORDER_KEY = 'vnxlinh_last_order';
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function generateOrderCode() {
    const randSuffix = Math.floor(1000 + Math.random() * 9000);
    return `${pack.codePrefix || 'VLR'}${randSuffix}`;
  }

  let orderCode = generateOrderCode();

  // Highlight active pack pill
  document.querySelectorAll('.co-switch-pill').forEach(el => {
    el.classList.toggle('active', el.dataset.pack === packId);
  });

  // Bind social Facebook link from config.js
  const fbBtn = document.getElementById('coSuccessFbBtn');
  if (fbBtn && cfg.social?.facebook) {
    fbBtn.href = cfg.social.facebook;
  }

  // Fill Left Column (safe DOM rendering, no innerHTML injection)
  document.getElementById('coPackTag').textContent = pack.tag;
  document.getElementById('coPackTitle').textContent = pack.title;
  document.getElementById('coPackDesc').textContent = pack.desc;
  document.getElementById('coPackPrice').textContent = pack.priceText;

  const featuresList = document.getElementById('coPackFeatures');
  const defaultFeatures = {
    pack1: [
      '✓ Bộ Prompt Model Sheet 3 góc nhìn khóa mặt & trang phục',
      '✓ Công thức Prompt chuyển động thật (né ảnh tĩnh zoom giả)',
      '✓ Checklist cắt nhịp 1.5s–3.5s & ghép thoại trên CapCut',
      '✓ File mẫu quản lý kịch bản & tiến độ từng tập'
    ],
    pack2: [
      '✓ 3 mẫu Hook 3 giây đầu giữ chân người xem (Troll / Clutch / Audio)',
      '✓ Bộ luật viết Caption Gen-Z tự nhiên (chống giọng văn AI)',
      '✓ Khung Mô tả + 15–20 Tags chuẩn SEO YouTube Shorts',
      '✓ Lịch đăng khung giờ vàng & quy trình kiểm duyệt trước khi up'
    ],
    pack3: [
      '✓ Toàn bộ tài nguyên của Gói 01 và Gói 02',
      '✓ Khung giao việc cho AI: viết kịch bản, tạo hình, dựng web',
      '✓ Bộ file PROGRESS_STATE giúp AI nhớ việc, không làm lại từ đầu',
      '✓ Template web Bio + Affiliate + Store HTML/CSS/JS sạch để tự sửa'
    ]
  };
  const items = pack.features || defaultFeatures[packId] || [];
  featuresList.textContent = '';
  items.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    featuresList.appendChild(li);
  });

  // Restore draft inputs across pack switches
  const emailEl = document.getElementById('coEmail');
  const zaloEl = document.getElementById('coZalo');
  const noteEl = document.getElementById('coNote');
  try {
    const savedDraft = JSON.parse(sessionStorage.getItem(DRAFT_KEY) || '{}');
    if (emailEl && savedDraft.email) emailEl.value = savedDraft.email;
    if (zaloEl && savedDraft.zalo) zaloEl.value = savedDraft.zalo;
    if (noteEl && savedDraft.note) noteEl.value = savedDraft.note;
  } catch (_) {}

  function saveDraft() {
    try {
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify({
        email: emailEl?.value || '',
        zalo: zaloEl?.value || '',
        note: noteEl?.value || ''
      }));
    } catch (_) {}
  }
  [emailEl, zaloEl, noteEl].forEach(el => el?.addEventListener('input', saveDraft));

  // Fill Right Column (VietQR + Bank Details)
  const bank = cfg.bank || {};
  const hasBankConfig = Boolean(bank.bankId && bank.accountNo);
  document.getElementById('coBankName').textContent = bank.bankId || 'MB';
  document.getElementById('coAccountNo').textContent = bank.accountNo || 'Chưa cấu hình (config.js)';
  document.getElementById('coAccountName').textContent = bank.accountName || 'VNXLINH VLR';
  document.getElementById('coAmountText').textContent = pack.priceText;

  const copyAccBtn = document.getElementById('coCopyAccBtn');
  if (copyAccBtn && !hasBankConfig) {
    copyAccBtn.disabled = true;
    copyAccBtn.title = 'Chưa cấu hình số tài khoản';
  }

  const qrImg = document.getElementById('coQrImg');
  const qrPlaceholder = document.getElementById('coQrPlaceholder');

  function renderQrForCurrentOrder() {
    document.getElementById('coOrderCode').textContent = orderCode;
    if (!hasBankConfig) return;

    const accName = encodeURIComponent(bank.accountName || 'VNXLINH VLR');
    const addInfo = encodeURIComponent(orderCode);
    const tpl = bank.template || 'compact2';
    qrPlaceholder.style.display = 'none';
    qrImg.style.display = 'block';
    qrImg.onerror = function () {
      qrImg.style.display = 'none';
      qrPlaceholder.innerHTML = '⚠️ Không tải được ảnh QR tự động. Bạn vẫn có thể chuyển khoản bằng cách <strong>Copy STK, Số tiền &amp; Nội dung CK</strong> bên dưới nhé!';
      qrPlaceholder.style.display = 'block';
    };
    qrImg.src = `https://img.vietqr.io/image/${encodeURIComponent(bank.bankId)}-${encodeURIComponent(bank.accountNo)}-${encodeURIComponent(tpl)}.png?amount=${pack.price}&addInfo=${addInfo}&accountName=${accName}`;
  }

  renderQrForCurrentOrder();

  // 15-minute session countdown
  let remainingSec = 15 * 60;
  const timerEl = document.getElementById('coTimer');
  const refreshBtn = document.getElementById('coRefreshQrBtn');
  const payStatusText = document.querySelector('.co-pay-status span:nth-child(2)');

  const countdownId = setInterval(() => {
    if (remainingSec <= 0) return;
    remainingSec--;
    const m = String(Math.floor(remainingSec / 60)).padStart(2, '0');
    const s = String(remainingSec % 60).padStart(2, '0');
    if (timerEl) timerEl.textContent = `${m}:${s}`;
    if (remainingSec === 0) {
      if (payStatusText) payStatusText.textContent = 'Phiên QR đã hết hạn';
      if (refreshBtn) refreshBtn.style.display = 'block';
    }
  }, 1000);

  window.refreshCheckoutSession = function () {
    orderCode = generateOrderCode();
    remainingSec = 15 * 60;
    if (timerEl) timerEl.textContent = '15:00';
    if (payStatusText) payStatusText.textContent = 'Đang chờ chuyển khoản';
    if (refreshBtn) refreshBtn.style.display = 'none';
    renderQrForCurrentOrder();
    window.showToast(`✓ Đã tạo mã đơn mới: ${orderCode}`);
  };

  // Restore recent order confirmation if customer accidentally reloads page
  function showSuccessState(code, msg) {
    document.getElementById('coSuccessCode').textContent = code;
    document.getElementById('coSuccessMsg').textContent = msg;
    document.getElementById('coPaymentView').style.display = 'none';
    document.getElementById('coSuccessView').style.display = 'block';
  }

  try {
    const lastOrder = JSON.parse(sessionStorage.getItem(LAST_ORDER_KEY) || 'null');
    if (lastOrder && lastOrder.packId === packId && (Date.now() - lastOrder.ts) < 30 * 60 * 1000) {
      showSuccessState(lastOrder.orderCode, lastOrder.msg);
    }
  } catch (_) {}

  window.resetCheckoutOrder = function () {
    try { sessionStorage.removeItem(LAST_ORDER_KEY); } catch (_) {}
    document.getElementById('coSuccessView').style.display = 'none';
    document.getElementById('coPaymentView').style.display = 'block';
    const btn = document.getElementById('coSubmitBtn');
    if (btn) {
      btn.disabled = false;
      btn.textContent = '✓ Tôi Đã Chuyển Khoản — Gửi Đơn Nhận Link';
    }
    window.refreshCheckoutSession();
  };

  // Toast & Copy helpers with fallback
  window.showToast = function (msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2600);
  };

  function copyWithFallback(text, successMsg) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text)
        .then(() => window.showToast(successMsg))
        .catch(() => legacyCopy(text, successMsg));
    } else {
      legacyCopy(text, successMsg);
    }
  }

  function legacyCopy(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      window.showToast(successMsg);
    } catch (_) {
      window.showToast('⚠️ Trình duyệt chặn copy tự động, bạn bôi đen copy giúp mình nhé!');
    }
    document.body.removeChild(ta);
  }

  window.copyField = function (elId, label) {
    if (elId === 'coAccountNo' && !hasBankConfig) {
      window.showToast('⚠️ Chưa cấu hình số tài khoản trong config.js');
      return;
    }
    const val = document.getElementById(elId)?.textContent?.trim();
    if (!val) return;
    copyWithFallback(val, `✓ Đã copy ${label}: ${val}`);
  };

  window.copyAmountRaw = function () {
    copyWithFallback(String(pack.price), `✓ Đã copy số tiền: ${pack.priceText}`);
  };

  window.submitCheckoutOrder = async function () {
    const btn = document.getElementById('coSubmitBtn');
    const email = (emailEl?.value || '').trim();
    if (!EMAIL_REGEX.test(email)) {
      window.showToast('⚠️ Vui lòng nhập đúng định dạng Gmail để nhận file!');
      emailEl?.focus();
      return;
    }

    const payload = {
      orderCode,
      packId: pack.id,
      packTitle: pack.title,
      price: pack.price,
      customerEmail: email,
      customerZalo: (zaloEl?.value || '').trim(),
      note: (noteEl?.value || '').trim()
    };

    if (btn) {
      btn.disabled = true;
      btn.textContent = 'Đang ghi nhận đơn hàng...';
    }

    const scriptUrl = cfg.appsScriptUrl;
    try {
      let msg = '';
      if (scriptUrl) {
        await fetch(scriptUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        msg = `Đơn hàng đã được lưu vào hệ thống. Link Google Drive sẽ tự động gửi về ${email} ngay sau khi xác nhận chuyển khoản!`;
      } else {
        msg = `Đã tạo mã đơn ${orderCode} cho email ${email}. Hiện chưa gắn Google Sheets URL nên bạn vui lòng bấm nút bên dưới nhắn mã đơn qua Facebook để nhận link ngay!`;
      }

      clearInterval(countdownId);
      try {
        sessionStorage.setItem(LAST_ORDER_KEY, JSON.stringify({
          packId,
          orderCode,
          msg,
          ts: Date.now()
        }));
      } catch (_) {}

      showSuccessState(orderCode, msg);
    } catch (err) {
      window.showToast('⚠️ Lỗi kết nối, vui lòng thử lại hoặc nhắn Facebook!');
      if (btn) {
        btn.disabled = false;
        btn.textContent = '✓ Tôi Đã Chuyển Khoản — Gửi Đơn Nhận Link';
      }
    }
  };
})();
