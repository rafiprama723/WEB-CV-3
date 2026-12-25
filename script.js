/* ============================================================
   MUHAMMAD RAFI PRAMA — COSMIC SPACE DARK PORTFOLIO ENGINE
   Pure Vanilla JS | Starfield Canvas | Web Audio Synth | CRUD
   ============================================================ */

(() => {
  'use strict';

  const STORAGE_KEY = 'rafi_cosmic_portfolio_v3';
  try {
    localStorage.removeItem('rafi_cosmic_portfolio_v1');
    localStorage.removeItem('rafi_cosmic_portfolio_v2');
  } catch { /* ignore */ }

  /* ---------- Default Portfolio Data ---------- */
  const DEFAULT_DATA = {
    profile: {
      name: 'Muhammad Rafi Prama',
      idCardPhoto: 'assets/profile-rafi.jpg',
      aboutPhoto: 'assets/profile-rafi.jpg',
    },
    roles: [
      'Junior Developer',
      'Information Systems Student',
      'SQL & Database Enthusiast',
      'Web Developer',
      'Problem Solver',
    ],
    education: [
      {
        id: 'edu-1',
        period: '2026 (Expected)',
        title: 'Bachelor of Information Systems',
        org: 'Universitas Muhammadiyah Sumatra Utara (UMSU)',
        desc: 'Focusing on relational database design, SQL optimization, software analysis, and full-stack web fundamentals.',
      },
      {
        id: 'edu-2',
        period: '2020 — 2023',
        title: 'Senior High School — Science Track',
        org: 'SMA / SMK (Editable in Edit Mode)',
        desc: 'Built analytical foundations in mathematics, logic, and introductory computing before specializing in Information Systems.',
      },
    ],
    experience: [
      {
        id: 'exp-1',
        period: '2024 — Present',
        title: 'Independent Web & Database Developer',
        org: 'Self-Directed & Academic Projects',
        desc: 'Designing normalized MySQL/MariaDB schemas, building CRUD applications with PHP & JavaScript, and polishing responsive UI interfaces.',
      },
      {
        id: 'exp-2',
        period: '2023 — 2024',
        title: 'Study Group & Lab Project Contributor',
        org: 'UMSU Information Systems Community',
        desc: 'Collaborated with peers on ERD modeling, SQL query exercises, C++ algorithm assignments, and peer code reviews.',
      },
    ],
    projects: [
      {
        id: 'proj-1',
        title: 'Academic Relational Database Schema',
        category: 'Database / SQL',
        image: 'assets/project-db.jpg',
        desc: 'Fully normalized 3NF relational database design covering student enrollment, courses, grading, and attendance with indexed SQL views & triggers.',
        tags: ['MySQL', 'MariaDB', 'ERD', 'SQL'],
        link: 'https://github.com/',
        demo: '',
      },
      {
        id: 'proj-2',
        title: 'Campus Portal & CRUD Dashboard',
        category: 'Web Application',
        image: 'assets/project-web.svg',
        desc: 'Responsive dark-mode web dashboard for managing student records, schedules, and analytics charts using PHP backend logic and clean JavaScript UI.',
        tags: ['PHP', 'HTML/CSS', 'JavaScript', 'MySQL'],
        link: 'https://github.com/',
        demo: '',
      },
      {
        id: 'proj-3',
        title: 'Algorithm & Data Structure CLI Suite',
        category: 'Systems / C++',
        image: 'assets/project-algo.svg',
        desc: 'Collection of clean C++ implementations covering binary search trees, graph traversals, sorting benchmarks, and interactive console menus.',
        tags: ['C++', 'Data Structures', 'Algorithms'],
        link: 'https://github.com/',
        demo: '',
      },
    ],
    certificates: [
      {
        id: 'cert-1',
        title: 'Seminar & Talkshow "BEYOND THE MAP : Explore Your Potential"',
        issuer: 'HIMASI UMSU · No. 009/PANPEL-HIMASI/C-01/XI/2026',
        date: '24 Oktober 2026',
        image: 'assets/cert-himasi.jpg',
        desc: 'Peserta pada kegiatan seminar dan talkshow pengembangan potensi diri yang diselenggarakan oleh Himpunan Mahasiswa Sistem Informasi (HIMASI) UMSU.',
        link: 'assets/cert-himasi.jpg',
      },
      {
        id: 'cert-2',
        title: 'Explore Your Library: User Education Perpustakaan UMSU 2026',
        issuer: 'Perpustakaan UMSU · No. 106/II.3.AU/UMSU/F/2026',
        date: '12–27 Oktober 2026',
        image: 'assets/cert-library-rendered.jpg',
        desc: 'Peserta kegiatan User Education bertema "Kenali, Eksplorasi, dan Maksimalkan Perpustakaan UMSU", Medan.',
        link: 'assets/cert-library.pdf',
      },
      {
        id: 'cert-3',
        title: 'Penyuluhan & Penerangan P4GN — Indonesia Bebas Narkoba 2030',
        issuer: 'LPM Sumatera Utara (Satgas P4GN) · No. Anggota 1.002.419',
        date: '14 September 2024',
        image: 'assets/cert-p4gn.jpg',
        desc: 'Berpartisipasi aktif mengikuti penyuluhan pencegahan, pemberantasan, penyalahgunaan, dan peredaran gelap narkoba (P4GN) di Medan.',
        link: 'assets/cert-p4gn.pdf',
        },
        {
        id: 'cert-4',
        title: 'Automation Webinar: UiPath x IOH',
        issuer: 'ONE Indonesia, UiPath & Indosat Ooredoo Hutchison • No. 27783/ONE-WEBINAR-SERTIF/XI/2026',
        date: '12 November 2026',
        image: 'assets/cert-uipath.jpg',
        desc: 'Berpartisipasi aktif dalam Automation Webinar: UiPath x IOH bertema "Finding Ideas with Automation Explorer".',
        link: 'assets/cert-uipath.pdf',
      },
    ],
    achievements: [
      {
        id: 'ach-1',
        title: 'Consistent Academic Database Projects',
        issuer: 'Coursework Recognition',
        date: '2025',
        desc: 'Delivered structured ERD blueprints and working MySQL implementations for multi-table academic information system cases.',
      },
      {
        id: 'ach-2',
        title: 'Personal Space-Theme Portfolio Launch',
        issuer: 'Self-Initiated Milestone',
        date: '2026',
        desc: 'Architected a responsive interactive CV & portfolio with custom starfield canvas animations, Web Audio synth, and localStorage CMS.',
      },
    ],
    techstack: [
      { id: 't-1', name: 'MySQL', abbr: 'SQL', category: 'Database', level: 88 },
      { id: 't-2', name: 'MariaDB', abbr: 'MDB', category: 'Database', level: 84 },
      { id: 't-3', name: 'PHP', abbr: 'PHP', category: 'Backend', level: 78 },
      { id: 't-4', name: 'C++', abbr: 'C++', category: 'Language', level: 80 },
      { id: 't-5', name: 'HTML5', abbr: 'H5', category: 'Frontend', level: 92 },
      { id: 't-6', name: 'CSS3', abbr: 'CSS', category: 'Frontend', level: 88 },
      { id: 't-7', name: 'JavaScript', abbr: 'JS', category: 'Frontend', level: 82 },
      { id: 't-8', name: 'Git & GitHub', abbr: 'GIT', category: 'Tools', level: 78 },
    ],
    socials: [
      { id: 'soc-1', name: 'GitHub', handle: '@rafiprama', url: 'https://github.com/', icon: 'github' },
      { id: 'soc-2', name: 'LinkedIn', handle: 'Muhammad Rafi Prama', url: 'https://linkedin.com/', icon: 'linkedin' },
      { id: 'soc-3', name: 'Instagram', handle: '@rafiprama', url: 'https://instagram.com/', icon: 'instagram' },
      { id: 'soc-4', name: 'Email', handle: 'rafiprama@example.com', url: 'mailto:rafiprama@example.com', icon: 'email' },
    ],
    music: {
      title: 'FocusMode',
      creator: 'Rafi Prama',
      cover: 'assets/playlist-cover.svg',
      spotifyUrl: 'https://open.spotify.com/',
      embedUrl: '',
      tracks: [
        { id: 'tr-1', title: 'Orbital Drift (Ambient Synth)', artist: 'Deep Space Session', duration: '∞' },
        { id: 'tr-2', title: 'Midnight SQL Modeling', artist: 'Lo-Fi Nebula', duration: '3:42' },
        { id: 'tr-3', title: 'Starlight Compiler', artist: 'Cosmic Keys', duration: '4:08' },
        { id: 'tr-4', title: 'Blue Horizon Echo', artist: 'Rafi Rotation', duration: '3:55' },
      ],
    },
    comments: [
      {
        id: 'cmt-1',
        name: 'Alya Pratama',
        text: 'Love the deep-space dark aesthetic and the floating blue-glow navbar! Very clean layout.',
        time: 'Welcome Note',
        avatar: '',
      },
      {
        id: 'cmt-2',
        name: 'Dimas Saputra',
        text: 'Cool 3D lanyard ID card and smooth typewriter animation. Keep building great projects!',
        time: 'Welcome Note',
        avatar: '',
      },
    ],
  };

  /* ---------- State & Helpers ---------- */
  let state = loadState();
  let activeTab = 'projects';
  let editMode = false;
  let pendingAvatarDataUrl = '';
  let statsAnimated = false;
  let typewriterTimeout = null;
  let currentRoleIndex = 0;
  let currentCharIndex = 0;
  let isDeleting = false;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return clone(DEFAULT_DATA);
      const parsed = JSON.parse(raw);
      return {
        ...clone(DEFAULT_DATA),
        ...parsed,
        profile: { ...DEFAULT_DATA.profile, ...(parsed.profile || {}) },
        music: { ...DEFAULT_DATA.music, ...(parsed.music || {}) },
      };
    } catch {
      return clone(DEFAULT_DATA);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch {
      showToast('Browser storage is full. Try a smaller image.', true);
      return false;
    }
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeUrl(url) {
    const trimmed = String(url || '').trim();
    if (!trimmed) return '';
    if (
      trimmed.startsWith('https://') ||
      trimmed.startsWith('http://') ||
      trimmed.startsWith('mailto:') ||
      trimmed.startsWith('assets/') ||
      trimmed.startsWith('data:image/') ||
      trimmed.startsWith('#')
    ) {
      return trimmed;
    }
    return '';
  }

  function uid(prefix = 'id') {
    return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  }

  function showToast(message, isError = false) {
    const container = $('#toast-container');
    if (!container) return;
    const el = document.createElement('div');
    el.className = `toast${isError ? ' error' : ''}`;
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateX(20px)';
      el.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 3200);
  }

  function getSocialSvg(icon) {
    const key = String(icon || '').toLowerCase();
    if (key.includes('github')) {
      return `<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.2.67.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>`;
    }
    if (key.includes('linkedin')) {
      return `<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.26 2.37 4.26 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z"/></svg>`;
    }
    if (key.includes('instagram')) {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`;
    }
    if (key.includes('email') || key.includes('mail')) {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" width="18" height="18"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`;
    }
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" width="18" height="18"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`;
  }

  /* ---------- 1. Preloader ---------- */
  function initPreloader() {
    const preloader = $('#preloader');
    const numEl = $('#preloader-num');
    const barEl = $('#preloader-bar');
    const statusEl = $('#preloader-status');
    if (!preloader || !numEl || !barEl) return;

    const statuses = [
      'Initializing orbit...',
      'Igniting starfield...',
      'Syncing portfolio telemetry...',
      'Entering deep space...',
    ];

    let pct = 0;
    const step = () => {
      pct = Math.min(100, pct + Math.floor(Math.random() * 14) + 8);
      numEl.textContent = String(pct);
      barEl.style.width = `${pct}%`;
      if (statusEl) {
        statusEl.textContent = statuses[Math.min(statuses.length - 1, Math.floor(pct / 26))];
      }
      if (pct < 100) {
        setTimeout(step, 55);
      } else {
        setTimeout(() => {
          preloader.classList.add('is-done');
          startTypewriter();
        }, 220);
      }
    };
    step();
  }

  /* ---------- 2. Cosmic Starfield & Shooting Stars Canvas ---------- */
  function initStarfield() {
    const canvas = $('#starfield');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let pointerX = 0;
    let pointerY = 0;
    let targetPX = 0;
    let targetPY = 0;

    let stars = [];
    let meteors = [];
    let nextMeteorAt = Date.now() + 2600;

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(260, Math.max(110, Math.floor((width * height) / 7200)));
      const palette = ['#f8fafc', '#e0f2fe', '#93c5fd', '#7dd3fc', '#c7d2fe'];
      stars = Array.from({ length: count }, () => {
        const depth = Math.random(); // 0 far, 1 near
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.5 + depth * 1.65,
          depth,
          baseAlpha: 0.28 + Math.random() * 0.68,
          twinkleSpeed: 0.008 + Math.random() * 0.022,
          phase: Math.random() * Math.PI * 2,
          driftY: 0.04 + depth * 0.14,
          color: palette[Math.floor(Math.random() * palette.length)],
        };
      });
    }

    function spawnMeteor() {
      const startX = Math.random() * width * 0.85 + width * 0.1;
      const startY = Math.random() * height * 0.35;
      const angle = Math.PI * 0.72 + Math.random() * 0.16; // diagonal down-left
      const speed = 10 + Math.random() * 6;
      meteors.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: 90 + Math.random() * 90,
        life: 0,
        maxLife: 42 + Math.random() * 24,
      });
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);

      // Smooth pointer parallax
      pointerX += (targetPX - pointerX) * 0.04;
      pointerY += (targetPY - pointerY) * 0.04;

      // Render stars
      for (const s of stars) {
        if (!reducedMotion) {
          s.phase += s.twinkleSpeed;
          s.y -= s.driftY;
          if (s.y < -4) {
            s.y = height + 4;
            s.x = Math.random() * width;
          }
        }
        const px = s.x + pointerX * (s.depth * 24);
        const py = s.y + pointerY * (s.depth * 18);
        const alpha = s.baseAlpha * (0.6 + 0.4 * Math.sin(s.phase));

        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fill();

        if (s.r > 1.65) {
          ctx.globalAlpha = alpha * 0.32;
          ctx.fillStyle = '#38bdf8';
          ctx.beginPath();
          ctx.arc(px, py, s.r * 2.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Render meteors / shooting stars
      if (!reducedMotion && Date.now() >= nextMeteorAt) {
        spawnMeteor();
        nextMeteorAt = Date.now() + 3400 + Math.random() * 4800;
      }

      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x += m.vx;
        m.y += m.vy;
        m.life += 1;

        const progress = m.life / m.maxLife;
        const opacity = progress < 0.2 ? progress / 0.2 : Math.max(0, 1 - (progress - 0.2) / 0.8);
        const tailX = m.x - (m.vx / 12) * m.length;
        const tailY = m.y - (m.vy / 12) * m.length;

        const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
        grad.addColorStop(0, `rgba(224, 242, 254, ${opacity})`);
        grad.addColorStop(0.35, `rgba(56, 189, 248, ${opacity * 0.72})`);
        grad.addColorStop(1, 'rgba(37, 99, 235, 0)');

        ctx.globalAlpha = 1;
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.1;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, 1.9, 0, Math.PI * 2);
        ctx.fill();

        if (m.life >= m.maxLife) {
          meteors.splice(i, 1);
        }
      }

      ctx.globalAlpha = 1;
      if (!reducedMotion) {
        requestAnimationFrame(drawFrame);
      }
    }

    resize();
    drawFrame();

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', (e) => {
      targetPX = (e.clientX / width - 0.5) * -1;
      targetPY = (e.clientY / height - 0.5) * -1;
    }, { passive: true });
  }

  /* ---------- 3. Ambient Cursor Glow ---------- */
  function initCursorGlow() {
    const glow = $('#cursor-glow');
    if (!glow || window.matchMedia('(pointer: coarse)').matches) return;
    window.addEventListener('pointermove', (e) => {
      glow.style.left = `${e.clientX}px`;
      glow.style.top = `${e.clientY}px`;
      glow.style.opacity = '1';
    }, { passive: true });
    document.addEventListener('pointerleave', () => {
      glow.style.opacity = '0';
    });
  }

  /* ---------- 4. Floating Navbar & Scroll Spy ---------- */
  function initNavbar() {
    const wrapper = $('#navbar');
    const toggleBtn = $('#mobile-nav-toggle');
    const menu = $('#nav-menu');
    const navLinks = $$('.nav-link');
    const sections = ['home', 'about', 'portfolio', 'contact'].map((id) => $(`#${id}`)).filter(Boolean);

    toggleBtn?.addEventListener('click', () => {
      const open = menu.classList.toggle('is-open');
      toggleBtn.setAttribute('aria-expanded', String(open));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        menu?.classList.remove('is-open');
        toggleBtn?.setAttribute('aria-expanded', 'false');
      });
    });

    const onScroll = () => {
      const y = window.scrollY;
      wrapper?.classList.toggle('scrolled', y > 40);

      let currentId = 'home';
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.36) {
          currentId = sec.id;
        }
      }
      navLinks.forEach((a) => {
        a.classList.toggle('active', a.dataset.section === currentId);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- 5. Rotating Typewriter Effect ---------- */
  function startTypewriter() {
    clearTimeout(typewriterTimeout);
    const el = $('#hero-typewriter');
    if (!el) return;

    const roles = state.roles && state.roles.length ? state.roles : ['Junior Developer'];

    function tick() {
      const role = roles[currentRoleIndex % roles.length];
      if (!isDeleting) {
        currentCharIndex += 1;
        el.textContent = role.slice(0, currentCharIndex);
        if (currentCharIndex === role.length) {
          isDeleting = true;
          typewriterTimeout = setTimeout(tick, 1750);
          return;
        }
        typewriterTimeout = setTimeout(tick, 72 + Math.random() * 45);
      } else {
        currentCharIndex -= 1;
        el.textContent = role.slice(0, currentCharIndex);
        if (currentCharIndex === 0) {
          isDeleting = false;
          currentRoleIndex = (currentRoleIndex + 1) % roles.length;
          typewriterTimeout = setTimeout(tick, 340);
          return;
        }
        typewriterTimeout = setTimeout(tick, 38);
      }
    }

    tick();
  }

  /* ---------- 6. 3D Tilt Lanyard ID Card ---------- */
  function initIdCardTilt() {
    const card = $('#id-card');
    const glare = $('#id-card-glare');
    if (!card || window.matchMedia('(pointer: coarse)').matches) return;

    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rx = (py - 0.5) * -18;
      const ry = (px - 0.5) * 20;

      card.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(8px)`;
      if (glare) {
        glare.style.opacity = '1';
        glare.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(186, 230, 253, 0.28), transparent 55%)`;
      }
    });

    card.addEventListener('pointerleave', () => {
      card.style.transform = 'rotateX(0deg) rotateY(0deg) translateZ(0)';
      if (glare) glare.style.opacity = '0';
    });
  }

  /* ---------- 7. Web Audio API Space Ambient Synthesizer ---------- */
  const ambientAudio = (() => {
    let ctx = null;
    let masterGain = null;
    let playing = false;
    let chordTimer = null;

    const chords = [
      [130.81, 196.0, 246.94, 293.66], // Cmaj9
      [110.0, 164.81, 220.0, 261.63],  // Am7
      [146.83, 220.0, 261.63, 329.63], // Dm9
      [98.0, 146.83, 196.0, 246.94],   // G6
    ];
    let chordIdx = 0;
    let activeOscs = [];

    function playChord(freqs) {
      if (!ctx || !masterGain) return;
      const now = ctx.currentTime;
      activeOscs.forEach(({ osc, gain }) => {
        try {
          gain.gain.cancelScheduledValues(now);
          gain.gain.setValueAtTime(gain.gain.value, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);
          osc.stop(now + 2.3);
        } catch {
          // ignore already stopped osc
        }
      });
      activeOscs = [];

      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(f, now);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(480 + idx * 90, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.055 / freqs.length, now + 1.8);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(masterGain);
        osc.start(now);

        activeOscs.push({ osc, gain });
      });
    }

    function updateUI() {
      const btn = $('#audio-toggle');
      const offIcon = $('#icon-sound-off');
      const onIcon = $('#icon-sound-on');
      const miniLabel = $('#music-preview-label');
      const eq = $('#music-equalizer');

      btn?.classList.toggle('is-playing', playing);
      offIcon?.classList.toggle('hidden', playing);
      onIcon?.classList.toggle('hidden', !playing);
      if (miniLabel) miniLabel.textContent = playing ? '❚❚ Stop Ambient' : '▶ Play Ambient';
      eq?.classList.toggle('is-playing', playing);
    }

    function toggle() {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) {
        showToast('Web Audio API is not supported in this browser.', true);
        return;
      }

      if (!playing) {
        if (!ctx) {
          ctx = new AudioCtx();
          masterGain = ctx.createGain();
          masterGain.gain.value = 0.7;
          masterGain.connect(ctx.destination);
        }
        if (ctx.state === 'suspended') ctx.resume();
        playing = true;
        playChord(chords[chordIdx % chords.length]);
        chordTimer = setInterval(() => {
          chordIdx += 1;
          playChord(chords[chordIdx % chords.length]);
        }, 5400);
        showToast('Deep space ambient synth enabled.');
      } else {
        playing = false;
        clearInterval(chordTimer);
        if (ctx) {
          const now = ctx.currentTime;
          activeOscs.forEach(({ osc, gain }) => {
            try {
              gain.gain.cancelScheduledValues(now);
              gain.gain.setValueAtTime(Math.max(0.0001, gain.gain.value), now);
              gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
              osc.stop(now + 0.65);
            } catch {
              // ignore
            }
          });
          activeOscs = [];
        }
      }
      updateUI();
    }

    return { toggle };
  })();

  /* ---------- 8. Render Functions ---------- */
  function renderProfileBindings() {
    $$('[data-bind="profile.name"]').forEach((el) => {
      el.textContent = state.profile.name || DEFAULT_DATA.profile.name;
    });

    const idImg = $('#id-card-photo');
    const aboutImg = $('#about-photo');
    if (idImg) idImg.src = safeUrl(state.profile.idCardPhoto) || 'assets/profile-rafi.jpg';
    if (aboutImg) aboutImg.src = safeUrl(state.profile.aboutPhoto) || 'assets/profile-rafi.jpg';
  }

  function renderTimelines() {
    const eduList = $('#education-list');
    const expList = $('#experience-list');

    if (eduList) {
      eduList.innerHTML = state.education.map((item) => `
        <article class="timeline-item">
          <div class="timeline-meta-row">
            <span class="timeline-period">${escapeHtml(item.period)}</span>
            <div class="item-edit-actions edit-only">
              <button type="button" class="mini-action-btn" data-edit-timeline="education" data-id="${escapeHtml(item.id)}">Edit</button>
              <button type="button" class="mini-action-btn danger" data-del-timeline="education" data-id="${escapeHtml(item.id)}">Del</button>
            </div>
          </div>
          <h4>${escapeHtml(item.title)}</h4>
          <div class="timeline-org">${escapeHtml(item.org)}</div>
          <p class="timeline-desc">${escapeHtml(item.desc)}</p>
        </article>
      `).join('');
    }

    if (expList) {
      expList.innerHTML = state.experience.map((item) => `
        <article class="timeline-item">
          <div class="timeline-meta-row">
            <span class="timeline-period">${escapeHtml(item.period)}</span>
            <div class="item-edit-actions edit-only">
              <button type="button" class="mini-action-btn" data-edit-timeline="experience" data-id="${escapeHtml(item.id)}">Edit</button>
              <button type="button" class="mini-action-btn danger" data-del-timeline="experience" data-id="${escapeHtml(item.id)}">Del</button>
            </div>
          </div>
          <h4>${escapeHtml(item.title)}</h4>
          <div class="timeline-org">${escapeHtml(item.org)}</div>
          <p class="timeline-desc">${escapeHtml(item.desc)}</p>
        </article>
      `).join('');
    }
  }

  function updateStatCounts(animate = false) {
    const targets = [
      { id: '#stat-projects-count', val: state.projects.length },
      { id: '#stat-certificates-count', val: state.certificates.length },
      { id: '#stat-achievements-count', val: state.achievements.length },
      { id: '#stat-tech-count', val: state.techstack.length },
    ];

    targets.forEach(({ id, val }) => {
      const el = $(id);
      if (!el) return;
      if (!animate) {
        el.textContent = String(val);
        return;
      }
      const duration = 700;
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = String(Math.round(eased * val));
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }

  function renderPortfolio() {
    const grid = $('#portfolio-grid');
    const hint = $('#portfolio-edit-hint');
    const addBtn = $('#btn-add-portfolio-item');
    if (!grid) return;

    const labels = {
      projects: ['Managing Projects', '+ Add Project'],
      certificates: ['Managing Certificates', '+ Add Certificate'],
      achievements: ['Managing Achievements', '+ Add Achievement'],
      techstack: ['Managing Tech Stack', '+ Add Technology'],
    };
    if (hint) hint.textContent = labels[activeTab][0];
    if (addBtn) addBtn.textContent = labels[activeTab][1];

    $$('.tab-btn').forEach((btn) => {
      const active = btn.dataset.tab === activeTab;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    grid.classList.toggle('tech-mode', activeTab === 'techstack');

    if (activeTab === 'projects') {
      grid.innerHTML = state.projects.map((p, idx) => `
        <article class="project-card" style="animation-delay:${idx * 60}ms">
          <div class="project-thumb">
            <img src="${escapeHtml(safeUrl(p.image) || 'assets/project-web.svg')}" alt="${escapeHtml(p.title)}" loading="lazy" />
            <span class="project-category-badge">${escapeHtml(p.category)}</span>
          </div>
          <div class="project-body">
            <h3>${escapeHtml(p.title)}</h3>
            <p>${escapeHtml(p.desc)}</p>
            <div class="tag-row">
              ${(p.tags || []).map((t) => `<span class="tag-chip">${escapeHtml(t)}</span>`).join('')}
            </div>
            <div class="project-footer">
              <button type="button" class="project-link-btn" data-view-project="${escapeHtml(p.id)}">
                Details <span>→</span>
              </button>
              <div class="item-edit-actions edit-only">
                <button type="button" class="mini-action-btn" data-edit-portfolio="projects" data-id="${escapeHtml(p.id)}">Edit</button>
                <button type="button" class="mini-action-btn danger" data-del-portfolio="projects" data-id="${escapeHtml(p.id)}">Del</button>
              </div>
            </div>
          </div>
        </article>
      `).join('');
      return;
    }

    if (activeTab === 'certificates' || activeTab === 'achievements') {
      const isCert = activeTab === 'certificates';
      const iconSvg = isCert
        ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" width="22" height="22"><circle cx="12" cy="8" r="5"/><path d="M8.5 13.5L7 22l5-2.5L17 22l-1.5-8.5" stroke-linejoin="round"/></svg>`
        : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" width="22" height="22"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M18 2H6v7a6 6 0 0 0 12 0V2z" stroke-linejoin="round"/></svg>`;

      grid.innerHTML = state[activeTab].map((item, idx) => {
        const previewImg = safeUrl(item.image);
        const credUrl = safeUrl(item.link);
        const isPdf = credUrl.toLowerCase().endsWith('.pdf');
        return `
        <article class="cert-card" style="animation-delay:${idx * 60}ms">
          ${previewImg ? `
            <button type="button" class="cert-thumb" data-view-cert="${escapeHtml(item.id)}" aria-label="Preview ${escapeHtml(item.title)}">
              <img src="${escapeHtml(previewImg)}" alt="${escapeHtml(item.title)}" loading="lazy" />
              <span class="cert-thumb-overlay">Click to Preview ↗</span>
            </button>
          ` : `
            <div class="timeline-meta-row">
              <div class="cert-icon-badge">${iconSvg}</div>
              <span class="cert-date">${escapeHtml(item.date)}</span>
            </div>
          `}
          ${previewImg ? `<span class="cert-date">${escapeHtml(item.date)}</span>` : ''}
          <h3>${escapeHtml(item.title)}</h3>
          <div class="cert-issuer">${escapeHtml(item.issuer)}</div>
          <p class="cert-desc">${escapeHtml(item.desc)}</p>
          <div class="project-footer">
            ${previewImg
              ? `<button type="button" class="project-link-btn" data-view-cert="${escapeHtml(item.id)}">Preview <span>↗</span></button>`
              : (credUrl
                ? `<a href="${escapeHtml(credUrl)}" target="_blank" rel="noopener noreferrer" class="project-link-btn">${isPdf ? 'Open PDF ↗' : 'View Credential ↗'}</a>`
                : `<span class="cert-date">${isCert ? 'Verified Entry' : 'Milestone'}</span>`)}
            <div class="item-edit-actions edit-only">
              <button type="button" class="mini-action-btn" data-edit-portfolio="${activeTab}" data-id="${escapeHtml(item.id)}">Edit</button>
              <button type="button" class="mini-action-btn danger" data-del-portfolio="${activeTab}" data-id="${escapeHtml(item.id)}">Del</button>
            </div>
          </div>
        </article>
      `;
      }).join('');
      return;
    }

    if (activeTab === 'techstack') {
      grid.innerHTML = state.techstack.map((t, idx) => `
        <article class="tech-card" style="animation-delay:${idx * 45}ms">
          <div class="tech-icon-box">${escapeHtml(t.abbr || t.name.slice(0, 3).toUpperCase())}</div>
          <h3>${escapeHtml(t.name)}</h3>
          <span class="tech-cat">${escapeHtml(t.category)}</span>
          <div class="tech-meter" title="Familiarity: ${Number(t.level) || 75}%">
            <div class="tech-meter-fill" style="width:${Math.min(100, Math.max(10, Number(t.level) || 75))}%"></div>
          </div>
          <div class="item-edit-actions edit-only">
            <button type="button" class="mini-action-btn" data-edit-portfolio="techstack" data-id="${escapeHtml(t.id)}">Edit</button>
            <button type="button" class="mini-action-btn danger" data-del-portfolio="techstack" data-id="${escapeHtml(t.id)}">Del</button>
          </div>
        </article>
      `).join('');
    }
  }

  function renderSocials() {
    const heroBox = $('#hero-socials');
    const contactBox = $('#contact-socials');
    const footerBox = $('#footer-socials');

    const iconMarkup = state.socials.map((s) => {
      const href = safeUrl(s.url) || '#';
      const external = href.startsWith('http');
      return `<a href="${escapeHtml(href)}" class="social-icon-btn" title="${escapeHtml(s.name)}" aria-label="${escapeHtml(s.name)}" ${external ? 'target="_blank" rel="noopener noreferrer"' : ''}>${getSocialSvg(s.icon || s.name)}</a>`;
    }).join('');

    if (heroBox) heroBox.innerHTML = iconMarkup;
    if (footerBox) footerBox.innerHTML = iconMarkup;

    if (contactBox) {
      contactBox.innerHTML = state.socials.map((s) => {
        const href = safeUrl(s.url) || '#';
        const external = href.startsWith('http');
        return `
          <a href="${escapeHtml(href)}" class="social-card-link" ${external ? 'target="_blank" rel="noopener noreferrer"' : ''}>
            <span class="social-card-icon">${getSocialSvg(s.icon || s.name)}</span>
            <div>
              <div class="social-card-name">${escapeHtml(s.name)}</div>
              <div class="social-card-handle">${escapeHtml(s.handle || s.url)}</div>
            </div>
          </a>
        `;
      }).join('');
    }
  }

  function renderMusic() {
    const titleEl = $('#music-playlist-title');
    const creatorEl = $('#music-playlist-creator');
    const coverImg = $('#music-cover-img');
    const spotifyBtn = $('#music-spotify-btn');
    const staticView = $('#music-static-view');
    const embedView = $('#music-embed-view');
    const embedFrame = $('#music-spotify-embed');
    const tracklist = $('#music-tracklist');

    if (titleEl) titleEl.textContent = state.music.title || 'FocusMode';
    if (creatorEl) creatorEl.textContent = state.music.creator || 'Rafi Prama';
    if (coverImg) coverImg.src = safeUrl(state.music.cover) || 'assets/playlist-cover.svg';
    if (spotifyBtn) spotifyBtn.href = safeUrl(state.music.spotifyUrl) || 'https://open.spotify.com/';

    const embed = safeUrl(state.music.embedUrl);
    if (embed && embed.includes('open.spotify.com/embed')) {
      staticView?.classList.add('hidden');
      embedView?.classList.remove('hidden');
      if (embedFrame && embedFrame.src !== embed) embedFrame.src = embed;
    } else {
      embedView?.classList.add('hidden');
      staticView?.classList.remove('hidden');
      if (embedFrame) embedFrame.src = '';
    }

    if (tracklist) {
      tracklist.innerHTML = (state.music.tracks || []).map((t, i) => `
        <div class="track-row">
          <span class="track-idx">${String(i + 1).padStart(2, '0')}</span>
          <div>
            <div class="track-title">${escapeHtml(t.title)}</div>
            <div class="track-artist">${escapeHtml(t.artist)}</div>
          </div>
          <span class="track-dur">${escapeHtml(t.duration)}</span>
          <button type="button" class="mini-action-btn danger edit-only" data-del-track="${escapeHtml(t.id)}">✕</button>
        </div>
      `).join('');
    }
  }

  function renderComments() {
    const list = $('#comment-list');
    const count = $('#comment-count');
    if (count) count.textContent = String(state.comments.length);
    if (!list) return;

    list.innerHTML = state.comments.map((c) => {
      const initial = (c.name || '?').trim().charAt(0).toUpperCase();
      const avatarSrc = safeUrl(c.avatar);
      return `
        <article class="comment-item">
          <div class="comment-avatar">
            ${avatarSrc ? `<img src="${escapeHtml(avatarSrc)}" alt="${escapeHtml(c.name)}" />` : escapeHtml(initial)}
          </div>
          <div class="comment-content">
            <div class="comment-top">
              <span class="comment-author">${escapeHtml(c.name)}</span>
              <div style="display:flex;align-items:center;gap:6px;">
                <span class="comment-time">${escapeHtml(c.time)}</span>
                <button type="button" class="mini-action-btn danger edit-only" data-del-comment="${escapeHtml(c.id)}">✕</button>
              </div>
            </div>
            <p class="comment-text">${escapeHtml(c.text)}</p>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderAll(animateStats = false) {
    renderProfileBindings();
    renderTimelines();
    updateStatCounts(animateStats);
    renderPortfolio();
    renderSocials();
    renderMusic();
    renderComments();
  }

  /* ---------- 9. Scroll Reveal & Stat Observer ---------- */
  function initScrollObservers() {
    const reveals = $$('.reveal');
    const statsGrid = $('.stats-grid');

    if (!('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('is-visible'));
      updateStatCounts(false);
      return;
    }

    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });

    reveals.forEach((el) => revealObserver.observe(el));

    if (statsGrid) {
      const statObs = new IntersectionObserver((entries, obs) => {
        if (entries.some((e) => e.isIntersecting) && !statsAnimated) {
          statsAnimated = true;
          updateStatCounts(true);
          obs.disconnect();
        }
      }, { threshold: 0.25 });
      statObs.observe(statsGrid);
    }
  }

  /* ---------- 10. Reusable Cosmic Modal ---------- */
  function openModal(title, htmlContent) {
    const overlay = $('#modal-overlay');
    const titleEl = $('#modal-title');
    const bodyEl = $('#modal-body');
    if (!overlay || !titleEl || !bodyEl) return;

    titleEl.textContent = title;
    bodyEl.innerHTML = htmlContent;
    overlay.classList.remove('hidden');
  }

  function closeModal() {
    $('#modal-overlay')?.classList.add('hidden');
  }

  /* ---------- 11. Image Compression Helper ---------- */
  function compressImage(file, maxSize = 480, quality = 0.82) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          const ratio = Math.min(1, maxSize / Math.max(img.width, img.height));
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(img.width * ratio));
          canvas.height = Math.max(1, Math.round(img.height * ratio));
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', quality));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  /* ---------- 12. Modals for CRUD Editing & CV Preview ---------- */
  function openCvPreview() {
    const eduHtml = state.education.map((e) => `
      <div class="cv-sheet-item">
        <strong>${escapeHtml(e.title)}</strong> — ${escapeHtml(e.org)} <span>(${escapeHtml(e.period)})</span>
        <div>${escapeHtml(e.desc)}</div>
      </div>
    `).join('');
    const expHtml = state.experience.map((e) => `
      <div class="cv-sheet-item">
        <strong>${escapeHtml(e.title)}</strong> — ${escapeHtml(e.org)} <span>(${escapeHtml(e.period)})</span>
        <div>${escapeHtml(e.desc)}</div>
      </div>
    `).join('');
    const skills = state.techstack.map((t) => escapeHtml(t.name)).join(' · ');

    openModal('Curriculum Vitae Preview', `
      <div class="cv-sheet">
        <div class="cv-sheet-header">
          <h4>${escapeHtml(state.profile.name)}</h4>
          <div>${escapeHtml(state.roles.slice(0, 3).join(' · '))}</div>
          <div>Medan, Indonesia</div>
        </div>
        <div class="cv-sheet-section">
          <h5>Education</h5>
          ${eduHtml}
        </div>
        <div class="cv-sheet-section">
          <h5>Experience</h5>
          ${expHtml}
        </div>
        <div class="cv-sheet-section">
          <h5>Skills</h5>
          <div>${skills}</div>
        </div>
        <div class="modal-actions">
          <button type="button" class="btn btn-glass btn-sm" id="cv-close-btn">Close</button>
          <button type="button" class="btn btn-primary btn-sm" id="cv-print-btn">Print / Save as PDF</button>
        </div>
      </div>
    `);
    $('#cv-close-btn')?.addEventListener('click', closeModal);
    $('#cv-print-btn')?.addEventListener('click', () => window.print());
  }

  function openRolesEditor() {
    openModal('Edit Typewriter Roles', `
      <form id="modal-roles-form" class="cosmic-form">
        <div class="field-group">
          <label for="roles-textarea">Enter one role per line</label>
          <textarea id="roles-textarea" rows="6" required>${escapeHtml(state.roles.join('\n'))}</textarea>
        </div>
        <div class="modal-actions">
          <button type="button" class="btn btn-glass btn-sm" id="modal-cancel">Cancel</button>
          <button type="submit" class="btn btn-primary btn-sm">Save Roles</button>
        </div>
      </form>
    `);
    $('#modal-cancel')?.addEventListener('click', closeModal);
    $('#modal-roles-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const lines = $('#roles-textarea').value.split('\n').map((l) => l.trim()).filter(Boolean);
      if (!lines.length) {
        showToast('Please enter at least one role.', true);
        return;
      }
      state.roles = lines;
      currentRoleIndex = 0;
      currentCharIndex = 0;
      isDeleting = false;
      saveState();
      startTypewriter();
      closeModal();
      showToast('Typewriter roles updated!');
    });
  }

  function openTimelineEditor(type, id = null) {
    const isEdit = Boolean(id);
    const list = state[type];
    const item = isEdit ? list.find((x) => x.id === id) : { period: '', title: '', org: '', desc: '' };
    if (!item) return;

    const label = type === 'education' ? 'Education' : 'Experience';
    openModal(`${isEdit ? 'Edit' : 'Add'} ${label}`, `
      <form id="modal-timeline-form" class="cosmic-form">
        <div class="field-group">
          <label for="tl-period">Period</label>
          <input id="tl-period" type="text" value="${escapeHtml(item.period)}" placeholder="e.g. 2024 — Present" required />
        </div>
        <div class="field-group">
          <label for="tl-title">${type === 'education' ? 'Degree / Track' : 'Role / Position'}</label>
          <input id="tl-title" type="text" value="${escapeHtml(item.title)}" required />
        </div>
        <div class="field-group">
          <label for="tl-org">${type === 'education' ? 'Institution' : 'Organization'}</label>
          <input id="tl-org" type="text" value="${escapeHtml(item.org)}" required />
        </div>
        <div class="field-group">
          <label for="tl-desc">Description</label>
          <textarea id="tl-desc" rows="3">${escapeHtml(item.desc)}</textarea>
        </div>
        <div class="modal-actions">
          <button type="button" class="btn btn-glass btn-sm" id="modal-cancel">Cancel</button>
          <button type="submit" class="btn btn-primary btn-sm">Save</button>
        </div>
      </form>
    `);
    $('#modal-cancel')?.addEventListener('click', closeModal);
    $('#modal-timeline-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const updated = {
        id: isEdit ? item.id : uid(type === 'education' ? 'edu' : 'exp'),
        period: $('#tl-period').value.trim(),
        title: $('#tl-title').value.trim(),
        org: $('#tl-org').value.trim(),
        desc: $('#tl-desc').value.trim(),
      };
      if (isEdit) {
        const idx = list.findIndex((x) => x.id === id);
        if (idx >= 0) list[idx] = updated;
      } else {
        list.unshift(updated);
      }
      saveState();
      renderTimelines();
      closeModal();
      showToast(`${label} entry saved.`);
    });
  }

  function openPortfolioEditor(tab, id = null) {
    const isEdit = Boolean(id);
    const list = state[tab];
    const existing = isEdit ? list.find((x) => x.id === id) : null;

    if (tab === 'projects') {
      const p = existing || { title: '', category: 'Web Application', image: 'assets/project-web.svg', desc: '', tags: [], link: '', demo: '' };
      openModal(`${isEdit ? 'Edit' : 'Add'} Project`, `
        <form id="modal-pf-form" class="cosmic-form">
          <div class="field-group"><label for="pf-title">Project Title</label><input id="pf-title" type="text" value="${escapeHtml(p.title)}" required /></div>
          <div class="field-group"><label for="pf-cat">Category</label><input id="pf-cat" type="text" value="${escapeHtml(p.category)}" required /></div>
          <div class="field-group"><label for="pf-img">Image Path / URL</label><input id="pf-img" type="text" value="${escapeHtml(p.image)}" placeholder="assets/project-web.svg or https://..." /></div>
          <div class="field-group"><label for="pf-desc">Description</label><textarea id="pf-desc" rows="3" required>${escapeHtml(p.desc)}</textarea></div>
          <div class="field-group"><label for="pf-tags">Tags (comma separated)</label><input id="pf-tags" type="text" value="${escapeHtml((p.tags || []).join(', '))}" placeholder="MySQL, PHP, JavaScript" /></div>
          <div class="field-group"><label for="pf-link">Repository URL</label><input id="pf-link" type="url" value="${escapeHtml(p.link)}" placeholder="https://github.com/..." /></div>
          <div class="modal-actions">
            <button type="button" class="btn btn-glass btn-sm" id="modal-cancel">Cancel</button>
            <button type="submit" class="btn btn-primary btn-sm">Save Project</button>
          </div>
        </form>
      `);
      $('#modal-cancel')?.addEventListener('click', closeModal);
      $('#modal-pf-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const obj = {
          id: isEdit ? p.id : uid('proj'),
          title: $('#pf-title').value.trim(),
          category: $('#pf-cat').value.trim(),
          image: $('#pf-img').value.trim() || 'assets/project-web.svg',
          desc: $('#pf-desc').value.trim(),
          tags: $('#pf-tags').value.split(',').map((t) => t.trim()).filter(Boolean),
          link: $('#pf-link').value.trim(),
          demo: '',
        };
        if (isEdit) {
          list[list.findIndex((x) => x.id === id)] = obj;
        } else {
          list.unshift(obj);
        }
        saveState();
        renderPortfolio();
        updateStatCounts(false);
        closeModal();
        showToast('Project saved.');
      });
      return;
    }

    if (tab === 'certificates' || tab === 'achievements') {
      const c = existing || { title: '', issuer: '', date: '2026', image: '', desc: '', link: '' };
      openModal(`${isEdit ? 'Edit' : 'Add'} ${tab === 'certificates' ? 'Certificate' : 'Achievement'}`, `
        <form id="modal-pf-form" class="cosmic-form">
          <div class="field-group"><label for="pf-title">Title</label><input id="pf-title" type="text" value="${escapeHtml(c.title)}" required /></div>
          <div class="field-group"><label for="pf-issuer">Issuer / Event</label><input id="pf-issuer" type="text" value="${escapeHtml(c.issuer)}" required /></div>
          <div class="field-group"><label for="pf-date">Year / Date</label><input id="pf-date" type="text" value="${escapeHtml(c.date)}" required /></div>
          ${tab === 'certificates' ? `<div class="field-group"><label for="pf-img">Certificate Preview Image Path / URL (optional)</label><input id="pf-img" type="text" value="${escapeHtml(c.image || '')}" placeholder="assets/cert-himasi.jpg" /></div>` : ''}
          <div class="field-group"><label for="pf-desc">Description</label><textarea id="pf-desc" rows="3">${escapeHtml(c.desc)}</textarea></div>
          ${tab === 'certificates' ? `<div class="field-group"><label for="pf-link">Original File / Credential URL (optional)</label><input id="pf-link" type="text" value="${escapeHtml(c.link || '')}" placeholder="assets/cert-library.pdf or https://..." /></div>` : ''}
          <div class="modal-actions">
            <button type="button" class="btn btn-glass btn-sm" id="modal-cancel">Cancel</button>
            <button type="submit" class="btn btn-primary btn-sm">Save</button>
          </div>
        </form>
      `);
      $('#modal-cancel')?.addEventListener('click', closeModal);
      $('#modal-pf-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const obj = {
          id: isEdit ? c.id : uid(tab === 'certificates' ? 'cert' : 'ach'),
          title: $('#pf-title').value.trim(),
          issuer: $('#pf-issuer').value.trim(),
          date: $('#pf-date').value.trim(),
          image: tab === 'certificates' ? $('#pf-img').value.trim() : '',
          desc: $('#pf-desc').value.trim(),
          link: tab === 'certificates' ? $('#pf-link').value.trim() : '',
        };
        if (isEdit) list[list.findIndex((x) => x.id === id)] = obj;
        else list.unshift(obj);
        saveState();
        renderPortfolio();
        updateStatCounts(false);
        closeModal();
        showToast('Entry saved.');
      });
      return;
    }

    if (tab === 'techstack') {
      const t = existing || { name: '', abbr: '', category: 'Frontend', level: 80 };
      openModal(`${isEdit ? 'Edit' : 'Add'} Technology`, `
        <form id="modal-pf-form" class="cosmic-form">
          <div class="field-group"><label for="pf-name">Name</label><input id="pf-name" type="text" value="${escapeHtml(t.name)}" required /></div>
          <div class="field-group"><label for="pf-abbr">Short Badge (max 4 chars)</label><input id="pf-abbr" type="text" maxlength="4" value="${escapeHtml(t.abbr)}" placeholder="JS" /></div>
          <div class="field-group"><label for="pf-cat">Category</label><input id="pf-cat" type="text" value="${escapeHtml(t.category)}" placeholder="Database / Frontend / Tools" required /></div>
          <div class="field-group"><label for="pf-lvl">Familiarity (10–100)</label><input id="pf-lvl" type="number" min="10" max="100" value="${escapeHtml(t.level)}" required /></div>
          <div class="modal-actions">
            <button type="button" class="btn btn-glass btn-sm" id="modal-cancel">Cancel</button>
            <button type="submit" class="btn btn-primary btn-sm">Save</button>
          </div>
        </form>
      `);
      $('#modal-cancel')?.addEventListener('click', closeModal);
      $('#modal-pf-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const obj = {
          id: isEdit ? t.id : uid('tech'),
          name: $('#pf-name').value.trim(),
          abbr: $('#pf-abbr').value.trim().toUpperCase() || $('#pf-name').value.trim().slice(0, 3).toUpperCase(),
          category: $('#pf-cat').value.trim(),
          level: Math.min(100, Math.max(10, Number($('#pf-lvl').value) || 75)),
        };
        if (isEdit) list[list.findIndex((x) => x.id === id)] = obj;
        else list.push(obj);
        saveState();
        renderPortfolio();
        updateStatCounts(false);
        closeModal();
        showToast('Technology saved.');
      });
    }
  }

  function openCertificateDetail(id) {
    const c = state.certificates.find((x) => x.id === id);
    if (!c) return;
    const imgUrl = safeUrl(c.image);
    const credUrl = safeUrl(c.link);
    const isPdf = credUrl.toLowerCase().endsWith('.pdf');
    openModal(c.title, `
      <div style="display:flex;flex-direction:column;gap:14px;">
        ${imgUrl ? `<img src="${escapeHtml(imgUrl)}" alt="${escapeHtml(c.title)}" style="width:100%;border-radius:12px;border:1px solid rgba(96,165,250,0.3);background:#070d1d;" />` : ''}
        <span class="timeline-period" style="width:fit-content;">${escapeHtml(c.date)}</span>
        <div style="font-size:0.9rem;font-weight:600;color:#93c5fd;">${escapeHtml(c.issuer)}</div>
        <p style="color:#cbd5e1;font-size:0.92rem;line-height:1.65;">${escapeHtml(c.desc)}</p>
        <div class="modal-actions">
          <button type="button" class="btn btn-glass btn-sm" id="detail-close">Close</button>
          ${credUrl ? `<a href="${escapeHtml(credUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">${isPdf ? 'Open Original PDF ↗' : 'Open Full Image ↗'}</a>` : ''}
        </div>
      </div>
    `);
    $('#detail-close')?.addEventListener('click', closeModal);
  }

  function openProjectDetail(id) {
    const p = state.projects.find((x) => x.id === id);
    if (!p) return;
    openModal(p.title, `
      <div style="display:flex;flex-direction:column;gap:14px;">
        <img src="${escapeHtml(safeUrl(p.image) || 'assets/project-web.svg')}" alt="${escapeHtml(p.title)}" style="width:100%;border-radius:14px;border:1px solid rgba(96,165,250,0.28);" />
        <span class="timeline-period" style="width:fit-content;">${escapeHtml(p.category)}</span>
        <p style="color:#cbd5e1;font-size:0.94rem;line-height:1.68;">${escapeHtml(p.desc)}</p>
        <div class="tag-row">${(p.tags || []).map((t) => `<span class="tag-chip">${escapeHtml(t)}</span>`).join('')}</div>
        <div class="modal-actions">
          <button type="button" class="btn btn-glass btn-sm" id="detail-close">Close</button>
          ${safeUrl(p.link) ? `<a href="${escapeHtml(safeUrl(p.link))}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Open Repository ↗</a>` : ''}
        </div>
      </div>
    `);
    $('#detail-close')?.addEventListener('click', closeModal);
  }

  function openSocialsEditor() {
    const rows = state.socials.map((s, i) => `
      <div style="display:grid;grid-template-columns:1fr 1fr 1.4fr;gap:8px;">
        <input type="text" data-soc-idx="${i}" data-field="name" value="${escapeHtml(s.name)}" placeholder="Platform" />
        <input type="text" data-soc-idx="${i}" data-field="handle" value="${escapeHtml(s.handle)}" placeholder="Handle" />
        <input type="text" data-soc-idx="${i}" data-field="url" value="${escapeHtml(s.url)}" placeholder="https:// or mailto:" />
      </div>
    `).join('');

    openModal('Manage Social Links', `
      <form id="modal-socials-form" class="cosmic-form">
        ${rows}
        <div class="modal-actions">
          <button type="button" class="btn btn-glass btn-sm" id="modal-cancel">Cancel</button>
          <button type="submit" class="btn btn-primary btn-sm">Save Socials</button>
        </div>
      </form>
    `);
    $('#modal-cancel')?.addEventListener('click', closeModal);
    $('#modal-socials-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      state.socials = state.socials.map((s, i) => ({
        ...s,
        name: $(`[data-soc-idx="${i}"][data-field="name"]`).value.trim() || s.name,
        handle: $(`[data-soc-idx="${i}"][data-field="handle"]`).value.trim(),
        url: $(`[data-soc-idx="${i}"][data-field="url"]`).value.trim(),
        icon: $(`[data-soc-idx="${i}"][data-field="name"]`).value.trim().toLowerCase(),
      }));
      saveState();
      renderSocials();
      closeModal();
      showToast('Social links updated!');
    });
  }

  function openMusicEditor() {
    openModal('Edit Playlist & Spotify Embed', `
      <form id="modal-music-form" class="cosmic-form">
        <div class="field-group"><label for="m-title">Playlist Title</label><input id="m-title" type="text" value="${escapeHtml(state.music.title)}" required /></div>
        <div class="field-group"><label for="m-creator">Creator</label><input id="m-creator" type="text" value="${escapeHtml(state.music.creator)}" required /></div>
        <div class="field-group"><label for="m-spotify">Spotify Link Button URL</label><input id="m-spotify" type="url" value="${escapeHtml(state.music.spotifyUrl)}" /></div>
        <div class="field-group">
          <label for="m-embed">Optional Spotify Embed URL</label>
          <input id="m-embed" type="url" value="${escapeHtml(state.music.embedUrl)}" placeholder="https://open.spotify.com/embed/playlist/..." />
          <small class="field-hint">Leave blank to use the built-in cosmic tracklist &amp; Web Audio ambient synth.</small>
        </div>
        <div class="modal-actions">
          <button type="button" class="btn btn-glass btn-sm" id="modal-cancel">Cancel</button>
          <button type="submit" class="btn btn-primary btn-sm">Save Playlist</button>
        </div>
      </form>
    `);
    $('#modal-cancel')?.addEventListener('click', closeModal);
    $('#modal-music-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      state.music.title = $('#m-title').value.trim();
      state.music.creator = $('#m-creator').value.trim();
      state.music.spotifyUrl = $('#m-spotify').value.trim();
      state.music.embedUrl = $('#m-embed').value.trim();
      saveState();
      renderMusic();
      closeModal();
      showToast('Playlist settings saved!');
    });
  }

  function openAddTrackModal() {
    openModal('Add Track', `
      <form id="modal-track-form" class="cosmic-form">
        <div class="field-group"><label for="tr-title">Track Title</label><input id="tr-title" type="text" required /></div>
        <div class="field-group"><label for="tr-artist">Artist</label><input id="tr-artist" type="text" required /></div>
        <div class="field-group"><label for="tr-dur">Duration</label><input id="tr-dur" type="text" placeholder="3:45" value="3:30" /></div>
        <div class="modal-actions">
          <button type="button" class="btn btn-glass btn-sm" id="modal-cancel">Cancel</button>
          <button type="submit" class="btn btn-primary btn-sm">Add Track</button>
        </div>
      </form>
    `);
    $('#modal-cancel')?.addEventListener('click', closeModal);
    $('#modal-track-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      state.music.tracks.push({
        id: uid('tr'),
        title: $('#tr-title').value.trim(),
        artist: $('#tr-artist').value.trim(),
        duration: $('#tr-dur').value.trim() || '3:30',
      });
      saveState();
      renderMusic();
      closeModal();
      showToast('Track added!');
    });
  }

  /* ---------- 13. Event Wiring ---------- */
  function bindEvents() {
    // Audio toggles
    $('#audio-toggle')?.addEventListener('click', ambientAudio.toggle);
    $('#music-preview-btn')?.addEventListener('click', ambientAudio.toggle);

    // Edit Mode FAB
    $('#edit-mode-toggle')?.addEventListener('click', () => {
      editMode = !editMode;
      document.body.classList.toggle('edit-mode', editMode);
      const btn = $('#edit-mode-toggle');
      const label = $('#edit-fab-label');
      btn?.setAttribute('aria-pressed', String(editMode));
      if (label) label.textContent = editMode ? 'Done Editing' : 'Edit Mode';
      showToast(editMode ? 'Edit Mode active — click any photo or + button to customize.' : 'Edit Mode closed.');
    });

    // Editable image uploads
    const globalImgInput = $('#global-image-input');
    let currentImgTarget = '';
    $$('.editable-img-wrap').forEach((wrap) => {
      wrap.addEventListener('click', () => {
        if (!editMode) return;
        currentImgTarget = wrap.dataset.imgTarget || '';
        globalImgInput?.click();
      });
    });

    globalImgInput?.addEventListener('change', async () => {
      const file = globalImgInput.files?.[0];
      if (!file || !currentImgTarget) return;
      try {
        const dataUrl = await compressImage(file, 640, 0.85);
        if (currentImgTarget === 'profile.idCardPhoto') state.profile.idCardPhoto = dataUrl;
        if (currentImgTarget === 'profile.aboutPhoto') state.profile.aboutPhoto = dataUrl;
        if (currentImgTarget === 'music.cover') state.music.cover = dataUrl;
        saveState();
        renderProfileBindings();
        renderMusic();
        showToast('Image updated and saved!');
      } catch {
        showToast('Could not read the selected image.', true);
      }
      globalImgInput.value = '';
    });

    // Modal close handlers
    $('#modal-close')?.addEventListener('click', closeModal);
    $('#modal-overlay')?.addEventListener('click', (e) => {
      if (e.target === $('#modal-overlay')) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });

    // Buttons opening editors
    $('#btn-download-cv')?.addEventListener('click', openCvPreview);
    $('#btn-edit-roles')?.addEventListener('click', openRolesEditor);
    $('#btn-add-edu')?.addEventListener('click', () => openTimelineEditor('education'));
    $('#btn-add-exp')?.addEventListener('click', () => openTimelineEditor('experience'));
    $('#btn-add-portfolio-item')?.addEventListener('click', () => openPortfolioEditor(activeTab));
    $('#btn-edit-socials-hero')?.addEventListener('click', openSocialsEditor);
    $('#btn-edit-socials-contact')?.addEventListener('click', openSocialsEditor);
    $('#btn-edit-music')?.addEventListener('click', openMusicEditor);
    $('#btn-add-track')?.addEventListener('click', openAddTrackModal);

    // Reset Saved Data
    $('#btn-reset-data')?.addEventListener('click', () => {
      openModal('Reset Saved Data', `
        <p style="color:#cbd5e1;font-size:0.92rem;line-height:1.6;">This will restore all default portfolio entries, photos, roles, and guestbook comments stored in this browser.</p>
        <div class="modal-actions">
          <button type="button" class="btn btn-glass btn-sm" id="reset-cancel">Cancel</button>
          <button type="button" class="btn btn-primary btn-sm" id="reset-confirm">Reset to Default</button>
        </div>
      `);
      $('#reset-cancel')?.addEventListener('click', closeModal);
      $('#reset-confirm')?.addEventListener('click', () => {
        localStorage.removeItem(STORAGE_KEY);
        state = clone(DEFAULT_DATA);
        renderAll(false);
        startTypewriter();
        closeModal();
        showToast('Portfolio restored to default data.');
      });
    });

    // Stat cards jump to Portfolio tabs
    $$('[data-jump-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.jumpTab;
        renderPortfolio();
        $('#portfolio')?.scrollIntoView({ behavior: 'smooth' });
      });
    });

    // Portfolio tabs
    $$('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.tab;
        renderPortfolio();
      });
    });

    // Delegated clicks for edit/delete/detail buttons
    document.body.addEventListener('click', (e) => {
      const target = e.target.closest('button');
      if (!target) return;

      if (target.dataset.editTimeline) {
        openTimelineEditor(target.dataset.editTimeline, target.dataset.id);
      } else if (target.dataset.delTimeline) {
        const type = target.dataset.delTimeline;
        state[type] = state[type].filter((x) => x.id !== target.dataset.id);
        saveState();
        renderTimelines();
        showToast('Entry deleted.');
      } else if (target.dataset.editPortfolio) {
        openPortfolioEditor(target.dataset.editPortfolio, target.dataset.id);
      } else if (target.dataset.delPortfolio) {
        const tab = target.dataset.delPortfolio;
        state[tab] = state[tab].filter((x) => x.id !== target.dataset.id);
        saveState();
        renderPortfolio();
        updateStatCounts(false);
        showToast('Item deleted.');
      } else if (target.dataset.viewProject) {
        openProjectDetail(target.dataset.viewProject);
      } else if (target.dataset.viewCert) {
        openCertificateDetail(target.dataset.viewCert);
      } else if (target.dataset.delTrack) {
        state.music.tracks = state.music.tracks.filter((x) => x.id !== target.dataset.delTrack);
        saveState();
        renderMusic();
      } else if (target.dataset.delComment) {
        state.comments = state.comments.filter((x) => x.id !== target.dataset.delComment);
        saveState();
        renderComments();
        showToast('Comment removed.');
      }
    });

    // Contact form
    $('#contact-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#contact-name').value.trim();
      const email = $('#contact-email').value.trim();
      const message = $('#contact-message').value.trim();
      if (!name || !email || !message) {
        showToast('Please complete all fields before sending.', true);
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast('Please enter a valid email address.', true);
        return;
      }
      e.target.reset();
      showToast(`Thanks ${name}! Your message has been received locally (demo form).`);
    });

    // Comment avatar upload
    const avatarInput = $('#comment-avatar-input');
    const avatarPreview = $('#comment-avatar-preview');
    const avatarLabel = $('#comment-avatar-label');

    avatarInput?.addEventListener('change', async () => {
      const file = avatarInput.files?.[0];
      if (!file) return;
      try {
        pendingAvatarDataUrl = await compressImage(file, 160, 0.8);
        if (avatarPreview) {
          avatarPreview.src = pendingAvatarDataUrl;
          avatarPreview.classList.remove('hidden');
        }
        if (avatarLabel) avatarLabel.textContent = 'Photo Ready ✓';
      } catch {
        showToast('Could not load avatar photo.', true);
      }
    });

    // Guestbook comment form
    $('#comment-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#comment-name').value.trim();
      const text = $('#comment-text').value.trim();
      if (!name || !text) {
        showToast('Please enter your name and comment.', true);
        return;
      }
      const nowLabel = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
      state.comments.unshift({
        id: uid('cmt'),
        name,
        text,
        time: nowLabel,
        avatar: pendingAvatarDataUrl,
      });
      if (saveState()) {
        renderComments();
        e.target.reset();
        pendingAvatarDataUrl = '';
        avatarPreview?.classList.add('hidden');
        if (avatarLabel) avatarLabel.textContent = 'Choose Profile Photo';
        showToast('Comment posted to the guestbook!');
      }
    });
  }

  /* ---------- Init ---------- */
  function init() {
    const yearEl = $('#footer-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    renderAll(false);
    initStarfield();
    initCursorGlow();
    initNavbar();
    initIdCardTilt();
    initScrollObservers();
    bindEvents();
    initPreloader();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
