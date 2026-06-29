/* ================================================================
   PREMIUM BIRTHDAY WEBSITE - JAVASCRIPT
   A Luxury Digital Love Letter Experience
   ================================================================ */

// ---- CONFIGURATION ----
const CONFIG = {
  PASSWORD: 'iloveyou',
  BIRTHDAY_DATE: 'July 2, 2026',
  MUSIC_FILE: 'music/ennavale-adi-ennavale.mp3',
  MUSIC_VOLUME: 0.3,
  MUSIC_FADE_DURATION: 3000, // 3 seconds for fade in/out
};

// ---- GLOBAL STATE ----
let state = {
  currentPage: 1,
  totalPages: 5,
  musicPlaying: false,
  musicVolume: CONFIG.MUSIC_VOLUME,
  giftsOpened: 0,
};

// ---- DOM ELEMENTS ----
const loadingScreen = document.getElementById('loadingScreen');
const mainContainer = document.getElementById('mainContainer');
const passwordInput = document.getElementById('passwordInput');
const unlockBtn = document.getElementById('unlockBtn');
const passwordError = document.getElementById('passwordError');
const bgMusic = document.getElementById('bgMusic');
const musicControl = document.getElementById('musicControl');
const musicPrompt = document.getElementById('musicPrompt');
const fireworksCanvas = document.getElementById('fireworksCanvas');
const noBtn = document.querySelector('.btn-no');

// ---- INITIALIZATION ----
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    loadingScreen.style.display = 'none';
    mainContainer.style.display = 'block';
    createPageDots();
    // Show page 1 first
    goToPage(1);
    initializeEventListeners();
    createParticles();
    createStars();
    initFireworks();
  }, 2400);
});

function createPageDots() {
  const dotsContainer = document.getElementById('pageDots');
  if (!dotsContainer) return;
  dotsContainer.innerHTML = '';
  for (let i = 1; i <= state.totalPages; i++) {
    const dot = document.createElement('div');
    dot.className = 'page-dot' + (i === 1 ? ' active' : '');
    dotsContainer.appendChild(dot);
  }
}

// ---- EVENT LISTENERS ----
function initializeEventListeners() {
  // Password page
  passwordInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      checkPassword();
    }
  });

  unlockBtn.addEventListener('click', checkPassword);

  // Question page
  noBtn.addEventListener('mouseover', moveNoButton);
  noBtn.addEventListener('click', moveNoButton);

  // Music control
  musicControl.addEventListener('click', toggleMusic);
  document.addEventListener('click', handleMusicPromptClick);

  // Gift boxes
  document.querySelectorAll('.gift-box').forEach((box) => {
    box.addEventListener('click', openGift);
  });

  // Continue buttons
  document.querySelectorAll('[id^="continueBtn"]').forEach((btn) => {
    btn.addEventListener('click', nextPage);
  });

  // Restart button
  const restartBtn = document.getElementById('restartBtn');
  if (restartBtn) {
    restartBtn.addEventListener('click', () => {
      goToPage(1);
      state.giftsOpened = 0;
      passwordInput.value = '';
    });
  }

  // Yes button
  document.getElementById('yesBtn').addEventListener('click', () => {
    burstHearts();
    document.getElementById('qBtns').style.display = 'none';
    document.getElementById('yesResponse').style.display = 'block';
  });

  // Yes → Continue button
  document.getElementById('yesNextBtn').addEventListener('click', () => {
    nextPage();
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      nextPage();
    } else if (e.key === 'ArrowLeft') {
      prevPage();
    }
  });
}

// ---- PASSWORD VALIDATION ----
function checkPassword() {
  const value = passwordInput.value.toLowerCase().trim();

  if (value === CONFIG.PASSWORD) {
    passwordError.textContent = '';
    burstHearts();
    setTimeout(() => {
      nextPage();
    }, 800);
  } else {
    passwordError.textContent = '❌ Oops! That\'s not the right password.';
    passwordInput.value = '';
    passwordInput.focus();
    passwordInput.parentElement.classList.add('shake');
    setTimeout(() => {
      passwordInput.parentElement.classList.remove('shake');
    }, 400);
  }
}

// ---- PAGE NAVIGATION ----
function nextPage() {
  if (state.currentPage < state.totalPages) {
    goToPage(state.currentPage + 1);
  } else {
    goToPage(1);
  }
}

// ---- PAGE TRANSITION ----
function goToPage(pageNumber) {
  // Hide all pages
  document.querySelectorAll('.page').forEach((page) => {
    page.classList.remove('active');
  });

  // Show target page
  const targetPage = document.getElementById(`page${pageNumber}`);
  if (targetPage) {
    targetPage.classList.add('active');
    // Scroll the page element itself to top (for overflow-y: auto)
    targetPage.scrollTop = 0;
  }

  state.currentPage = pageNumber;

  // Update page dots active state
  const dots = document.querySelectorAll('.page-dot');
  dots.forEach((dot, index) => {
    if (index + 1 === pageNumber) {
      dot.classList.add('active');
    } else {
      dot.classList.remove('active');
    }
  });

  // Trigger special effects for certain pages
  if (pageNumber === 5) {
    triggerFireworks();
    triggerConfetti();
  }

  // Reset gift state when navigating away from gift page
  if (pageNumber !== 4) {
    state.giftsOpened = 0;
    // Also reset gift box states visually
    document.querySelectorAll('.gift-box').forEach(box => {
      box.classList.remove('opened');
    });
    // Hide the continue button
    const giftContinue = document.getElementById('continueBtn4');
    if (giftContinue) giftContinue.style.display = 'none';
  }

  // Explicitly ensure music is paused on pages 1, 2, and 3
  if (pageNumber < 4) {
    bgMusic.pause();
    state.musicPlaying = false;
    updateMusicIcon();
  }
}

// ---- COUNTDOWN TIMER ----
function startCountdown() {
  const countdownTimer = setInterval(() => {
    const now = new Date().getTime();
    const targetDate = new Date(CONFIG.BIRTHDAY_DATE).getTime();
    const timeLeft = targetDate - now;

    if (timeLeft < 0) {
      clearInterval(countdownTimer);
      triggerFireworks();
      triggerConfetti();
      return;
    }

    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
  }, 1000);
}

// ---- MUSIC CONTROL ----
function autoPlayMusic() {
  bgMusic.volume = CONFIG.MUSIC_VOLUME;
  bgMusic.play().catch(() => {
    musicPrompt.style.display = 'block';
  });

  state.musicPlaying = true;
  updateMusicIcon();
}

function toggleMusic() {
  if (state.musicPlaying) {
    fadeOutMusic();
  } else {
    fadeInMusic();
  }
}

function fadeInMusic() {
  bgMusic.play();
  state.musicPlaying = true;
  updateMusicIcon();

  let volume = 0;
  bgMusic.volume = volume;
  const interval = setInterval(() => {
    volume += CONFIG.MUSIC_VOLUME / (CONFIG.MUSIC_FADE_DURATION / 50);
    if (volume >= CONFIG.MUSIC_VOLUME) {
      bgMusic.volume = CONFIG.MUSIC_VOLUME;
      clearInterval(interval);
    } else {
      bgMusic.volume = volume;
    }
  }, 50);
}

function fadeOutMusic() {
  state.musicPlaying = false;
  updateMusicIcon();

  let volume = bgMusic.volume;
  const interval = setInterval(() => {
    volume -= CONFIG.MUSIC_VOLUME / (CONFIG.MUSIC_FADE_DURATION / 50);
    if (volume <= 0) {
      bgMusic.pause();
      bgMusic.volume = CONFIG.MUSIC_VOLUME;
      clearInterval(interval);
    } else {
      bgMusic.volume = volume;
    }
  }, 50);
}

function handleMusicPromptClick() {
  if (musicPrompt.style.display === 'block') {
    musicPrompt.style.display = 'none';
    autoPlayMusic();
  }
}

function updateMusicIcon() {
  const icon = document.querySelector('.music-icon');
  if (state.musicPlaying) {
    icon.textContent = '🎵';
  } else {
    icon.textContent = '🔇';
  }
}

// ---- NO BUTTON MOVEMENT ----
function moveNoButton() {
  const x = Math.random() * (window.innerWidth - 150);
  const y = Math.random() * (window.innerHeight - 60);

  noBtn.style.position = 'fixed';
  noBtn.style.left = x + 'px';
  noBtn.style.top = y + 'px';
  noBtn.style.zIndex = '50';
}

// ---- GIFT BOX INTERACTION ----
function openGift(e) {
  const box = e.currentTarget;
  box.classList.toggle('opened');
  
  if (box.classList.contains('opened')) {
    playGiftSound();
    burstSmallHearts(box);
    
    // Automatically start background music on opening the first surprise
    if (!state.musicPlaying) {
      autoPlayMusic();
    }
  }

  // Count how many are opened currently
  const openedBoxes = document.querySelectorAll('.gift-box.opened').length;
  if (openedBoxes === 3) {
    const continueBtn = document.getElementById('continueBtn4');
    if (continueBtn) {
      continueBtn.style.display = 'block';
    }
    triggerConfetti();
  }
}

function playGiftSound() {
  const audioContext = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  oscillator.frequency.value = 523.25; // C5 note
  oscillator.type = 'sine';

  gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);

  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + 0.1);
}

// ---- ANIMATION EFFECTS ----
function createParticles() {
  const container = document.querySelector('.particles');
  for (let i = 0; i < 50; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.animationDuration = Math.random() * 8 + 4 + 's';
    particle.style.animationDelay = Math.random() * 5 + 's';
    container.appendChild(particle);
  }
}

function burstHearts() {
  const container = document.body;
  const heartEmojis = ['❤️', '💕', '💖', '💗'];

  for (let i = 0; i < 30; i++) {
    const heart = document.createElement('div');
    heart.className = 'heart-burst';
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    heart.style.position = 'fixed';
    heart.style.left = Math.random() * window.innerWidth + 'px';
    heart.style.top = Math.random() * window.innerHeight + 'px';
    heart.style.fontSize = Math.random() * 20 + 20 + 'px';
    heart.style.opacity = '1';
    heart.style.zIndex = '100';
    heart.style.pointerEvents = 'none';
    heart.style.animation = 'floatHeart 2s ease-out forwards';

    container.appendChild(heart);

    setTimeout(() => heart.remove(), 2000);
  }
}

function burstSmallHearts(element) {
  const rect = element.getBoundingClientRect();
  const container = document.body;
  const heartEmojis = ['❤️', '💕'];

  for (let i = 0; i < 15; i++) {
    const heart = document.createElement('div');
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    heart.style.position = 'fixed';
    heart.style.left = rect.left + rect.width / 2 + 'px';
    heart.style.top = rect.top + rect.height / 2 + 'px';
    heart.style.fontSize = '15px';
    heart.style.opacity = '1';
    heart.style.zIndex = '100';
    heart.style.pointerEvents = 'none';

    const angle = (Math.PI * 2 * i) / 15;
    const velocity = 100;
    const vx = Math.cos(angle) * velocity;
    const vy = Math.sin(angle) * velocity;

    container.appendChild(heart);

    let startTime = null;
    function animate(timestamp) {
      if (!startTime) startTime = timestamp;
      const progress = (timestamp - startTime) / 800;

      if (progress < 1) {
        heart.style.left = rect.left + rect.width / 2 + vx * progress + 'px';
        heart.style.top = rect.top + rect.height / 2 + vy * progress + 'px';
        heart.style.opacity = 1 - progress;
        requestAnimationFrame(animate);
      } else {
        heart.remove();
      }
    }
    requestAnimationFrame(animate);
  }
}

function createStars() {
  const container = document.querySelector('.stars');
  if (!container) return;

  for (let i = 0; i < 100; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.animationDelay = Math.random() * 3 + 's';
    container.appendChild(star);
  }
}

function createFloatingHearts(container) {
  const heartEmojis = ['❤️', '💕', '💖', '💗'];
  const interval = setInterval(() => {
    if (state.currentPage !== 4 && state.currentPage !== 8 && state.currentPage !== 9) {
      clearInterval(interval);
      return;
    }

    const heart = document.createElement('div');
    heart.className = 'heart-float';
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = Math.random() * 4 + 4 + 's';

    container.appendChild(heart);
    setTimeout(() => heart.remove(), 8000);
  }, 500);
}

// ---- FIREWORKS ----
let fireworksCanvasInstance = null;

function initFireworks() {
  if (!fireworksCanvas) return;
  fireworksCanvasInstance = fireworksCanvas.getContext('2d');
  resizeFireworksCanvas();
  window.addEventListener('resize', resizeFireworksCanvas);
}

function resizeFireworksCanvas() {
  if (!fireworksCanvas) return;
  fireworksCanvas.width = window.innerWidth;
  fireworksCanvas.height = window.innerHeight;
}

function triggerFireworks() {
  if (!fireworksCanvasInstance) return;

  for (let i = 0; i < 10; i++) {
    setTimeout(() => {
      createFirework(
        Math.random() * fireworksCanvas.width,
        Math.random() * (fireworksCanvas.height / 2)
      );
    }, i * 100);
  }
}

function createFirework(x, y) {
  const particles = [];
  const colors = ['#ff6b9d', '#ffd700', '#ffffff', '#d64d7b'];

  for (let i = 0; i < 50; i++) {
    const angle = (Math.PI * 2 * i) / 50;
    const velocity = Math.random() * 8 + 4;

    particles.push({
      x,
      y,
      vx: Math.cos(angle) * velocity,
      vy: Math.sin(angle) * velocity,
      life: 1,
      color: colors[Math.floor(Math.random() * colors.length)],
    });
  }

  function animate() {
    fireworksCanvasInstance.clearRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);

    particles.forEach((p, i) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.1; // gravity
      p.life -= 0.02;

      fireworksCanvasInstance.globalAlpha = p.life;
      fireworksCanvasInstance.fillStyle = p.color;
      fireworksCanvasInstance.beginPath();
      fireworksCanvasInstance.arc(p.x, p.y, 3, 0, Math.PI * 2);
      fireworksCanvasInstance.fill();

      if (p.life <= 0) {
        particles.splice(i, 1);
      }
    });

    if (particles.length > 0) {
      requestAnimationFrame(animate);
    }
  }

  animate();
}

// ---- CONFETTI ----
function triggerConfetti() {
  const colors = ['#ff6b9d', '#ffd700', '#ffffff', '#d64d7b'];

  for (let i = 0; i < 100; i++) {
    setTimeout(() => {
      const confetti = document.createElement('div');
      confetti.style.position = 'fixed';
      confetti.style.width = Math.random() * 8 + 4 + 'px';
      confetti.style.height = confetti.style.width;
      confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
      confetti.style.left = Math.random() * 100 + '%';
      confetti.style.top = '-10px';
      confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
      confetti.style.opacity = '1';
      confetti.style.zIndex = '60';
      confetti.style.pointerEvents = 'none';

      document.body.appendChild(confetti);

      let top = 0;
      let opacity = 1;
      const speed = Math.random() * 3 + 2;
      const angle = Math.random() * Math.PI * 2;

      const interval = setInterval(() => {
        top += speed;
        opacity -= 0.02;
        confetti.style.top = top + 'px';
        confetti.style.left =
          parseFloat(confetti.style.left.replace('%', '')) +
          Math.sin(angle) * 0.5 +
          '%';
        confetti.style.opacity = opacity;

        if (opacity <= 0) {
          clearInterval(interval);
          confetti.remove();
        }
      }, 30);
    }, i * 10);
  }
}

// ---- UTILITY FUNCTIONS ----
function playSound(frequency = 523.25, duration = 0.1) {
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = frequency;
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration);
  } catch (e) {
    console.log('Audio not supported');
  }
}

// ---- ERROR HANDLING ----
window.addEventListener('error', (e) => {
  console.error('Error:', e.error);
});
