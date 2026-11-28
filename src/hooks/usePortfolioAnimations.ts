import { useEffect } from 'react';
import { Hyperspeed } from '../utils/hyperspeed';
import {
  computeCardTilt,
  computeEntryFlightTransforms,
  computeMagneticOffset,
  computeScrollProgress,
  computeSplashFontSize,
  easeOutCubicCount,
} from '../utils/animationMath';

export function usePortfolioAnimations() {
  useEffect(() => {
    const cleanups: Array<() => void> = [];
    const timers = new Set<number>();
    const rafs = new Set<number>();

    const addTimer = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => {
        timers.delete(id);
        fn();
      }, ms);
      timers.add(id);
      return id;
    };

    const clearTimer = (id: number) => {
      window.clearTimeout(id);
      timers.delete(id);
    };

    const prefersReducedMotion = Boolean(
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
    const hasFinePointer = Boolean(
      window.matchMedia && window.matchMedia('(pointer: fine)').matches
    );

    // ------------------------------------------------------------------------
    // 0. OPENING / ENTRY ANIMATION
    //    Logo fades in centered -> holds -> flies to navbar logo -> curtain wipes upward
    // ------------------------------------------------------------------------
    (function runEntryAnimation() {
      const root = document.documentElement;
      if (!root.classList.contains('intro-active')) {
        document.body.dataset.introState = 'done';
        return;
      }

      if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
      window.scrollTo(0, 0);
      document.body.dataset.introState = 'running';

      const overlay = document.getElementById('introOverlay');
      const navLogo = document.querySelector<HTMLElement>('.header .logo');
      let flyLogo: HTMLDivElement | null = null;
      let appearAnim: Animation | null = null;
      let travelAnim: Animation | null = null;
      let cancelled = false;
      let done = false;

      const finish = () => {
        if (done) return;
        done = true;
        root.classList.remove('intro-active', 'intro-wipe');
        if (flyLogo) {
          flyLogo.remove();
          flyLogo = null;
        }
        if (overlay) overlay.remove();
        document.body.dataset.introState = 'done';
        window.dispatchEvent(new CustomEvent('portfolio:intro-wipe'));
      };

      cleanups.push(() => {
        cancelled = true;
        appearAnim?.cancel();
        travelAnim?.cancel();
        if (flyLogo) {
          flyLogo.remove();
          flyLogo = null;
        }
      });

      if (!overlay || !navLogo || typeof navLogo.animate !== 'function') {
        finish();
        return;
      }

      const fontsReady =
        document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
      const logoPreload = new Promise<void>((resolve) => {
        const img = new Image();
        img.onload = () => resolve();
        img.onerror = () => resolve();
        img.src = '/logo.jpg';
      });
      const assetTimeout = new Promise<void>((resolve) => addTimer(resolve, 1400));

      Promise.race([Promise.all([fontsReady, logoPreload]), assetTimeout]).then(() => {
        if (cancelled || done) return;

        flyLogo = document.createElement('div');
        flyLogo.className = 'intro-logo';
        flyLogo.setAttribute('aria-hidden', 'true');
        flyLogo.innerHTML = navLogo.innerHTML;
        flyLogo.style.fontSize = `${computeSplashFontSize(window.innerWidth, window.innerHeight)}px`;
        document.body.appendChild(flyLogo);

        const maxW = window.innerWidth * 0.84;
        const naturalW = flyLogo.getBoundingClientRect().width;
        if (naturalW > maxW && naturalW > 0) {
          flyLogo.style.fontSize = `${((parseFloat(flyLogo.style.fontSize) * maxW) / naturalW).toFixed(1)}px`;
        }

        const fly = flyLogo.getBoundingClientRect();
        const target = navLogo.getBoundingClientRect();
        const { appearStart, centered, docked } = computeEntryFlightTransforms(
          fly,
          target,
          window.innerWidth,
          window.innerHeight
        );

        // Step 1: logo appears centered
        appearAnim = flyLogo.animate(
          [
            { opacity: 0, transform: appearStart },
            { opacity: 1, transform: centered },
          ],
          { duration: 800, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'forwards' }
        );

        appearAnim.onfinish = () => {
          if (cancelled || done || !flyLogo) return;
          // Step 2: hold briefly, then fly into the navbar logo slot
          addTimer(() => {
            if (cancelled || done || !flyLogo) return;
            travelAnim = flyLogo.animate(
              [{ transform: centered }, { transform: docked }],
              { duration: 1100, easing: 'cubic-bezier(0.76, 0, 0.24, 1)', fill: 'forwards' }
            );

            travelAnim.onfinish = () => {
              if (cancelled || done) return;
              // Step 3: wipe overlay upward and trigger hero reveal + navbar fade-in
              root.classList.add('intro-wipe');
              document.body.dataset.introState = 'wiping';
              window.dispatchEvent(new CustomEvent('portfolio:intro-wipe'));

              let wiped = false;
              const wipeDone = () => {
                if (!wiped) {
                  wiped = true;
                  finish();
                }
              };
              overlay.addEventListener('transitionend', wipeDone, { once: true });
              addTimer(wipeDone, 1050);
            };
          }, 450);
        };
      });
    })();

    // ------------------------------------------------------------------------
    // 0b. HYPERSPEED WEBGL2 BACKGROUND
    // ------------------------------------------------------------------------
    const hyperHost = document.getElementById('hyperspeed');
    if (hyperHost) {
      const hyper = new Hyperspeed(hyperHost, {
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
        reducedMotion: 'ignore',
      });
      cleanups.push(() => hyper.destroy());
    }

    // ------------------------------------------------------------------------
    // 1. CUSTOM CURSOR
    // ------------------------------------------------------------------------
    const cursorDot = document.getElementById('cursorDot');
    const cursorRing = document.getElementById('cursorRing');

    if (cursorDot && cursorRing && hasFinePointer && !prefersReducedMotion) {
      let mouseX = -100;
      let mouseY = -100;
      let ringX = -100;
      let ringY = -100;
      let cursorRaf: number | null = null;

      const onMouseMove = (e: MouseEvent) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
      };
      window.addEventListener('mousemove', onMouseMove, { passive: true });

      const renderCursor = () => {
        ringX += (mouseX - ringX) * 0.18;
        ringY += (mouseY - ringY) * 0.18;
        cursorRing.style.transform = `translate(${ringX}px, ${ringY}px)`;
        cursorRaf = requestAnimationFrame(renderCursor);
      };
      cursorRaf = requestAnimationFrame(renderCursor);

      const interactiveEls = Array.from(
        document.querySelectorAll<HTMLElement>('a, button, .project-card, .creative-service-card')
      );
      const onEnterInteractive = () => {
        cursorRing.style.width = '54px';
        cursorRing.style.height = '54px';
        cursorRing.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
      };
      const onLeaveInteractive = () => {
        cursorRing.style.width = '36px';
        cursorRing.style.height = '36px';
        cursorRing.style.backgroundColor = 'transparent';
      };
      interactiveEls.forEach((el) => {
        el.addEventListener('mouseenter', onEnterInteractive);
        el.addEventListener('mouseleave', onLeaveInteractive);
      });

      cleanups.push(() => {
        window.removeEventListener('mousemove', onMouseMove);
        if (cursorRaf !== null) cancelAnimationFrame(cursorRaf);
        interactiveEls.forEach((el) => {
          el.removeEventListener('mouseenter', onEnterInteractive);
          el.removeEventListener('mouseleave', onLeaveInteractive);
        });
      });
    }

    // ------------------------------------------------------------------------
    // 2. NAVBAR: SCROLLED STATE, PROGRESS BAR, SCROLL-SPY INDICATOR, MAGNETIC CTA
    // ------------------------------------------------------------------------
    const navbar = document.getElementById('navbar');
    const navProgress = document.getElementById('navProgress');
    const desktopNav = document.querySelector<HTMLElement>('.desktop-nav');
    const navIndicator = document.getElementById('navIndicator');
    const navLinks = Array.from(document.querySelectorAll<HTMLElement>('.desktop-nav .nav-link'));
    const navContent = navbar ? navbar.querySelector<HTMLElement>('.nav-content') : null;
    const spyIds = ['services', 'work', 'about', 'contact'];
    let activeLink: HTMLElement | null = null;
    let hoverLink: HTMLElement | null = null;
    let navTicking = false;

    const moveIndicator = (link: HTMLElement | null, instant?: boolean) => {
      if (!navIndicator || !desktopNav) return;
      if (!link) {
        navIndicator.style.opacity = '0';
        return;
      }
      const nr = desktopNav.getBoundingClientRect();
      const r = link.getBoundingClientRect();
      if (instant || navIndicator.style.opacity !== '1') {
        navIndicator.style.transition = 'none';
      }
      navIndicator.style.width = `${r.width}px`;
      navIndicator.style.transform = `translateX(${r.left - nr.left - desktopNav.clientLeft}px)`;
      navIndicator.style.opacity = '1';
      if (instant || navIndicator.style.transition === 'none') {
        void navIndicator.offsetWidth;
        navIndicator.style.transition = '';
      }
    };

    const updateNav = () => {
      if (!navbar) return;
      const y = window.scrollY;
      navbar.classList.toggle('scrolled', y > 40);
      navbar.classList.remove('nav-hidden');

      if (navProgress) {
        const progress = computeScrollProgress(
          y,
          document.documentElement.scrollHeight,
          window.innerHeight
        );
        navProgress.style.setProperty('--p', progress.toFixed(4));
      }

      const mid = window.innerHeight * 0.4;
      let current: string | null = null;
      spyIds.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= mid) current = id;
      });
      const link = current
        ? document.querySelector<HTMLElement>(`.desktop-nav .nav-link[data-section="${current}"]`)
        : null;
      if (link !== activeLink) {
        if (activeLink) activeLink.classList.remove('active');
        if (link) link.classList.add('active');
        activeLink = link;
        if (!hoverLink) moveIndicator(activeLink);
      }
    };

    const onNavScroll = () => {
      if (navTicking) return;
      navTicking = true;
      const id = requestAnimationFrame(() => {
        rafs.delete(id);
        updateNav();
        navTicking = false;
      });
      rafs.add(id);
    };
    window.addEventListener('scroll', onNavScroll, { passive: true });

    const linkEnterHandlers = new Map<HTMLElement, () => void>();
    navLinks.forEach((link) => {
      const handler = () => {
        hoverLink = link;
        moveIndicator(link);
      };
      linkEnterHandlers.set(link, handler);
      link.addEventListener('mouseenter', handler);
      link.addEventListener('focus', handler);
    });

    const onDesktopNavLeave = () => {
      hoverLink = null;
      moveIndicator(activeLink);
    };
    if (desktopNav) {
      desktopNav.addEventListener('mouseleave', onDesktopNavLeave);
    }

    const onNavTransitionEnd = (e: TransitionEvent) => {
      if (e.propertyName === 'max-width') moveIndicator(hoverLink || activeLink, true);
    };
    if (navContent) {
      navContent.addEventListener('transitionend', onNavTransitionEnd);
    }

    const onResizeNav = () => moveIndicator(hoverLink || activeLink, true);
    window.addEventListener('resize', onResizeNav);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => moveIndicator(hoverLink || activeLink, true));
    }
    updateNav();

    // Magnetic "Hire Me" button
    const navBtn = document.querySelector<HTMLElement>('.nav-btn');
    const onNavBtnMove = (e: MouseEvent) => {
      if (!navBtn) return;
      const { x, y } = computeMagneticOffset(e.clientX, e.clientY, navBtn.getBoundingClientRect());
      navBtn.style.transform = `translate(${x}px, ${y}px)`;
    };
    const onNavBtnLeave = () => {
      if (navBtn) navBtn.style.transform = '';
    };
    if (navBtn && hasFinePointer) {
      navBtn.addEventListener('mousemove', onNavBtnMove);
      navBtn.addEventListener('mouseleave', onNavBtnLeave);
    }

    cleanups.push(() => {
      window.removeEventListener('scroll', onNavScroll);
      window.removeEventListener('resize', onResizeNav);
      if (desktopNav) desktopNav.removeEventListener('mouseleave', onDesktopNavLeave);
      if (navContent) navContent.removeEventListener('transitionend', onNavTransitionEnd);
      navLinks.forEach((link) => {
        const handler = linkEnterHandlers.get(link);
        if (handler) {
          link.removeEventListener('mouseenter', handler);
          link.removeEventListener('focus', handler);
        }
      });
      if (navBtn && hasFinePointer) {
        navBtn.removeEventListener('mousemove', onNavBtnMove);
        navBtn.removeEventListener('mouseleave', onNavBtnLeave);
      }
    });

    // ------------------------------------------------------------------------
    // 3. 3D CARD TILT ON SERVICES
    // ------------------------------------------------------------------------
    const tiltCards = Array.from(document.querySelectorAll<HTMLElement>('.creative-service-card'));
    if (hasFinePointer && !prefersReducedMotion) {
      const cardHandlers = new Map<HTMLElement, { move: (e: MouseEvent) => void; leave: () => void }>();
      tiltCards.forEach((card) => {
        const move = (e: MouseEvent) => {
          if (!card.classList.contains('is-revealed')) return;
          const { rotateX, rotateY } = computeCardTilt(
            e.clientX,
            e.clientY,
            card.getBoundingClientRect()
          );
          card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        };
        const leave = () => {
          card.style.transform = '';
        };
        cardHandlers.set(card, { move, leave });
        card.addEventListener('mousemove', move);
        card.addEventListener('mouseleave', leave);
      });
      cleanups.push(() => {
        tiltCards.forEach((card) => {
          const h = cardHandlers.get(card);
          if (h) {
            card.removeEventListener('mousemove', h.move);
            card.removeEventListener('mouseleave', h.leave);
          }
        });
      });
    }

    // ------------------------------------------------------------------------
    // 4. BIDIRECTIONAL SCROLL-REVEAL ENGINE & STAT COUNTERS
    // ------------------------------------------------------------------------
    (function initScrollReveals() {
      const root = document.documentElement;
      const allRevealElements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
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

      const statTimers = new WeakMap<HTMLElement, number>();
      const statRafs = new WeakMap<HTMLElement, number>();

      const cancelStatAnim = (counterEl: HTMLElement) => {
        const timer = statTimers.get(counterEl);
        if (timer) {
          clearTimer(timer);
          statTimers.delete(counterEl);
        }
        const raf = statRafs.get(counterEl);
        if (raf) {
          cancelAnimationFrame(raf);
          rafs.delete(raf);
          statRafs.delete(counterEl);
        }
      };

      const resetStatCounter = (el: HTMLElement) => {
        el.querySelectorAll<HTMLElement>('[data-count-to]').forEach((counterEl) => {
          cancelStatAnim(counterEl);
          counterEl.dataset.counted = 'false';
          const suffix = counterEl.getAttribute('data-count-suffix') || '';
          counterEl.textContent = `0${suffix}`;
        });
      };

      const startStatCounter = (el: HTMLElement) => {
        const baseDelay = parseInt(el.getAttribute('data-reveal-delay') || '0', 10) || 0;
        el.querySelectorAll<HTMLElement>('[data-count-to]').forEach((counterEl) => {
          if (counterEl.dataset.counted === 'true') return;
          const target = parseInt(counterEl.getAttribute('data-count-to') || '0', 10);
          const suffix = counterEl.getAttribute('data-count-suffix') || '';
          if (!Number.isFinite(target) || target <= 0) return;

          counterEl.dataset.counted = 'true';
          cancelStatAnim(counterEl);
          counterEl.textContent = `0${suffix}`;

          const duration = target <= 5 ? 950 : 1150;
          const timer = addTimer(() => {
            statTimers.delete(counterEl);
            const start = performance.now();
            const tick = (now: number) => {
              const raw = Math.min((now - start) / duration, 1);
              const current = easeOutCubicCount(raw, target);
              counterEl.textContent = `${current}${suffix}`;
              if (raw < 1) {
                const rafId = requestAnimationFrame(tick);
                rafs.add(rafId);
                statRafs.set(counterEl, rafId);
              } else {
                statRafs.delete(counterEl);
              }
            };
            const rafId = requestAnimationFrame(tick);
            rafs.add(rafId);
            statRafs.set(counterEl, rafId);
          }, baseDelay);
          statTimers.set(counterEl, timer);
        });
      };

      observedElements.forEach((el) => resetStatCounter(el));

      const setRevealState = (el: HTMLElement, visible: boolean) => {
        if (visible) {
          el.classList.add('is-revealed');
          startStatCounter(el);
        } else {
          el.classList.remove('is-revealed');
          resetStatCounter(el);
          if (el.style.transform) el.style.transform = '';
        }

        if (el.classList.contains('project-card')) {
          el.querySelectorAll<HTMLElement>('[data-reveal]').forEach((child) => {
            if (visible) {
              child.classList.add('is-revealed');
            } else {
              child.classList.remove('is-revealed');
              if (child.style.transform) child.style.transform = '';
            }
          });
        }
      };

      const getBucket = (el: HTMLElement): 'up' | 'down' | 'base' => {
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
      let enterObservers: Record<string, IntersectionObserver> = {};
      let exitObservers: Record<string, IntersectionObserver> = {};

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

        (['base', 'up', 'down'] as const).forEach((bucket) => {
          enterObservers[bucket] = new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) setRevealState(entry.target as HTMLElement, true);
              });
            },
            { threshold: 0.01, rootMargin: enterMargins[bucket] }
          );

          exitObservers[bucket] = new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (!entry.isIntersecting) setRevealState(entry.target as HTMLElement, false);
              });
            },
            { threshold: 0, rootMargin: exitMargins[bucket] }
          );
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
        const id = requestAnimationFrame(() => {
          rafs.delete(id);
          revealVisibleEdges();
          edgeTicking = false;
        });
        rafs.add(id);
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
        const id = requestAnimationFrame(() => {
          rafs.delete(id);
          heroSet.forEach((el) => {
            const bucket = getBucket(el);
            if (enterObservers[bucket]) enterObservers[bucket].observe(el);
            if (exitObservers[bucket]) exitObservers[bucket].observe(el);
          });
          revealVisibleEdges();
        });
        rafs.add(id);
      };

      if (!root.classList.contains('intro-active') || root.classList.contains('intro-wipe')) {
        startHeroObservation();
      } else {
        window.addEventListener('portfolio:intro-wipe', startHeroObservation, { once: true });
        addTimer(() => {
          if (!root.classList.contains('intro-active') || root.classList.contains('intro-wipe')) {
            startHeroObservation();
          }
        }, 9100);
      }

      cleanups.push(() => {
        disconnectAll();
        window.removeEventListener('scroll', onScrollRevealCheck);
        window.removeEventListener('portfolio:intro-wipe', startHeroObservation);
        if (bpQuery && bpQuery.removeEventListener) {
          bpQuery.removeEventListener('change', onBreakpointChange);
        }
        observedElements.forEach((el) => {
          el.querySelectorAll<HTMLElement>('[data-count-to]').forEach(cancelStatAnim);
        });
      });
    })();

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      timers.clear();
      rafs.forEach((id) => cancelAnimationFrame(id));
      rafs.clear();
      cleanups.forEach((fn) => fn());
    };
  }, []);
}
