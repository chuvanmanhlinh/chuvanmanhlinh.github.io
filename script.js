// ========================================================
// VNxLinh VLR - 500% Ultimate Creative Portal Script
// ========================================================

// ============ AUDIO CONTEXT (WEB AUDIO SYNTHESIZER) ============
let audioCtx = null;

function getAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

// Synthesizer Engine for Valorant FX
function playSound(type, btn) {
  const ctx = getAudioContext();
  if (!ctx) return;

  // Visual Ripple & Playing Class
  if (btn) {
    btn.classList.add('playing');
    setTimeout(() => btn.classList.remove('playing'), 450);

    const ripple = document.createElement('span');
    ripple.style.position = 'absolute';
    ripple.style.borderRadius = '50%';
    ripple.style.background = 'rgba(0, 240, 255, 0.4)';
    ripple.style.transform = 'scale(0)';
    ripple.style.animation = 'rippleAnim 0.6s ease-out';
    ripple.style.pointerEvents = 'none';
    ripple.style.width = '120px';
    ripple.style.height = '120px';
    ripple.style.left = '50%';
    ripple.style.top = '50%';
    ripple.style.marginLeft = '-60px';
    ripple.style.marginTop = '-60px';
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  }

  const now = ctx.currentTime;

  switch (type) {
    case 'headshot': {
      // Crisp metallic chime & bell drop
      const osc = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1760, now); // A6
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.35);

      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(3520, now);
      osc2.frequency.exponentialRampToValueAtTime(1760, now + 0.2);

      gain.gain.setValueAtTime(0.4, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);

      osc.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc2.start(now);
      osc.stop(now + 0.45);
      osc2.stop(now + 0.45);
      break;
    }

    case 'teleport': {
      // Deep pitch sweep down + white noise swoosh
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(260, now);
      osc.frequency.exponentialRampToValueAtTime(38, now + 0.7);

      gain.gain.setValueAtTime(0.45, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.75);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.8);
      break;
    }

    case 'spike-beep': {
      // High double pulse
      [0, 0.12].forEach((offset) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(1175, now + offset); // D6

        gain.gain.setValueAtTime(0.3, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.08);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + offset);
        osc.stop(now + offset + 0.09);
      });
      break;
    }

    case 'ace': {
      // Heroic 4-note ascending fanfare (C5, E5, G5, C6)
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        const start = now + i * 0.11;
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, start);

        gain.gain.setValueAtTime(0.25, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + (i === 3 ? 0.8 : 0.25));

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(start);
        osc.stop(start + 0.9);
      });
      break;
    }

    case 'vandal': {
      // Triple rapid punchy bullet cracks
      [0, 0.09, 0.18].forEach((offset) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(180, now + offset);
        osc.frequency.exponentialRampToValueAtTime(45, now + offset + 0.07);

        gain.gain.setValueAtTime(0.35, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.08);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + offset);
        osc.stop(now + offset + 0.09);
      });
      break;
    }

    case 'operator': {
      // Massive heavy cannon crack with sub-bass drop
      const osc = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(260, now);
      osc.frequency.exponentialRampToValueAtTime(32, now + 0.9);

      osc2.type = 'sawtooth';
      osc2.frequency.setValueAtTime(600, now);
      osc2.frequency.exponentialRampToValueAtTime(60, now + 0.25);

      gain.gain.setValueAtTime(0.55, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.95);

      osc.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc2.start(now);
      osc.stop(now + 1.0);
      osc2.stop(now + 1.0);
      break;
    }

    case 'flashbang': {
      // Sudden sharp snap + lingering ringing tone (tinnitus)
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(3800, now);

      gain.gain.setValueAtTime(0.28, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.4);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 1.5);
      break;
    }

    case 'plant': {
      // Mechanical sequence tones
      [380, 480, 600].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        const start = now + idx * 0.12;
        osc.type = 'square';
        osc.frequency.setValueAtTime(freq, start);

        gain.gain.setValueAtTime(0.15, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.1);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(start);
        osc.stop(start + 0.12);
      });
      break;
    }

    case 'siren': {
      // Overload alarm siren
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(400, now);
      osc.frequency.linearRampToValueAtTime(900, now + 0.4);
      osc.frequency.linearRampToValueAtTime(400, now + 0.8);
      osc.frequency.linearRampToValueAtTime(900, now + 1.2);

      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.6);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 1.7);
      break;
    }

    case 'rocket': {
      // Rocket thrust ascent sound
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(120, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.8);

      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.85);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.9);
      break;
    }
  }
}

// Add CSS ripple keyframes dynamically
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
@keyframes rippleAnim {
  from { transform: scale(0); opacity: 0.8; }
  to { transform: scale(2.5); opacity: 0; }
}
`;
document.head.appendChild(rippleStyle);

// ============ TOAST SYSTEM ============
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

// ============ COPY HELPERS ============
function copyText(str, successMsg) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(str).then(() => showToast(successMsg)).catch(() => fallbackCopy(str, successMsg));
  } else {
    fallbackCopy(str, successMsg);
  }
}

function fallbackCopy(str, successMsg) {
  const input = document.createElement('textarea');
  input.value = str;
  document.body.appendChild(input);
  input.select();
  document.execCommand('copy');
  document.body.removeChild(input);
  showToast(successMsg);
}

function copyCrosshair() {
  copyText('0;P;c;7;o;1;d;1;0b;0;1b;0', '✓ Đã sao chép mã Tâm Súng Valorant!');
  playSound('headshot', null);
}

function copyEmail() {
  const emailEl = document.getElementById('contactMail');
  const email = emailEl ? emailEl.innerText.trim() : 'chuvanmanhlinh2004.a10@gmail.com';
  copyText(email, '✓ Đã sao chép Email liên hệ & booking!');
  playSound('spike-beep', null);
}

// ============ 1. SCROLL PROGRESS BAR & NAVBAR ============
function setupScrollProgressBar() {
  const bar = document.getElementById('scrollProgressBar');
  const nav = document.querySelector('.navbar');
  const rocketBtn = document.getElementById('rocketBtn');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (bar) {
      bar.style.width = scrollPercent + '%';
    }

    if (nav) {
      if (scrollTop > 40) {
        nav.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.7)';
        nav.style.borderBottomColor = 'rgba(255, 70, 85, 0.25)';
      } else {
        nav.style.boxShadow = 'none';
        nav.style.borderBottomColor = 'rgba(255, 255, 255, 0.08)';
      }
    }

    // Rocket Button Visibility
    if (rocketBtn) {
      if (scrollTop > 400) {
        rocketBtn.classList.add('visible');
      } else {
        rocketBtn.classList.remove('visible');
      }
    }
  });
}

// ============ 2. CANVAS RADIANITE PARTICLE SYSTEM ============
function setupParticleCanvas() {
  const canvas = document.getElementById('radianiteCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particleCount = Math.min(Math.floor((width * height) / 18000), 55);
  const particles = [];
  const colors = ['#00f0ff', '#ff4655', '#ffbe3b', '#6366f1'];

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.75,
      vy: (Math.random() - 0.5) * 0.75,
      radius: Math.random() * 2.2 + 1,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: Math.random() * 0.6 + 0.2
    });
  }

  let mouseX = -1000;
  let mouseY = -1000;
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function draw() {
    ctx.clearRect(0, 0, width, height);

    // Update & draw particles
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;

      // Mouse gentle repulsion
      const dxm = p.x - mouseX;
      const dym = p.y - mouseY;
      const distM = Math.sqrt(dxm * dxm + dym * dym);
      if (distM < 90) {
        const angle = Math.atan2(dym, dxm);
        p.x += Math.cos(angle) * 1.5;
        p.y += Math.sin(angle) * 1.5;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.shadowBlur = 10;
      ctx.shadowColor = p.color;
      ctx.fill();

      // Connect nearby particles (neural lattice)
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 115) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = p.color;
          ctx.globalAlpha = (1 - dist / 115) * 0.22;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
    requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
}

// ============ 3. GLITCH TEXT EFFECT ============
function setupGlitchEffect() {
  const title = document.getElementById('heroGlitchTitle');
  if (!title) return;

  setInterval(() => {
    if (Math.random() > 0.3) {
      title.classList.add('glitch-active');
      setTimeout(() => title.classList.remove('glitch-active'), 320);
    }
  }, 3400);
}

// ============ 4. CURSOR TRAIL EFFECT ============
function setupCursorTrail() {
  if (!window.matchMedia('(hover: hover)').matches) return;

  const dots = [];
  const maxDots = 10;
  for (let i = 0; i < maxDots; i++) {
    const dot = document.createElement('div');
    dot.className = 'cursor-dot';
    document.body.appendChild(dot);
    dots.push({ el: dot, x: -100, y: -100 });
  }

  let mouseX = -100;
  let mouseY = -100;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function updateTrail() {
    let prevX = mouseX;
    let prevY = mouseY;

    dots.forEach((dot, index) => {
      dot.x += (prevX - dot.x) * 0.35;
      dot.y += (prevY - dot.y) * 0.35;
      dot.el.style.left = dot.x + 'px';
      dot.el.style.top = dot.y + 'px';
      dot.el.style.opacity = (1 - index / maxDots) * 0.7;
      dot.el.style.transform = `translate(-50%, -50%) scale(${1 - (index / maxDots) * 0.6})`;

      prevX = dot.x;
      prevY = dot.y;
    });

    requestAnimationFrame(updateTrail);
  }

  requestAnimationFrame(updateTrail);
}

// ============ 5. 3D TILT EFFECT ON CARDS ============
function setup3DTilt() {
  if (!window.matchMedia('(hover: hover)').matches) return;

  const cards = document.querySelectorAll('.tilt-card');
  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -9;
      const rotateY = ((x - centerX) / centerX) * 9;

      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.025, 1.025, 1.025)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  });
}

// ============ 6. TYPEWRITER EFFECT ============
function setupTypewriter() {
  const descEl = document.getElementById('heroDesc');
  if (!descEl) return;

  const originalHTML = `Nơi hội tụ những pha xử lý <strong>One-Tap thót tim</strong>, meme outplay tấu hài cùng đồng đội và dự án phim điện ảnh độc quyền <strong>Terra-Radia</strong> được kiến tạo cùng liên minh Multi-AI (Claude • Gemini • Antigravity).`;
  const rawText = `Nơi hội tụ những pha xử lý One-Tap thót tim, meme outplay tấu hài cùng đồng đội và dự án phim điện ảnh độc quyền Terra-Radia được kiến tạo cùng liên minh Multi-AI (Claude • Gemini • Antigravity).`;

  descEl.textContent = '';
  const cursor = document.createElement('span');
  cursor.className = 'typewriter-cursor';
  cursor.innerHTML = '&nbsp;';
  descEl.parentNode.insertBefore(cursor, descEl.nextSibling);

  let index = 0;
  function typeChar() {
    if (index < rawText.length) {
      descEl.textContent += rawText.charAt(index);
      index++;
      setTimeout(typeChar, 18);
    } else {
      // Restore formatted rich HTML
      descEl.innerHTML = originalHTML;
      cursor.remove();
    }
  }

  setTimeout(typeChar, 400);
}

// ============ 7. TACTICAL BATTLEFIELD MAP INTERACTION ============
const mapLocations = {
  bind: {
    tag: 'TỌA ĐỘ CHIẾN DỊCH: BIND',
    title: 'BIND — Hoang Mạc & Thức Tỉnh Bóng Tối',
    desc: 'Căn cứ phòng thí nghiệm ngầm chứa 7 quả Spike Radianite cổ xưa. Nơi Omen phục hồi một phần ký ức bị đánh cắp sau thảm họa First Light và bắt đầu cuộc săn lùng Hộp Đen.',
    agent: 'Omen (Controller)',
    status: '100% Hoàn Thành (Tập 1)',
    threat: 'ALPHA RADIANITE',
    color: '#00f0ff'
  },
  haven: {
    tag: 'TỌA ĐỘ CHIẾN DỊCH: HAVEN',
    title: 'HAVEN — Đền Thimphu & Hộp Đen Radar',
    desc: 'Trạm viễn thông radar trên đỉnh tu viện Bhutan. Cypher đã thiết lập camera xuyên tường và bẫy Trapwire để bẻ khóa toàn bộ mật mã Hộp Đen trước khi cơn sóng thần năng lượng 10KM quét qua.',
    agent: 'Cypher (Sentinel)',
    status: '100% Hoàn Thành (Tập 2)',
    threat: 'CODE ENCRYPTED',
    color: '#ff4655'
  },
  tartarus: {
    tag: 'TỌA ĐỘ CHIẾN DỊCH: TARTARUS METRO',
    title: 'TARTARUS — Ga Ngầm Metro 04 & Đoàn Tàu Thiết Giáp',
    desc: 'Ngục tối sâu 80 mét dưới lòng đất. Breach điều khiển đoàn tàu bọc thép đâm thủng vách ngăn Buồng Giam 00, giải cứu Omen & Cypher mang Hộp Đen thoát ly khỏi sự truy kích của quân đoàn Radianite.',
    agent: 'Breach (Initiator) & Liên Quân',
    status: '⚡ Đang Render Đỉnh Điểm (Tập 3)',
    threat: 'MAXIMUM OVERDRIVE',
    color: '#ffbe3b'
  }
};

function selectMapNode(key) {
  const loc = mapLocations[key];
  if (!loc) return;

  const panel = document.getElementById('mapInfoPanel');
  const tag = document.getElementById('mipTag');
  const title = document.getElementById('mipTitle');
  const desc = document.getElementById('mipDesc');
  const agent = document.getElementById('mipAgent');
  const status = document.getElementById('mipStatus');
  const threat = document.getElementById('mipThreat');

  if (tag) tag.textContent = loc.tag;
  if (title) title.textContent = loc.title;
  if (desc) desc.textContent = loc.desc;
  if (agent) agent.textContent = loc.agent;
  if (status) status.textContent = loc.status;
  if (threat) threat.textContent = loc.threat;

  if (panel) {
    panel.style.borderLeftColor = loc.color;
    panel.style.boxShadow = `0 10px 30px ${loc.color}22`;
  }

  playSound('teleport', null);
  showToast(`📍 Đã chuyển vệ tinh radar đến cứ điểm: ${key.toUpperCase()}`);
}

// ============ 10. RADIANITE ENERGY GAUGE ============
let gaugeAnimated = false;
function setupRadianiteGauge() {
  const circle = document.getElementById('gaugeProgressCircle');
  const text = document.getElementById('gaugePercentText');
  const section = document.querySelector('.radianite-gauge-section');
  if (!circle || !section) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !gaugeAnimated) {
        gaugeAnimated = true;
        // Total dasharray = 597 (r=95, 2*PI*95 = 596.9)
        // 89% fill => offset = 597 * (1 - 0.89) = 65.6
        circle.style.strokeDashoffset = '66';

        let count = 0;
        const target = 89;
        const interval = setInterval(() => {
          count += 1;
          if (text) text.textContent = count + '%';
          if (count >= target) clearInterval(interval);
        }, 18);
      }
    });
  }, { threshold: 0.35 });

  observer.observe(section);
}

function boostGauge() {
  const circle = document.getElementById('gaugeProgressCircle');
  const text = document.getElementById('gaugePercentText');
  if (!circle) return;

  circle.style.strokeDashoffset = '0';
  circle.style.stroke = 'var(--color-red)';
  circle.style.filter = 'drop-shadow(0 0 20px var(--color-red))';
  if (text) {
    text.textContent = '100%';
    text.style.color = 'var(--color-red)';
  }

  playSound('operator', null);
  showToast('⚡ CẢNH BÁO: LÕI RADIANITE ĐÃ BỨT PHÁ 100% CÔNG SUẤT!');

  setTimeout(() => {
    circle.style.strokeDashoffset = '66';
    circle.style.stroke = 'var(--color-cyan)';
    circle.style.filter = 'drop-shadow(0 0 12px var(--color-cyan-glow))';
    if (text) {
      text.textContent = '89%';
      text.style.color = '#fff';
    }
  }, 4000);
}

// ============ 8. AGENT STATS BARS ANIMATION ============
function setupDossierStats() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const fills = entry.target.querySelectorAll('.stat-bar-fill');
        fills.forEach((fill) => {
          const val = fill.style.getPropertyValue('--val') || '85%';
          fill.style.width = val;
        });
      }
    });
  }, { threshold: 0.25 });

  document.querySelectorAll('.dossier-card').forEach((card) => observer.observe(card));
}

// ============ 11. ACHIEVEMENT BADGES UNLOCK ANIMATION ============
function setupAchievementBadges() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const badges = entry.target.querySelectorAll('.badge-card');
        badges.forEach((b, idx) => {
          setTimeout(() => {
            b.classList.remove('locked-badge');
            b.classList.add('unlocked-badge');
            const tag = b.querySelector('.badge-lock-tag');
            if (tag) tag.textContent = '✓ UNLOCKED';
          }, idx * 200);
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.25 });

  const badgesSection = document.getElementById('achievements');
  if (badgesSection) observer.observe(badgesSection);
}

// ============ 12. FAQ ACCORDION ============
function toggleFaq(btn) {
  const item = btn.parentElement;
  const wasActive = item.classList.contains('active');

  // Close all other items
  document.querySelectorAll('.faq-item').forEach((el) => el.classList.remove('active'));

  if (!wasActive) {
    item.classList.add('active');
    playSound('spike-beep', null);
  }
}

// ============ 14. ROCKET LAUNCH ============
function launchRocket() {
  const rocketBtn = document.getElementById('rocketBtn');
  if (!rocketBtn) return;

  rocketBtn.classList.add('launching');
  playSound('rocket', null);

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });

  setTimeout(() => {
    rocketBtn.classList.remove('launching');
  }, 1000);
}

// ============ 15. EASTER EGG (RADIANITE OVERLOAD) ============
let logoClickCount = 0;
let logoTimer = null;

function setupEasterEgg() {
  const logo = document.getElementById('navLogo');
  const badge = document.getElementById('easterEggBadge');

  function handleLogoClick(e) {
    e.preventDefault();
    logoClickCount++;

    clearTimeout(logoTimer);
    logoTimer = setTimeout(() => {
      logoClickCount = 0;
    }, 2200);

    if (logoClickCount === 5) {
      triggerOverload();
      logoClickCount = 0;
    } else {
      playSound('spike-beep', null);
      showToast(`⚡ Xung nhịp Radianite: ${logoClickCount}/5 lần click!`);
    }
  }

  if (logo) logo.addEventListener('click', handleLogoClick);
}

function triggerOverload() {
  const modal = document.getElementById('overloadModal');
  if (!modal) return;

  playSound('siren', null);
  document.body.classList.add('screen-shaking');
  modal.classList.add('active');

  setTimeout(() => {
    document.body.classList.remove('screen-shaking');
  }, 1800);
}

function closeOverload() {
  const modal = document.getElementById('overloadModal');
  if (modal) modal.classList.remove('active');
  document.body.classList.remove('screen-shaking');
  showToast('✓ Đã khôi phục trạng thái vận hành ổn định!');
}

// ============ SCROLL REVEAL ANIMATION ============
function setupScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');

        // Stagger reveal-items inside
        const items = entry.target.querySelectorAll('.reveal-item');
        items.forEach((item, i) => {
          setTimeout(() => item.classList.add('visible'), i * 150);
        });
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal-section').forEach((el) => observer.observe(el));
}

// ============ INTERACTIVE CROSSHAIR CANVAS ============
function setupCrosshairCanvas() {
  const canvas = document.getElementById('crosshairCanvas');
  if (!canvas) return;

  const hLine = canvas.querySelector('.ch-h');
  const vLine = canvas.querySelector('.ch-v');
  const dot = canvas.querySelector('.ch-dot');
  const killFeed = document.getElementById('killFeed');

  const killNames = [
    'PhantomXgod',
    'Lam_Senpai420',
    'TuẦnẦnNhh',
    'Cypher_Main99',
    'Jett1TapGG',
    'NhoxTinhdz',
    'AK_FlickKing',
    'Omen_Shadow_x'
  ];
  let killCount = 0;

  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    hLine.style.left = x + 'px';
    hLine.style.top = y + 'px';
    hLine.style.transform = 'translate(-50%, -50%)';

    vLine.style.left = x + 'px';
    vLine.style.top = y + 'px';
    vLine.style.transform = 'translate(-50%, -50%)';

    dot.style.left = x + 'px';
    dot.style.top = y + 'px';
    dot.style.transform = 'translate(-50%, -50%)';
  });

  canvas.addEventListener('click', () => {
    // Flash effect & Sound
    canvas.style.boxShadow = '0 0 35px rgba(255, 70, 85, 0.75), inset 0 0 50px rgba(255, 70, 85, 0.25)';
    setTimeout(() => (canvas.style.boxShadow = ''), 200);

    playSound('headshot', null);

    // Kill feed entry
    const name = killNames[killCount % killNames.length];
    killCount++;
    const entry = document.createElement('div');
    entry.className = 'kill-entry';
    entry.textContent = `VNxLinh 🎯 ⟶ ${name}`;
    killFeed.prepend(entry);

    // Max 4 entries visible
    if (killFeed.children.length > 4) {
      killFeed.removeChild(killFeed.lastChild);
    }

    // Remove after animation
    setTimeout(() => {
      if (entry.parentNode) entry.remove();
    }, 2500);
  });
}

// ============ ANIMATED COUNTERS ============
function setupCounters() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const counters = entry.target.querySelectorAll('.counter-num');
        counters.forEach((counter) => {
          const target = parseInt(counter.getAttribute('data-target'));
          const duration = 2000;
          const startTime = Date.now();

          function animate() {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(eased * target);
            counter.textContent = current;

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              counter.textContent = target;
            }
          }

          animate();
        });

        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  const section = document.querySelector('.stats-counter-section');
  if (section) observer.observe(section);
}

// ============ INIT ALL ON DOM LOAD ============
document.addEventListener('DOMContentLoaded', () => {
  setupScrollProgressBar();
  setupParticleCanvas();
  setupGlitchEffect();
  setupCursorTrail();
  setup3DTilt();
  setupTypewriter();
  setupRadianiteGauge();
  setupDossierStats();
  setupAchievementBadges();
  setupEasterEgg();
  setupScrollReveal();
  setupCrosshairCanvas();
  setupCounters();
});


// ========================================================
// MINI AIM TRAINER & CYPHER INTEL JAVASCRIPT LOGIC
// ========================================================

// 1. AIM TRAINER LOGIC
let aimTrainerActive = false;
let aimScore = 0;
let aimShots = 0;
let aimHits = 0;
let aimTimer = null;
let targetSpawnInterval = null;

function toggleAimTrainer() {
  const canvas = document.getElementById('crosshairCanvas');
  const targetBox = document.getElementById('aimTargetBox');
  const btn = document.getElementById('btnAimTrainer');
  if (!canvas || !targetBox || !btn) return;

  if (aimTrainerActive) {
    stopAimTrainer();
  } else {
    startAimTrainer();
  }
}

function startAimTrainer() {
  aimTrainerActive = true;
  aimScore = 0;
  aimShots = 0;
  aimHits = 0;
  updateScoreBoard();

  const btn = document.getElementById('btnAimTrainer');
  btn.textContent = '⏹️ Dừng Aim Trainer (10s)';
  btn.style.background = 'var(--color-red)';
  btn.style.borderColor = 'var(--color-red)';

  showToast('🎯 Aim Trainer BẮT ĐẦU! Bấm trúng mục tiêu đỏ!');

  spawnAimTarget();
  targetSpawnInterval = setInterval(spawnAimTarget, 1100);

  let timeLeft = 10;
  aimTimer = setInterval(() => {
    timeLeft--;
    if (timeLeft <= 0) {
      stopAimTrainer();
      showToast(`🏆 Hết giờ! Điểm: ${aimScore} | Độ chuẩn xác: ${calculateAccuracy()}%`);
    }
  }, 1000);
}

function stopAimTrainer() {
  aimTrainerActive = false;
  clearInterval(aimTimer);
  clearInterval(targetSpawnInterval);

  const targetBox = document.getElementById('aimTargetBox');
  if (targetBox) targetBox.innerHTML = '';

  const btn = document.getElementById('btnAimTrainer');
  if (btn) {
    btn.textContent = '🎯 Bật Mini Aim Trainer (10s Challenge)';
    btn.style.background = '';
    btn.style.borderColor = '';
  }
}

function spawnAimTarget() {
  const targetBox = document.getElementById('aimTargetBox');
  const canvas = document.getElementById('crosshairCanvas');
  if (!targetBox || !canvas || !aimTrainerActive) return;

  targetBox.innerHTML = ''; // Keep only 1 target active

  const rect = canvas.getBoundingClientRect();
  const maxX = rect.width - 50;
  const maxY = rect.height - 50;
  const randomX = Math.floor(Math.random() * (maxX - 40) + 40);
  const randomY = Math.floor(Math.random() * (maxY - 40) + 40);

  const target = document.createElement('div');
  target.className = 'aim-target';
  target.style.left = randomX + 'px';
  target.style.top = randomY + 'px';

  target.addEventListener('mousedown', (e) => {
    e.stopPropagation();
    aimScore += 100;
    aimHits++;
    aimShots++;
    updateScoreBoard();
    showToast('💥 HEADSHOT! +100');
    target.remove();
    spawnAimTarget();
  });

  targetBox.appendChild(target);
}

function updateScoreBoard() {
  const scoreVal = document.getElementById('aimScoreVal');
  const accVal = document.getElementById('aimAccVal');
  if (scoreVal) scoreVal.textContent = aimScore;
  if (accVal) accVal.textContent = calculateAccuracy() + '%';
}

function calculateAccuracy() {
  if (aimShots === 0) return 100;
  return Math.round((aimHits / aimShots) * 100);
}

// Track canvas shots
document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('crosshairCanvas');
  if (canvas) {
    canvas.addEventListener('mousedown', () => {
      if (aimTrainerActive) {
        aimShots++;
        updateScoreBoard();
      }
    });
  }
});

// 2. CYPHER INTEL RADAR LOGIC
const cypherIntelData = {
  rank: 'MẬT MÃ XẾP HẠNG: Peak Rank Immortal 3 (APAC / Vietnam Server). Tướng tủ leo rank: Omen (Winrate 68%), Cypher (Winrate 64%), Jett One-Tap. Tỉ lệ Headshot trung bình: 32.8%.',
  fb: 'KÊNH FACEBOOK CHÍNH THỨC: Fanpage "VNxLinh VLR" đã được kết nối! Nơi giao lưu đàm đạo, cập nhật hậu trường dựng phim và các thông báo lịch live stream.',
  tap3: 'TIẾN ĐỘ TẬP 3 (TARTARUS): Kịch bản phân cảnh 4K đã đóng gói 100%. Phân cảnh Cảnh 6 (Breach lái tàu bọc thép chấn động đón Omen & Cypher tại buồng giam 00) đang trong khâu kết xuất ARRI 4K cuối cùng.',
  ai: 'TAM GIÁC CÔNG NGHỆ MULTI-AI: Claude (Chuyên trách kiến trúc 137 tiểu sự kiện & logic cốt truyện) ➔ Antigravity (Tổng chỉ huy Agent tự động hóa ngầm) ➔ Gemini (Visual Core render video 4K & Model Sheets) ➔ CapCut (Cắt dựng beat Phonk).'
};

function askCypher(topic) {
  const display = document.getElementById('cypherDisplay');
  if (!display) return;

  const text = cypherIntelData[topic] || 'Dữ liệu không tồn tại hoặc đã bị mã hóa.';
  display.innerHTML = `<span class="intel-prompt">&gt; CYPHER:</span> `;
  
  let idx = 0;
  const speed = 18;
  const timer = setInterval(() => {
    if (idx < text.length) {
      display.innerHTML += text.charAt(idx);
      idx++;
    } else {
      clearInterval(timer);
    }
  }, speed);
}

// 3. SHOP AFFILIATE FILTER
function filterShop(category, btn) {
  document.querySelectorAll('.shop-filter-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  document.querySelectorAll('.aff-card').forEach(card => {
    const match = category === 'all' || card.dataset.cat === category;
    card.classList.toggle('is-hidden', !match);
  });
}
