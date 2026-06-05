(function() {
  'use strict';

  // ==========================================================================
  // 1. THEME SWITCHING (LOCALSTORAGE & PREFERENCE SELECTION)
  // ==========================================================================
  const themeToggleBtn = document.getElementById('themeToggle');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)');

  function getTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      return savedTheme;
    }
    return systemPrefersDark.matches ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    if (theme === 'light') {
      document.body.classList.add('light-mode');
    } else {
      document.body.classList.remove('light-mode');
    }
    localStorage.setItem('theme', theme);
  }

  // Initial Theme Application
  const currentTheme = getTheme();
  applyTheme(currentTheme);

  // Toggle Theme on Click
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const activeTheme = document.body.classList.contains('light-mode') ? 'dark' : 'light';
      applyTheme(activeTheme);
    });
  }

  // Listen for System Preference Changes
  systemPrefersDark.addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) {
      applyTheme(e.matches ? 'dark' : 'light');
    }
  });

  // ==========================================================================
  // 1. MOBILE NAVIGATION
  // ==========================================================================
  const navBurger = document.getElementById('navBurger');
  const mobileMenu = document.getElementById('mobileMenu');

  function setMobileMenuOpen(open) {
    if (!mobileMenu) return;
    mobileMenu.classList.toggle('mobile-menu-open', open);
    document.body.classList.toggle('mobile-menu-open', open);

    if (navBurger) {
      navBurger.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
  }

  if (navBurger && mobileMenu) {
    navBurger.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.contains('mobile-menu-open');
      setMobileMenuOpen(!isOpen);
    });

    mobileMenu.addEventListener('click', (e) => {
      const link = e.target && e.target.closest ? e.target.closest('a') : null;
      if (link) setMobileMenuOpen(false);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    });

    document.addEventListener('click', (e) => {
      const isOpen = mobileMenu.classList.contains('mobile-menu-open');
      if (!isOpen) return;
      const clickedInside = mobileMenu.contains(e.target) || (navBurger && navBurger.contains(e.target));
      if (!clickedInside) setMobileMenuOpen(false);
    });
  }

  // ==========================================================================
  // 2. CURSOR REACTIVE GLOW
  // ==========================================================================
  const glow = document.getElementById('glow');

  let mouseX = 0, mouseY = 0;
  let glowX = 0, glowY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateGlow() {
    // Smooth lerp (linear interpolation) for cursor glow
    glowX += (mouseX - glowX) * 0.08;
    glowY += (mouseY - glowY) * 0.08;
    
    if (glow) {
      glow.style.transform = `translate(${glowX - 225}px, ${glowY - 225}px)`;
    }
    requestAnimationFrame(animateGlow);
  }
  
  // Start glow animation on desktop (hide on mobile via CSS)
  if (window.innerWidth > 768) {
    animateGlow();
  }

  const isMobile = window.innerWidth <= 768;

  // Disable hover-driven mouse effects on touch/mobile
  // (cursor glow is handled via CSS + width guard above)


  // ==========================================================================
  // 3. SPOTLIGHT BORDERS (SHARED GRID CO-ORDINATES)
  // ==========================================================================
  const spotGrids = document.querySelectorAll('.spot-grid');

  spotGrids.forEach(grid => {
    if (isMobile) return;

    grid.addEventListener('mousemove', (e) => {
      const cards = grid.querySelectorAll('.spot-card');
      cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    });
  });

  // ==========================================================================


  // 4. 3D TILT CARDS
  // ==========================================================================
  const tiltCards = document.querySelectorAll('.project-card');

  tiltCards.forEach(card => {
    if (isMobile) return;

    card.addEventListener('mousemove', (e) => {

      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      
      // Calculate rotation angles (max 10 degrees)
      const rotateY = x * 10;
      const rotateX = -y * 10;
      
      card.style.transform = `perspective(800px) rotateY(${rotateY}deg) rotateX(${rotateX}deg) scale(1.01)`;
      
      // Set spotlight inside card
      const spot = card.querySelector('.spotlight');
      if (spot) {
        spot.style.opacity = '1';
        spot.style.background = `radial-gradient(circle 200px at ${e.clientX - rect.left}px ${e.clientY - rect.top}px, rgba(var(--accent-rgb), 0.08) 0%, transparent 75%)`;
      }
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg) scale(1)';
      const spot = card.querySelector('.spotlight');
      if (spot) {
        spot.style.opacity = '0';
      }
    });
  });

  // ==========================================================================
  // 5. MAGNETIC BUTTONS
  // ==========================================================================
  const magneticWraps = document.querySelectorAll('.magnetic-btn-wrap');

  if (isMobile) {
    // Disable magnetic transforms on touch/mobile to prevent jitter
    magneticWraps.forEach(wrap => {
      const btn = wrap.querySelector('.btn-contact');
      if (btn) btn.style.transform = 'translate(0, 0)';
    });
  } else {


  magneticWraps.forEach(wrap => {
    const btn = wrap.querySelector('.btn-contact');
    if (!btn) return;

    wrap.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      // Pull strength (0.35 factor)
      const pullX = (e.clientX - centerX) * 0.35;
      const pullY = (e.clientY - centerY) * 0.35;
      
      btn.style.transform = `translate(${pullX}px, ${pullY}px)`;
    });

    wrap.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0, 0)';
    });
  });
  }

  // ==========================================================================
  // 6. TEXT SCRAMBLE DECODE ENGINE
  // ==========================================================================

  const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&*';

  function scramble(element, finalText, duration = 1200) {
    const length = finalText.length;
    let startTime = null;
    const resolved = new Array(length).fill(false);

    function tick(timestamp) {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);

      let outputHtml = '';
      for (let i = 0; i < length; i++) {
        if (finalText[i] === ' ') {
          outputHtml += ' ';
          continue;
        }

        // Distribute resolution times across duration
        const charThreshold = (i / length) * 0.7 + 0.15;
        
        if (progress >= charThreshold) {
          resolved[i] = true;
          outputHtml += `<span class="char resolved">${finalText[i]}</span>`;
        } else {
          const randomGlyph = glyphs[Math.floor(Math.random() * glyphs.length)];
          outputHtml += `<span class="char scrambling">${randomGlyph}</span>`;
        }
      }
      
      element.innerHTML = outputHtml;

      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    }

    requestAnimationFrame(tick);
  }

  // Auto-scramble on Page Load & Intersection Observer for Scroll
  const scrollScrambles = document.querySelectorAll('[data-scramble-scroll]');
  
  const observerOptions = {
    root: null,
    threshold: 0.1,
    once: true
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const text = el.dataset.scrambleScroll || el.innerText;
        el.classList.add('scramble-text');
        
        // Short delay to feel deliberate
        setTimeout(() => {
          scramble(el, text, 1400);
        }, 150);
        
        observer.unobserve(el);
      }
    });
  }, observerOptions);

  scrollScrambles.forEach(el => {
    // Set immediate random placeholder representation
    const text = el.dataset.scrambleScroll || el.innerText;
    el.innerHTML = text.split('').map(c => {
      if (c === ' ') return ' ';
      return `<span class="char scrambling">${glyphs[Math.floor(Math.random() * glyphs.length)]}</span>`;
    }).join('');
    
    observer.observe(el);
  });

  // Hover Scrambles (re-triggers on mouseover)
  const hoverScrambles = document.querySelectorAll('[data-scramble-hover]');
  
  hoverScrambles.forEach(el => {
    const originalText = el.dataset.scrambleHover || el.innerText;
    el.classList.add('scramble-text');

    el.addEventListener('mouseenter', () => {
      scramble(el, originalText, 800);
    });
  });

})();
