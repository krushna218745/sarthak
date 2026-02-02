/* ═══════════════════════════════════════════════════════════════════════════
   SKYVERSE — A Digital Tribute to Sarthak
   JavaScript: Orchestrating the Experience
   ═══════════════════════════════════════════════════════════════════════════ */

// ─────────────────────────────────────────────────────────────────────────────
// MESSAGES — Personal Tributes from SKY
// ─────────────────────────────────────────────────────────────────────────────
const messages = [
  {
    text: "SKY wouldn't be the same without you. You're not just a member — you're the glue that holds us together.",
    from: "SKY Family"
  },
  {
    text: "Every group needs someone who stays calm when everything goes wrong. That's you, and that's priceless.",
    from: "Your Friends"
  },
  {
    text: "You don't seek attention, but your presence is always felt. That's the mark of someone truly great.",
    from: "SKY"
  },
  {
    text: "Legends aren't born — they're built through consistency, kindness, and showing up when it matters. Like you.",
    from: "Your SKY Family"
  },
  {
    text: "Thank you for being someone we can always count on. You make this group feel like home.",
    from: "SKY Forever"
  },
  {
    text: "Your quiet strength inspires us more than you know. Keep being the incredible person you are.",
    from: "SKY"
  }
];

// ─────────────────────────────────────────────────────────────────────────────
// STATE MANAGEMENT
// ─────────────────────────────────────────────────────────────────────────────
let currentMessageIndex = -1;
let experienceStarted = false;
let candlesBlown = false;
let currentSection = 'gateway';
const sections = ['gateway', 'reveal', 'essence', 'voices', 'celebration', 'closing'];

// ─────────────────────────────────────────────────────────────────────────────
// INITIALIZATION
// ─────────────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  createStars();
  initCursorGlow();
  initEventListeners();
  updateMessageCounter();
});

// ─────────────────────────────────────────────────────────────────────────────
// STARS BACKGROUND — Ambient Particle System
// ─────────────────────────────────────────────────────────────────────────────
function createStars() {
  const container = document.getElementById('starsContainer');
  const starCount = Math.min(100, Math.floor(window.innerWidth / 10));
  
  for (let i = 0; i < starCount; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.setProperty('--duration', `${3 + Math.random() * 4}s`);
    star.style.setProperty('--delay', `${Math.random() * 5}s`);
    star.style.setProperty('--max-opacity', `${0.3 + Math.random() * 0.5}`);
    container.appendChild(star);
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// CURSOR GLOW — Ambient Light Following Mouse
// ─────────────────────────────────────────────────────────────────────────────
function initCursorGlow() {
  const glow = document.getElementById('cursorGlow');
  let mouseX = 0, mouseY = 0;
  let glowX = 0, glowY = 0;
  
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });
  
  // Smooth follow animation
  function animateGlow() {
    const ease = 0.08;
    glowX += (mouseX - glowX) * ease;
    glowY += (mouseY - glowY) * ease;
    glow.style.left = `${glowX}px`;
    glow.style.top = `${glowY}px`;
    requestAnimationFrame(animateGlow);
  }
  
  animateGlow();
}

// ─────────────────────────────────────────────────────────────────────────────
// EVENT LISTENERS
// ─────────────────────────────────────────────────────────────────────────────
function initEventListeners() {
  // Enter button
  const enterBtn = document.getElementById('enterBtn');
  enterBtn.addEventListener('click', enterExperience);
  
  // Message button
  const messageBtn = document.getElementById('nextMessageBtn');
  messageBtn.addEventListener('click', showNextMessage);
  
  // Cake interaction
  const cakeContainer = document.getElementById('cakeContainer');
  cakeContainer.addEventListener('click', blowCandles);
  
  // Navigation dots
  document.querySelectorAll('.nav-dot').forEach(dot => {
    dot.addEventListener('click', (e) => {
      const section = e.target.dataset.section;
      navigateToSection(section);
    });
  });
  
  // Scroll handling
  window.addEventListener('scroll', handleScroll, { passive: true });
  
  // Keyboard navigation
  document.addEventListener('keydown', handleKeyboard);
}

// ─────────────────────────────────────────────────────────────────────────────
// ENTER EXPERIENCE — The Gateway Transition
// ─────────────────────────────────────────────────────────────────────────────
function enterExperience() {
  if (experienceStarted) return;
  experienceStarted = true;
  
  const gateway = document.getElementById('gateway');
  const enterBtn = document.getElementById('enterBtn');
  
  // Button feedback
  enterBtn.style.transform = 'scale(0.95)';
  enterBtn.style.opacity = '0.8';
  
  // Fade out gateway
  gateway.style.transition = 'opacity 1s ease, transform 1s ease';
  gateway.style.opacity = '0';
  gateway.style.transform = 'scale(1.05)';
  
  setTimeout(() => {
    gateway.classList.add('hidden-act');
    
    // Show all sections
    sections.slice(1).forEach(sectionId => {
      document.getElementById(sectionId).classList.remove('hidden-act');
    });
    
    // Show navigation elements
    document.getElementById('navDots').classList.add('visible');
    document.getElementById('progressBar').classList.add('visible');
    
    // Start reveal animation
    setTimeout(() => {
      animateRevealSection();
    }, 100);
    
    // Scroll to reveal section
    document.getElementById('reveal').scrollIntoView({ behavior: 'smooth' });
  }, 1000);
}

// ─────────────────────────────────────────────────────────────────────────────
// REVEAL SECTION — Name Animation
// ─────────────────────────────────────────────────────────────────────────────
function animateRevealSection() {
  // Animate pretext words
  const pretextWords = document.querySelectorAll('.pretext-word');
  pretextWords.forEach((word, index) => {
    setTimeout(() => {
      word.classList.add('visible');
    }, 300 + index * 150);
  });
  
  // Animate name characters
  const nameChars = document.querySelectorAll('.name-char');
  nameChars.forEach((char, index) => {
    setTimeout(() => {
      char.classList.add('visible');
    }, 900 + index * 100);
  });
  
  // Animate subtitle and badge
  setTimeout(() => {
    document.querySelector('.name-subtitle').classList.add('visible');
  }, 1700);
  
  setTimeout(() => {
    document.querySelector('.core-badge').classList.add('visible');
  }, 2000);
}

// ─────────────────────────────────────────────────────────────────────────────
// SCROLL HANDLING — Section Reveals & Progress
// ─────────────────────────────────────────────────────────────────────────────
function handleScroll() {
  if (!experienceStarted) return;
  
  updateProgress();
  revealOnScroll();
  updateActiveNavDot();
}

function updateProgress() {
  const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollProgress = (window.scrollY / scrollHeight) * 100;
  document.getElementById('progressFill').style.width = `${scrollProgress}%`;
}

function revealOnScroll() {
  const viewportHeight = window.innerHeight;
  const triggerPoint = viewportHeight * 0.75;
  
  // Reveal section titles
  document.querySelectorAll('.section-title').forEach(title => {
    const rect = title.getBoundingClientRect();
    if (rect.top < triggerPoint) {
      title.classList.add('visible');
    }
  });
  
  // Reveal trait cards
  document.querySelectorAll('.trait-card').forEach(card => {
    const rect = card.getBoundingClientRect();
    if (rect.top < triggerPoint) {
      card.classList.add('visible');
    }
  });
  
  // Reveal voices section elements
  const voicesIntro = document.querySelector('.voices-intro');
  if (voicesIntro) {
    const rect = voicesIntro.getBoundingClientRect();
    if (rect.top < triggerPoint) {
      voicesIntro.classList.add('visible');
      document.querySelector('.message-card').classList.add('visible');
    }
  }
  
  // Reveal celebration section elements
  const celebrationIntro = document.querySelector('.celebration-intro');
  if (celebrationIntro) {
    const rect = celebrationIntro.getBoundingClientRect();
    if (rect.top < triggerPoint) {
      celebrationIntro.classList.add('visible');
      document.querySelector('.cake-stage').classList.add('visible');
    }
  }
  
  // Reveal closing section elements
  const closingQuote = document.querySelector('.closing-quote');
  if (closingQuote) {
    const rect = closingQuote.getBoundingClientRect();
    if (rect.top < triggerPoint) {
      closingQuote.classList.add('visible');
      setTimeout(() => {
        document.querySelector('.sky-signature').classList.add('visible');
      }, 200);
      setTimeout(() => {
        document.querySelector('.final-message').classList.add('visible');
      }, 400);
    }
  }
}

function updateActiveNavDot() {
  const viewportMiddle = window.innerHeight / 2;
  let activeSection = 'reveal';
  
  sections.slice(1).forEach(sectionId => {
    const section = document.getElementById(sectionId);
    const rect = section.getBoundingClientRect();
    
    if (rect.top <= viewportMiddle && rect.bottom >= viewportMiddle) {
      activeSection = sectionId;
    }
  });
  
  document.querySelectorAll('.nav-dot').forEach(dot => {
    dot.classList.toggle('active', dot.dataset.section === activeSection);
  });
  
  currentSection = activeSection;
}

// ─────────────────────────────────────────────────────────────────────────────
// NAVIGATION — Section Jumping
// ─────────────────────────────────────────────────────────────────────────────
function navigateToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' });
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// KEYBOARD NAVIGATION
// ─────────────────────────────────────────────────────────────────────────────
function handleKeyboard(e) {
  if (!experienceStarted) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      enterExperience();
    }
    return;
  }
  
  if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
    e.preventDefault();
    navigateNext();
  } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
    e.preventDefault();
    navigatePrevious();
  }
}

function navigateNext() {
  const currentIndex = sections.indexOf(currentSection);
  if (currentIndex < sections.length - 1) {
    navigateToSection(sections[currentIndex + 1]);
  }
}

function navigatePrevious() {
  const currentIndex = sections.indexOf(currentSection);
  if (currentIndex > 1) { // Skip gateway
    navigateToSection(sections[currentIndex - 1]);
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// MESSAGES — Carousel System
// ─────────────────────────────────────────────────────────────────────────────
function showNextMessage() {
  const textElement = document.getElementById('messageText');
  const btn = document.getElementById('nextMessageBtn');
  
  // Add changing animation
  textElement.classList.add('changing');
  
  // Increment index
  currentMessageIndex = (currentMessageIndex + 1) % messages.length;
  
  setTimeout(() => {
    const message = messages[currentMessageIndex];
    textElement.textContent = message.text;
    document.querySelector('.message-from').textContent = `— ${message.from}`;
    
    textElement.classList.remove('changing');
    updateMessageCounter();
    
    // Update button text after first click
    btn.querySelector('.btn-label').textContent = 'Next message';
  }, 300);
}

function updateMessageCounter() {
  document.getElementById('messageIndex').textContent = currentMessageIndex + 1;
  document.getElementById('messageTotal').textContent = messages.length;
}

// ─────────────────────────────────────────────────────────────────────────────
// CAKE INTERACTION — Blow Candles & Celebrate
// ─────────────────────────────────────────────────────────────────────────────
function blowCandles() {
  if (candlesBlown) return;
  candlesBlown = true;
  
  const flames = document.querySelectorAll('.flame');
  const cakeGlow = document.querySelector('.cake-glow');
  const instruction = document.getElementById('cakeInstruction');
  const birthdayMessage = document.getElementById('birthdayMessage');
  
  // Blow out flames with stagger
  flames.forEach((flame, index) => {
    setTimeout(() => {
      flame.classList.add('blown-out');
    }, index * 150);
  });
  
  // Hide glow
  setTimeout(() => {
    cakeGlow.classList.add('hidden');
  }, 500);
  
  // Update instruction
  instruction.style.opacity = '0';
  
  // Trigger confetti
  setTimeout(() => {
    createConfetti();
    
    // Show birthday message
    setTimeout(() => {
      birthdayMessage.classList.remove('hidden');
      birthdayMessage.classList.add('visible');
    }, 500);
  }, 600);
}

// ─────────────────────────────────────────────────────────────────────────────
// CONFETTI — Celebration Effect
// ─────────────────────────────────────────────────────────────────────────────
function createConfetti() {
  const container = document.getElementById('confettiContainer');
  const colors = ['#6b8cce', '#88c0d0', '#a3d9e8', '#f4c56b', '#e8a87c', '#ffd97d', '#e8f0f5'];
  const shapes = ['square', 'circle'];
  const confettiCount = 80;
  
  for (let i = 0; i < confettiCount; i++) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    
    const color = colors[Math.floor(Math.random() * colors.length)];
    const shape = shapes[Math.floor(Math.random() * shapes.length)];
    
    confetti.style.left = `${Math.random() * 100}%`;
    confetti.style.backgroundColor = color;
    confetti.style.borderRadius = shape === 'circle' ? '50%' : '2px';
    confetti.style.width = `${5 + Math.random() * 10}px`;
    confetti.style.height = confetti.style.width;
    confetti.style.animationDelay = `${Math.random() * 0.5}s`;
    confetti.style.animationDuration = `${2 + Math.random() * 2}s`;
    
    container.appendChild(confetti);
    
    // Trigger animation
    requestAnimationFrame(() => {
      confetti.classList.add('animate');
    });
    
    // Cleanup
    setTimeout(() => {
      confetti.remove();
    }, 4000);
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// UTILITY FUNCTIONS
// ─────────────────────────────────────────────────────────────────────────────
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Handle window resize
window.addEventListener('resize', debounce(() => {
  // Recreate stars on resize
  const container = document.getElementById('starsContainer');
  container.innerHTML = '';
  createStars();
}, 250));

// ─────────────────────────────────────────────────────────────────────────────
// PERFORMANCE — Intersection Observer for Animations
// ─────────────────────────────────────────────────────────────────────────────
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1
};

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
    }
  });
}, observerOptions);

// Observe sections when experience starts
function initSectionObservers() {
  document.querySelectorAll('.act').forEach(section => {
    sectionObserver.observe(section);
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// EASTER EGG — Konami Code
// ─────────────────────────────────────────────────────────────────────────────
const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;

document.addEventListener('keydown', (e) => {
  if (e.key === konamiCode[konamiIndex]) {
    konamiIndex++;
    if (konamiIndex === konamiCode.length) {
      triggerEasterEgg();
      konamiIndex = 0;
    }
  } else {
    konamiIndex = 0;
  }
});

function triggerEasterEgg() {
  // Create a special message overlay
  const overlay = document.createElement('div');
  overlay.style.cssText = `
    position: fixed;
    inset: 0;
    background: rgba(5, 5, 8, 0.95);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10000;
    opacity: 0;
    transition: opacity 0.5s;
  `;
  
  overlay.innerHTML = `
    <div style="text-align: center; color: #88c0d0;">
      <h2 style="font-size: 2rem; margin-bottom: 1rem;">🎮 Secret Found!</h2>
      <p style="font-size: 1.25rem;">You're officially a legend, just like Sarthak.</p>
      <p style="margin-top: 2rem; opacity: 0.6; font-size: 0.875rem;">Click anywhere to close</p>
    </div>
  `;
  
  document.body.appendChild(overlay);
  requestAnimationFrame(() => overlay.style.opacity = '1');
  
  overlay.addEventListener('click', () => {
    overlay.style.opacity = '0';
    setTimeout(() => overlay.remove(), 500);
  });
}
