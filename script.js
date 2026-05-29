/* ==========================================================
   MUSTAFA HAMED — PORTFOLIO
   Animations, smooth scroll, cursor, particles
   ========================================================== */

(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  gsap.registerPlugin(ScrollTrigger);

  /* -----------------------------
     1) LOADER
  ------------------------------ */
  const loader = document.getElementById('loader');
  const loaderBar = document.getElementById('loaderBarFill');
  const loaderPct = document.getElementById('loaderPercent');
  const loaderLetters = document.querySelectorAll('#loaderText span');

  function runLoader() {
    return new Promise((resolve) => {
      const tl = gsap.timeline({ onComplete: resolve });
      tl.to(loaderLetters, {
        opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.04,
      });

      const obj = { v: 0 };
      tl.to(obj, {
        v: 100,
        duration: 1.6,
        ease: 'power2.inOut',
        onUpdate: () => {
          const v = Math.round(obj.v);
          loaderBar.style.width = v + '%';
          loaderPct.textContent = v + '%';
        },
      }, '-=0.2');

      tl.to(loader, { yPercent: -100, duration: 1, ease: 'power4.inOut' }, '+=0.2');
      tl.set(loader, { display: 'none' });
    });
  }

  /* -----------------------------
     2) LENIS SMOOTH SCROLL
  ------------------------------ */
  let lenis;
  function initLenis() {
    if (prefersReduced || typeof Lenis === 'undefined') return;
    lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: false,
    });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  /* -----------------------------
     3) CUSTOM CURSOR
  ------------------------------ */
  function initCursor() {
    const dot = document.getElementById('cursorDot');
    const ring = document.getElementById('cursorRing');
    if (!dot || !ring) return;
    if (window.matchMedia('(max-width: 900px)').matches) return;

    let mx = window.innerWidth / 2, my = window.innerHeight / 2;
    let rx = mx, ry = my;
    let dx = mx, dy = my;

    window.addEventListener('mousemove', (e) => { mx = e.clientX; my = e.clientY; });
    window.addEventListener('mousedown', () => ring.classList.add('is-down'));
    window.addEventListener('mouseup', () => ring.classList.remove('is-down'));

    function loop() {
      rx += (mx - rx) * 0.15;
      ry += (my - ry) * 0.15;
      dx += (mx - dx) * 0.6;
      dy += (my - dy) * 0.6;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      dot.style.transform = `translate(${dx}px, ${dy}px) translate(-50%, -50%)`;
      requestAnimationFrame(loop);
    }
    loop();

    // Hover targets
    const hovers = document.querySelectorAll('a, button, [data-magnetic], [data-tilt], .project-visual, .timeline-card, .pillar, .expertise-card');
    hovers.forEach((el) => {
      el.addEventListener('mouseenter', () => ring.classList.add('is-hover'));
      el.addEventListener('mouseleave', () => ring.classList.remove('is-hover'));
    });
  }

  /* -----------------------------
     4) MAGNETIC ELEMENTS
  ------------------------------ */
  function initMagnetic() {
    if (window.matchMedia('(max-width: 900px)').matches) return;
    document.querySelectorAll('[data-magnetic]').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        gsap.to(el, { x: x * 0.25, y: y * 0.25, duration: 0.6, ease: 'power3.out' });
      });
      el.addEventListener('mouseleave', () => {
        gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' });
      });
    });
  }

  /* -----------------------------
     5) TILT CARDS
  ------------------------------ */
  function initTilt() {
    if (window.matchMedia('(max-width: 900px)').matches) return;
    document.querySelectorAll('[data-tilt]').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rx = (py - 0.5) * -8;
        const ry = (px - 0.5) * 10;
        el.style.setProperty('--mx', `${px * 100}%`);
        el.style.setProperty('--my', `${py * 100}%`);
        el.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = '';
      });
    });
  }

  /* -----------------------------
     6) PARTICLE BACKGROUND
  ------------------------------ */
  function initParticles() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w, h, particles = [];

    function resize() {
      w = canvas.width = window.innerWidth * window.devicePixelRatio;
      h = canvas.height = window.innerHeight * window.devicePixelRatio;
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
    }
    resize();
    window.addEventListener('resize', resize);

    const COUNT = window.innerWidth < 768 ? 30 : 70;
    for (let i = 0; i < COUNT; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: (Math.random() * 1.5 + 0.5) * window.devicePixelRatio,
        opacity: Math.random() * 0.5 + 0.2,
      });
    }

    function tick() {
      ctx.clearRect(0, 0, w, h);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(180, 180, 220, ${p.opacity})`;
        ctx.fill();
      });

      // connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const max = 140 * window.devicePixelRatio;
          if (dist < max) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(124, 92, 255, ${(1 - dist / max) * 0.18})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(tick);
    }
    tick();
  }

  /* -----------------------------
     7) HERO ENTRY
  ------------------------------ */
  function initHero() {
    const splits = document.querySelectorAll('.hero-line > span[data-split]');
    const tl = gsap.timeline({ delay: 0.1 });
    tl.to(splits, {
      yPercent: 0,
      duration: 1.1,
      ease: 'power4.out',
      stagger: 0.12,
    });

    tl.to('.hero-tag', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.8');
    tl.to('.hero-sub', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.6');
    tl.to('.hero-actions', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.6');
    tl.to('.hero-stats', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.6');
    tl.to('.hero-scroll', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.6');

    // Counters
    document.querySelectorAll('[data-count]').forEach((el) => {
      const end = +el.dataset.count;
      gsap.to(el, {
        textContent: end,
        duration: 2,
        ease: 'power2.out',
        snap: { textContent: 1 },
        delay: 0.8,
        onUpdate: function () {
          el.textContent = Math.round(this.targets()[0].textContent) + '+';
        },
      });
    });
  }

  /* -----------------------------
     8) GENERIC REVEALS
  ------------------------------ */
  function initReveals() {
    document.querySelectorAll('[data-reveal]').forEach((el) => {
      // Skip hero ones (already handled)
      if (el.closest('.hero')) return;
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });
    });
  }

  /* -----------------------------
     9) NAV SCROLL STATE & PROGRESS
  ------------------------------ */
  function initNav() {
    const nav = document.getElementById('nav');
    const progress = document.getElementById('scrollProgress');

    function update() {
      const sy = window.scrollY;
      nav.classList.toggle('is-scrolled', sy > 40);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? (sy / max) * 100 : 0;
      progress.style.width = pct + '%';
    }

    window.addEventListener('scroll', update, { passive: true });
    update();

    // Smooth-scroll for anchors
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener('click', (e) => {
        const id = a.getAttribute('href');
        if (id.length > 1) {
          const t = document.querySelector(id);
          if (t) {
            e.preventDefault();
            if (lenis) lenis.scrollTo(t, { offset: -20, duration: 1.4 });
            else t.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      });
    });
  }

  /* -----------------------------
     10) PROJECT VISUAL PARALLAX
  ------------------------------ */
  function initProjectParallax() {
    document.querySelectorAll('.project-visual').forEach((v) => {
      gsap.to(v.querySelector('.layer-1'), {
        yPercent: 12,
        scrollTrigger: { trigger: v, start: 'top bottom', end: 'bottom top', scrub: true },
      });
      gsap.from(v, {
        scale: 0.94,
        scrollTrigger: { trigger: v, start: 'top 90%', end: 'top 30%', scrub: true },
      });
    });
  }

  /* -----------------------------
     11) HERO PARALLAX ON GLOWS
  ------------------------------ */
  function initHeroParallax() {
    if (prefersReduced) return;
    gsap.to('.hero-glow-1', {
      yPercent: 30,
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
    });
    gsap.to('.hero-glow-2', {
      yPercent: -25,
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
    });
    gsap.to('.hero-grid', {
      opacity: 0.3,
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
    });
  }

  /* -----------------------------
     12) SECTION TITLE SHINE
  ------------------------------ */
  function initSectionTitles() {
    document.querySelectorAll('.section-title').forEach((t) => {
      gsap.from(t, {
        backgroundPositionX: '100%',
        scrollTrigger: { trigger: t, start: 'top 90%', end: 'top 60%', scrub: true },
      });
    });
  }

  /* -----------------------------
     13) FOOTER YEAR
  ------------------------------ */
  function setYear() {
    const y = document.getElementById('footYear');
    if (y) y.textContent = new Date().getFullYear();
  }

  /* -----------------------------
     BOOT
  ------------------------------ */
  document.addEventListener('DOMContentLoaded', async () => {
    setYear();
    initParticles();
    initCursor();
    initMagnetic();
    initTilt();

    if (prefersReduced) {
      // Skip loader animations
      loader.style.display = 'none';
      document.querySelectorAll('.hero-line > span').forEach(s => s.style.transform = 'none');
      document.querySelectorAll('[data-reveal]').forEach(s => { s.style.opacity = 1; s.style.transform = 'none'; });
    } else {
      await runLoader();
    }

    initLenis();
    initHero();
    initReveals();
    initNav();
    initProjectParallax();
    initHeroParallax();
    initSectionTitles();

    ScrollTrigger.refresh();
  });
})();
