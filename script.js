// ========================================================
// KANNADA RAJYOTSAVA INTERACTIVE CHALLENGE CARDS - LOGIC
// ========================================================

document.addEventListener('DOMContentLoaded', () => {
  const cardsGrid = document.getElementById('cardsGrid');
  const shuffleBtn = document.getElementById('shuffleBtn');
  const resetBtn = document.getElementById('resetAllBtn');
  const shuffleToast = document.getElementById('shuffleToast');
  const confettiCanvas = document.getElementById('confettiCanvas');

  // Monument Places Data (Verified exact filenames in images/ folder)
  const PLACES = [
    {
      id: 'mysore',
      nameKn: 'ಮೈಸೂರು ಅರಮನೆ',
      nameEn: 'Mysore Palace',
      img: 'images/mysore-palace.jpeg',
      fallback: 'images/mysore-palace.svg'
    },
    {
      id: 'hampi',
      nameKn: 'ಹಂಪಿ ಕಲ್ಲಿನ ರಥ',
      nameEn: 'Hampi Stone Chariot',
      img: 'images/hampi.jpg',
      fallback: 'images/hampi.svg'
    },
    {
      id: 'jog-falls',
      nameKn: 'ಜೋಗ ಜಲಪಾತ',
      nameEn: 'Jog Falls - Shivamogga',
      img: 'images/jog-falls.jpeg',
      fallback: 'images/jog-falls.svg'
    },
    {
      id: 'gol-gumbaz',
      nameKn: 'ಗೋಲ್ ಗುಂಬಜ್',
      nameEn: 'Gol Gumbaz - Vijayapura',
      img: 'images/gol-gumbaz.jpg',
      fallback: 'images/gol-gumbaz.svg'
    },
    {
      id: 'belur',
      nameKn: 'ಬೇಲೂರು ಚೆನ್ನಕೇಶವ',
      nameEn: 'Belur Chennakeshava Temple',
      img: 'images/belur.jpg',
      fallback: 'images/belur.svg'
    },
    {
      id: 'halebidu',
      nameKn: 'ಹಳೇಬೀಡು ಹೊಯ್ಸಳೇಶ್ವರ',
      nameEn: 'Halebidu Temple',
      img: 'images/halebidu.jpg',
      fallback: 'images/halebidu.svg'
    }
  ];

  // Hidden Challenges Data
  const CHALLENGES = [
    {
      titleKn: 'ಹೀರೋ ತರ ಆ್ಯಕ್ಟಿಂಗ್!',
      titleEn: 'Act Like a Hero',
      icon: '🎭',
      desc: 'Enact any famous Kannada movie hero or popular Kannada personality, such as <strong>Vatal Nagaraj</strong>.'
    },
    {
      titleKn: 'ಡೈಲಾಗ್ ಧಮಾಕಾ!',
      titleEn: 'Dialogue Challenge',
      icon: '🎙️',
      desc: 'Deliver a famous Kannada movie dialogue or a popular Kannada meme dialogue.'
    },
    {
      titleKn: 'ಸುಮಧುರ ಗಾನ!',
      titleEn: 'Singing Challenge',
      icon: '🎵',
      desc: 'Sing your favourite Kannada movie song.'
    },
    {
      titleKn: 'ಸಿನಿಮಾ ಹೆಸರು ಊಹಿಸಿ!',
      titleEn: 'Movie Guessing Challenge',
      icon: '🎬',
      desc: 'Identify a Kannada movie based on its English-translated title. <em>(The host will tell you the translated title!)</em>'
    },
    {
      titleKn: 'ಸಿಗ್ನೇಚರ್ ಸ್ಟೈಲ್!',
      titleEn: 'Signature Gesture',
      icon: '🕺',
      desc: 'Recreate a famous gesture or signature action from a Kannada movie, actor, or actress.'
    },
    {
      titleKn: 'ನಿಮ್ಮ ಪ್ರತಿಭೆ ಪ್ರದರ್ಶಿಸಿ!',
      titleEn: 'Show Your Talent',
      icon: '🌟',
      desc: 'Showcase any unique skill or talent you have.'
    }
  ];

  // Kannada Numerals
  const KANNADA_NUMS = ['೧', '೨', '೩', '೪', '೫', '೬'];

  // Fisher-Yates Array Shuffle Algorithm
  function shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  // Confetti Particle System
  let confettiCtx = confettiCanvas.getContext('2d');
  let confettiParticles = [];
  let isConfettiRunning = false;

  function resizeCanvas() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  const FESTIVE_COLORS = ['#FFC72C', '#FFE066', '#C8102E', '#E60026', '#FFA500', '#FFFFFF'];

  class Particle {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.size = Math.random() * 8 + 5;
      this.color = FESTIVE_COLORS[Math.floor(Math.random() * FESTIVE_COLORS.length)];
      this.speedX = (Math.random() - 0.5) * 12;
      this.speedY = (Math.random() - 0.7) * 14 - 3;
      this.gravity = 0.35;
      this.rotation = Math.random() * 360;
      this.rotationSpeed = (Math.random() - 0.5) * 10;
      this.opacity = 1;
      this.decay = Math.random() * 0.015 + 0.01;
    }

    update() {
      this.speedY += this.gravity;
      this.x += this.speedX;
      this.y += this.speedY;
      this.rotation += this.rotationSpeed;
      this.opacity -= this.decay;
    }

    draw(ctx) {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate((this.rotation * Math.PI) / 180);
      ctx.globalAlpha = Math.max(0, this.opacity);
      ctx.fillStyle = this.color;
      ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size * 0.7);
      ctx.restore();
    }
  }

  function launchConfetti(x, y) {
    const count = 45;
    for (let i = 0; i < count; i++) {
      confettiParticles.push(new Particle(x, y));
    }
    if (!isConfettiRunning) {
      isConfettiRunning = true;
      requestAnimationFrame(renderConfetti);
    }
  }

  function renderConfetti() {
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    for (let i = confettiParticles.length - 1; i >= 0; i--) {
      const p = confettiParticles[i];
      p.update();
      p.draw(confettiCtx);
      if (p.opacity <= 0 || p.y > confettiCanvas.height + 20) {
        confettiParticles.splice(i, 1);
      }
    }
    if (confettiParticles.length > 0) {
      requestAnimationFrame(renderConfetti);
    } else {
      isConfettiRunning = false;
    }
  }

  // Audio Effects via Web Audio API (Offline & Independent)
  function playCelebrationSound() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6 (Major chord)
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.08);

        gain.gain.setValueAtTime(0.001, ctx.currentTime + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + idx * 0.08 + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + idx * 0.08 + 0.6);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(ctx.currentTime + idx * 0.08);
        osc.stop(ctx.currentTime + idx * 0.08 + 0.65);
      });
    } catch (e) {
      // Audio autoplay policy fallback
    }
  }

  function playShuffleSound() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = [220, 293.66, 369.99, 440, 587.33];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.05);

        gain.gain.setValueAtTime(0.001, ctx.currentTime + idx * 0.05);
        gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + idx * 0.05 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + idx * 0.05 + 0.15);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(ctx.currentTime + idx * 0.05);
        osc.stop(ctx.currentTime + idx * 0.05 + 0.2);
      });
    } catch (e) {
      // Silence fallback
    }
  }

  // Toast notification
  let toastTimer = null;
  function showShuffleToast() {
    if (!shuffleToast) return;
    shuffleToast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      shuffleToast.classList.remove('show');
    }, 2400);
  }

  // Build and render the 6 cards with current place & challenge pairings
  function renderCards(shuffledPlaces, shuffledChallenges, animate = false) {
    cardsGrid.innerHTML = '';

    shuffledPlaces.forEach((place, index) => {
      const challenge = shuffledChallenges[index];
      const cardNum = index + 1;
      const knNum = KANNADA_NUMS[index] || cardNum;

      const card = document.createElement('div');
      card.className = `card-item ${animate ? 'is-shuffling' : ''}`;
      card.setAttribute('data-card-id', cardNum);
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `${place.nameKn} - Reveal challenge`);

      card.innerHTML = `
        <div class="card-inner">
          <!-- FRONT: Historical Place Photo -->
          <div class="card-face card-front">
            <div class="place-badge">
              <span class="badge-num">${cardNum}</span>
              <span>${place.nameKn}</span>
            </div>
            <div class="image-container">
              <img src="${place.img}" alt="${place.nameEn}" onerror="this.onerror=null; this.src='${place.fallback}';">
              <div class="image-gradient-overlay"></div>
            </div>
            <div class="front-content">
              <h3 class="place-name-kn">${place.nameKn}</h3>
              <p class="place-name-en">${place.nameEn}</p>
              <div class="tap-hint">
                <span class="hint-pulse"></span>
                <span>ಕ್ಲಿಕ್ ಮಾಡಿ ಸವಾಲು ನೋಡಿ</span>
                <span class="hint-arrow">➔</span>
              </div>
            </div>
            <div class="card-ornament top-left"></div>
            <div class="card-ornament top-right"></div>
            <div class="card-ornament bottom-left"></div>
            <div class="card-ornament bottom-right"></div>
          </div>

          <!-- BACK: Hidden Challenge -->
          <div class="card-face card-back">
            <div class="back-ornament-border"></div>
            <div class="back-header">
              <span class="challenge-pill">ಸವಾಲು ${knNum} • CHALLENGE ${cardNum}</span>
              <span class="place-ref">${place.nameKn}</span>
            </div>
            <div class="challenge-icon-box">
              <span class="challenge-emoji">${challenge.icon}</span>
            </div>
            <div class="challenge-body">
              <h2 class="challenge-title-kn">${challenge.titleKn}</h2>
              <h3 class="challenge-title-en">${challenge.titleEn}</h3>
              <div class="challenge-divider"></div>
              <p class="challenge-desc">${challenge.desc}</p>
            </div>
            <div class="back-footer">
              <span class="revealed-tag">✓ ಸವಾಲು ತೆರೆದಿದೆ (Revealed)</span>
            </div>
            <div class="card-ornament top-left"></div>
            <div class="card-ornament top-right"></div>
            <div class="card-ornament bottom-left"></div>
            <div class="card-ornament bottom-right"></div>
          </div>
        </div>
      `;

      // Card Flip Reveal Interaction
      function revealCard() {
        if (card.classList.contains('is-flipped')) {
          return; // Remain revealed once clicked
        }
        card.classList.add('is-flipped');

        const rect = card.getBoundingClientRect();
        const clickX = rect.left + rect.width / 2;
        const clickY = rect.top + rect.height / 2;

        launchConfetti(clickX, clickY);
        playCelebrationSound();
      }

      card.addEventListener('click', revealCard);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          revealCard();
        }
      });

      cardsGrid.appendChild(card);
    });

    if (animate) {
      setTimeout(() => {
        const renderedCards = cardsGrid.querySelectorAll('.card-item');
        renderedCards.forEach(c => c.classList.remove('is-shuffling'));
      }, 700);
    }
  }

  // Master Shuffle Function
  function shuffleAndRender(isUserTriggered = false) {
    const currentCards = cardsGrid.querySelectorAll('.card-item');

    // If cards are already rendered and flipped, flip them down first
    let hasFlipped = false;
    currentCards.forEach(c => {
      if (c.classList.contains('is-flipped')) {
        c.classList.remove('is-flipped');
        hasFlipped = true;
      }
    });

    const delay = hasFlipped ? 320 : 0;

    setTimeout(() => {
      // Shuffle both the places and the hidden challenges independently
      const shuffledPlaces = shuffleArray(PLACES);
      const shuffledChallenges = shuffleArray(CHALLENGES);

      renderCards(shuffledPlaces, shuffledChallenges, isUserTriggered);

      if (isUserTriggered) {
        playShuffleSound();
        showShuffleToast();
      }
    }, delay);
  }

  // Reset all cards (flips back without reshuffling)
  function resetAllCards() {
    const currentCards = cardsGrid.querySelectorAll('.card-item');
    currentCards.forEach((c, idx) => {
      setTimeout(() => {
        c.classList.remove('is-flipped');
      }, idx * 60);
    });
  }

  // Event Listeners
  if (shuffleBtn) {
    shuffleBtn.addEventListener('click', () => shuffleAndRender(true));
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', resetAllCards);
  }

  // AUTOMATIC SHUFFLE ON REFRESH / PAGE LOAD
  // Both images and background tasks are automatically randomized upon every refresh!
  shuffleAndRender(false);
});
