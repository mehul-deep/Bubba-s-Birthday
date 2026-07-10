/* ==========================================================================
   HAPPY BIRTHDAY — A CONSTELLATION OF US (INTERACTIVE MOBILE APP JS)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // --- STATE & GLOBAL VARIABLES ---
  let isAudioPlaying = false;
  let audioContext = null;
  let audioInterval = null;
  let customAudioElement = null;
  
  // Chapter 1: Wish Deck State
  let currentWishIndex = 0;
  const wishCardsData = [
    {
      icon: "✨",
      title: "That Radiating Smile",
      body: "Whenever I see you, your breathtaking smile completely lights up my world. May every single day reflect the beautiful soul and genuine, pure heart that you put out into everything."
    },
    {
      icon: "🏎️",
      title: "Pole Position in Life & Love",
      body: "Just like your favorite F1 races, may you take every high-speed turn with courage and excitement! No matter what grid you start from, you will always hold pole position right here in my heart."
    },
    {
      icon: "😴",
      title: "Cozy Late-Night Comfort",
      body: "Here is to endless late-night talks where you feel comfortable and safe enough to fall asleep right on call with me. Your little snores and sleepy whispers will always be what I love the most."
    },
    {
      icon: "🤭",
      title: "Childish Giggles & Carefree Joy",
      body: "May we never grow up too much. I adore your cute little giggles, your silly playful banters, and all those sweet childish moments that make loving you so effortless and adorable."
    },
    {
      icon: "💫",
      title: "Our Magnetic, Unbreakable Bond",
      body: "Through every flirty moment and even when we fight over silly things, here is to that undeniable pull that always brings us right back to each other to resolve everything with love."
    }
  ];

  // Chapter 2: Constellation Stars Data (Touch the Stars of Our Memory)
  const constellationStarsData = [
    { id: 1, name: "Her Radiant Smile & Soul", desc: "Every single time I see you, your smile completely lights up my entire world. Your beautiful soul and the genuine heart you put out into everything you do leaves me breathless every single day.", x: 0.2, y: 0.35 },
    { id: 2, name: "Sleepy Calls & Little Snores", desc: "Those sweet late-night talks where I am able to make you feel so comfortable and safe that you drift off to sleep right on call with me. And hearing your soft, adorable little snores? Genuinely what I love the most.", x: 0.45, y: 0.2 },
    { id: 3, name: "The Flirty Magnetic Pull", desc: "We can be playfully flirty, and even when we bicker or fight sometimes, our pull is undeniable. No matter what happens, we always get pulled right back to each other and resolve everything because our bond is bulletproof.", x: 0.7, y: 0.3 },
    { id: 4, name: "Cute Giggles & Childish Joy", desc: "Those precious moments when you let your guard down and get playfully childish—your cute little giggles and silly bursts of laughter are the most endearing, adorable things in the universe to me.", x: 0.85, y: 0.6 },
    { id: 5, name: "My F1 Pole Position 🏎️", desc: "For the girl whose heart beats fast for F1 races! Just like a grand prix, you navigate life with thrill, passion, and elegance. You are my absolute number 1, always in pole position in my heart.", x: 0.55, y: 0.75 },
    { id: 6, name: "The Safe Haven", desc: "How any space instantly feels comforting, warm, and like home just because you're there. Whenever the world gets overwhelming, just being with you brings instant calm to my soul.", x: 0.3, y: 0.8 },
    { id: 7, name: "The Unbreakable Gravity", desc: "Through every high and low, every spontaneous adventure, and every late night, knowing with total certainty that you and I are anchored together forever by a bond nothing can break.", x: 0.15, y: 0.6 }
  ];

  // Chapter 3: Gallery State
  let currentPolaroidIndex = 0;

  // Chapter 4: Scratch State
  let isScratching = false;
  let scratchPercent = 0;
  let isLetterRevealed = false;

  // --- 1. AMBIENT BACKGROUND PARTICLE CANVAS ---
  const bgCanvas = document.getElementById('bg-canvas');
  const bgCtx = bgCanvas.getContext('2d');
  let bgParticles = [];

  function initBgCanvas() {
    bgCanvas.width = window.innerWidth;
    bgCanvas.height = window.innerHeight;
    bgParticles = [];
    const particleCount = Math.min(Math.floor(window.innerWidth * 0.1), 80);
    
    for (let i = 0; i < particleCount; i++) {
      bgParticles.push({
        x: Math.random() * bgCanvas.width,
        y: Math.random() * bgCanvas.height,
        radius: Math.random() * 2 + 0.5,
        alpha: Math.random() * 0.7 + 0.2,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.3 - 0.1,
        pulseSpeed: Math.random() * 0.02 + 0.005
      });
    }
  }

  function renderBgCanvas() {
    bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
    
    bgParticles.forEach(p => {
      p.x += p.speedX;
      p.y += p.speedY;
      
      if (p.x < 0) p.x = bgCanvas.width;
      if (p.x > bgCanvas.width) p.x = 0;
      if (p.y < 0) p.y = bgCanvas.height;
      if (p.y > bgCanvas.height) p.y = 0;
      
      p.alpha += Math.sin(Date.now() * p.pulseSpeed) * 0.005;
      p.alpha = Math.max(0.1, Math.min(0.8, p.alpha));
      
      bgCtx.beginPath();
      bgCtx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      bgCtx.fillStyle = `rgba(245, 215, 127, ${p.alpha})`;
      bgCtx.shadowBlur = 8;
      bgCtx.shadowColor = 'rgba(245, 215, 127, 0.5)';
      bgCtx.fill();
      bgCtx.shadowBlur = 0;
    });
    
    requestAnimationFrame(renderBgCanvas);
  }

  window.addEventListener('resize', () => {
    initBgCanvas();
    if (constellationCanvas && !document.getElementById('chapter-stars').classList.contains('hidden')) {
      initConstellation();
    }
    if (scratchCanvas && !document.getElementById('chapter-letter').classList.contains('hidden') && !isLetterRevealed) {
      initScratchCanvas();
    }
  });

  initBgCanvas();
  renderBgCanvas();

  // --- 2. GENERATIVE WEB AUDIO API STARLIGHT MELODY & SOUNDS ---
  function initAudioContext() {
    if (!audioContext) {
      audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioContext.state === 'suspended') {
      audioContext.resume();
    }
  }

  function playChime(freq = 600, type = 'sine', duration = 0.4) {
    try {
      initAudioContext();
      const osc = audioContext.createOscillator();
      const gain = audioContext.createGain();
      
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioContext.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.5, audioContext.currentTime + duration);
      
      gain.gain.setValueAtTime(0.15, audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);
      
      osc.connect(gain);
      gain.connect(audioContext.destination);
      osc.start();
      osc.stop(audioContext.currentTime + duration);
    } catch (e) {
      console.log('Audio chime error:', e);
    }
  }

  // Generative Starlight Melody (Warm Ethereal Arpeggios)
  const starlightChords = [
    [261.63, 329.63, 392.00, 523.25], // C Major
    [220.00, 261.63, 329.63, 440.00], // A Minor
    [174.61, 220.00, 261.63, 349.23], // F Major
    [196.00, 246.94, 293.66, 392.00]  // G Major
  ];
  let chordIdx = 0;
  let noteIdx = 0;

  function toggleAudio() {
    initAudioContext();
    const soundBars = document.getElementById('sound-bars');
    const toggleBtn = document.getElementById('toggle-audio-btn');
    const musicLabel = toggleBtn.querySelector('.music-label');

    if (customAudioElement && !customAudioElement.paused) {
      customAudioElement.pause();
      isAudioPlaying = false;
      soundBars.classList.add('hidden');
      musicLabel.textContent = "Starlight Melody";
      return;
    }

    if (isAudioPlaying) {
      clearInterval(audioInterval);
      if (customAudioElement) customAudioElement.pause();
      isAudioPlaying = false;
      soundBars.classList.add('hidden');
      musicLabel.textContent = "Starlight Melody";
    } else {
      if (customAudioElement && customAudioElement.src) {
        customAudioElement.play();
      } else {
        // Play Generative Starlight Melody
        audioInterval = setInterval(() => {
          if (!audioContext) return;
          const currentChord = starlightChords[chordIdx];
          const freq = currentChord[noteIdx];
          
          const osc = audioContext.createOscillator();
          const gain = audioContext.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, audioContext.currentTime);
          
          gain.gain.setValueAtTime(0.08, audioContext.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 1.2);
          
          osc.connect(gain);
          gain.connect(audioContext.destination);
          osc.start();
          osc.stop(audioContext.currentTime + 1.2);
          
          noteIdx++;
          if (noteIdx >= currentChord.length) {
            noteIdx = 0;
            if (Math.random() > 0.5) {
              chordIdx = (chordIdx + 1) % starlightChords.length;
            }
          }
        }, 450);
      }
      isAudioPlaying = true;
      soundBars.classList.remove('hidden');
      musicLabel.textContent = "Playing Music...";
    }
  }

  document.getElementById('toggle-audio-btn').addEventListener('click', toggleAudio);

  // Custom MP3 Audio Upload
  document.getElementById('custom-audio-input').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    if (customAudioElement) {
      customAudioElement.pause();
    }
    if (audioInterval) clearInterval(audioInterval);
    
    const fileURL = URL.createObjectURL(file);
    customAudioElement = new Audio(fileURL);
    customAudioElement.loop = true;
    
    customAudioElement.play().then(() => {
      isAudioPlaying = true;
      document.getElementById('sound-bars').classList.remove('hidden');
      document.querySelector('.music-label').textContent = file.name.substring(0, 16) + '...';
    }).catch(err => console.log('Custom audio playback blocked:', err));
  });

  // --- 3. STAGE 0: ENVELOPE OPENING & INTERACTIVE GARDEN ---
  const waxSeal = document.getElementById('wax-seal');
  const envelopeBox = document.getElementById('envelope-box');
  const envelopeScreen = document.getElementById('envelope-screen');
  const mainContent = document.getElementById('main-content');
  const topControls = document.getElementById('top-controls');
  const bottomNavbar = document.getElementById('bottom-navbar');

  initLandingGarden();

  function initLandingGarden() {
    const gardenPopup = document.getElementById('garden-popup-msg');
    const popupIcon = document.getElementById('popup-flower-icon');
    const popupText = document.getElementById('popup-flower-text');
    let popupTimer = null;

    function showGardenPopup(icon, text) {
      if (!gardenPopup) return;
      if (popupTimer) clearTimeout(popupTimer);
      popupIcon.textContent = icon;
      popupText.textContent = text;
      gardenPopup.classList.remove('hidden');
      popupTimer = setTimeout(() => {
        gardenPopup.classList.add('hidden');
      }, 3500);
    }

    const badgeButtons = document.querySelectorAll('.garden-badge-btn');
    badgeButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        playChime(659.25, 'triangle', 0.4);
        const type = btn.dataset.flower;
        if (type === 'rose') {
          showGardenPopup('🌹', 'A fresh rose for Miss Emily, my gorgeous baddie! ❤️🌹');
          spawnTrailAt(window.innerWidth / 2, window.innerHeight / 2, '🌹');
        } else if (type === 'daisy') {
          showGardenPopup('🌼', 'Daisies just to celebrate your radiant, heart-melting smile! ✨🌼');
          spawnTrailAt(window.innerWidth / 2, window.innerHeight / 2, '🌼');
        } else if (type === 'cake') {
          showGardenPopup('🎂', 'Happy Birthday! Pole position forever right in my heart! 🏁❤️');
          spawnTrailAt(window.innerWidth / 2, window.innerHeight / 2, '🎉');
        } else if (type === 'noodles') {
          showGardenPopup('🍜', 'Like a really good bowl of noodles, you bring pure joy to my soul! 😬💖');
          spawnTrailAt(window.innerWidth / 2, window.innerHeight / 2, '💖');
        }
      });
    });

    // Interactive Cursor/Touch Flower Trail
    let lastTrailTime = 0;
    const trailEmojis = ['🌹', '🌼', '✨', '💖', '🎂'];

    function spawnTrailAt(x, y, forcedEmoji = null) {
      const emoji = forcedEmoji || trailEmojis[Math.floor(Math.random() * trailEmojis.length)];
      const el = document.createElement('div');
      el.className = 'trail-emoji';
      el.textContent = emoji;
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      document.body.appendChild(el);
      setTimeout(() => {
        if (el && el.parentNode) el.parentNode.removeChild(el);
      }, 1000);
    }

    if (envelopeScreen) {
      envelopeScreen.addEventListener('mousemove', (e) => {
        const now = Date.now();
        if (now - lastTrailTime > 120) {
          lastTrailTime = now;
          spawnTrailAt(e.clientX, e.clientY);
        }
      });

      envelopeScreen.addEventListener('touchmove', (e) => {
        const now = Date.now();
        if (now - lastTrailTime > 140 && e.touches.length > 0) {
          lastTrailTime = now;
          spawnTrailAt(e.touches[0].clientX, e.touches[0].clientY);
        }
      });
    }
  }

  waxSeal.addEventListener('click', () => {
    playChime(523.25, 'triangle', 0.6);
    waxSeal.classList.add('breaking');
    
    setTimeout(() => {
      envelopeBox.classList.add('opened');
      // Automatically start starlight melody on envelope opening
      if (!isAudioPlaying) toggleAudio();
    }, 400);

    setTimeout(() => {
      envelopeScreen.style.opacity = '0';
    }, 900);

    setTimeout(() => {
      envelopeScreen.classList.add('hidden');
      mainContent.classList.remove('hidden');
      topControls.classList.remove('hidden');
      bottomNavbar.classList.remove('hidden');
      
      initWishDeck();
      initConstellation();
      initPolaroidGallery();
    }, 1600);
  });

  // --- 4. CHAPTER 1: INTERACTIVE WISH DECK ---
  const cardStack = document.getElementById('card-stack');
  const prevWishBtn = document.getElementById('prev-wish-btn');
  const nextWishBtn = document.getElementById('next-wish-btn');
  const wishCounter = document.getElementById('wish-counter');

  function initWishDeck() {
    renderWishCards();
    updateWishCounter();
  }

  function renderWishCards() {
    cardStack.innerHTML = '';
    wishCardsData.forEach((wish, idx) => {
      const card = document.createElement('div');
      card.className = 'wish-card';
      card.dataset.index = idx;
      
      // Calculate stack position
      const offset = (idx - currentWishIndex);
      if (offset === 0) {
        card.style.transform = `translateY(0px) scale(1)`;
        card.style.opacity = '1';
        card.style.zIndex = '10';
      } else if (offset > 0 && offset <= 2) {
        card.style.transform = `translateY(${offset * 14}px) scale(${1 - offset * 0.05})`;
        card.style.opacity = `${1 - offset * 0.25}`;
        card.style.zIndex = `${10 - offset}`;
      } else if (offset < 0) {
        card.style.transform = `translateY(-60px) scale(0.95)`;
        card.style.opacity = '0';
        card.style.pointerEvents = 'none';
        card.style.zIndex = '0';
      } else {
        card.style.opacity = '0';
        card.style.pointerEvents = 'none';
      }

      card.innerHTML = `
        <div class="wish-card-icon">${wish.icon}</div>
        <h4 class="wish-card-title">${wish.title}</h4>
        <p class="wish-card-body">${wish.body}</p>
      `;

      // Swipe / Tap support on active card
      if (offset === 0) {
        let startX = 0;
        card.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; });
        card.addEventListener('touchend', (e) => {
          const deltaX = e.changedTouches[0].clientX - startX;
          if (deltaX < -40) nextWish();
          else if (deltaX > 40) prevWish();
        });
      }

      cardStack.appendChild(card);
    });
  }

  function updateWishCounter() {
    wishCounter.textContent = `${currentWishIndex + 1} / ${wishCardsData.length}`;
  }

  function nextWish() {
    if (currentWishIndex < wishCardsData.length - 1) {
      currentWishIndex++;
      playChime(660, 'sine', 0.2);
      renderWishCards();
      updateWishCounter();
    } else {
      // Loop back to first wish
      currentWishIndex = 0;
      playChime(523.25, 'sine', 0.25);
      renderWishCards();
      updateWishCounter();
    }
  }

  function prevWish() {
    if (currentWishIndex > 0) {
      currentWishIndex--;
      playChime(587, 'sine', 0.2);
      renderWishCards();
      updateWishCounter();
    }
  }

  nextWishBtn.addEventListener('click', nextWish);
  prevWishBtn.addEventListener('click', prevWish);

  // --- 5. CHAPTER 2: CONSTELLATION OF US (STAR MAP) ---
  const constellationCanvas = document.getElementById('constellation-canvas');
  const constCtx = constellationCanvas ? constellationCanvas.getContext('2d') : null;
  const starModal = document.getElementById('star-modal');
  const closeStarModalBtn = document.getElementById('close-star-modal');
  const starModalTitle = document.getElementById('star-modal-title');
  const starModalText = document.getElementById('star-modal-text');
  let starsCoords = [];

  function initConstellation() {
    if (!constellationCanvas) return;
    const parent = constellationCanvas.parentElement;
    constellationCanvas.width = parent.clientWidth || 600;
    constellationCanvas.height = parent.clientHeight || 440;
    
    starsCoords = constellationStarsData.map(star => ({
      ...star,
      pixelX: star.x * constellationCanvas.width,
      pixelY: star.y * constellationCanvas.height,
      radius: 8,
      pulse: Math.random() * Math.PI * 2
    }));

    drawConstellation();
  }

  function drawConstellation() {
    if (!constCtx || !constellationCanvas) return;
    constCtx.clearRect(0, 0, constellationCanvas.width, constellationCanvas.height);

    // Draw Connecting Constellation Lines
    constCtx.beginPath();
    constCtx.strokeStyle = 'rgba(245, 215, 127, 0.35)';
    constCtx.lineWidth = 1.5;
    constCtx.setLineDash([4, 4]);
    for (let i = 0; i < starsCoords.length; i++) {
      if (i === 0) constCtx.moveTo(starsCoords[i].pixelX, starsCoords[i].pixelY);
      else constCtx.lineTo(starsCoords[i].pixelX, starsCoords[i].pixelY);
    }
    constCtx.stroke();
    constCtx.setLineDash([]);

    // Draw Glowing Stars & Labels
    starsCoords.forEach((star, idx) => {
      star.pulse += 0.05;
      const glowRadius = star.radius + Math.sin(star.pulse) * 4;

      // Outer Glow
      const gradient = constCtx.createRadialGradient(
        star.pixelX, star.pixelY, 0,
        star.pixelX, star.pixelY, glowRadius * 2.5
      );
      gradient.addColorStop(0, 'rgba(255, 215, 127, 0.8)');
      gradient.addColorStop(0.5, 'rgba(255, 117, 160, 0.3)');
      gradient.addColorStop(1, 'rgba(255, 215, 127, 0)');

      constCtx.beginPath();
      constCtx.arc(star.pixelX, star.pixelY, glowRadius * 2.5, 0, Math.PI * 2);
      constCtx.fillStyle = gradient;
      constCtx.fill();

      // Star Core
      constCtx.beginPath();
      constCtx.arc(star.pixelX, star.pixelY, star.radius, 0, Math.PI * 2);
      constCtx.fillStyle = '#fff';
      constCtx.shadowBlur = 12;
      constCtx.shadowColor = '#f5d77f';
      constCtx.fill();
      constCtx.shadowBlur = 0;

      // Star Label
      constCtx.font = '500 12px Inter, sans-serif';
      constCtx.fillStyle = '#f5d77f';
      constCtx.textAlign = 'center';
      constCtx.fillText(`⭐ #${star.id}: ${star.name}`, star.pixelX, star.pixelY + 26);
    });

    if (!document.getElementById('chapter-stars').classList.contains('hidden')) {
      requestAnimationFrame(drawConstellation);
    }
  }

  if (constellationCanvas) {
    constellationCanvas.addEventListener('click', (e) => {
      const rect = constellationCanvas.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;

      starsCoords.forEach(star => {
        const dist = Math.hypot(clickX - star.pixelX, clickY - star.pixelY);
        if (dist <= 35) {
          playChime(784 + star.id * 50, 'triangle', 0.4);
          starModalTitle.textContent = `Star #${star.id}: ${star.name}`;
          starModalText.textContent = star.desc;
          starModal.classList.remove('hidden');
        }
      });
    });
  }

  if (closeStarModalBtn) {
    closeStarModalBtn.addEventListener('click', () => {
      starModal.classList.add('hidden');
    });
  }
  if (starModal) {
    starModal.addEventListener('click', (e) => {
      if (e.target === starModal) starModal.classList.add('hidden');
    });
  }

  // --- 6. CHAPTER 3: POLAROID MEMORY VAULT ---
  const polaroidCards = document.querySelectorAll('.polaroid-card');
  const galleryPrev = document.getElementById('gallery-prev');
  const galleryNext = document.getElementById('gallery-next');
  const carouselDots = document.querySelectorAll('#carousel-dots .dot');

  function initPolaroidGallery() {
    updatePolaroidCarousel();
  }

  function updatePolaroidCarousel() {
    polaroidCards.forEach((card, idx) => {
      card.classList.remove('active');
      if (idx === currentPolaroidIndex) {
        card.classList.add('active');
      }
    });

    carouselDots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentPolaroidIndex);
    });
  }

  if (galleryNext && galleryPrev) {
    galleryNext.addEventListener('click', () => {
      currentPolaroidIndex = (currentPolaroidIndex + 1) % polaroidCards.length;
      playChime(600, 'sine', 0.2);
      updatePolaroidCarousel();
    });

    galleryPrev.addEventListener('click', () => {
      currentPolaroidIndex = (currentPolaroidIndex - 1 + polaroidCards.length) % polaroidCards.length;
      playChime(550, 'sine', 0.2);
      updatePolaroidCarousel();
    });

    carouselDots.forEach(dot => {
      dot.addEventListener('click', () => {
        currentPolaroidIndex = parseInt(dot.dataset.idx, 10);
        playChime(600, 'sine', 0.2);
        updatePolaroidCarousel();
      });
    });

    // Flip polaroid on tap/click
    polaroidCards.forEach(card => {
      const inner = card.querySelector('.polaroid-inner');
      inner.addEventListener('click', () => {
        card.classList.toggle('flipped');
        playChime(card.classList.contains('flipped') ? 698.46 : 523.25, 'sine', 0.3);
      });
    });
  }

  // --- 7. CHAPTER 4: SECRET GOLD FOIL SCRATCH LETTER ---
  const scratchCanvas = document.getElementById('scratch-canvas');
  const scratchCtx = scratchCanvas ? scratchCanvas.getContext('2d') : null;
  const scratchProgressBox = document.getElementById('scratch-progress-box');
  const scratchFill = document.getElementById('scratch-fill');
  const instantRevealBtn = document.getElementById('instant-reveal-btn');
  const resetScratchBtn = document.getElementById('reset-scratch-btn');

  function initScratchCanvas() {
    if (!scratchCanvas || !scratchCtx) return;
    const parent = scratchCanvas.parentElement;
    scratchCanvas.width = parent.clientWidth || 600;
    scratchCanvas.height = parent.clientHeight || 450;
    
    // Draw Gold Foil Surface
    scratchCtx.globalCompositeOperation = 'source-over';
    const grad = scratchCtx.createLinearGradient(0, 0, scratchCanvas.width, scratchCanvas.height);
    grad.addColorStop(0, '#c79d34');
    grad.addColorStop(0.3, '#f5d77f');
    grad.addColorStop(0.6, '#b8860b');
    grad.addColorStop(1, '#e6ca65');
    scratchCtx.fillStyle = grad;
    scratchCtx.fillRect(0, 0, scratchCanvas.width, scratchCanvas.height);

    // Add Metallic Shimmer Pattern / Text
    scratchCtx.fillStyle = 'rgba(18, 14, 38, 0.85)';
    scratchCtx.font = '600 22px Playfair Display, serif';
    scratchCtx.textAlign = 'center';
    scratchCtx.fillText('✨ Gently Scratch Away the Gold Foil ✨', scratchCanvas.width / 2, scratchCanvas.height / 2 - 15);
    
    scratchCtx.font = '400 15px Inter, sans-serif';
    scratchCtx.fillStyle = 'rgba(18, 14, 38, 0.7)';
    scratchCtx.fillText('Reveal the handwritten letter underneath', scratchCanvas.width / 2, scratchCanvas.height / 2 + 20);

    scratchProgressBox.classList.remove('hidden');
    scratchPercent = 0;
    scratchFill.style.width = '0%';
    isLetterRevealed = false;
    scratchCanvas.style.pointerEvents = 'auto';
    scratchCanvas.style.opacity = '1';
    resetScratchBtn.classList.add('hidden');
  }

  function scratchAt(x, y) {
    if (!scratchCtx || isLetterRevealed) return;
    scratchCtx.globalCompositeOperation = 'destination-out';
    scratchCtx.beginPath();
    scratchCtx.arc(x, y, 36, 0, Math.PI * 2);
    scratchCtx.fill();

    checkScratchProgress();
  }

  let checkCounter = 0;
  function checkScratchProgress() {
    checkCounter++;
    if (checkCounter % 8 !== 0) return; // Check every 8 movements for performance

    const imgData = scratchCtx.getImageData(0, 0, scratchCanvas.width, scratchCanvas.height).data;
    let cleared = 0;
    const totalPixels = imgData.length / 4;
    for (let i = 3; i < imgData.length; i += 16) {
      if (imgData[i] < 128) cleared++;
    }
    const percent = Math.min(100, Math.round((cleared / (totalPixels / 4)) * 100));
    scratchFill.style.width = `${percent}%`;

    if (percent >= 55 && !isLetterRevealed) {
      revealLetterComplete();
    }
  }

  function revealLetterComplete() {
    isLetterRevealed = true;
    scratchCanvas.style.transition = 'opacity 0.8s ease';
    scratchCanvas.style.opacity = '0';
    setTimeout(() => {
      scratchCanvas.style.pointerEvents = 'none';
      scratchProgressBox.classList.add('hidden');
      resetScratchBtn.classList.remove('hidden');
    }, 800);
    playChime(880, 'triangle', 0.6);
  }

  if (scratchCanvas) {
    // Mouse Drag
    scratchCanvas.addEventListener('mousedown', (e) => { isScratching = true; scratchAt(e.offsetX, e.offsetY); });
    scratchCanvas.addEventListener('mousemove', (e) => { if (isScratching) scratchAt(e.offsetX, e.offsetY); });
    window.addEventListener('mouseup', () => { isScratching = false; });

    // Touch Drag
    scratchCanvas.addEventListener('touchstart', (e) => {
      isScratching = true;
      const rect = scratchCanvas.getBoundingClientRect();
      scratchAt(e.touches[0].clientX - rect.left, e.touches[0].clientY - rect.top);
    });
    scratchCanvas.addEventListener('touchmove', (e) => {
      if (!isScratching) return;
      e.preventDefault();
      const rect = scratchCanvas.getBoundingClientRect();
      scratchAt(e.touches[0].clientX - rect.left, e.touches[0].clientY - rect.top);
    });
    window.addEventListener('touchend', () => { isScratching = false; });
  }

  if (instantRevealBtn) {
    instantRevealBtn.addEventListener('click', () => {
      revealLetterComplete();
    });
  }

  if (resetScratchBtn) {
    resetScratchBtn.addEventListener('click', () => {
      initScratchCanvas();
    });
  }

  // --- 8. CHAPTER 5: HEARTBURST & FINALE CELEBRATION ---
  const launchBtn = document.getElementById('launch-heartburst-btn');
  const fireworksCanvas = document.getElementById('fireworks-canvas');
  const fwCtx = fireworksCanvas ? fireworksCanvas.getContext('2d') : null;
  let fwParticles = [];
  let isFireworksRunning = false;

  function launchHeartburst() {
    if (!fireworksCanvas || !fwCtx) return;
    fireworksCanvas.width = window.innerWidth;
    fireworksCanvas.height = window.innerHeight;

    playChime(523.25, 'triangle', 0.3);
    setTimeout(() => playChime(659.25, 'triangle', 0.3), 150);
    setTimeout(() => playChime(783.99, 'triangle', 0.5), 300);

    const colors = ['#ff75a0', '#f5d77f', '#7ee8fa', '#e8a598', '#ffffff'];
    const emojis = ['💖', '✨', '🎉', '🌟', '💕'];

    // Spawn 80 firework / heartburst particles from center or random spots
    for (let i = 0; i < 90; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 8 + 3;
      fwParticles.push({
        x: fireworksCanvas.width / 2 + (Math.random() - 0.5) * 100,
        y: fireworksCanvas.height * 0.65,
        speedX: Math.cos(angle) * speed,
        speedY: Math.sin(angle) * speed - 4,
        gravity: 0.12,
        alpha: 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        emoji: Math.random() > 0.4 ? emojis[Math.floor(Math.random() * emojis.length)] : null,
        radius: Math.random() * 4 + 2,
        decay: Math.random() * 0.015 + 0.01
      });
    }

    if (!isFireworksRunning) {
      isFireworksRunning = true;
      animateFireworks();
    }
  }

  function animateFireworks() {
    if (!fwCtx || fwParticles.length === 0) {
      isFireworksRunning = false;
      if (fwCtx) fwCtx.clearRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);
      return;
    }

    fwCtx.clearRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);

    for (let i = fwParticles.length - 1; i >= 0; i--) {
      const p = fwParticles[i];
      p.x += p.speedX;
      p.speedY += p.gravity;
      p.y += p.speedY;
      p.alpha -= p.decay;

      if (p.alpha <= 0) {
        fwParticles.splice(i, 1);
        continue;
      }

      fwCtx.globalAlpha = p.alpha;
      if (p.emoji) {
        fwCtx.font = '22px serif';
        fwCtx.fillText(p.emoji, p.x, p.y);
      } else {
        fwCtx.beginPath();
        fwCtx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        fwCtx.fillStyle = p.color;
        fwCtx.shadowBlur = 10;
        fwCtx.shadowColor = p.color;
        fwCtx.fill();
        fwCtx.shadowBlur = 0;
      }
    }

    fwCtx.globalAlpha = 1;
    requestAnimationFrame(animateFireworks);
  }

  if (launchBtn) {
    launchBtn.addEventListener('click', launchHeartburst);
  }

  // Friend Reaction / Memory Note
  const sendReactionBtn = document.getElementById('send-reaction-btn');
  const friendNoteInput = document.getElementById('friend-note-input');
  const reactionSuccess = document.getElementById('reaction-success');

  if (sendReactionBtn) {
    // Load saved note if any
    const savedNote = localStorage.getItem('birthday_reaction_note');
    if (savedNote && friendNoteInput) {
      friendNoteInput.value = savedNote;
    }

    sendReactionBtn.addEventListener('click', () => {
      const note = friendNoteInput.value.trim() || "Virtual hug sent across the universe! 💕";
      localStorage.setItem('birthday_reaction_note', note);
      playChime(880, 'triangle', 0.5);
      
      if (reactionSuccess) {
        reactionSuccess.classList.remove('hidden');
      }
      launchHeartburst();
    });
  }

  // --- 9. BOTTOM NAVIGATION BAR HANDLING ---
  const navItems = document.querySelectorAll('.nav-item');
  const chapters = document.querySelectorAll('.chapter');

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      const targetId = item.getAttribute('data-target');
      if (!targetId) return;

      playChime(600, 'sine', 0.2);

      // Update Nav active state
      navItems.forEach(nav => nav.classList.remove('active'));
      item.classList.add('active');

      // Show targeted chapter
      chapters.forEach(ch => {
        if (ch.id === targetId) {
          ch.classList.remove('hidden');
          setTimeout(() => ch.classList.add('active'), 20);
        } else {
          ch.classList.remove('active');
          ch.classList.add('hidden');
        }
      });

      // Special initializations when entering chapters
      if (targetId === 'chapter-stars') {
        initConstellation();
      } else if (targetId === 'chapter-letter' && !isLetterRevealed) {
        initScratchCanvas();
      }

      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  // Initial trigger for canvas if needed
  initConstellation();
  initScratchCanvas();
});
