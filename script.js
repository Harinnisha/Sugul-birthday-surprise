/* =============================================
   BIRTHDAY SURPRISE — JavaScript
   ============================================= */

// ── Unique Heartfelt Messages ─────────────────
const messages = [
  {
    icon: "💗",
    title: "My Favorite Story",
    text: "Waiting to see you has become something I actually enjoy. It’s not about anything special, just the comfort of knowing I’ll get to meet you. Somehow even the waiting feels calm and nice, and that itself makes the moment better.."
  },
  {
    icon: "☕",
    title: "Mornings Feel Different",
    text: "I don’t know when it started, but mornings feel better these days. Maybe it’s your good morning texts or the random reels you share. It’s just a small thing, but it somehow makes the day start on a good note.."
  },
  {
    icon: "🎵",
    title: "Our Own Frequency",
    text: "We have a rhythm all our own — like a song only we can hear, playing softly in the background of every memory we've made together."
  },
  {
    icon: "🌊",
    title: "Depth I Didn't Know",
    text: "You are different in a way I can’t really explain. It’s the kind of comfort I’ve never felt before, and that’s what makes it special."
  },
  {
    icon: "🕯️",
    title: "In The Quiet Moments",
    text: "You, even from a distance, feel close in a way that’s hard to explain. We haven’t met, but it doesn’t feel empty. Maybe one day we’ll explore the world together. I just hope you stay with me through."
  },
  {
    icon: "🧳",
    title: "Explore with meeee",
    text: "After job confirm, no excuses 😏Pondy la start pannuvom… Switzerland la finish pannuvom Unaku okay na, polam!."
  }
];

// ── Floating Particle Background ──────────────
function createParticles() {
  const container = document.getElementById('particles');
  const emojis = ['🌸', '✨', '⭐', '🎈', '💫', '🎊', '💕', '🌟'];
  for (let i = 0; i < 22; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 20 + 14;
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      width: ${size}px;
      height: ${size}px;
      font-size: ${size}px;
      animation-duration: ${Math.random() * 14 + 10}s;
      animation-delay: ${Math.random() * -15}s;
      background: transparent;
    `;
    p.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];
    container.appendChild(p);
  }
}

// ── Countdown to April 1, 2026 ────────────────
function startCountdown() {
  const birthday = new Date("April 1, 2026 00:00:00").getTime();
  const el = document.getElementById('countdownDisplay');

  const tick = () => {
    const now = new Date().getTime();
    const diff = birthday - now;

    if (diff <= 0) {
      el.textContent = "🎂 It's His Day! Celebrate!";
      return;
    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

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

// ── Start Surprise ────────────────────────────
function startSurprise() {
  showScreen('questionScreen');
}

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
  burstConfetti();

  // Auto-play music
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
  messages.forEach((m, i) => {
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
        left: ${Math.random() * 100}vw;
        top: -10px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        width: ${Math.random() * 10 + 6}px;
        height: ${Math.random() * 10 + 6}px;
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

function rewindAudio() {
  if (audio) audio.currentTime = Math.max(0, audio.currentTime - 10);
}

function forwardAudio() {
  if (audio) audio.currentTime = Math.min(audio.duration || 0, audio.currentTime + 10);
}

function changeVolume(val) {
  if (audio) audio.volume = parseFloat(val);
}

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

// ── Init ──────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => {
  createParticles();
  startCountdown();
  initAudio();
  // Show landing first
  showScreen('landingScreen');
});