/* ==========================================================================
   АЛЕКСЕЙ БОНИН // 8-BIT HOMEPAGE — interactions
   ========================================================================== */
(() => {
  'use strict';

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Pixel avatar (16 × 16) ---------- */
  const AVATAR = [
    '................',
    '.....HHHHHH.....',
    '....HHHHHHHH....',
    '...HHHHHHHHHH...',
    '...HHSSSSSSHH...',
    '...HSSSSSSSSH...',
    '...SSSSSSSSSS...',
    '..GGGGSSSSGGGG..',
    '..GKKGSSSSGKKG..',
    '..GGGGSSSSGGGG..',
    '...SSSSMMSSSS...',
    '....SSSSSSSS....',
    '....TTTTTTTT....',
    '..TTTTTTTTTTTT..',
    '.TTTTTWWWWTTTTT.',
    '.TTTTTTTTTTTTTT.'
  ];
  const PALETTE = {
    H: '#6b4fd6', // hair
    S: '#ffd0a6', // skin
    G: '#26e8ff', // glasses frame
    K: '#070617', // lenses
    M: '#c4503f', // mouth
    T: '#3d5afe', // hoodie
    W: '#f2efff'  // drawstrings
  };

  const avatarEl = $('#pixelAvatar');
  if (avatarEl) {
    const frag = document.createDocumentFragment();
    AVATAR.forEach((row) => {
      for (const ch of row) {
        const px = document.createElement('span');
        px.className = 'px';
        if (PALETTE[ch]) px.style.backgroundColor = PALETTE[ch];
        frag.appendChild(px);
      }
    });
    avatarEl.appendChild(frag);
  }

  /* ---------- Localization helpers ---------- */
  const t = (key, fallback) => {
    const api = window.SiteI18n;
    if (!api) return fallback;
    const value = api.t(key);
    return value == null ? fallback : value;
  };

  /* ---------- Role typewriter ---------- */
  const fallbackRoles = [
    'DATA ENGINEER',
    'DWH НА CLICKHOUSE',
    'ETL / ELT ИНЖЕНЕР',
    'LINUX-АДМИНИСТРАТОР',
    'НАСТАВНИК'
  ];
  const roleEl = $('#roleText');
  let roles = fallbackRoles;
  let roleTimer = null;
  let roleGeneration = 0;

  const stopRoles = () => {
    if (roleTimer) clearTimeout(roleTimer);
    roleTimer = null;
    roleGeneration += 1;
  };

  const startRoles = () => {
    stopRoles();
    if (!roleEl) return;

    const fromDict = t('roles', fallbackRoles);
    roles = Array.isArray(fromDict) && fromDict.length ? fromDict : fallbackRoles;
    const generation = roleGeneration;

    if (reduceMotion) {
      roleEl.textContent = roles[0];
      return;
    }

    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;
    roleEl.textContent = '';

    const tick = () => {
      if (generation !== roleGeneration) return;
      const word = roles[roleIndex];

      if (!deleting) {
        charIndex += 1;
        roleEl.textContent = word.slice(0, charIndex);
        if (charIndex === word.length) {
          deleting = true;
          roleTimer = setTimeout(tick, 1700);
        } else {
          roleTimer = setTimeout(tick, 70 + Math.random() * 40);
        }
      } else {
        charIndex -= 1;
        roleEl.textContent = word.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          roleTimer = setTimeout(tick, 320);
        } else {
          roleTimer = setTimeout(tick, 32);
        }
      }
    };

    roleTimer = setTimeout(tick, 550);
  };

  startRoles();

  /* ---------- Mobile navigation ---------- */
  const navToggle = $('#navToggle');
  const nav = $('#siteNav');

  const syncMenuLabel = () => {
    if (!navToggle) return;
    const open = Boolean(nav && nav.classList.contains('is-open'));
    navToggle.setAttribute(
      'aria-label',
      t(open ? 'a11y.menuClose' : 'a11y.menuOpen', open ? 'Закрыть меню' : 'Открыть меню')
    );
  };

  const closeNav = () => {
    if (!nav || !navToggle) return;
    nav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    syncMenuLabel();
  };

  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
      syncMenuLabel();
    });

    $$('a', nav).forEach((link) => link.addEventListener('click', closeNav));

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeNav();
    });

    document.addEventListener('click', (event) => {
      if (nav.classList.contains('is-open') && !event.target.closest('.topbar')) closeNav();
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 900) closeNav();
    });
  }

  /* ---------- Scroll reveal ---------- */
  const revealEls = $$('.reveal');

  if ('IntersectionObserver' in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in-view'));
  }

  /* ---------- Stat counters ---------- */
  const counters = $$('[data-count]');

  const animateCount = (el) => {
    const target = parseInt(el.dataset.count || '0', 10);
    if (reduceMotion || !Number.isFinite(target)) {
      el.textContent = String(target);
      return;
    }
    const duration = 900;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      el.textContent = String(Math.round(target * progress));
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  };

  if (counters.length) {
    if ('IntersectionObserver' in window) {
      const countObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCount(entry.target);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.6 }
      );
      counters.forEach((el) => countObserver.observe(el));
    } else {
      counters.forEach(animateCount);
    }
  }

  /* ---------- Active nav link ---------- */
  const navLinks = $$('#siteNav a:not(.nav__cta)');
  const trackedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const setActiveLink = () => {
    const marker = window.scrollY + 160;
    let currentId = '';

    trackedSections.forEach((section) => {
      const top = section.getBoundingClientRect().top + window.scrollY;
      if (top <= marker) currentId = section.id;
    });

    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${currentId}`);
    });
  };

  let activeRaf = null;
  window.addEventListener(
    'scroll',
    () => {
      if (activeRaf) return;
      activeRaf = requestAnimationFrame(() => {
        setActiveLink();
        activeRaf = null;
      });
    },
    { passive: true }
  );
  setActiveLink();

  /* ---------- Toast ---------- */
  const toast = $('#toast');
  let toastTimer = null;

  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2400);
  };

  /* ---------- Copy email ---------- */
  const copyBtn = $('#copyEmail');

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email || '';
      let copied = false;

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
          copied = true;
        }
      } catch (err) {
        copied = false;
      }

      if (!copied) {
        const helper = document.createElement('textarea');
        helper.value = email;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.top = '0';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        try {
          copied = document.execCommand('copy');
        } catch (err) {
          copied = false;
        }
        helper.remove();
      }

      showToast(copied ? t('toast.copied', 'EMAIL СКОПИРОВАН В БУФЕР!') : `EMAIL: ${email}`);
    });
  }

  /* ---------- 8-bit blip sound on click ---------- */
  let audioCtx = null;

  const blip = (frequency) => {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      audioCtx = audioCtx || new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const now = audioCtx.currentTime;

      osc.type = 'square';
      osc.frequency.setValueAtTime(frequency, now);
      gain.gain.setValueAtTime(0.03, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.08);
    } catch (err) {
      /* Audio is a nice-to-have — ignore failures. */
    }
  };

  document.addEventListener('click', (event) => {
    const target = event.target.closest('.btn, .socials a, .nav a');
    if (!target) return;
    const freq = target.classList.contains('btn--primary') ? 660 : 480;
    blip(freq);
  });

  /* ---------- Konami cheat code ---------- */
  const KONAMI = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'b', 'a'
  ];
  let konamiIndex = 0;

  document.addEventListener('keydown', (event) => {
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;

    if (key === KONAMI[konamiIndex]) {
      konamiIndex += 1;
      if (konamiIndex === KONAMI.length) {
        konamiIndex = 0;
        const active = document.body.classList.toggle('cheat');
        showToast(
          active
            ? t('toast.cheatOn', 'ЧИТ-КОД АКТИВИРОВАН: РАДУЖНЫЙ РЕЖИМ')
            : t('toast.cheatOff', 'ЧИТ-КОД ВЫКЛЮЧЕН')
        );
      }
    } else {
      konamiIndex = key === KONAMI[0] ? 1 : 0;
    }
  });

  /* ---------- Footer year ---------- */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Language switch ---------- */
  document.addEventListener('languagechange', () => {
    syncMenuLabel();
    startRoles();
  });
})();
