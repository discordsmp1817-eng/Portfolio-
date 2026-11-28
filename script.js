function runPortfolioAnimations() {

  // 0. ENTRY ANIMATION
  //    Logo appears centered -> travels to the navbar logo -> overlay wipes away to reveal the site
  (function runEntryAnimation() {
    const root = document.documentElement;
    if (!root.classList.contains('intro-active')) return; // skipped (e.g. reduced motion)

    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);

    const overlay = document.getElementById('introOverlay');
    const navLogo = document.querySelector('.header .logo');
    let flyLogo = null;
    let done = false;

    const finish = () => {
      if (done) return;
      done = true;
      root.classList.remove('intro-active', 'intro-wipe');
      if (flyLogo) flyLogo.remove();
      if (overlay) overlay.remove();
      window.dispatchEvent(new CustomEvent('portfolio:intro-wipe'));
    };

    if (!overlay || !navLogo || !navLogo.animate) { finish(); return; }

    // Wait for the web font so measurements are accurate (but never wait more than 2s)
    const fontsReady = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
    const timeout = new Promise(resolve => setTimeout(resolve, 2000));

    Promise.race([fontsReady, timeout]).then(() => {
      // Build the flying logo as a clone of the navbar logo
      flyLogo = document.createElement('div');
      flyLogo.className = 'intro-logo';
      flyLogo.setAttribute('aria-hidden', 'true');
      flyLogo.innerHTML = navLogo.innerHTML;
      // The logo mark is sized in em, so this font-size sets the splash size (mark = 1.9 x font-size)
      flyLogo.style.fontSize = Math.round(Math.min(Math.max(Math.min(window.innerWidth, window.innerHeight) * 0.14, 48), 84)) + 'px';
      document.body.appendChild(flyLogo);

      // Long names: shrink the big logo so it always fits on screen
      const maxW = window.innerWidth * 0.84;
      const naturalW = flyLogo.getBoundingClientRect().width;
      if (naturalW > maxW) {
        flyLogo.style.fontSize = (parseFloat(flyLogo.style.fontSize) * maxW / naturalW).toFixed(1) + 'px';
      }

      // Measure
      const fly = flyLogo.getBoundingClientRect();           // natural size, top-left at (0,0)
      const target = navLogo.getBoundingClientRect();        // real navbar logo position
      const startX = window.innerWidth / 2 - fly.width / 2;
      const startY = window.innerHeight / 2 - fly.height / 2;
      const endX = target.left + target.width / 2 - fly.width / 2;
      const endY = target.top + target.height / 2 - fly.height / 2;
      const endScale = target.width / fly.width;

      const centered = `translate(${startX}px, ${startY}px) scale(1)`;
      const docked = `translate(${endX}px, ${endY}px) scale(${endScale})`;

      // Step 1: logo appears in the center
      const appear = flyLogo.animate([
        { opacity: 0, transform: `translate(${startX}px, ${startY + 24}px) scale(0.92)` },
        { opacity: 1, transform: centered }
      ], { duration: 800, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'forwards' });

      appear.onfinish = () => {
        // Step 2: hold a beat, then travel to the navbar logo position
        setTimeout(() => {
          const travel = flyLogo.animate([
            { transform: centered },
            { transform: docked }
          ], { duration: 1100, easing: 'cubic-bezier(0.76, 0, 0.24, 1)', fill: 'forwards' });

          travel.onfinish = () => {
            // Step 3: reveal the website (overlay wipes up, hero scroll-reveals + nav links start)
            root.classList.add('intro-wipe');
            window.dispatchEvent(new CustomEvent('portfolio:intro-wipe'));
            let wiped = false;
            const wipeDone = () => { if (!wiped) { wiped = true; finish(); } };
            overlay.addEventListener('transitionend', wipeDone, { once: true });
            setTimeout(wipeDone, 1200); // fallback
          };
        }, 450);
      };
    });
  })();

  // 0b. HYPERSPEED BACKGROUND (fixed behind the whole page)
  const hyperHost = document.getElementById('hyperspeed');
  if (hyperHost && window.Hyperspeed && !hyperHost.dataset.initialized) {
    hyperHost.dataset.initialized = 'true';
    try {
      new window.Hyperspeed(hyperHost, {
        curve: 'winding',
        curvature: 1,
        speed: 1,
        boost: 3,
        fov: 90,
        boostFov: 130,
        lanes: 3,
        roadWidth: 10,
        medianWidth: 2,
        density: 40,
        trailLength: 1,
        lightSize: 1,
        poles: 20,
        dust: 100,
        glow: 0.6,
        reflections: 0.5,
        roadOpacity: 0.1,
        steer: 0.35,
        tailColors: ['#d856bf', '#6750a2', '#c247ac'],
        headColors: ['#03b3c3', '#0e5ea5', '#324555'],
        poleColors: ['#03b3c3'],
        interactive: true,
        reducedMotion: 'ignore'
      });
    } catch (err) {
      console.error('Hyperspeed error:', err);
    }
  }

  const prefersReducedMotion = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const hasFinePointer = Boolean(window.matchMedia && window.matchMedia('(pointer: fine)').matches);

  // 1. CUSTOM CURSOR
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');

  if (cursorDot && cursorRing && hasFinePointer && !prefersReducedMotion) {
    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let cursorRaf = null;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
    }, { passive: true });

    function renderCursor() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      cursorRing.style.transform = `translate(${ringX}px, ${ringY}px)`;
      cursorRaf = requestAnimationFrame(renderCursor);
    }
    cursorRaf = requestAnimationFrame(renderCursor);

    const interactive = document.querySelectorAll('a, button, .project-card, .creative-service-card');
    interactive.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursorRing.style.width = '54px';
        cursorRing.style.height = '54px';
        cursorRing.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
      });
      el.addEventListener('mouseleave', () => {
        cursorRing.style.width = '36px';
        cursorRing.style.height = '36px';
        cursorRing.style.backgroundColor = 'transparent';
      });
    });

    window.addEventListener('pagehide', () => {
      if (cursorRaf !== null) cancelAnimationFrame(cursorRaf);
    });
  }

  // 2. NAVBAR
  const navbar = document.getElementById('navbar');
  const navProgress = document.getElementById('navProgress');
  const desktopNav = document.querySelector('.desktop-nav');
  const navIndicator = document.getElementById('navIndicator');
  const navLinks = document.querySelectorAll('.desktop-nav .nav-link');
  const navContent = navbar ? navbar.querySelector('.nav-content') : null;
  const spyIds = ['services', 'work', 'about', 'contact'];
  let activeLink = null;
  let hoverLink = null;
  let navTicking = false;

  function moveIndicator(link, instant) {
    if (!navIndicator || !desktopNav) return;
    if (!link) { navIndicator.style.opacity = '0'; return; }
    const nr = desktopNav.getBoundingClientRect();
    const r = link.getBoundingClientRect();
    if (instant || navIndicator.style.opacity !== '1') {
      navIndicator.style.transition = 'none';
    }
    navIndicator.style.width = r.width + 'px';
    navIndicator.style.transform = `translateX(${r.left - nr.left - desktopNav.clientLeft}px)`;
    navIndicator.style.opacity = '1';
    if (instant || navIndicator.style.transition === 'none') {
      void navIndicator.offsetWidth;
      navIndicator.style.transition = '';
    }
  }

  function updateNav() {
    if (!navbar) return;
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 40);
    navbar.classList.remove('nav-hidden');

    if (navProgress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      navProgress.style.setProperty('--p', (max > 0 ? Math.min(y / max, 1) : 0).toFixed(4));
    }

    const mid = window.innerHeight * 0.4;
    let current = null;
    spyIds.forEach(id => {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= mid) current = id;
    });
    const link = current ? document.querySelector(`.desktop-nav .nav-link[data-section="${current}"]`) : null;
    if (link !== activeLink) {
      if (activeLink) activeLink.classList.remove('active');
      if (link) link.classList.add('active');
      activeLink = link;
      if (!hoverLink) moveIndicator(activeLink);
    }
  }

  window.addEventListener('scroll', () => {
    if (navTicking) return;
    navTicking = true;
    requestAnimationFrame(() => { updateNav(); navTicking = false; });
  }, { passive: true });

  navLinks.forEach(link => {
    link.addEventListener('mouseenter', () => { hoverLink = link; moveIndicator(link); });
    link.addEventListener('focus', () => { hoverLink = link; moveIndicator(link); });
  });
  if (desktopNav) {
    desktopNav.addEventListener('mouseleave', () => { hoverLink = null; moveIndicator(activeLink); });
  }
  if (navContent) {
    navContent.addEventListener('transitionend', (e) => {
      if (e.propertyName === 'max-width') moveIndicator(hoverLink || activeLink, true);
    });
  }
  window.addEventListener('resize', () => moveIndicator(hoverLink || activeLink, true));
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => moveIndicator(hoverLink || activeLink, true));
  }
  updateNav();

  // Magnetic "Hire Me" button
  const navBtn = document.querySelector('.nav-btn');
  if (navBtn && window.matchMedia('(pointer: fine)').matches) {
    navBtn.addEventListener('mousemove', (e) => {
      const r = navBtn.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) * 0.25;
      const y = (e.clientY - (r.top + r.height / 2)) * 0.35;
      navBtn.style.transform = `translate(${x}px, ${y}px)`;
    });
    navBtn.addEventListener('mouseleave', () => { navBtn.style.transform = ''; });
  }

  // 3. MOBILE MENU TOGGLE
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-link, .mobile-btn');

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      mobileMenu.classList.toggle('open');
      document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // 5. 3D CARD TILT ON SERVICES
  const tiltCards = document.querySelectorAll('.creative-service-card');
  if (hasFinePointer && !prefersReducedMotion) {
    tiltCards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        if (!card.classList.contains('is-revealed')) return;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -6;
        const rotateY = ((x - centerX) / centerX) * 6;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  // 6. BIDIRECTIONAL SCROLL-REVEAL ENGINE
  (function initScrollReveals() {
    const root = document.documentElement;
    const allRevealElements = Array.from(document.querySelectorAll('[data-reveal]'));
    if (allRevealElements.length === 0) return;

    root.classList.add('reveal-ready');

    allRevealElements.forEach((el) => {
      const dur = el.getAttribute('data-reveal-dur');
      const delay = el.getAttribute('data-reveal-delay');
      if (dur) el.style.setProperty('--reveal-dur', `${dur}ms`);
      if (delay) el.style.setProperty('--reveal-delay', `${delay}ms`);
    });

    if (!('IntersectionObserver' in window)) {
      allRevealElements.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observedElements = allRevealElements.filter((el) => {
      const parentCard = el.closest('.project-card');
      return !parentCard || parentCard === el;
    });

    const statTimers = new WeakMap();
    const statRafs = new WeakMap();

    const cancelStatAnim = (counterEl) => {
      const timer = statTimers.get(counterEl);
      if (timer) { clearTimeout(timer); statTimers.delete(counterEl); }
      const raf = statRafs.get(counterEl);
      if (raf) { cancelAnimationFrame(raf); statRafs.delete(counterEl); }
    };

    const resetStatCounter = (el) => {
      el.querySelectorAll('[data-count-to]').forEach((counterEl) => {
        cancelStatAnim(counterEl);
        counterEl.dataset.counted = 'false';
        const suffix = counterEl.getAttribute('data-count-suffix') || '';
        counterEl.textContent = `0${suffix}`;
      });
    };

    const startStatCounter = (el) => {
      const baseDelay = parseInt(el.getAttribute('data-reveal-delay') || '0', 10) || 0;
      el.querySelectorAll('[data-count-to]').forEach((counterEl) => {
        if (counterEl.dataset.counted === 'true') return;
        const target = parseInt(counterEl.getAttribute('data-count-to') || '0', 10);
        const suffix = counterEl.getAttribute('data-count-suffix') || '';
        if (!Number.isFinite(target) || target <= 0) return;

        counterEl.dataset.counted = 'true';
        cancelStatAnim(counterEl);
        counterEl.textContent = `0${suffix}`;

        const duration = target <= 5 ? 950 : 1150;
        const timer = setTimeout(() => {
          statTimers.delete(counterEl);
          const start = performance.now();
          const tick = (now) => {
            const raw = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - raw, 3);
            const current = raw >= 1 ? target : Math.round(eased * target);
            counterEl.textContent = `${current}${suffix}`;
            if (raw < 1) {
              statRafs.set(counterEl, requestAnimationFrame(tick));
            } else {
              statRafs.delete(counterEl);
            }
          };
          statRafs.set(counterEl, requestAnimationFrame(tick));
        }, baseDelay);
        statTimers.set(counterEl, timer);
      });
    };

    observedElements.forEach((el) => resetStatCounter(el));

    const setRevealState = (el, visible) => {
      if (visible) {
        el.classList.add('is-revealed');
        startStatCounter(el);
      } else {
        el.classList.remove('is-revealed');
        resetStatCounter(el);
        if (el.style.transform) el.style.transform = '';
      }

      if (el.classList.contains('project-card')) {
        el.querySelectorAll('[data-reveal]').forEach((child) => {
          if (visible) {
            child.classList.add('is-revealed');
          } else {
            child.classList.remove('is-revealed');
            if (child.style.transform) child.style.transform = '';
          }
        });
      }
    };

    const getBucket = (el) => {
      const dir = el.getAttribute('data-reveal');
      if (dir === 'up') return 'up';
      if (dir === 'down') return 'down';
      return 'base';
    };

    const heroSection = document.getElementById('home');
    const heroSet = new Set(
      heroSection ? observedElements.filter((el) => heroSection.contains(el)) : []
    );

    let heroObserved = false;
    let enterObservers = {};
    let exitObservers = {};

    const disconnectAll = () => {
      Object.values(enterObservers).forEach((obs) => obs.disconnect());
      Object.values(exitObservers).forEach((obs) => obs.disconnect());
      enterObservers = {};
      exitObservers = {};
    };

    const buildObservers = () => {
      disconnectAll();
      const mobile = window.innerWidth <= 768;

      const enterMargins = mobile
        ? { base: '-14px 0px -18px 0px', up: '-44px 0px 12px 0px', down: '16px 0px -48px 0px' }
        : { base: '-24px 0px -32px 0px', up: '-75px 0px 23px 0px', down: '30px 0px -87px 0px' };

      const exitMargins = mobile
        ? { base: '10px 0px 10px 0px', up: '40px 0px 10px 0px', down: '10px 0px 40px 0px' }
        : { base: '12px 0px 12px 0px', up: '68px 0px 12px 0px', down: '12px 0px 68px 0px' };

      ['base', 'up', 'down'].forEach((bucket) => {
        enterObservers[bucket] = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setRevealState(entry.target, true);
          });
        }, { threshold: 0.01, rootMargin: enterMargins[bucket] });

        exitObservers[bucket] = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) setRevealState(entry.target, false);
          });
        }, { threshold: 0, rootMargin: exitMargins[bucket] });
      });

      observedElements.forEach((el) => {
        if (heroSet.has(el) && !heroObserved) return;
        const bucket = getBucket(el);
        enterObservers[bucket].observe(el);
        exitObservers[bucket].observe(el);
      });
    };

    const revealVisibleEdges = () => {
      const vh = window.innerHeight;
      const sy = window.scrollY;
      const maxY = document.documentElement.scrollHeight;
      const atTop = sy <= 4 && heroObserved;
      const atBottom = vh + sy >= maxY - 6;
      if (!atTop && !atBottom) return;

      observedElements.forEach((el) => {
        if (el.classList.contains('is-revealed')) return;
        if (heroSet.has(el) && !heroObserved) return;
        const rect = el.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top <= vh + 70) {
          setRevealState(el, true);
        }
      });
    };

    let edgeTicking = false;
    const onScrollRevealCheck = () => {
      if (edgeTicking) return;
      edgeTicking = true;
      requestAnimationFrame(() => {
        revealVisibleEdges();
        edgeTicking = false;
      });
    };
    window.addEventListener('scroll', onScrollRevealCheck, { passive: true });

    buildObservers();

    const bpQuery = window.matchMedia ? window.matchMedia('(max-width: 768px)') : null;
    const onBreakpointChange = () => buildObservers();
    if (bpQuery && bpQuery.addEventListener) {
      bpQuery.addEventListener('change', onBreakpointChange);
    }

    const startHeroObservation = () => {
      if (heroObserved) return;
      heroObserved = true;
      requestAnimationFrame(() => {
        heroSet.forEach((el) => {
          const bucket = getBucket(el);
          if (enterObservers[bucket]) enterObservers[bucket].observe(el);
          if (exitObservers[bucket]) exitObservers[bucket].observe(el);
        });
        revealVisibleEdges();
      });
    };

    if (!root.classList.contains('intro-active') || root.classList.contains('intro-wipe')) {
      startHeroObservation();
    } else {
      window.addEventListener('portfolio:intro-wipe', startHeroObservation, { once: true });
      setTimeout(() => {
        if (!root.classList.contains('intro-active') || root.classList.contains('intro-wipe')) {
          startHeroObservation();
        }
      }, 9100);
    }

    window.addEventListener('pagehide', () => {
      disconnectAll();
      window.removeEventListener('scroll', onScrollRevealCheck);
      if (bpQuery && bpQuery.removeEventListener) {
        bpQuery.removeEventListener('change', onBreakpointChange);
      }
    });
  })();

  // 7. BACK TO TOP BUTTON
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

if (document.readyState === 'complete' || document.readyState === 'interactive') {
  setTimeout(runPortfolioAnimations, 100);
} else {
  window.addEventListener('DOMContentLoaded', () => {
    setTimeout(runPortfolioAnimations, 100);
  });
}