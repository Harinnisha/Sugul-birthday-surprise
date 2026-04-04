/* =============================================
   BIRTHDAY SURPRISE — JavaScript
   ============================================= */

// ── Default Site Data ─────────────────────────
const defaultSiteData = {
  name: "Divas Patel",
  landingSub: "A little surprise wrapped in love 🎁",
  tagline: '"You are the most unplanned, most beautiful thing that ever happened to me 💫"',
  countdownDate: "April 1, 2026",
  songTitle: "Birthday Song 🎶",
  footerMsg: "Made with infinite something, just for you 🥰",
  messages: [
    {
      icon: "💗",
      title: "My Favorite Story",
      text: "Waiting to see you has become something I actually enjoy. It's not about anything special, just the comfort of knowing I'll get to meet you. Somehow even the waiting feels calm and nice, and that itself makes the moment better.."
    },
    {
      icon: "☕",
      title: "Mornings Feel Different",
      text: "I don't know when it started, but mornings feel better these days. Maybe it's your good morning texts or the random reels you share. It's just a small thing, but it somehow makes the day start on a good note.."
    },
    {
      icon: "🎵",
      title: "Our Own Frequency",
      text: "We have a rhythm all our own — like a song only we can hear, playing softly in the background of every memory we've made together."
    },
    {
      icon: "🌊",
      title: "Depth I Didn't Know",
      text: "You are different in a way I can't really explain. It's the kind of comfort I've never felt before, and that's what makes it special."
    },
    {
      icon: "🕯️",
      title: "In The Quiet Moments",
      text: "You, even from a distance, feel close in a way that's hard to explain. We haven't met, but it doesn't feel empty. Maybe one day we'll explore the world together. I just hope you stay with me through."
    },
    {
      icon: "🧳",
      title: "Explore with meeee",
      text: "After job confirm, no excuses 😏 Pondy la start pannuvom… Switzerland la finish pannuvom. Unaku okay na, polam!."
    }
  ],
  gifts: [
    {
      icon: "🤗",
      text: "A thousand hugs from me, even from miles away. I wish I could be there to celebrate every second of your special day!"
    },
    {
      icon: "💌",
      text: "You are my favorite person in the entire universe. Every day feels brighter just knowing you exist in it."
    },
    {
      icon: "🌟",
      text: "All the very best! Your hard work will definitely pay off. Eager to see you achieve great heights."
    }
  ]
};

// ── Load Site Data from localStorage ──────────
let siteData = loadSiteData();

function loadSiteData() {
  const saved = localStorage.getItem('birthdaySiteData');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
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
  const emojis = ['🌸', '✨', '⭐', '🎈', '💫', '🎊', '💕', '🌟'];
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
  const tick = () => {
    const birthday = new Date(siteData.countdownDate + " 00:00:00").getTime();
    const diff = birthday - new Date().getTime();
    if (diff <= 0) { el.textContent = "🎂 It's Their Day! Celebrate!"; return; }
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
  screen.style.display = 'flex';
  requestAnimationFrame(() => screen.classList.add('active'));
}

function startSurprise() { showScreen('questionScreen'); }

// ── No Button Dance ───────────────────────────
function moveNo() {
  const btn = document.getElementById('noBtn');
  const maxX = window.innerWidth - 120;
  const maxY = window.innerHeight - 60;
  btn.style.position = 'fixed';
  btn.style.transition = 'top 0.25s, left 0.25s';
  btn.style.top = Math.min(Math.max(Math.random() * maxY, 20), maxY) + 'px';
  btn.style.left = Math.min(Math.max(Math.random() * maxX, 20), maxX) + 'px';
  btn.style.zIndex = '9999';
}

// ── Yes Clicked ───────────────────────────────
function yesClicked() {
  showScreen('surpriseScreen');
  buildMessages();
  buildGifts();
  burstConfetti();
  setTimeout(() => {
    const audio = document.getElementById('bgMusic');
    audio.volume = parseFloat(document.getElementById('volumeSlider').value);
    audio.play().then(() => {
      document.getElementById('playPauseBtn').textContent = '⏸';
      document.getElementById('vinylDisc').classList.add('spinning');
    }).catch(() => { });
  }, 600);
}

// ── Build Message Cards ───────────────────────
function buildMessages() {
  const grid = document.getElementById('messagesGrid');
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

// ── Audio Player ──────────────────────────────
let audio;

function initAudio() {
  audio = document.getElementById('bgMusic');
  audio.addEventListener('timeupdate', () => {
    if (!audio.duration) return;
    const pct = (audio.currentTime / audio.duration) * 100;
    document.getElementById('progressFill').style.width = pct + '%';
    document.getElementById('currentTime').textContent = formatTime(audio.currentTime);
  });
  audio.addEventListener('loadedmetadata', () => {
    document.getElementById('totalTime').textContent = formatTime(audio.duration);
  });
  audio.addEventListener('ended', () => {
    document.getElementById('playPauseBtn').textContent = '▶';
    document.getElementById('vinylDisc').classList.remove('spinning');
  });
}

function togglePlay() {
  if (!audio) return;
  if (audio.paused) {
    audio.play();
    document.getElementById('playPauseBtn').textContent = '⏸';
    document.getElementById('vinylDisc').classList.add('spinning');
  } else {
    audio.pause();
    document.getElementById('playPauseBtn').textContent = '▶';
    document.getElementById('vinylDisc').classList.remove('spinning');
  }
}

function rewindAudio() { if (audio) audio.currentTime = Math.max(0, audio.currentTime - 10); }
function forwardAudio() { if (audio) audio.currentTime = Math.min(audio.duration || 0, audio.currentTime + 10); }
function changeVolume(val) { if (audio) audio.volume = parseFloat(val); }

function seekAudio(e) {
  if (!audio || !audio.duration) return;
  const bar = document.getElementById('progressBar');
  const rect = bar.getBoundingClientRect();
  const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  audio.currentTime = pct * audio.duration;
}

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

let currentThemeId = localStorage.getItem('birthdayTheme') || 'purple-dream';

function applyTheme(themeId) {
  const theme = themes.find(t => t.id === themeId) || themes[0];
  currentThemeId = theme.id;
  const root = document.documentElement;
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
  startCountdown();
  initAudio();
  loadSavedTheme();   // Apply saved colour theme
  loadSavedSong();    // Apply saved song if any
  applySiteData();
  showScreen('landingScreen');

  // Secret cake trigger
  const cake = document.getElementById('cakeEmoji');
  if (cake) cake.addEventListener('click', handleCakeClick);

  // Close admin when clicking outside panel
  document.getElementById('adminOverlay').addEventListener('click', function (e) {
    if (e.target === this) closeAdmin();
  });

  // ESC key closes admin
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAdmin();
  });
});