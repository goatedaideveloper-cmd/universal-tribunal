import './styles.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

/* ------------------------------------------
   State
------------------------------------------- */
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const state = {
  lenis: null,
  currentScene: 1,
  soundOn: false,
};

/* ------------------------------------------
   Preloader
------------------------------------------- */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  const fill = document.getElementById('preloaderFill');
  const status = document.getElementById('preloaderStatus');
  if (!preloader) return;

  document.body.classList.add('loading');

  const steps = [
    { p: 18, t: 'OPENING CASE FILE...' },
    { p: 42, t: 'LOADING EVIDENCE...' },
    { p: 68, t: 'SYNCHRONIZING 03:17 UTC...' },
    { p: 100, t: 'HEARING READY.' },
  ];

  let i = 0;
  const tick = () => {
    const s = steps[i];
    if (fill) fill.style.width = s.p + '%';
    if (status) status.textContent = s.t;
    i += 1;
    if (i < steps.length) {
      setTimeout(tick, 320);
    } else {
      setTimeout(() => {
        preloader.classList.add('hidden');
        document.body.classList.remove('loading');
      }, 450);
    }
  };

  // Start after a tiny paint delay
  setTimeout(tick, 120);
}

/* ------------------------------------------
   Smooth scroll (Lenis)
------------------------------------------- */
function initLenis() {
  if (prefersReduced) return;

  const lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.2,
  });

  state.lenis = lenis;

  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  // Anchor links
  document.querySelectorAll('[data-scroll-to]').forEach((el) => {
    el.addEventListener('click', (e) => {
      const id = el.getAttribute('data-scroll-to');
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: -20, duration: 1.4 });
    });
  });
}

/* ------------------------------------------
   Video lazy loading + graceful fallback
------------------------------------------- */
function initVideos() {
  const videos = Array.from(document.querySelectorAll('video[data-src]'));

  const loadVideo = (video) => {
    if (video.dataset.loaded === 'true') return;
    const src = video.getAttribute('data-src');
    if (!src) return;

    // Set src and attempt play; if missing, fail gracefully
    video.src = src;
    video.dataset.loaded = 'true';
    video.load();

    const tryPlay = () => {
      const p = video.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          // Autoplay blocked or missing file: keep poster/fallback background
        });
      }
    };

    video.addEventListener('loadeddata', tryPlay, { once: true });
    video.addEventListener('error', () => {
      // Hide broken video, let the CSS gradient background show
      video.style.display = 'none';
      const parent = video.closest('.scene-bg, .turnback-card-media, .twoblocks-visual-frame, .aya-visual-frame');
      if (parent) parent.classList.add('video-missing');
    }, { once: true });
  };

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          loadVideo(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '300px 0px' });

    videos.forEach((v) => io.observe(v));
  } else {
    videos.forEach(loadVideo);
  }
}
/* ------------------------------------------
   Reveal on scroll
------------------------------------------- */
function initReveal() {
  const reveals = Array.from(document.querySelectorAll('.reveal'));
  if (prefersReduced) {
    reveals.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  if (!('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

  reveals.forEach((el) => io.observe(el));
}

/* ------------------------------------------
   Progress + scene indicator
------------------------------------------- */
function initProgress() {
  const scenes = Array.from(document.querySelectorAll('.scene[data-scene]'));
  const fill = document.getElementById('sideRailFill');
  const mobileFill = document.getElementById('mobileProgressFill');
  const sceneLabel = document.getElementById('sideRailScene');
  const turnback = document.getElementById('sideRailTurnback');

  const update = () => {
    const doc = document.documentElement;
    const scrollTop = window.scrollY || doc.scrollTop;
    const max = (doc.scrollHeight - window.innerHeight) || 1;
    const progress = Math.min(1, Math.max(0, scrollTop / max));

    if (fill) fill.style.height = (progress * 100) + '%';
    if (mobileFill) mobileFill.style.width = (progress * 100) + '%';

    // Determine current scene
    const mid = window.innerHeight * 0.45;
    let current = scenes[0];
    for (const scene of scenes) {
      const rect = scene.getBoundingClientRect();
      if (rect.top <= mid && rect.bottom >= mid) {
        current = scene;
        break;
      }
    }
    if (current) {
      const n = String(current.dataset.scene).padStart(2, '0');
      if (sceneLabel) sceneLabel.textContent = `${n} / 24`;
      state.currentScene = Number(current.dataset.scene);
    }

    // Turn-back marker active around scene 21
    if (turnback) {
      const scene21 = document.getElementById('scene-21');
      if (scene21) {
        const r = scene21.getBoundingClientRect();
        const active = r.top < window.innerHeight * 0.7 && r.bottom > window.innerHeight * 0.3;
        turnback.classList.toggle('active', active);
      }
    }
  };

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
}

/* ------------------------------------------
   Hero clock
------------------------------------------- */
function initHeroClock() {
  const clock = document.getElementById('heroClock');
  if (!clock) return;
  // A subtle narrative clock that settles on 03:17:00
  const base = { h: 3, m: 16, s: 58 };
  let t = 0;
  const pad = (n) => String(n).padStart(2, '0');
  const render = () => {
    const total = base.h * 3600 + base.m * 60 + base.s + t;
    const h = Math.floor(total / 3600) % 24;
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    clock.textContent = `${pad(h)}:${pad(m)}:${pad(s)} UTC`;
  };
  render();
  // Tick up to 03:17:00 then stop
  const interval = setInterval(() => {
    t += 1;
    render();
    if (base.s + t >= 60) {
      clearInterval(interval);
      clock.textContent = '03:17:00 UTC';
      clock.style.color = 'var(--amber)';
    }
  }, 1200);
}

/* ------------------------------------------
   Scene 2: seconds grid highlight
------------------------------------------- */
function initSecondsGrid() {
  const grid = document.getElementById('secondsGrid');
  if (!grid) return;
  const cells = Array.from(grid.querySelectorAll('.second-cell'));

  if (prefersReduced) {
    cells.forEach((c) => c.classList.add('lit'));
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Light them up one by one
        cells.forEach((cell, i) => {
          setTimeout(() => {
            cell.style.borderTopColor = i === cells.length - 1 ? 'var(--amber)' : 'rgba(236,231,221,0.55)';
            cell.style.transform = 'translateY(-2px)';
            const word = cell.querySelector('.second-word');
            const num = cell.querySelector('.second-num');
            if (word) word.style.color = i === cells.length - 1 ? 'var(--amber)' : 'var(--bone)';
            if (num) num.style.color = i === cells.length - 1 ? 'var(--amber)' : 'var(--bone-dim)';
          }, i * 120);
        });
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.35 });

  io.observe(grid);
}

/* ------------------------------------------
   Scene 3: countdown
------------------------------------------- */
function initCountdown() {
  const el = document.getElementById('countdown72');
  if (!el) return;

  // Narrative countdown: animate from 72:00:00 down a bit when visible, then hold
  let started = false;
  const start = () => {
    if (started) return;
    started = true;
    let remaining = 72 * 3600;
    const pad = (n) => String(n).padStart(2, '0');
    const render = () => {
      const h = Math.floor(remaining / 3600);
      const m = Math.floor((remaining % 3600) / 60);
      const s = remaining % 60;
      el.textContent = `${pad(h)}:${pad(m)}:${pad(s)}`;
    };
    render();
    // Tick down quickly for drama, then slow/stop
    let ticks = 0;
    const timer = setInterval(() => {
      remaining -= 7;
      ticks++;
      if (remaining < 71 * 3600 + 42 * 60) {
        remaining = 71 * 3600 + 42 * 60 + 17; // settle on a tense number
        render();
        clearInterval(timer);
        return;
      }
      render();
      if (ticks > 120) clearInterval(timer);
    }, 60);
  };

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) start(); });
  }, { threshold: 0.3 });
  io.observe(el);
}
/* ------------------------------------------
   Scene 12: Distance meter
------------------------------------------- */
function initDistanceMeter() {
  const numberEl = document.getElementById('distanceNumber');
  const fill = document.getElementById('distanceFill');
  const punch = document.getElementById('distancePunchline');
  const steps = Array.from(document.querySelectorAll('.collapse-word[data-step]'));
  if (!numberEl) return;

  let done = false;
  const run = () => {
    if (done) return;
    done = true;

    const values = [1000000, 10000, 100, 1];
    const labels = ['1,000,000', '10,000', '100', '1'];
    const widths = [100, 36, 10, 2];

    // Highlight steps progressively
    steps.forEach((s) => { s.style.opacity = '0.35'; });

    let i = 0;
    const step = () => {
      numberEl.textContent = labels[i];
      if (fill) fill.style.width = widths[i] + '%';
      const active = steps.find(s => Number(s.dataset.step) === i);
      if (active) {
        active.style.opacity = '1';
        active.style.color = i === 3 ? 'var(--amber)' : 'var(--bone)';
      }
      i++;
      if (i < values.length) {
        setTimeout(step, i === 3 ? 800 : 550);
      } else {
        numberEl.style.color = 'var(--amber)';
        if (punch) {
          punch.style.color = 'var(--amber)';
        }
      }
    };

    setTimeout(step, 300);
  };

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) run(); });
  }, { threshold: 0.35 });
  io.observe(numberEl);
}

/* ------------------------------------------
   Scene 15: Redaction reveal
------------------------------------------- */
function initRedactions() {
  const btn = document.getElementById('revealRedactionsBtn');
  const panel = document.getElementById('arkiveHidden');
  if (!btn || !panel) return;

  btn.addEventListener('click', () => {
    const revealed = panel.classList.toggle('revealed');
    btn.setAttribute('aria-pressed', String(revealed));
    const label = btn.querySelector('.btn-text');
    const icon = btn.querySelector('.btn-icon');
    if (label) label.textContent = revealed ? 'HIDE REDACTIONS' : 'REVEAL WHAT WAS REMOVED';
    if (icon) icon.textContent = revealed ? '–' : '+';
  });
}

/* ------------------------------------------
   Scene 17: Quieting toggle
------------------------------------------- */
function initQuietingToggle() {
  const buttons = Array.from(document.querySelectorAll('.qt-btn[data-quieting]'));
  const now = document.getElementById('quietingNow');
  const after = document.getElementById('quietingAfter');
  const warning = document.getElementById('quietingWarning');
  if (!buttons.length || !now || !after) return;

  const setState = (mode) => {
    buttons.forEach((btn) => {
      const active = btn.dataset.quieting === mode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    now.classList.toggle('active', mode === 'now');
    after.classList.toggle('active', mode === 'after');

    if (warning) {
      warning.textContent = mode === 'after'
        ? 'The horror is that part of you can imagine it being better.'
        : 'The horror is that part of you can imagine it being better.';
    }

    // Shift the scrim mood subtly
    const scene = document.getElementById('scene-17');
    if (scene) {
      scene.style.setProperty('--quieting-mode', mode);
      const scrim = scene.querySelector('.scrim-quieting');
      if (scrim) {
        scrim.style.background = mode === 'after'
          ? 'linear-gradient(180deg, rgba(7,8,9,0.28) 0%, rgba(7,8,9,0.12) 35%, rgba(7,8,9,0.62) 100%)'
          : 'linear-gradient(180deg, rgba(7,8,9,0.42) 0%, rgba(7,8,9,0.25) 35%, rgba(7,8,9,0.78) 100%)';
      }
    }
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => setState(btn.dataset.quieting));
  });
}

/* ------------------------------------------
   Scene 20: Pull memory button
------------------------------------------- */
function initPullMemory() {
  const btn = document.getElementById('pullMemoryBtn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const target = document.getElementById('scene-21');
    if (!target) return;
    if (state.lenis) {
      state.lenis.scrollTo(target, { offset: -10, duration: 1.6 });
    } else {
      target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }
  });
}

/* ------------------------------------------
   Scene 24: Leave something true
------------------------------------------- */
function initLeaveTruth() {
  const btn = document.getElementById('leaveTruthBtn');
  const input = document.getElementById('truthInput');
  const status = document.getElementById('leaveTruthStatus');
  if (!btn || !input) return;

  const STORAGE_KEY = 'ut_uncurated_entries';

  const loadEntries = () => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); }
    catch { return []; }
  };

  const saveEntry = (text) => {
    const entries = loadEntries();
    entries.unshift({ text, at: new Date().toISOString() });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries.slice(0, 20)));
  };

  btn.addEventListener('click', () => {
    const value = (input.value || '').trim();
    if (!value) {
      if (status) status.textContent = 'Write something true first.';
      input.focus();
      return;
    }
    saveEntry(value);
    input.value = '';
    if (status) {
      status.textContent = 'Recorded. The witness remains.';
      status.style.color = 'var(--amber)';
    }

    // Small affirmation pulse on the radio message
    const radio = document.getElementById('radioMessage');
    if (radio) {
      radio.style.borderColor = 'rgba(217,164,85,0.6)';
      setTimeout(() => { radio.style.borderColor = 'rgba(217,164,85,0.25)'; }, 1200);
    }
  });
}

/* ------------------------------------------
   Sound toggle (UI state only; no audio assets bundled)
------------------------------------------- */
function initSoundToggle() {
  const btn = document.getElementById('soundToggle');
  if (!btn) return;
  const label = btn.querySelector('.sound-label');
  btn.addEventListener('click', () => {
    state.soundOn = !state.soundOn;
    btn.classList.toggle('active', state.soundOn);
    btn.setAttribute('aria-pressed', String(state.soundOn));
    if (label) label.textContent = state.soundOn ? 'SIGNAL ON' : 'SIGNAL OFF';
    // No audio files shipped in this build; the toggle is a UI affordance for future sound design.
  });
}
/* ------------------------------------------
   GSAP flourishes
------------------------------------------- */
function initGSAP() {
  if (prefersReduced) return;

  // Hero parallax
  const heroVideo = document.querySelector('#scene-1 .scene-video');
  if (heroVideo) {
    gsap.to(heroVideo, {
      yPercent: 18,
      scale: 1.08,
      ease: 'none',
      scrollTrigger: {
        trigger: '#scene-1',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      }
    });
  }

  // Subtle parallax for other scene videos
  document.querySelectorAll('.scene:not(#scene-1) .scene-video').forEach((video) => {
    gsap.to(video, {
      yPercent: 10,
      ease: 'none',
      scrollTrigger: {
        trigger: video.closest('.scene'),
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      }
    });
  });

  // Verdict stamps: punch in
  const stamps = ['#verdictLine1 .verdict-stamp', '#verdictLine2 .verdict-stamp', '#verdictLine3 .verdict-stamp'];
  stamps.forEach((sel, i) => {
    const el = document.querySelector(sel);
    if (!el) return;
    gsap.fromTo(el,
      { opacity: 0, y: 40, scale: 0.96 },
      {
        opacity: 1, y: 0, scale: 1,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 82%',
          toggleActions: 'play none none none',
        },
        delay: i * 0.05
      }
    );
  });

  // Scene 21 "turn-back" accent: flash the rail label
  const turnback = document.getElementById('sideRailTurnback');
  const scene21 = document.getElementById('scene-21');
  if (turnback && scene21) {
    ScrollTrigger.create({
      trigger: scene21,
      start: 'top 65%',
      end: 'bottom 35%',
      onEnter: () => turnback.classList.add('active'),
      onEnterBack: () => turnback.classList.add('active'),
      onLeave: () => turnback.classList.remove('active'),
      onLeaveBack: () => turnback.classList.remove('active'),
    });
  }

  // Scene 6 transmission line subtle glow
  const transmission = document.querySelector('.transmission-text');
  if (transmission) {
    gsap.fromTo(transmission,
      { textShadow: '0 0 0px rgba(217,164,85,0)' },
      {
        textShadow: '0 0 40px rgba(217,164,85,0.12)',
        duration: 1.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: transmission,
          start: 'top 75%',
          toggleActions: 'play none none none',
        }
      }
    );
  }
}

/* ------------------------------------------
   Fallback for anchor clicks without Lenis
------------------------------------------- */
function initAnchorFallback() {
  if (state.lenis) return; // Lenis handles it
  document.querySelectorAll('[data-scroll-to]').forEach((el) => {
    el.addEventListener('click', (e) => {
      const id = el.getAttribute('data-scroll-to');
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    });
  });
}

/* ------------------------------------------
   Init
------------------------------------------- */
function init() {
  initPreloader();
  initLenis();
  initAnchorFallback();
  initVideos();
  initReveal();
  initProgress();
  initHeroClock();
  initSecondsGrid();
  initCountdown();
  initDistanceMeter();
  initRedactions();
  initQuietingToggle();
  initPullMemory();
  initLeaveTruth();
  initSoundToggle();
  initGSAP();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
