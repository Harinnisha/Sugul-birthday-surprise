/* =============================================
   BIRTHDAY SURPRISE — JavaScript
   ============================================= */

// ── Default Site Data ─────────────────────────
const defaultSiteData = {
  name: "meri jaan",
  landingSub: "A little surprise wrapped in love 🎁",
  tagline: '"You are the most unplanned, most beautiful thing that ever happened to me 💫"',
  countdownDate: "July 2, 2026",
  songTitle: "Ennavale ❤️",
  footerMsg: "Made with infinite something, just for you 🥰",
  messages: [],
  gifts: []
};

// Password for front gate (change as needed)
const SITE_PASSWORD = '2302';

// ── Load Site Data from localStorage ──────────
let siteData = loadSiteData();

function loadSiteData() {
  const saved = localStorage.getItem('birthdaySiteData');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (parsed.name === "Divas Patel" || parsed.name === "Meri Jaan") {
        parsed.name = defaultSiteData.name;
      }
      return {
        ...JSON.parse(JSON.stringify(defaultSiteData)),
        ...parsed,
        messages: parsed.messages || defaultSiteData.messages,
        gifts: parsed.gifts || defaultSiteData.gifts
      };
    } catch (e) { }
  }
  return JSON.parse(JSON.stringify(defaultSiteData));
}

// ── Apply siteData to DOM ─────────────────────
function applySiteData() {
  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  set('bdayName', siteData.name);
  set('landingSub', siteData.landingSub);
  set('bdayTagline', siteData.tagline);
  set('songTitle', siteData.songTitle);
  set('footerMsg', siteData.footerMsg);
}

// ── Floating Particles ────────────────────────
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  const emojis = ['💖', '✨', '⭐', '💕', '❤️', '💫', '🌟', '💝'];
  for (let i = 0; i < 22; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 20 + 14;
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      width: ${size}px; height: ${size}px;
      font-size: ${size}px;
      animation-duration: ${Math.random() * 14 + 10}s;
      animation-delay: ${Math.random() * -15}s;
      background: transparent;
    `;
    p.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];
    container.appendChild(p);
  }
}

// ── Countdown ─────────────────────────────────
function startCountdown() {
  const el = document.getElementById('countdownDisplay');
  if (!el) return;
  const tick = () => {
    const birthday = new Date(siteData.countdownDate + " 00:00:00").getTime();
    const diff = birthday - new Date().getTime();
    if (diff <= 0) {
      el.textContent = "🎂 It's Your Day! ❤️";
      // Auto transition to question if currently on landing screen
      const currentScreen = document.querySelector('.screen.active');
      if (currentScreen && currentScreen.id === 'landingScreen') {
        setTimeout(() => {
          showScreen('questionScreen');
        }, 1500);
      }
      return;
    }
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    el.textContent = `🎉 ${d}d ${h}h ${m}m ${s}s to go!`;
  };
  tick();
  setInterval(tick, 1000);
}

// ── Screen Navigation ─────────────────────────
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => {
    s.classList.remove('active');
    s.style.display = 'none';
  });
  const screen = document.getElementById(id);
  if (!screen) return;
  screen.style.display = 'flex';
  requestAnimationFrame(() => screen.classList.add('active'));
}

// Check password entered on the password screen
function checkPassword() {
  const input = document.getElementById('entryPassword');
  const err = document.getElementById('passwordError');
  if (!input) return;
  const val = input.value.trim();
  if (val === SITE_PASSWORD) {
    err.textContent = '';
    showScreen('landingScreen');
    // Start countdown only after unlock
    startCountdown();
  } else {
    err.textContent = '❌ Wrong code — try again.';
    input.value = '';
    input.focus();
    const box = input.parentElement;
    if (box) {
      box.classList.add('shake');
      setTimeout(() => box.classList.remove('shake'), 500);
    }
  }
}

let keypadAudioCtx = null;

function playKeySound() {
  try {
    if (!window.AudioContext && !window.webkitAudioContext) return;
    if (!keypadAudioCtx) {
      keypadAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    const now = keypadAudioCtx.currentTime;
    const osc = keypadAudioCtx.createOscillator();
    const gain = keypadAudioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.value = 420;
    osc.connect(gain);
    gain.connect(keypadAudioCtx.destination);
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    osc.start(now);
    osc.stop(now + 0.12);
  } catch (e) {
    // Ignore if audio cannot start
  }
}

function showKeyMagic(btnEl) {
  if (!btnEl) return;
  const sparkle = document.createElement('div');
  sparkle.className = 'magic-sparkle';
  btnEl.appendChild(sparkle);
  sparkle.addEventListener('animationend', () => sparkle.remove());
}

// ── Numeric keypad handlers for password screen ─────────────────
function keypadPress(digit, btnEl) {
  playKeySound();
  if (btnEl) showKeyMagic(btnEl);
  const input = document.getElementById('entryPassword');
  if (!input) return;
  // animate button press if element passed
  if (btnEl) {
    btnEl.classList.add('pressed');
    setTimeout(() => btnEl.classList.remove('pressed'), 120);
  }
  if (input.value.length >= 4) return;
  input.value = (input.value + digit).slice(0, 4);
  input.dispatchEvent(new Event('input', { bubbles: true }));
  // Auto-check when 4 digits entered
  if (input.value.length === 4) {
    setTimeout(checkPassword, 200);
  }
}

function keypadBackspace(btnEl) {
  playKeySound();
  if (btnEl) showKeyMagic(btnEl);
  const input = document.getElementById('entryPassword');
  if (!input) return;
  if (btnEl) {
    btnEl.classList.add('pressed');
    setTimeout(() => btnEl.classList.remove('pressed'), 120);
  }
  input.value = input.value.slice(0, -1);
  input.dispatchEvent(new Event('input', { bubbles: true }));
  input.focus();
}

function keypadClear(btnEl) {
  playKeySound();
  if (btnEl) showKeyMagic(btnEl);
  const input = document.getElementById('entryPassword');
  if (!input) return;
  if (btnEl) {
    btnEl.classList.add('pressed');
    setTimeout(() => btnEl.classList.remove('pressed'), 120);
  }
  input.value = '';
  input.dispatchEvent(new Event('input', { bubbles: true }));
  input.focus();
}

function startSurprise() { showScreen('questionScreen'); }

// ── No Button Dance & Proximity ────────────────
function moveNo() {
  const btn = document.getElementById('noBtn');
  if (!btn) return;
  const maxX = window.innerWidth - 120;
  const maxY = window.innerHeight - 60;
  btn.style.position = 'fixed';
  btn.style.top = Math.min(Math.max(Math.random() * maxY, 20), maxY) + 'px';
  btn.style.left = Math.min(Math.max(Math.random() * maxX, 20), maxX) + 'px';
  btn.style.zIndex = '9999';
}

// Proximity detection for Desktop users
document.addEventListener('mousemove', (e) => {
  const noBtn = document.getElementById('noBtn');
  const questionScreen = document.getElementById('questionScreen');
  if (!noBtn || !questionScreen || !questionScreen.classList.contains('active')) return;
  
  const rect = noBtn.getBoundingClientRect();
  const btnX = rect.left + rect.width / 2;
  const btnY = rect.top + rect.height / 2;
  
  const distX = e.clientX - btnX;
  const distY = e.clientY - btnY;
  const distance = Math.hypot(distX, distY);
  
  if (distance < 95) { // If cursor is closer than 95px, make it run away!
    moveNo();
  }
});

// ── Course Clicked (Of Course) ─────────────────
function courseClicked() {
  // Burst cute hearts
  burstHearts();
  
  // Hide buttons row
  const row = document.getElementById('qBtnsRow');
  if (row) row.style.display = 'none';
  
  // Show glowing Start the Surprise button
  const reveal = document.getElementById('revealSuccess');
  if (reveal) reveal.style.display = 'block';
  
  // Pulse the question emoji / heart
  const heart = document.getElementById('questionHeart');
  if (heart) {
    heart.textContent = '🥰❤️';
    heart.style.animation = 'none';
    void heart.offsetWidth; // Reflow
    heart.style.animation = 'pulse 0.4s ease infinite alternate';
  }
}

// ── Burst Heart Particles Animation ────────────
function burstHearts() {
  const colors = ['#ff6b9d', '#ff4e8a', '#ffb3c1', '#ff8da1', '#ffd700', '#ffffff'];
  const card = document.querySelector('.question-card');
  let cx = window.innerWidth / 2;
  let cy = window.innerHeight / 2;
  if (card) {
    const rect = card.getBoundingClientRect();
    cx = rect.left + rect.width / 2;
    cy = rect.top + rect.height / 2;
  }
  
  for (let i = 0; i < 45; i++) {
    const p = document.createElement('div');
    p.className = 'confetti-piece';
    const size = Math.random() * 20 + 15;
    p.style.cssText = `
      left: ${cx}px;
      top: ${cy}px;
      font-size: ${size}px;
      position: fixed;
      pointer-events: none;
      z-index: 10000;
      color: ${colors[Math.floor(Math.random() * colors.length)]};
    `;
    p.innerHTML = Math.random() > 0.4 ? '❤️' : (Math.random() > 0.5 ? '💖' : '💕');
    
    const angle = Math.random() * Math.PI * 2;
    const velocity = Math.random() * 180 + 80;
    const vx = Math.cos(angle) * velocity;
    const vy = Math.sin(angle) * velocity;
    
    document.body.appendChild(p);
    
    let startTime = null;
    const duration = Math.random() * 1200 + 1000;
    
    function animateHeart(timestamp) {
      if (!startTime) startTime = timestamp;
      const progress = (timestamp - startTime) / duration;
      if (progress < 1) {
        const x = cx + vx * progress;
        const y = cy + vy * progress + 200 * progress * progress; // add gravity curve
        p.style.left = `${x}px`;
        p.style.top = `${y}px`;
        p.style.opacity = 1 - progress;
        p.style.transform = `rotate(${progress * 360}deg) scale(${1.2 - progress})`;
        requestAnimationFrame(animateHeart);
      } else {
        p.remove();
      }
    }
    requestAnimationFrame(animateHeart);
  }
}

// ── Yes Clicked ───────────────────────────────
function yesClicked() {
  showScreen('surpriseScreen');
  buildMessages();
  buildGifts();
  burstConfetti();

  // Show floating music pill
  setTimeout(() => {
    const pill = document.getElementById('musicPill');
    if (pill) pill.classList.add('visible');
  }, 800);

  // Auto-play background music
  setTimeout(() => {
    const audio = document.getElementById('bgMusic');
    const slider = document.getElementById('volumeSlider');
    if (audio) {
      audio.volume = slider ? parseFloat(slider.value) : 0.7;
      audio.play().then(() => {
        const btn = document.getElementById('pillPlayBtn');
        if (btn) btn.textContent = '⏸';
      }).catch(() => { });
    }
  }, 1000);
}

// ── Build Message Cards ───────────────────────
function buildMessages() {
  const grid = document.getElementById('messagesGrid');
  if (!grid) return;
  grid.innerHTML = '';
  siteData.messages.forEach((m, i) => {
    const card = document.createElement('div');
    card.className = 'msg-card';
    card.style.animationDelay = (i * 0.12) + 's';
    card.innerHTML = `
      <span class="msg-icon">${m.icon}</span>
      <div class="msg-title">${m.title}</div>
      <p class="msg-text">${m.text}</p>
    `;
    grid.appendChild(card);
  });
}

// ── Build Gift Boxes (dynamic) ────────────────
function buildGifts() {
  const row = document.getElementById('giftsRow');
  if (!row) return;
  row.innerHTML = '';
  siteData.gifts.forEach((g, i) => {
    const num = i + 1;
    const box = document.createElement('div');
    box.className = 'gift-box';
    box.id = `gift${num}`;
    box.innerHTML = `
      <div class="gift-lid">🎁</div>
      <div class="gift-reveal hidden" id="giftMsg${num}">
        <div class="gift-icon">${g.icon}</div>
        <p>${g.text}</p>
      </div>
    `;
    box.onclick = function () { openGift(num, this); };
    row.appendChild(box);
  });
}

// ── Gift Boxes ────────────────────────────────
function openGift(num, el) {
  const msg = document.getElementById(`giftMsg${num}`);
  const lid = el.querySelector('.gift-lid');
  if (msg.classList.contains('hidden')) {
    msg.classList.remove('hidden');
    lid.style.display = 'none';
    el.style.border = '1px solid rgba(255,215,0,0.4)';
    el.style.boxShadow = '0 0 30px rgba(255,215,0,0.2)';
    miniConfetti(el);
  } else {
    msg.classList.add('hidden');
    lid.style.display = '';
    el.style.border = '';
    el.style.boxShadow = '';
  }
}

function miniConfetti(target) {
  const rect = target.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top;
  const colors = ['#ffd700', '#ff6b9d', '#c44dff', '#7c3aed', '#ff4e8a', '#fff'];
  for (let i = 0; i < 18; i++) {
    const p = document.createElement('div');
    p.className = 'confetti-piece';
    p.style.cssText = `
      left: ${cx + (Math.random() - 0.5) * 80}px;
      top: ${cy}px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      width: ${Math.random() * 8 + 5}px;
      height: ${Math.random() * 8 + 5}px;
      animation-duration: ${Math.random() * 1.5 + 1}s;
    `;
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 2500);
  }
}

// ── Full Confetti Burst ───────────────────────
function burstConfetti() {
  const colors = ['#ffd700', '#ff6b9d', '#c44dff', '#ff4e8a', '#7c3aed', '#ffffff', '#ff758c'];
  for (let i = 0; i < 90; i++) {
    setTimeout(() => {
      const p = document.createElement('div');
      p.className = 'confetti-piece';
      p.style.cssText = `
        left: ${Math.random() * 100}vw; top: -10px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        width: ${Math.random() * 10 + 6}px; height: ${Math.random() * 10 + 6}px;
        border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
        animation-duration: ${Math.random() * 2.5 + 1.5}s;
        animation-delay: ${Math.random() * 0.5}s;
      `;
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 4000);
    }, i * 20);
  }
}

// ── Slide Navigation ────────────────────────────────
let currentSlide = 0;
const slideIds = ['slideGreeting', 'slideMap', 'slideLetter'];

function goToSlide(index) {
  if (index < 0 || index >= slideIds.length) return;
  currentSlide = index;
  document.querySelectorAll('.surprise-slide').forEach(s => s.classList.remove('active'));
  const slide = document.getElementById(slideIds[index]);
  if (slide) {
    slide.classList.remove('active');
    void slide.offsetWidth;
    slide.classList.add('active');
  }
  document.querySelectorAll('.progress-dot').forEach((d, i) => {
    d.classList.toggle('active', i === index);
  });
  // If we navigate to the letter slide, trigger letter animation
  if (index === 2) {
    animateLetterIn();
  }
}

function nextSlide() { goToSlide(currentSlide + 1); }
function prevSlide() { goToSlide(currentSlide - 1); }

// ── Letter Animation ───────────────────────────────
let letterAnimated = false;
function animateLetterIn() {
  if (letterAnimated) return;
  letterAnimated = true;
  const paper = document.getElementById('letterPaper');
  const body = document.getElementById('letterBody');
  const forever = document.getElementById('foreverSection');
  if (paper) paper.classList.add('visible');
  if (body) {
    const paragraphs = body.querySelectorAll('p');
    paragraphs.forEach((p, i) => {
      p.style.opacity = '0';
      p.style.transform = 'translateY(15px)';
      setTimeout(() => {
        p.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        p.style.opacity = '1';
        p.style.transform = 'translateY(0)';
      }, 600 + i * 700);
    });
    // Show forever section after all paragraphs
    if (forever) {
      setTimeout(() => {
        forever.classList.add('visible');
      }, 600 + paragraphs.length * 700 + 500);
    }
  }
}

// ── Audio Player ──────────────────────────────
let audio;

function initAudio() {
  audio = document.getElementById('bgMusic');
  audio.addEventListener('ended', () => {
    const btn = document.getElementById('pillPlayBtn');
    if (btn) btn.textContent = '▶';
  });
}

function togglePlay() {
  if (!audio) initAudio();
  if (!audio) return;
  if (audio.paused) {
    audio.play().then(() => {
      const btn = document.getElementById('pillPlayBtn');
      if (btn) btn.textContent = '⏸';
    }).catch(() => {});
  } else {
    audio.pause();
    const btn = document.getElementById('pillPlayBtn');
    if (btn) btn.textContent = '▶';
  }
}

function changeVolume(val) { if (audio) audio.volume = parseFloat(val); }
function rewindAudio() { if (audio) audio.currentTime = Math.max(0, audio.currentTime - 10); }
function forwardAudio() { if (audio) audio.currentTime = Math.min(audio.duration || 0, audio.currentTime + 10); }

function formatTime(sec) {
  if (isNaN(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

// ══════════════════════════════════════════════
//   ADMIN PANEL
// ══════════════════════════════════════════════

const ADMIN_KEY = '25032007';

// ══════════════════════════════════════════════
//   COLOUR THEMES
// ══════════════════════════════════════════════

const themes = [
  { id: 'romantic-pink-gold', name: 'Romantic Pink & Gold', emoji: '💖', swatch: ['#ff6b9d','#dfba6b'], bg: 'linear-gradient(135deg, #fff0f3 0%, #ffe3e8 45%, #fff9e6 75%, #ffe6f0 100%)', vars: { '--pink':'#ff6b9d','--rose':'#ff4e8a','--purple':'#f4d35e','--violet':'#dfba6b','--gold':'#d4af37','--cream':'#fff0f3','--dark':'#4a1c28','--glass-bg':'rgba(255,255,255,0.7)','--glass-border':'rgba(255,255,255,0.85)','--text-color':'#4a1c28','--sub-text-color':'rgba(74,28,40,0.75)' } },
  { id: 'purple-dream',    name: 'Purple Dream',    emoji: '💜', swatch: ['#ff6b9d','#c44dff'], bg: 'linear-gradient(135deg,#1a0a2e 0%,#2d1b5e 35%,#4a1942 65%,#1a0a2e 100%)', vars: { '--pink':'#ff6b9d','--rose':'#ff4e8a','--purple':'#c44dff','--violet':'#7c3aed','--gold':'#ffd700' } },
  { id: 'ocean-blue',      name: 'Ocean Blue',      emoji: '🌊', swatch: ['#00cfff','#0066ff'], bg: 'linear-gradient(135deg,#001830 0%,#002f5c 35%,#001540 65%,#001830 100%)', vars: { '--pink':'#00cfff','--rose':'#009fcc','--purple':'#0066ff','--violet':'#0044bb','--gold':'#00ffe0' } },
  { id: 'sunset-orange',   name: 'Sunset Orange',   emoji: '🌅', swatch: ['#ff7043','#ff9800'], bg: 'linear-gradient(135deg,#1a0800 0%,#3d1200 35%,#5c1500 65%,#1a0800 100%)', vars: { '--pink':'#ff7043','--rose':'#ff5722','--purple':'#ff9800','--violet':'#e65100','--gold':'#ffcc02' } },
  { id: 'rose-gold',       name: 'Rose Gold',       emoji: '🌹', swatch: ['#f48fb1','#e91e63'], bg: 'linear-gradient(135deg,#1a0510 0%,#3d0f25 35%,#2a0a1e 65%,#1a0510 100%)', vars: { '--pink':'#f48fb1','--rose':'#e91e63','--purple':'#ce93d8','--violet':'#9c27b0','--gold':'#ffd700' } },
  { id: 'emerald',         name: 'Emerald Green',   emoji: '💚', swatch: ['#00e676','#00bcd4'], bg: 'linear-gradient(135deg,#001a0f 0%,#003320 35%,#001f1a 65%,#001a0f 100%)', vars: { '--pink':'#00e676','--rose':'#00c853','--purple':'#00bcd4','--violet':'#00897b','--gold':'#ffd700' } },
  { id: 'midnight-galaxy', name: 'Midnight Galaxy', emoji: '🌌', swatch: ['#7b61ff','#aa00ff'], bg: 'linear-gradient(135deg,#050010 0%,#0d0028 35%,#120020 65%,#050010 100%)', vars: { '--pink':'#7b61ff','--rose':'#5c35ff','--purple':'#aa00ff','--violet':'#6200ea','--gold':'#e040fb' } },
  { id: 'cherry-blossom',  name: 'Cherry Blossom',  emoji: '🌸', swatch: ['#ff80ab','#ff4081'], bg: 'linear-gradient(135deg,#1a0010 0%,#3d0030 35%,#2a0020 65%,#1a0010 100%)', vars: { '--pink':'#ff80ab','--rose':'#ff4081','--purple':'#f48fb1','--violet':'#c2185b','--gold':'#ffe0b2' } },
  { id: 'golden-hour',     name: 'Golden Hour',     emoji: '✨', swatch: ['#ffd700','#ff8f00'], bg: 'linear-gradient(135deg,#1a0f00 0%,#3d2000 35%,#2a1500 65%,#1a0f00 100%)', vars: { '--pink':'#ffd700','--rose':'#ffab00','--purple':'#ff8f00','--violet':'#ff6f00','--gold':'#fff176' } },
  { id: 'lavender',        name: 'Lavender',        emoji: '🪻', swatch: ['#ce93d8','#e040fb'], bg: 'linear-gradient(135deg,#0f0020 0%,#1e0040 35%,#150030 65%,#0f0020 100%)', vars: { '--pink':'#ce93d8','--rose':'#ab47bc','--purple':'#e040fb','--violet':'#8e24aa','--gold':'#f3e5f5' } },
  { id: 'coral-reef',      name: 'Coral Reef',      emoji: '🪸', swatch: ['#ff6e6e','#ffa502'], bg: 'linear-gradient(135deg,#1a0505 0%,#3d1010 35%,#2a0808 65%,#1a0505 100%)', vars: { '--pink':'#ff6e6e','--rose':'#ff4757','--purple':'#ff6b9d','--violet':'#ff3d71','--gold':'#ffa502' } },
  { id: 'neon-cyber',      name: 'Neon Cyber',      emoji: '🤖', swatch: ['#00ff88','#00ffff'], bg: 'linear-gradient(135deg,#000a05 0%,#001a10 35%,#00100a 65%,#000a05 100%)', vars: { '--pink':'#00ff88','--rose':'#00dd66','--purple':'#00ffff','--violet':'#0088ff','--gold':'#ffff00' } },
  { id: 'royal-blue',      name: 'Royal Blue',      emoji: '💙', swatch: ['#448aff','#651fff'], bg: 'linear-gradient(135deg,#00051a 0%,#000d38 35%,#000828 65%,#00051a 100%)', vars: { '--pink':'#448aff','--rose':'#2962ff','--purple':'#651fff','--violet':'#304ffe','--gold':'#69b3ff' } }
];

let currentThemeId = localStorage.getItem('birthdayTheme') || 'romantic-pink-gold';

function applyTheme(themeId) {
  const theme = themes.find(t => t.id === themeId) || themes[0];
  currentThemeId = theme.id;
  const root = document.documentElement;
  // Reset standard variables to their defaults before applying theme vars
  root.style.setProperty('--text-color', '#ffffff');
  root.style.setProperty('--sub-text-color', 'rgba(255,255,255,0.75)');
  root.style.setProperty('--glass-bg', 'rgba(255,255,255,0.08)');
  root.style.setProperty('--glass-border', 'rgba(255,255,255,0.18)');
  
  Object.entries(theme.vars).forEach(([k, v]) => root.style.setProperty(k, v));
  document.body.style.backgroundImage = theme.bg;
  localStorage.setItem('birthdayTheme', themeId);
  // Update active swatch in admin if open
  document.querySelectorAll('.theme-swatch').forEach(s => {
    s.classList.toggle('active', s.dataset.themeId === themeId);
  });
}

function loadSavedTheme() {
  applyTheme(currentThemeId);
}

function renderThemeGrid() {
  const grid = document.getElementById('themeGrid');
  if (!grid) return;
  grid.innerHTML = '';
  themes.forEach(t => {
    const btn = document.createElement('button');
    btn.className = 'theme-swatch' + (t.id === currentThemeId ? ' active' : '');
    btn.dataset.themeId = t.id;
    btn.title = t.name;
    btn.innerHTML = `
      <span class="theme-swatch-preview" style="background:linear-gradient(135deg,${t.swatch[0]},${t.swatch[1]})"></span>
      <span class="theme-swatch-emoji">${t.emoji}</span>
      <span class="theme-swatch-name">${t.name}</span>
    `;
    btn.onclick = () => applyTheme(t.id);
    grid.appendChild(btn);
  });
}

// ══════════════════════════════════════════════
//   SONG UPLOAD
// ══════════════════════════════════════════════

function loadSavedSong() {
  const saved = localStorage.getItem('birthdaySongData');
  if (saved) {
    const a = document.getElementById('bgMusic');
    if (a) { a.src = saved; a.load(); }
  }
}

function handleSongUpload(file) {
  if (!file) return;
  if (!file.type.startsWith('audio/')) {
    alert('Please select an audio/MP3 file.');
    return;
  }
  const statusEl = document.getElementById('songUploadStatus');
  const removeBtn = document.getElementById('songRemoveBtn');
  statusEl.textContent = '⏳ Loading...';

  const reader = new FileReader();
  reader.onload = function (e) {
    const dataUrl = e.target.result;
    // Update audio player immediately
    const audioEl = document.getElementById('bgMusic');
    audioEl.src = dataUrl;
    audioEl.load();
    // Try to persist in localStorage
    try {
      localStorage.setItem('birthdaySongData', dataUrl);
      statusEl.textContent = '✅ ' + file.name;
    } catch (err) {
      statusEl.textContent = '🎵 ' + file.name + " (session only — file too large to save)";
    }
    if (removeBtn) removeBtn.style.display = 'inline-flex';
  };
  reader.onerror = () => { statusEl.textContent = '❌ Upload failed. Try again.'; };
  reader.readAsDataURL(file);
}

function removeSong() {
  localStorage.removeItem('birthdaySongData');
  const audioEl = document.getElementById('bgMusic');
  audioEl.src = 'song.mp3';
  audioEl.load();
  document.getElementById('songUploadStatus').textContent = 'Click to upload MP3 file';
  const removeBtn = document.getElementById('songRemoveBtn');
  if (removeBtn) removeBtn.style.display = 'none';
  document.getElementById('a-song-file').value = '';
}

// ── Secret Trigger: Click 🎂 cake 5 times ─────
let cakeClicks = 0;
let cakeTimer = null;

function handleCakeClick() {
  cakeClicks++;
  clearTimeout(cakeTimer);
  if (cakeClicks >= 5) {
    cakeClicks = 0;
    showKeyPrompt(); // Show password prompt first
  } else {
    cakeTimer = setTimeout(() => { cakeClicks = 0; }, 3000);
  }
}

// ── Key Prompt ────────────────────────────────
function showKeyPrompt() {
  const overlay = document.getElementById('keyPromptOverlay');
  overlay.classList.add('visible');
  document.getElementById('keyInput').value = '';
  document.getElementById('keyError').textContent = '';
  setTimeout(() => document.getElementById('keyInput').focus(), 300);
}

function closeKeyPrompt() {
  document.getElementById('keyPromptOverlay').classList.remove('visible');
  document.getElementById('keyInput').value = '';
  document.getElementById('keyError').textContent = '';
}

function clearKeyError() {
  document.getElementById('keyError').textContent = '';
}

function checkKey() {
  const input = document.getElementById('keyInput').value.trim();
  if (input === ADMIN_KEY) {
    closeKeyPrompt();
    openAdmin();
  } else {
    const errorEl = document.getElementById('keyError');
    errorEl.textContent = '❌ Wrong key! Try again.';
    const box = document.getElementById('keyBox');
    box.classList.add('shake');
    setTimeout(() => box.classList.remove('shake'), 500);
    document.getElementById('keyInput').value = '';
    document.getElementById('keyInput').focus();
  }
}

// ── Open / Close Admin ────────────────────────
function openAdmin() {
  document.getElementById('adminOverlay').classList.add('visible');
  populateAdminFields();
  switchTab(document.getElementById('tab-btn-general'), 'general');
}

function closeAdmin() {
  document.getElementById('adminOverlay').classList.remove('visible');
  document.getElementById('adminSaveMsg').classList.remove('show');
}

// ── Tab Switch ────────────────────────────────
function switchTab(btn, tabId) {
  document.querySelectorAll('.atab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.atab-content').forEach(c => c.classList.remove('active'));
  if (btn) btn.classList.add('active');
  const tab = document.getElementById(`atab-${tabId}`);
  if (tab) tab.classList.add('active');
}

// ── Populate Admin Form ───────────────────────
function populateAdminFields() {
  document.getElementById('a-name').value = siteData.name;
  document.getElementById('a-landing-sub').value = siteData.landingSub;
  document.getElementById('a-tagline').value = siteData.tagline;
  document.getElementById('a-date').value = siteData.countdownDate;
  document.getElementById('a-song-title').value = siteData.songTitle;
  document.getElementById('a-footer-msg').value = siteData.footerMsg;

  // Song upload status
  const hasSavedSong = !!localStorage.getItem('birthdaySongData');
  const statusEl = document.getElementById('songUploadStatus');
  const removeBtn = document.getElementById('songRemoveBtn');
  if (statusEl) statusEl.textContent = hasSavedSong ? '✅ Custom song loaded' : 'Click to upload MP3 file';
  if (removeBtn) removeBtn.style.display = hasSavedSong ? 'inline-flex' : 'none';

  // Render theme grid
  renderThemeGrid();

  // Messages
  const msgList = document.getElementById('admin-messages-list');
  msgList.innerHTML = '';
  siteData.messages.forEach((m, i) => {
    msgList.innerHTML += `
      <div class="admin-msg-block">
        <div class="admin-msg-header">💌 Message ${i + 1}</div>
        <div class="admin-field-row">
          <div class="admin-field half">
            <label>Icon</label>
            <input type="text" id="a-msg-icon-${i}" value="${m.icon}" maxlength="5">
          </div>
          <div class="admin-field half">
            <label>Title</label>
            <input type="text" id="a-msg-title-${i}" value="${escHtml(m.title)}">
          </div>
        </div>
        <div class="admin-field">
          <label>Message Text</label>
          <textarea id="a-msg-text-${i}" rows="3">${escHtml(m.text)}</textarea>
        </div>
      </div>
    `;
  });

  // Gifts
  const giftList = document.getElementById('admin-gifts-list');
  giftList.innerHTML = '';
  siteData.gifts.forEach((g, i) => {
    giftList.innerHTML += `
      <div class="admin-msg-block">
        <div class="admin-msg-header">🎁 Gift Box ${i + 1}</div>
        <div class="admin-field">
          <label>Gift Icon (emoji)</label>
          <input type="text" id="a-gift-icon-${i}" value="${g.icon}" maxlength="5">
        </div>
        <div class="admin-field">
          <label>Gift Message</label>
          <textarea id="a-gift-text-${i}" rows="3">${escHtml(g.text)}</textarea>
        </div>
      </div>
    `;
  });
}

function escHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// ── Save Admin Data ───────────────────────────
function saveAdminData() {
  const val = (id, fallback) => document.getElementById(id)?.value.trim() || fallback;

  siteData.name = val('a-name', defaultSiteData.name);
  siteData.landingSub = val('a-landing-sub', defaultSiteData.landingSub);
  siteData.tagline = val('a-tagline', defaultSiteData.tagline);
  siteData.countdownDate = val('a-date', defaultSiteData.countdownDate);
  siteData.songTitle = val('a-song-title', defaultSiteData.songTitle);
  siteData.footerMsg = val('a-footer-msg', defaultSiteData.footerMsg);

  siteData.messages = siteData.messages.map((m, i) => ({
    icon: document.getElementById(`a-msg-icon-${i}`)?.value || m.icon,
    title: document.getElementById(`a-msg-title-${i}`)?.value || m.title,
    text: document.getElementById(`a-msg-text-${i}`)?.value || m.text,
  }));

  siteData.gifts = siteData.gifts.map((g, i) => ({
    icon: document.getElementById(`a-gift-icon-${i}`)?.value || g.icon,
    text: document.getElementById(`a-gift-text-${i}`)?.value || g.text,
  }));

  localStorage.setItem('birthdaySiteData', JSON.stringify(siteData));
  applySiteData();

  if (document.getElementById('surpriseScreen').classList.contains('active')) {
    buildMessages();
    buildGifts();
  }

  const msg = document.getElementById('adminSaveMsg');
  msg.textContent = '✅ Saved! Page updated.';
  msg.classList.add('show');
  setTimeout(() => msg.classList.remove('show'), 3000);
}

// ── Reset to Defaults ─────────────────────────
function resetAdminData() {
  if (!confirm('Reset all content to default? This cannot be undone.')) return;
  localStorage.removeItem('birthdaySiteData');
  siteData = JSON.parse(JSON.stringify(defaultSiteData));
  applySiteData();
  populateAdminFields();
  if (document.getElementById('surpriseScreen').classList.contains('active')) {
    buildMessages();
    buildGifts();
  }
  const msg = document.getElementById('adminSaveMsg');
  msg.textContent = '🔄 Reset to default!';
  msg.classList.add('show');
  setTimeout(() => msg.classList.remove('show'), 3000);
}

// ── Init ──────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => {
  createParticles();
  initAudio();
  loadSavedTheme();   // Apply saved colour theme
  loadSavedSong();    // Apply saved song if any
  applySiteData();
  // Show password gate first; countdown will start after correct code
  showScreen('passwordScreen');

  // Make entry behave like a 4-digit keypad input and auto-submit
  const entry = document.getElementById('entryPassword');
  if (entry) {
    entry.addEventListener('input', (e) => {
      const el = e.target;
      // allow only digits & max 4
      el.value = el.value.replace(/[^0-9]/g, '').slice(0, 4);
      if (el.value.length === 4) setTimeout(checkPassword, 200);
    });
  }

  // Secret cake trigger
  const cake = document.getElementById('cakeEmoji');
  if (cake) cake.addEventListener('click', handleCakeClick);

  // Close admin when clicking outside panel
  const adminOverlay = document.getElementById('adminOverlay');
  if (adminOverlay) {
    adminOverlay.addEventListener('click', function (e) {
      if (e.target === this) closeAdmin();
    });
  }

  // ESC key closes admin
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAdmin();
  });
});