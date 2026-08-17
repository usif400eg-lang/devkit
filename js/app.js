/**
 * DevKit — Unified Production Engine with Professional Vector SVG Icons
 * 100% Client-Side, CORS-free, zero external dependencies, file:// protocol compatible.
 */

(function () {
  'use strict';

  // --- SVG Icons Library (Lucide / Heroicons Vector Style) ---
  const ICONS = {
    // Categories & Navigation
    all: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>`,
    json: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7V4a2 2 0 0 1 2-2h8.5L20 7.5V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3"></path><polyline points="14 2 14 8 20 8"></polyline><path d="M4 12c-1 0-2 1-2 2v1c0 1-1 2-2 2 1 0 2 1 2 2v1c0 1 1 2 2 2"></path><path d="M10 12c1 0 2 1 2 2v1c0 1 1 2 2 2-1 0-2 1-2 2v1c0 1-1 2-2 2"></path></svg>`,
    security: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>`,
    encoding: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`,
    generators: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path></svg>`,
    web: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`,
    text: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 4 4 20 4 20 7"></polyline><line x1="9" y1="20" x2="15" y2="20"></line><line x1="12" y1="4" x2="12" y2="20"></line></svg>`,
    time: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`,
    utilities: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"></rect><line x1="8" y1="6" x2="16" y2="6"></line><line x1="16" y1="14" x2="16" y2="18"></line><path d="M16 10h.01"></path><path d="M12 10h.01"></path><path d="M8 10h.01"></path><path d="M12 14h.01"></path><path d="M8 14h.01"></path><path d="M12 18h.01"></path><path d="M8 18h.01"></path></svg>`,

    // Specific Tools
    password: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4"></path><path d="m21 2-9.6 9.6"></path><circle cx="7.5" cy="16.5" r="5.5"></circle></svg>`,
    jsonFormat: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`,
    jsonMinify: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path></svg>`,
    uuid: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"></rect><circle cx="9" cy="10" r="2"></circle><line x1="15" y1="8" x2="17" y2="8"></line><line x1="15" y1="12" x2="17" y2="12"></line><line x1="7" y1="16" x2="17" y2="16"></line></svg>`,
    base64: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"></polyline><path d="M3 11V9a4 4 0 0 1 4-4h14"></path><polyline points="7 23 3 19 7 15"></polyline><path d="M21 13v2a4 4 0 0 1-4 4H3"></path></svg>`,
    hash: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>`,
    color: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"></circle><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"></circle><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"></circle><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.563-2.512 5.563-5.563C22 6.5 17.5 2 12 2z"></path></svg>`,
    timestamp: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`,
    url: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>`,
    textTools: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><line x1="10" y1="9" x2="8" y2="9"></line></svg>`,
    lorem: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"></path><path d="M6 6h10"></path><path d="M6 10h10"></path><path d="M6 14h6"></path></svg>`,
    calc: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"></rect><line x1="8" y1="6" x2="16" y2="6"></line><line x1="16" y1="14" x2="16" y2="18"></line><path d="M16 10h.01"></path><path d="M12 10h.01"></path><path d="M8 10h.01"></path><path d="M12 14h.01"></path><path d="M8 14h.01"></path><path d="M12 18h.01"></path><path d="M8 18h.01"></path></svg>`,

    // Common UI Icons
    heart: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>`,
    heartFilled: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>`,
    copy: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>`,
    refresh: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"></path></svg>`,
    trash: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>`,
    sun: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`,
    moon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`,
    volumeHigh: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>`,
    volumeMute: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>`,
    check: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`,
    alert: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`,
    info: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00f2fe" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`,
    arrowRight: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>`
  };

  // --- Sound Effects Manager (Web Audio API) ---
  const SoundFX = {
    ctx: null,
    enabled: true,

    init() {
      try {
        const saved = localStorage.getItem('devkit_sound_enabled');
        if (saved !== null) this.enabled = saved !== 'false';
      } catch (e) {
        this.enabled = true;
      }
      if (!this.ctx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (AudioContext) {
          this.ctx = new AudioContext();
        }
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
    },

    toggle() {
      this.enabled = !this.enabled;
      try {
        localStorage.setItem('devkit_sound_enabled', this.enabled.toString());
      } catch (e) {}
      if (this.enabled) {
        this.init();
        this.playSuccess();
      }
      return this.enabled;
    },

    isEnabled() {
      return this.enabled;
    },

    playClick() {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;
      try {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(880, this.ctx.currentTime + 0.04);
        gain.gain.setValueAtTime(0.05, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.04);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.04);
      } catch (e) {}
    },

    playSuccess() {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;
      try {
        const now = this.ctx.currentTime;
        [1046.50, 1318.51, 1567.98].forEach((freq, i) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + i * 0.04);
          gain.gain.setValueAtTime(0.05, now + i * 0.04);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.04 + 0.18);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(now + i * 0.04);
          osc.stop(now + i * 0.04 + 0.18);
        });
      } catch (e) {}
    },

    playOpen() {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;
      try {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(300, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(600, this.ctx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.04, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.08);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.08);
      } catch (e) {}
    },

    playPop() {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;
      try {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1400, this.ctx.currentTime + 0.06);
        gain.gain.setValueAtTime(0.06, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.06);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.06);
      } catch (e) {}
    }
  };

  // --- Confetti / Sparkle Particles FX ---
  function triggerSparkles(x, y) {
    try {
      const container = document.createElement('div');
      container.style.position = 'fixed';
      container.style.left = `${x || window.innerWidth / 2}px`;
      container.style.top = `${y || window.innerHeight / 2}px`;
      container.style.pointerEvents = 'none';
      container.style.zIndex = '9999';
      document.body.appendChild(container);

      const colors = ['#00f2fe', '#4facfe', '#9d4edd', '#f72585', '#10b981', '#ffffff'];
      const count = 16;

      for (let i = 0; i < count; i++) {
        const spark = document.createElement('div');
        const angle = (i / count) * 2 * Math.PI + (Math.random() - 0.5) * 0.5;
        const distance = Math.random() * 55 + 25;
        const size = Math.random() * 5 + 3;
        const color = colors[Math.floor(Math.random() * colors.length)];

        spark.style.position = 'absolute';
        spark.style.width = `${size}px`;
        spark.style.height = `${size}px`;
        spark.style.borderRadius = '50%';
        spark.style.backgroundColor = color;
        spark.style.boxShadow = `0 0 8px ${color}`;
        spark.style.transform = 'translate(-50%, -50%) scale(1)';
        spark.style.transition = 'all 0.45s cubic-bezier(0.16, 1, 0.3, 1)';
        spark.style.opacity = '1';

        container.appendChild(spark);

        setTimeout(() => {
          const destX = Math.cos(angle) * distance;
          const destY = Math.sin(angle) * distance;
          spark.style.transform = `translate(${destX}px, ${destY}px) scale(0)`;
          spark.style.opacity = '0';
        }, 10);
      }

      setTimeout(() => {
        container.remove();
      }, 500);
    } catch (e) {}
  }

  // --- Storage Manager ---
  const STORAGE_KEYS = {
    THEME: 'devkit_theme',
    FAVORITES: 'devkit_favorites',
    RECENTS: 'devkit_recents'
  };

  const Storage = {
    getTheme() {
      try {
        return localStorage.getItem(STORAGE_KEYS.THEME) || 'dark';
      } catch (e) {
        return 'dark';
      }
    },
    setTheme(theme) {
      try {
        localStorage.setItem(STORAGE_KEYS.THEME, theme);
      } catch (e) {}
    },
    getFavorites() {
      try {
        const d = localStorage.getItem(STORAGE_KEYS.FAVORITES);
        return d ? JSON.parse(d) : ['password-generator', 'json-formatter', 'uuid-generator', 'hash-generator'];
      } catch (e) {
        return ['password-generator', 'json-formatter', 'uuid-generator', 'hash-generator'];
      }
    },
    toggleFavorite(toolId) {
      try {
        let favs = this.getFavorites();
        const isFav = favs.includes(toolId);
        if (isFav) {
          favs = favs.filter(id => id !== toolId);
        } else {
          favs.push(toolId);
        }
        localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favs));
        return !isFav;
      } catch (e) {
        return false;
      }
    },
    isFavorite(toolId) {
      return this.getFavorites().includes(toolId);
    },
    getRecents() {
      try {
        const d = localStorage.getItem(STORAGE_KEYS.RECENTS);
        return d ? JSON.parse(d) : [];
      } catch (e) {
        return [];
      }
    },
    addRecent(toolId) {
      try {
        let r = this.getRecents().filter(id => id !== toolId);
        r.unshift(toolId);
        if (r.length > 5) r = r.slice(0, 5);
        localStorage.setItem(STORAGE_KEYS.RECENTS, JSON.stringify(r));
      } catch (e) {}
    },
    clearRecents() {
      try {
        localStorage.removeItem(STORAGE_KEYS.RECENTS);
      } catch (e) {}
    }
  };

  // --- Toast Manager ---
  const Toast = {
    container: null,

    init() {
      this.container = document.getElementById('toast-container');
      if (!this.container) {
        this.container = document.createElement('div');
        this.container.id = 'toast-container';
        this.container.className = 'toast-container';
        document.body.appendChild(this.container);
      }
    },

    show(message, type = 'info', duration = 3000) {
      this.init();
      const toast = document.createElement('div');
      toast.className = `toast toast-${type}`;

      let iconHtml = ICONS.info;
      if (type === 'success') {
        iconHtml = ICONS.check;
        SoundFX.playSuccess();
      } else if (type === 'error') {
        iconHtml = ICONS.alert;
        SoundFX.playPop();
      } else {
        SoundFX.playClick();
      }

      toast.innerHTML = `
        <span class="toast-icon" style="display: flex; align-items: center;">${iconHtml}</span>
        <span class="toast-message">${this.escapeHtml(message)}</span>
      `;

      this.container.appendChild(toast);

      const removeToast = () => {
        toast.style.animation = 'toastSlideOut 0.25s forwards';
        setTimeout(() => {
          if (toast.parentElement) toast.remove();
        }, 250);
      };

      const timer = setTimeout(removeToast, duration);
      toast.addEventListener('click', () => {
        clearTimeout(timer);
        removeToast();
      });
    },

    success(msg, dur) { this.show(msg, 'success', dur); },
    error(msg, dur) { this.show(msg, 'error', dur); },
    info(msg, dur) { this.show(msg, 'info', dur); },
    warning(msg, dur) { this.show(msg, 'warning', dur); },

    escapeHtml(str) {
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }
  };

  // --- Modal Manager ---
  const Modal = {
    backdrop: null,
    dialog: null,
    titleEl: null,
    descEl: null,
    iconEl: null,
    bodyEl: null,
    closeBtn: null,
    activeTool: null,
    onExecuteCallback: null,

    init() {
      this.backdrop = document.getElementById('tool-modal-backdrop');
      this.dialog = document.getElementById('tool-modal-dialog');
      this.titleEl = document.getElementById('modal-tool-title');
      this.descEl = document.getElementById('modal-tool-desc');
      this.iconEl = document.getElementById('modal-tool-icon');
      this.bodyEl = document.getElementById('modal-tool-body');
      this.closeBtn = document.getElementById('modal-close-btn');

      if (this.closeBtn) {
        this.closeBtn.addEventListener('click', () => this.close());
      }

      if (this.backdrop) {
        this.backdrop.addEventListener('click', (e) => {
          if (e.target === this.backdrop) this.close();
        });
      }

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && this.isOpen()) {
          this.close();
        }
        if (e.ctrlKey && e.key === 'Enter' && this.isOpen()) {
          e.preventDefault();
          if (typeof this.onExecuteCallback === 'function') {
            this.onExecuteCallback();
          }
        }
      });
    },

    open(tool, renderCallback, executeCallback = null) {
      this.init();
      this.activeTool = tool;
      this.onExecuteCallback = executeCallback;

      if (this.titleEl) this.titleEl.textContent = tool.name;
      if (this.descEl) this.descEl.textContent = tool.description;
      if (this.iconEl) this.iconEl.innerHTML = tool.icon;

      if (this.bodyEl) {
        this.bodyEl.innerHTML = '';
        if (typeof renderCallback === 'function') {
          renderCallback(this.bodyEl);
        }
      }

      this.backdrop.classList.add('active');
      document.body.style.overflow = 'hidden';
      SoundFX.playOpen();

      setTimeout(() => {
        const firstInput = this.bodyEl.querySelector('input, textarea, button, select');
        if (firstInput) firstInput.focus();
      }, 100);
    },

    close() {
      if (!this.isOpen()) return;
      this.backdrop.classList.remove('active');
      document.body.style.overflow = '';
      this.activeTool = null;
      this.onExecuteCallback = null;
      SoundFX.playClick();
      if (this.bodyEl) this.bodyEl.innerHTML = '';
    },

    isOpen() {
      return this.backdrop && this.backdrop.classList.contains('active');
    }
  };

  // =========================================================================
  // TOOL IMPLEMENTATIONS WITH SVG ICONS
  // =========================================================================

  // 1. Password Generator
  function renderPasswordGenerator(container) {
    container.innerHTML = `
      <div class="tool-pane">
        <div class="form-group">
          <label class="form-label">Generated Password</label>
          <div class="result-box highlight" style="font-size: 1.15rem; letter-spacing: 0.05em;">
            <span id="pass-output" style="font-family: var(--font-mono); font-weight: 600; color: var(--accent-cyan);">Generating...</span>
            <div style="display: flex; gap: 8px;">
              <button id="pass-regen-btn" class="btn btn-secondary btn-sm" title="Generate New Password">${ICONS.refresh} Regenerate</button>
              <button id="pass-copy-btn" class="btn btn-primary btn-sm" title="Copy to Clipboard">${ICONS.copy} Copy</button>
            </div>
          </div>
        </div>
        <div class="form-group">
          <div class="form-label">
            <span>Security Strength: <strong id="pass-strength-text" style="color: var(--accent-green);">Very Strong</strong></span>
            <span class="form-hint" id="pass-entropy-text">~96 bits entropy</span>
          </div>
          <div class="strength-meter-bar">
            <div id="pass-strength-bar" class="strength-indicator" style="width: 80%; background-color: var(--accent-green);"></div>
          </div>
        </div>
        <div class="form-group" style="margin-top: 10px;">
          <div class="form-label">
            <span>Length: <strong id="pass-length-val" style="color: var(--accent-cyan); font-size: 1.1rem;">16</strong></span>
            <span class="form-hint">Recommended: 16+ characters</span>
          </div>
          <input type="range" id="pass-length" class="range-slider" min="6" max="64" value="16">
        </div>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; margin-top: 8px;">
          <label class="toggle-wrapper">
            <span style="font-size: 0.9rem; font-weight: 500;">Uppercase (A-Z)</span>
            <div class="switch"><input type="checkbox" id="pass-upper" checked><span class="slider"></span></div>
          </label>
          <label class="toggle-wrapper">
            <span style="font-size: 0.9rem; font-weight: 500;">Lowercase (a-z)</span>
            <div class="switch"><input type="checkbox" id="pass-lower" checked><span class="slider"></span></div>
          </label>
          <label class="toggle-wrapper">
            <span style="font-size: 0.9rem; font-weight: 500;">Numbers (0-9)</span>
            <div class="switch"><input type="checkbox" id="pass-numbers" checked><span class="slider"></span></div>
          </label>
          <label class="toggle-wrapper">
            <span style="font-size: 0.9rem; font-weight: 500;">Symbols (!@#$%^&*)</span>
            <div class="switch"><input type="checkbox" id="pass-symbols" checked><span class="slider"></span></div>
          </label>
          <label class="toggle-wrapper" style="grid-column: 1 / -1;">
            <span style="font-size: 0.9rem; font-weight: 500;">Exclude Ambiguous (O, 0, l, 1, I)</span>
            <div class="switch"><input type="checkbox" id="pass-no-ambiguous"><span class="slider"></span></div>
          </label>
        </div>
      </div>
    `;

    const outputEl = container.querySelector('#pass-output');
    const lengthInput = container.querySelector('#pass-length');
    const lengthVal = container.querySelector('#pass-length-val');
    const upperCb = container.querySelector('#pass-upper');
    const lowerCb = container.querySelector('#pass-lower');
    const numbersCb = container.querySelector('#pass-numbers');
    const symbolsCb = container.querySelector('#pass-symbols');
    const noAmbiguousCb = container.querySelector('#pass-no-ambiguous');
    const strengthBar = container.querySelector('#pass-strength-bar');
    const strengthText = container.querySelector('#pass-strength-text');
    const entropyText = container.querySelector('#pass-entropy-text');
    const copyBtn = container.querySelector('#pass-copy-btn');
    const regenBtn = container.querySelector('#pass-regen-btn');

    const CHARS = {
      upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
      lower: 'abcdefghijklmnopqrstuvwxyz',
      numbers: '0123456789',
      symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?'
    };

    function generate() {
      const length = parseInt(lengthInput.value, 10);
      lengthVal.textContent = length;

      let charPool = '';
      let requiredChars = [];

      let upperPool = CHARS.upper;
      let lowerPool = CHARS.lower;
      let numPool = CHARS.numbers;
      let symPool = CHARS.symbols;

      if (noAmbiguousCb.checked) {
        upperPool = upperPool.replace(/[O0l1I]/g, '');
        lowerPool = lowerPool.replace(/[O0l1I]/g, '');
        numPool = numPool.replace(/[O0l1I]/g, '');
      }

      if (upperCb.checked) { charPool += upperPool; requiredChars.push(upperPool[Math.floor(Math.random() * upperPool.length)]); }
      if (lowerCb.checked) { charPool += lowerPool; requiredChars.push(lowerPool[Math.floor(Math.random() * lowerPool.length)]); }
      if (numbersCb.checked) { charPool += numPool; requiredChars.push(numPool[Math.floor(Math.random() * numPool.length)]); }
      if (symbolsCb.checked) { charPool += symPool; requiredChars.push(symPool[Math.floor(Math.random() * symPool.length)]); }

      if (!charPool) {
        outputEl.textContent = 'Select at least one character type';
        outputEl.style.color = 'var(--accent-red)';
        strengthBar.style.width = '0%';
        strengthText.textContent = 'None';
        entropyText.textContent = '0 bits';
        return;
      }

      outputEl.style.color = 'var(--accent-cyan)';

      let result = [...requiredChars];
      for (let i = result.length; i < length; i++) {
        result.push(charPool[Math.floor(Math.random() * charPool.length)]);
      }

      for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
      }

      const password = result.join('');
      outputEl.textContent = password;

      const entropy = Math.round(length * Math.log2(charPool.length || 1));
      entropyText.textContent = `~${entropy} bits entropy`;

      if (entropy < 35 || length < 8) {
        strengthBar.style.width = '25%';
        strengthBar.style.backgroundColor = 'var(--accent-red)';
        strengthText.textContent = 'Weak';
        strengthText.style.color = 'var(--accent-red)';
      } else if (entropy < 55) {
        strengthBar.style.width = '50%';
        strengthBar.style.backgroundColor = 'var(--accent-amber)';
        strengthText.textContent = 'Moderate';
        strengthText.style.color = 'var(--accent-amber)';
      } else if (entropy < 80) {
        strengthBar.style.width = '75%';
        strengthBar.style.backgroundColor = 'var(--accent-blue)';
        strengthText.textContent = 'Strong';
        strengthText.style.color = 'var(--accent-blue)';
      } else {
        strengthBar.style.width = '100%';
        strengthBar.style.backgroundColor = 'var(--accent-green)';
        strengthText.textContent = 'Very Strong / Secure';
        strengthText.style.color = 'var(--accent-green)';
      }
    }

    [lengthInput, upperCb, lowerCb, numbersCb, symbolsCb, noAmbiguousCb].forEach(el => {
      el.addEventListener('input', generate);
      el.addEventListener('change', generate);
    });

    regenBtn.addEventListener('click', generate);

    copyBtn.addEventListener('click', (e) => {
      const pass = outputEl.textContent;
      if (!pass || pass.includes('Select at least')) return;
      navigator.clipboard.writeText(pass).then(() => {
        triggerSparkles(e.clientX, e.clientY);
        Toast.success('Password copied to clipboard!');
      }).catch(() => {
        Toast.error('Could not copy to clipboard');
      });
    });

    generate();
    return generate;
  }

  // 2. JSON Formatter & Minifier
  function renderJsonFormatter(container, mode = 'format') {
    container.innerHTML = `
      <div class="tool-pane">
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
          <div style="display: flex; gap: 8px; align-items: center;">
            <button id="json-format-2-btn" class="btn btn-primary btn-sm">Format (2 Spaces)</button>
            <button id="json-format-4-btn" class="btn btn-secondary btn-sm">Format (4 Spaces)</button>
            <button id="json-minify-btn" class="btn btn-secondary btn-sm">Minify / Compact</button>
          </div>
          <div style="display: flex; gap: 8px; align-items: center;">
            <button id="json-sample-btn" class="btn btn-secondary btn-sm">${ICONS.json} Sample</button>
            <button id="json-clear-btn" class="btn btn-secondary btn-sm">${ICONS.trash} Clear</button>
            <button id="json-copy-btn" class="btn btn-secondary btn-sm">${ICONS.copy} Copy</button>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">
            <span>JSON Input / Output</span>
            <span id="json-stats" class="form-hint" style="color: var(--accent-cyan);">Ready</span>
          </label>
          <textarea id="json-editor" class="code-area" style="min-height: 280px;" placeholder='Paste or type your JSON here...' spellcheck="false"></textarea>
        </div>
        <div id="json-status-box" style="display: none; padding: 12px 16px; border-radius: var(--radius-md); font-size: 0.85rem; font-family: var(--font-mono);"></div>
      </div>
    `;

    const editor = container.querySelector('#json-editor');
    const format2Btn = container.querySelector('#json-format-2-btn');
    const format4Btn = container.querySelector('#json-format-4-btn');
    const minifyBtn = container.querySelector('#json-minify-btn');
    const sampleBtn = container.querySelector('#json-sample-btn');
    const clearBtn = container.querySelector('#json-clear-btn');
    const copyBtn = container.querySelector('#json-copy-btn');
    const statsEl = container.querySelector('#json-stats');
    const statusBox = container.querySelector('#json-status-box');

    const SAMPLE_JSON = JSON.stringify({
      name: "DevKit",
      tagline: "Developer Utility Platform",
      version: "1.0.0",
      features: ["JSON Tools", "Security Hashes", "Encoders", "Generators"],
      author: { team: "DevKit Open Source", license: "MIT" },
      stats: { toolsCount: 12, clientSide: true }
    }, null, 2);

    function processJson(indent = 2, isMinify = false) {
      const raw = editor.value.trim();
      if (!raw) {
        statusBox.style.display = 'none';
        statsEl.textContent = 'Ready';
        return;
      }
      try {
        const parsed = JSON.parse(raw);
        const output = isMinify ? JSON.stringify(parsed) : JSON.stringify(parsed, null, indent);
        editor.value = output;

        const rawBytes = new Blob([raw]).size;
        const outBytes = new Blob([output]).size;
        const diff = rawBytes - outBytes;
        const pct = rawBytes > 0 ? Math.round((diff / rawBytes) * 100) : 0;

        statusBox.style.display = 'block';
        statusBox.style.background = 'rgba(16, 185, 129, 0.12)';
        statusBox.style.border = '1px solid rgba(16, 185, 129, 0.3)';
        statusBox.style.color = 'var(--accent-green)';
        statusBox.innerHTML = `✓ Valid JSON! Size: ${outBytes} bytes ${isMinify ? `(Reduced by ${pct > 0 ? pct : 0}%)` : ''}`;

        statsEl.textContent = `${Object.keys(parsed).length || 1} root keys | ${outBytes} bytes`;
      } catch (err) {
        statusBox.style.display = 'block';
        statusBox.style.background = 'rgba(239, 68, 68, 0.12)';
        statusBox.style.border = '1px solid rgba(239, 68, 68, 0.3)';
        statusBox.style.color = 'var(--accent-red)';
        statusBox.innerHTML = `✕ Invalid JSON: ${err.message}`;
        statsEl.textContent = 'Syntax Error';
      }
    }

    format2Btn.addEventListener('click', () => processJson(2, false));
    format4Btn.addEventListener('click', () => processJson(4, false));
    minifyBtn.addEventListener('click', () => processJson(0, true));

    sampleBtn.addEventListener('click', () => {
      editor.value = SAMPLE_JSON;
      processJson(2, false);
      Toast.info('Loaded sample JSON');
    });

    clearBtn.addEventListener('click', () => {
      editor.value = '';
      statusBox.style.display = 'none';
      statsEl.textContent = 'Cleared';
      Toast.info('Editor cleared');
    });

    copyBtn.addEventListener('click', (e) => {
      if (!editor.value.trim()) {
        Toast.warning('Nothing to copy');
        return;
      }
      navigator.clipboard.writeText(editor.value).then(() => {
        triggerSparkles(e.clientX, e.clientY);
        Toast.success('JSON copied to clipboard!');
      });
    });

    if (mode === 'minify') {
      editor.value = SAMPLE_JSON;
      processJson(0, true);
    } else {
      editor.value = SAMPLE_JSON;
      processJson(2, false);
    }

    return () => processJson(2, false);
  }

  // 3. UUID Generator
  function renderUuidGenerator(container) {
    container.innerHTML = `
      <div class="tool-pane">
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; align-items: center;">
          <div class="form-group">
            <label class="form-label">Quantity (1 - 100)</label>
            <input type="number" id="uuid-count" min="1" max="100" value="5" style="padding: 8px 12px;">
          </div>
          <label class="toggle-wrapper" style="margin-top: 18px;">
            <span style="font-size: 0.85rem; font-weight: 500;">Uppercase</span>
            <div class="switch"><input type="checkbox" id="uuid-uppercase"><span class="slider"></span></div>
          </label>
          <label class="toggle-wrapper" style="margin-top: 18px;">
            <span style="font-size: 0.85rem; font-weight: 500;">Remove Hyphens</span>
            <div class="switch"><input type="checkbox" id="uuid-no-hyphens"><span class="slider"></span></div>
          </label>
          <label class="toggle-wrapper" style="margin-top: 18px;">
            <span style="font-size: 0.85rem; font-weight: 500;">Wrap in { }</span>
            <div class="switch"><input type="checkbox" id="uuid-braces"><span class="slider"></span></div>
          </label>
        </div>
        <div style="display: flex; gap: 10px; justify-content: space-between; align-items: center; margin-top: 4px;">
          <button id="uuid-gen-btn" class="btn btn-primary btn-sm">${ICONS.refresh} Generate UUIDs</button>
          <button id="uuid-copy-all-btn" class="btn btn-secondary btn-sm">${ICONS.copy} Copy All</button>
        </div>
        <div class="form-group">
          <label class="form-label">
            <span>Generated UUIDs (v4)</span>
            <span class="form-hint" id="uuid-stats">5 generated</span>
          </label>
          <div id="uuid-list" style="display: flex; flex-direction: column; gap: 8px; max-height: 320px; overflow-y: auto; padding-right: 4px;"></div>
        </div>
      </div>
    `;

    const countInput = container.querySelector('#uuid-count');
    const upperCb = container.querySelector('#uuid-uppercase');
    const noHyphensCb = container.querySelector('#uuid-no-hyphens');
    const bracesCb = container.querySelector('#uuid-braces');
    const genBtn = container.querySelector('#uuid-gen-btn');
    const copyAllBtn = container.querySelector('#uuid-copy-all-btn');
    const listEl = container.querySelector('#uuid-list');
    const statsEl = container.querySelector('#uuid-stats');

    function generateUuidV4() {
      if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
        return crypto.randomUUID();
      }
      return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
      });
    }

    function formatUuid(raw) {
      let u = raw;
      if (noHyphensCb.checked) u = u.replace(/-/g, '');
      u = upperCb.checked ? u.toUpperCase() : u.toLowerCase();
      if (bracesCb.checked) u = `{${u}}`;
      return u;
    }

    function generateList() {
      let count = parseInt(countInput.value, 10);
      if (isNaN(count) || count < 1) count = 1;
      if (count > 100) count = 100;
      countInput.value = count;

      listEl.innerHTML = '';
      for (let i = 0; i < count; i++) {
        const raw = generateUuidV4();
        const formatted = formatUuid(raw);

        const item = document.createElement('div');
        item.className = 'result-box';
        item.style.padding = '10px 14px';
        item.style.fontSize = '0.9rem';

        item.innerHTML = `
          <span class="uuid-text" style="color: var(--accent-cyan);">${formatted}</span>
          <button class="btn btn-secondary btn-sm copy-single-btn" style="padding: 4px 8px; font-size: 0.75rem;">${ICONS.copy} Copy</button>
        `;

        item.querySelector('.copy-single-btn').addEventListener('click', (e) => {
          navigator.clipboard.writeText(formatted).then(() => {
            triggerSparkles(e.clientX, e.clientY);
            Toast.success('UUID copied!');
          });
        });

        listEl.appendChild(item);
      }
      statsEl.textContent = `${count} UUID${count > 1 ? 's' : ''} generated`;
    }

    genBtn.addEventListener('click', generateList);
    [countInput, upperCb, noHyphensCb, bracesCb].forEach(el => {
      el.addEventListener('input', generateList);
      el.addEventListener('change', generateList);
    });

    copyAllBtn.addEventListener('click', (e) => {
      const allTexts = Array.from(listEl.querySelectorAll('.uuid-text')).map(el => el.textContent).join('\n');
      if (!allTexts) return;
      navigator.clipboard.writeText(allTexts).then(() => {
        triggerSparkles(e.clientX, e.clientY);
        Toast.success('All UUIDs copied to clipboard!');
      });
    });

    generateList();
    return generateList;
  }

  // 4. Base64 Tool
  function renderBase64Tool(container) {
    container.innerHTML = `
      <div class="tool-pane">
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
          <div style="display: flex; gap: 8px;">
            <button id="b64-mode-encode" class="btn btn-primary btn-sm">Encode Mode</button>
            <button id="b64-mode-decode" class="btn btn-secondary btn-sm">Decode Mode</button>
            <button id="b64-swap-btn" class="btn btn-secondary btn-sm">${ICONS.base64} Swap</button>
          </div>
          <div style="display: flex; gap: 8px; align-items: center;">
            <label style="display: flex; align-items: center; gap: 6px; font-size: 0.82rem; color: var(--text-secondary); cursor: pointer;">
              <input type="checkbox" id="b64-url-safe"> URL Safe Base64
            </label>
            <button id="b64-clear-btn" class="btn btn-secondary btn-sm">${ICONS.trash} Clear</button>
          </div>
        </div>
        <div class="form-group">
          <div class="form-label">
            <span id="b64-input-label">Plain Text Input</span>
            <span id="b64-input-stats" class="form-hint">0 chars</span>
          </div>
          <textarea id="b64-input" class="code-area" placeholder="Enter text to encode/decode..." style="min-height: 120px;"></textarea>
        </div>
        <div style="display: flex; align-items: center; gap: 12px; padding: 8px 14px; background: var(--bg-surface-elevated); border: 1px dashed var(--border-subtle); border-radius: var(--radius-md);">
          <span style="font-size: 0.85rem; color: var(--text-secondary);">Encode File to Base64:</span>
          <input type="file" id="b64-file-input" style="padding: 4px; font-size: 0.8rem; border: none; background: transparent; width: auto;">
        </div>
        <div class="form-group">
          <div class="form-label">
            <span id="b64-output-label">Base64 Output</span>
            <div style="display: flex; gap: 8px; align-items: center;">
              <span id="b64-output-stats" class="form-hint">0 chars</span>
              <button id="b64-copy-btn" class="btn btn-primary btn-sm" style="padding: 4px 10px; font-size: 0.75rem;">${ICONS.copy} Copy</button>
            </div>
          </div>
          <textarea id="b64-output" class="code-area" readonly placeholder="Output will appear here..." style="min-height: 120px; color: var(--accent-cyan);"></textarea>
        </div>
      </div>
    `;

    let isEncodeMode = true;
    const modeEncodeBtn = container.querySelector('#b64-mode-encode');
    const modeDecodeBtn = container.querySelector('#b64-mode-decode');
    const swapBtn = container.querySelector('#b64-swap-btn');
    const clearBtn = container.querySelector('#b64-clear-btn');
    const copyBtn = container.querySelector('#b64-copy-btn');
    const urlSafeCb = container.querySelector('#b64-url-safe');
    const fileInput = container.querySelector('#b64-file-input');
    const inputEl = container.querySelector('#b64-input');
    const outputEl = container.querySelector('#b64-output');
    const inputLabel = container.querySelector('#b64-input-label');
    const outputLabel = container.querySelector('#b64-output-label');
    const inputStats = container.querySelector('#b64-input-stats');
    const outputStats = container.querySelector('#b64-output-stats');

    function convert() {
      const text = inputEl.value;
      inputStats.textContent = `${text.length} chars`;
      if (!text) {
        outputEl.value = '';
        outputStats.textContent = '0 chars';
        return;
      }
      try {
        if (isEncodeMode) {
          let b64 = btoa(unescape(encodeURIComponent(text)));
          if (urlSafeCb.checked) {
            b64 = b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
          }
          outputEl.value = b64;
        } else {
          let b64 = text.trim();
          if (urlSafeCb.checked) {
            b64 = b64.replace(/-/g, '+').replace(/_/g, '/');
            while (b64.length % 4) b64 += '=';
          }
          outputEl.value = decodeURIComponent(escape(atob(b64)));
        }
        outputStats.textContent = `${outputEl.value.length} chars`;
      } catch (err) {
        outputEl.value = `[Error: Invalid ${isEncodeMode ? 'input' : 'Base64 string'}]`;
        outputStats.textContent = 'Error';
      }
    }

    function setMode(encode) {
      isEncodeMode = encode;
      modeEncodeBtn.className = isEncodeMode ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm';
      modeDecodeBtn.className = isEncodeMode ? 'btn btn-secondary btn-sm' : 'btn btn-primary btn-sm';
      inputLabel.textContent = isEncodeMode ? 'Plain Text Input' : 'Base64 Input';
      outputLabel.textContent = isEncodeMode ? 'Base64 Output' : 'Decoded Text Output';
      convert();
    }

    modeEncodeBtn.addEventListener('click', () => setMode(true));
    modeDecodeBtn.addEventListener('click', () => setMode(false));
    swapBtn.addEventListener('click', () => {
      const temp = outputEl.value;
      if (temp && !temp.startsWith('[Error')) {
        inputEl.value = temp;
        setMode(!isEncodeMode);
      }
    });

    clearBtn.addEventListener('click', () => {
      inputEl.value = '';
      outputEl.value = '';
      inputStats.textContent = '0 chars';
      outputStats.textContent = '0 chars';
      fileInput.value = '';
      Toast.info('Cleared Base64 fields');
    });

    copyBtn.addEventListener('click', (e) => {
      if (!outputEl.value) { Toast.warning('Nothing to copy'); return; }
      navigator.clipboard.writeText(outputEl.value).then(() => {
        triggerSparkles(e.clientX, e.clientY);
        Toast.success('Copied output to clipboard!');
      });
    });

    inputEl.addEventListener('input', convert);
    urlSafeCb.addEventListener('change', convert);

    fileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        let res = reader.result;
        if (urlSafeCb.checked && typeof res === 'string') {
          res = res.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
        }
        setMode(true);
        inputEl.value = `[File: ${file.name} (${file.size} bytes)]`;
        outputEl.value = res;
        outputStats.textContent = `${outputEl.value.length} chars`;
        Toast.success(`File converted to Base64 (${file.name})`);
      };
      reader.readAsDataURL(file);
    });

    inputEl.value = 'Hello DevKit! Fast, offline & secure developer utilities.';
    convert();
    return convert;
  }

  // 5. Hash Generator (MD5, SHA-1, SHA-256, SHA-384, SHA-512)
  function renderHashGenerator(container) {
    container.innerHTML = `
      <div class="tool-pane">
        <div class="form-group">
          <label class="form-label">
            <span>Input Text or File</span>
            <label style="display: flex; align-items: center; gap: 6px; font-size: 0.8rem; color: var(--text-secondary); cursor: pointer;">
              <input type="checkbox" id="hash-uppercase"> Uppercase Hashes
            </label>
          </label>
          <textarea id="hash-input" class="code-area" placeholder="Type or paste text to compute hashes..." style="min-height: 90px;"></textarea>
        </div>
        <div style="display: flex; align-items: center; gap: 12px; padding: 8px 14px; background: var(--bg-surface-elevated); border: 1px dashed var(--border-subtle); border-radius: var(--radius-md);">
          <span style="font-size: 0.85rem; color: var(--text-secondary);">Hash a File:</span>
          <input type="file" id="hash-file-input" style="padding: 4px; font-size: 0.8rem; border: none; background: transparent; width: auto;">
        </div>
        <div style="display: flex; flex-direction: column; gap: 10px; margin-top: 6px;">
          <div class="form-group">
            <div class="form-label">
              <span style="color: var(--accent-cyan);">MD5</span>
              <button class="btn btn-secondary btn-sm copy-hash-btn" data-target="hash-md5" style="padding: 2px 8px; font-size: 0.72rem;">${ICONS.copy} Copy</button>
            </div>
            <div class="result-box" style="padding: 8px 12px; font-size: 0.85rem;"><span id="hash-md5">...</span></div>
          </div>
          <div class="form-group">
            <div class="form-label">
              <span style="color: var(--accent-cyan);">SHA-1</span>
              <button class="btn btn-secondary btn-sm copy-hash-btn" data-target="hash-sha1" style="padding: 2px 8px; font-size: 0.72rem;">${ICONS.copy} Copy</button>
            </div>
            <div class="result-box" style="padding: 8px 12px; font-size: 0.85rem;"><span id="hash-sha1">...</span></div>
          </div>
          <div class="form-group">
            <div class="form-label">
              <span style="color: var(--accent-green); font-weight: 700;">SHA-256 (Standard)</span>
              <button class="btn btn-primary btn-sm copy-hash-btn" data-target="hash-sha256" style="padding: 2px 8px; font-size: 0.72rem;">${ICONS.copy} Copy</button>
            </div>
            <div class="result-box highlight" style="padding: 8px 12px; font-size: 0.85rem;"><span id="hash-sha256" style="color: var(--accent-cyan);">...</span></div>
          </div>
          <div class="form-group">
            <div class="form-label">
              <span style="color: var(--accent-purple);">SHA-384</span>
              <button class="btn btn-secondary btn-sm copy-hash-btn" data-target="hash-sha384" style="padding: 2px 8px; font-size: 0.72rem;">${ICONS.copy} Copy</button>
            </div>
            <div class="result-box" style="padding: 8px 12px; font-size: 0.85rem;"><span id="hash-sha384">...</span></div>
          </div>
          <div class="form-group">
            <div class="form-label">
              <span style="color: var(--accent-pink);">SHA-512</span>
              <button class="btn btn-secondary btn-sm copy-hash-btn" data-target="hash-sha512" style="padding: 2px 8px; font-size: 0.72rem;">${ICONS.copy} Copy</button>
            </div>
            <div class="result-box" style="padding: 8px 12px; font-size: 0.85rem;"><span id="hash-sha512">...</span></div>
          </div>
        </div>
      </div>
    `;

    const inputEl = container.querySelector('#hash-input');
    const uppercaseCb = container.querySelector('#hash-uppercase');
    const fileInput = container.querySelector('#hash-file-input');
    const md5El = container.querySelector('#hash-md5');
    const sha1El = container.querySelector('#hash-sha1');
    const sha256El = container.querySelector('#hash-sha256');
    const sha384El = container.querySelector('#hash-sha384');
    const sha512El = container.querySelector('#hash-sha512');

    function md5(str) {
      function rotateLeft(lValue, iShiftBits) { return (lValue << iShiftBits) | (lValue >>> (32 - iShiftBits)); }
      function addUnsigned(lX, lY) {
        const lX8 = (lX & 0x80000000), lY8 = (lY & 0x80000000);
        const lX4 = (lX & 0x40000000), lY4 = (lY & 0x40000000);
        const lResult = (lX & 0x3FFFFFFF) + (lY & 0x3FFFFFFF);
        if (lX4 & lY4) return (lResult ^ 0x80000000 ^ lX8 ^ lY8);
        if (lX4 | lY4) {
          if (lResult & 0x40000000) return (lResult ^ 0xC0000000 ^ lX8 ^ lY8);
          return (lResult ^ 0x40000000 ^ lX8 ^ lY8);
        }
        return (lResult ^ lX8 ^ lY8);
      }
      function F(x, y, z) { return (x & y) | ((~x) & z); }
      function G(x, y, z) { return (x & z) | (y & (~z)); }
      function H(x, y, z) { return (x ^ y ^ z); }
      function I(x, y, z) { return (y ^ (x | (~z))); }
      function FF(a, b, c, d, x, s, ac) { a = addUnsigned(a, addUnsigned(addUnsigned(F(b, c, d), x), ac)); return addUnsigned(rotateLeft(a, s), b); }
      function GG(a, b, c, d, x, s, ac) { a = addUnsigned(a, addUnsigned(addUnsigned(G(b, c, d), x), ac)); return addUnsigned(rotateLeft(a, s), b); }
      function HH(a, b, c, d, x, s, ac) { a = addUnsigned(a, addUnsigned(addUnsigned(H(b, c, d), x), ac)); return addUnsigned(rotateLeft(a, s), b); }
      function II(a, b, c, d, x, s, ac) { a = addUnsigned(a, addUnsigned(addUnsigned(I(b, c, d), x), ac)); return addUnsigned(rotateLeft(a, s), b); }

      function convertToWordArray(string) {
        let lWordCount;
        const lMessageLength = string.length;
        const lNumberOfWordsTempOne = lMessageLength + 8;
        const lNumberOfWordsTempTwo = (lNumberOfWordsTempOne - (lNumberOfWordsTempOne % 64)) / 64;
        const lNumberOfWords = (lNumberOfWordsTempTwo + 1) * 16;
        const lWordArray = Array(lNumberOfWords - 1);
        let lBytePosition = 0;
        let lByteCount = 0;
        while (lByteCount < lMessageLength) {
          lWordCount = (lByteCount - (lByteCount % 4)) / 4;
          lBytePosition = (lByteCount % 4) * 8;
          lWordArray[lWordCount] = (lWordArray[lWordCount] | (string.charCodeAt(lByteCount) << lBytePosition));
          lByteCount++;
        }
        lWordCount = (lByteCount - (lByteCount % 4)) / 4;
        lBytePosition = (lByteCount % 4) * 8;
        lWordArray[lWordCount] = lWordArray[lWordCount] | (0x80 << lBytePosition);
        lWordArray[lNumberOfWords - 2] = lMessageLength << 3;
        lWordArray[lNumberOfWords - 1] = lMessageLength >>> 29;
        return lWordArray;
      }

      function wordToHex(lValue) {
        let WordToHexValue = '', WordToHexValueTemp = '', lByte, lCount;
        for (lCount = 0; lCount <= 3; lCount++) {
          lByte = (lValue >>> (lCount * 8)) & 255;
          WordToHexValueTemp = '0' + lByte.toString(16);
          WordToHexValue = WordToHexValue + WordToHexValueTemp.substr(WordToHexValueTemp.length - 2, 2);
        }
        return WordToHexValue;
      }

      const utf8Str = unescape(encodeURIComponent(str));
      const x = convertToWordArray(utf8Str);
      let a = 0x67452301, b = 0xEFCDAB89, c = 0x98BADCFE, d = 0x10325476;
      const S11 = 7, S12 = 12, S13 = 17, S14 = 22;
      const S21 = 5, S22 = 9, S23 = 14, S24 = 20;
      const S31 = 4, S32 = 11, S33 = 16, S34 = 23;
      const S41 = 6, S42 = 10, S43 = 15, S44 = 21;

      for (let k = 0; k < x.length; k += 16) {
        const AA = a, BB = b, CC = c, DD = d;
        a = FF(a, b, c, d, x[k+0], S11, 0xD76AA478); d = FF(d, a, b, c, x[k+1], S12, 0xE8C7B756); c = FF(c, d, a, b, x[k+2], S13, 0x242070DB); b = FF(b, c, d, a, x[k+3], S14, 0xC1BDCEEE);
        a = FF(a, b, c, d, x[k+4], S11, 0xF57C0FAF); d = FF(d, a, b, c, x[k+5], S12, 0x4787C62A); c = FF(c, d, a, b, x[k+6], S13, 0xA8304613); b = FF(b, c, d, a, x[k+7], S14, 0xFD469501);
        a = FF(a, b, c, d, x[k+8], S11, 0x698098D8); d = FF(d, a, b, c, x[k+9], S12, 0x8B44F7AF); c = FF(c, d, a, b, x[k+10], S13, 0xFFFF5BB1); b = FF(b, c, d, a, x[k+11], S14, 0x895CD7BE);
        a = FF(a, b, c, d, x[k+12], S11, 0x6B901122); d = FF(d, a, b, c, x[k+13], S12, 0xFD987193); c = FF(c, d, a, b, x[k+14], S13, 0xA679438E); b = FF(b, c, d, a, x[k+15], S14, 0x49B40821);

        a = GG(a, b, c, d, x[k+1], S21, 0xF61E2562); d = GG(d, a, b, c, x[k+6], S22, 0xC040B340); c = GG(c, d, a, b, x[k+11], S23, 0x265E5A51); b = GG(b, c, d, a, x[k+0], S24, 0xE9B6C7AA);
        a = GG(a, b, c, d, x[k+5], S21, 0xD62F105D); d = GG(d, a, b, c, x[k+10], S22, 0x02441453); c = GG(c, d, a, b, x[k+15], S23, 0xD8A1E681); b = GG(b, c, d, a, x[k+4], S24, 0xE7D3FBC8);
        a = GG(a, b, c, d, x[k+9], S21, 0x21E1CDE6); d = GG(d, a, b, c, x[k+14], S22, 0xC33707D6); c = GG(c, d, a, b, x[k+3], S23, 0xF4D50D87); b = GG(b, c, d, a, x[k+8], S24, 0x455A14ED);
        a = GG(a, b, c, d, x[k+13], S21, 0xA9E3E905); d = GG(d, a, b, c, x[k+2], S22, 0xFCEFA3F8); c = GG(c, d, a, b, x[k+7], S23, 0x676F02D9); b = GG(b, c, d, a, x[k+12], S24, 0x8D2A4C8A);

        a = HH(a, b, c, d, x[k+5], S31, 0xFFFA3942); d = HH(d, a, b, c, x[k+8], S32, 0x8771F681); c = HH(c, d, a, b, x[k+11], S33, 0x6D9D6122); b = HH(b, c, d, a, x[k+14], S34, 0xFDE5380C);
        a = HH(a, b, c, d, x[k+1], S31, 0xA4BEEA44); d = HH(d, a, b, c, x[k+4], S32, 0x4BDECFA9); c = HH(c, d, a, b, x[k+7], S33, 0xF6BB4B60); b = HH(b, c, d, a, x[k+10], S34, 0xBEBFBC70);
        a = HH(a, b, c, d, x[k+13], S31, 0x289B7EC6); d = HH(d, a, b, c, x[k+0], S32, 0xEAA127FA); c = HH(c, d, a, b, x[k+3], S33, 0xD4EF3085); b = HH(b, c, d, a, x[k+6], S34, 0x04881D05);
        a = HH(a, b, c, d, x[k+9], S31, 0xD9D4D039); d = HH(d, a, b, c, x[k+12], S32, 0xE6DB99E5); c = HH(c, d, a, b, x[k+15], S33, 0x1FA27CF8); b = HH(b, c, d, a, x[k+2], S34, 0xC4AC5665);

        a = II(a, b, c, d, x[k+0], S41, 0xF4292244); d = II(d, a, b, c, x[k+7], S42, 0x432AFF97); c = II(c, d, a, b, x[k+14], S43, 0xAB9423A7); b = II(b, c, d, a, x[k+5], S44, 0xFC93A039);
        a = II(a, b, c, d, x[k+12], S41, 0x655B59C3); d = II(d, a, b, c, x[k+3], S42, 0x8F0CCC92); c = II(c, d, a, b, x[k+10], S43, 0xFFEFF47D); b = II(b, c, d, a, x[k+1], S44, 0x85845DD1);
        a = II(a, b, c, d, x[k+8], S41, 0x6FA87E4F); d = II(d, a, b, c, x[k+15], S42, 0xFE2CE6E0); c = II(c, d, a, b, x[k+6], S43, 0xA3014314); b = II(b, c, d, a, x[k+13], S44, 0x4E0811A1);
        a = II(a, b, c, d, x[k+4], S41, 0xF7537E82); d = II(d, a, b, c, x[k+11], S42, 0xBD3AF235); c = II(c, d, a, b, x[k+2], S43, 0x2AD7D2BB); b = II(b, c, d, a, x[k+9], S44, 0xEB86D391);

        a = addUnsigned(a, AA); b = addUnsigned(b, BB); c = addUnsigned(c, CC); d = addUnsigned(d, DD);
      }
      return (wordToHex(a) + wordToHex(b) + wordToHex(c) + wordToHex(d)).toLowerCase();
    }

    async function computeWebCryptoHash(algorithm, buffer) {
      if (!crypto.subtle) return 'WebCrypto unavailable';
      const hashBuffer = await crypto.subtle.digest(algorithm, buffer);
      return Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, '0')).join('');
    }

    async function calculateHashes(dataBuffer, rawString) {
      const isUpper = uppercaseCb.checked;
      const format = (hex) => isUpper ? hex.toUpperCase() : hex.toLowerCase();

      try {
        md5El.textContent = format(md5(rawString));
        sha1El.textContent = format(await computeWebCryptoHash('SHA-1', dataBuffer));
        sha256El.textContent = format(await computeWebCryptoHash('SHA-256', dataBuffer));
        sha384El.textContent = format(await computeWebCryptoHash('SHA-384', dataBuffer));
        sha512El.textContent = format(await computeWebCryptoHash('SHA-512', dataBuffer));
      } catch (e) {
        console.error(e);
      }
    }

    function handleTextInput() {
      const text = inputEl.value;
      const encoder = new TextEncoder();
      calculateHashes(encoder.encode(text), text);
    }

    inputEl.addEventListener('input', handleTextInput);
    uppercaseCb.addEventListener('change', handleTextInput);

    fileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const buffer = reader.result;
        const dec = new TextDecoder('utf-8');
        const text = dec.decode(buffer);
        inputEl.value = `[File: ${file.name} (${file.size} bytes)]`;
        calculateHashes(buffer, text);
        Toast.success(`Calculated hashes for ${file.name}`);
      };
      reader.readAsArrayBuffer(file);
    });

    container.querySelectorAll('.copy-hash-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const targetId = btn.getAttribute('data-target');
        const text = container.querySelector(`#${targetId}`).textContent;
        if (!text || text === '...') return;
        navigator.clipboard.writeText(text).then(() => {
          triggerSparkles(e.clientX, e.clientY);
          Toast.success('Hash copied to clipboard!');
        });
      });
    });

    inputEl.value = 'DevKit';
    handleTextInput();
    return handleTextInput;
  }

  // 6. Color Converter
  function renderColorConverter(container) {
    container.innerHTML = `
      <div class="tool-pane">
        <div style="display: flex; gap: 20px; align-items: center; background: var(--bg-surface-elevated); padding: 18px; border-radius: var(--radius-lg); border: 1px solid var(--border-subtle);">
          <div id="color-preview-box" style="width: 80px; height: 80px; border-radius: var(--radius-md); border: 2px solid var(--border-subtle); box-shadow: var(--shadow-md);"></div>
          <div style="display: flex; flex-direction: column; gap: 8px; flex-grow: 1;">
            <div style="display: flex; align-items: center; gap: 12px;">
              <input type="color" id="color-native-picker" value="#00f2fe" style="width: 48px; height: 40px; border: none; cursor: pointer; border-radius: var(--radius-sm); padding: 0; background: transparent;">
              <div>
                <div style="font-weight: 700; font-size: 1.1rem;" id="color-hex-title">#00F2FE</div>
                <div style="font-size: 0.8rem; color: var(--text-secondary);" id="color-contrast-badge">Contrast with black: 15.2:1 (AAA)</div>
              </div>
            </div>
          </div>
          <button id="color-random-btn" class="btn btn-secondary btn-sm">${ICONS.generators} Random</button>
        </div>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 14px; margin-top: 6px;">
          <div class="form-group">
            <label class="form-label">HEX</label>
            <div style="display: flex; gap: 6px;">
              <input type="text" id="color-hex-input" class="font-mono" value="#00f2fe">
              <button class="btn btn-secondary btn-sm copy-color-btn" data-target="color-hex-input">${ICONS.copy} Copy</button>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">RGB</label>
            <div style="display: flex; gap: 6px;">
              <input type="text" id="color-rgb-input" class="font-mono" value="rgb(0, 242, 254)">
              <button class="btn btn-secondary btn-sm copy-color-btn" data-target="color-rgb-input">${ICONS.copy} Copy</button>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">HSL</label>
            <div style="display: flex; gap: 6px;">
              <input type="text" id="color-hsl-input" class="font-mono" value="hsl(183, 100%, 50%)">
              <button class="btn btn-secondary btn-sm copy-color-btn" data-target="color-hsl-input">${ICONS.copy} Copy</button>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">CMYK</label>
            <div style="display: flex; gap: 6px;">
              <input type="text" id="color-cmyk-input" class="font-mono" value="cmyk(100%, 5%, 0%, 0%)">
              <button class="btn btn-secondary btn-sm copy-color-btn" data-target="color-cmyk-input">${ICONS.copy} Copy</button>
            </div>
          </div>
        </div>
        <div class="form-group" style="margin-top: 8px;">
          <label class="form-label">Shades & Tints Palette</label>
          <div id="color-palette-shades" style="display: grid; grid-template-columns: repeat(10, 1fr); height: 44px; border-radius: var(--radius-md); overflow: hidden; border: 1px solid var(--border-subtle);"></div>
        </div>
      </div>
    `;

    const previewBox = container.querySelector('#color-preview-box');
    const nativePicker = container.querySelector('#color-native-picker');
    const hexTitle = container.querySelector('#color-hex-title');
    const contrastBadge = container.querySelector('#color-contrast-badge');
    const randomBtn = container.querySelector('#color-random-btn');
    const hexInput = container.querySelector('#color-hex-input');
    const rgbInput = container.querySelector('#color-rgb-input');
    const hslInput = container.querySelector('#color-hsl-input');
    const cmykInput = container.querySelector('#color-cmyk-input');
    const shadesContainer = container.querySelector('#color-palette-shades');

    function hexToRgb(hex) {
      hex = hex.replace(/^#/, '');
      if (hex.length === 3) hex = hex.split('').map(c => c + c).join('');
      const num = parseInt(hex, 16);
      return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
    }

    function rgbToHex(r, g, b) {
      return '#' + [r, g, b].map(x => {
        const hex = Math.max(0, Math.min(255, Math.round(x))).toString(16);
        return hex.length === 1 ? '0' + hex : hex;
      }).join('');
    }

    function rgbToHsl(r, g, b) {
      r /= 255; g /= 255; b /= 255;
      const max = Math.max(r, g, b), min = Math.min(r, g, b);
      let h, s, l = (max + min) / 2;
      if (max === min) {
        h = s = 0;
      } else {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
          case r: h = (g - b) / d + (g < b ? 6 : 0); break;
          case g: h = (b - r) / d + 2; break;
          case b: h = (r - g) / d + 4; break;
        }
        h /= 6;
      }
      return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
    }

    function rgbToCmyk(r, g, b) {
      const c = 1 - (r / 255), m = 1 - (g / 255), y = 1 - (b / 255);
      const k = Math.min(c, Math.min(m, y));
      if (k === 1) return { c: 0, m: 0, y: 0, k: 100 };
      return {
        c: Math.round(((c - k) / (1 - k)) * 100),
        m: Math.round(((m - k) / (1 - k)) * 100),
        y: Math.round(((y - k) / (1 - k)) * 100),
        k: Math.round(k * 100)
      };
    }

    function updateAllFromRgb(r, g, b) {
      const hex = rgbToHex(r, g, b);
      const hsl = rgbToHsl(r, g, b);
      const cmyk = rgbToCmyk(r, g, b);

      previewBox.style.backgroundColor = hex;
      nativePicker.value = hex;
      hexTitle.textContent = hex.toUpperCase();

      hexInput.value = hex.toUpperCase();
      rgbInput.value = `rgb(${r}, ${g}, ${b})`;
      hslInput.value = `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
      cmykInput.value = `cmyk(${cmyk.c}%, ${cmyk.m}%, ${cmyk.y}%, ${cmyk.k}%)`;

      shadesContainer.innerHTML = '';
      for (let i = 1; i <= 10; i++) {
        const factor = i / 10;
        let sR, sG, sB;
        if (factor <= 0.5) {
          const scale = factor * 2;
          sR = Math.round(r * scale); sG = Math.round(g * scale); sB = Math.round(b * scale);
        } else {
          const scale = (factor - 0.5) * 2;
          sR = Math.round(r + (255 - r) * scale); sG = Math.round(g + (255 - g) * scale); sB = Math.round(b + (255 - b) * scale);
        }
        const sHex = rgbToHex(sR, sG, sB);
        const swatch = document.createElement('div');
        swatch.style.backgroundColor = sHex;
        swatch.style.cursor = 'pointer';
        swatch.title = sHex;
        swatch.addEventListener('click', () => {
          updateAllFromRgb(sR, sG, sB);
          Toast.info(`Selected shade ${sHex}`);
        });
        shadesContainer.appendChild(swatch);
      }
    }

    nativePicker.addEventListener('input', (e) => {
      const rgb = hexToRgb(e.target.value);
      updateAllFromRgb(rgb.r, rgb.g, rgb.b);
    });

    hexInput.addEventListener('input', (e) => {
      let val = e.target.value.trim();
      if (!val.startsWith('#')) val = '#' + val;
      if (/^#[0-9A-Fa-f]{6}$/.test(val) || /^#[0-9A-Fa-f]{3}$/.test(val)) {
        const rgb = hexToRgb(val);
        updateAllFromRgb(rgb.r, rgb.g, rgb.b);
      }
    });

    randomBtn.addEventListener('click', () => {
      updateAllFromRgb(Math.floor(Math.random() * 256), Math.floor(Math.random() * 256), Math.floor(Math.random() * 256));
    });

    container.querySelectorAll('.copy-color-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const targetId = btn.getAttribute('data-target');
        const val = container.querySelector(`#${targetId}`).value;
        navigator.clipboard.writeText(val).then(() => {
          triggerSparkles(e.clientX, e.clientY);
          Toast.success(`Copied ${val}`);
        });
      });
    });

    updateAllFromRgb(0, 242, 254);
    return () => updateAllFromRgb(0, 242, 254);
  }

  // 7. Timestamp Converter
  function renderTimestampConverter(container) {
    container.innerHTML = `
      <div class="tool-pane">
        <div style="background: var(--bg-surface-elevated); padding: 18px; border-radius: var(--radius-lg); border: 1px solid var(--border-subtle); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
          <div>
            <div style="font-size: 0.8rem; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.05em; font-weight: 600;">Current Unix Epoch Time</div>
            <div id="ts-live-val" style="font-size: 1.6rem; font-weight: 800; font-family: var(--font-mono); color: var(--accent-cyan); margin-top: 4px;">Loading...</div>
          </div>
          <div style="display: flex; gap: 8px;">
            <button id="ts-copy-now-sec" class="btn btn-secondary btn-sm">${ICONS.copy} Copy (Seconds)</button>
            <button id="ts-copy-now-ms" class="btn btn-primary btn-sm">${ICONS.copy} Copy (Milliseconds)</button>
          </div>
        </div>
        <div style="background: var(--bg-glass-card); border: 1px solid var(--border-subtle); border-radius: var(--radius-lg); padding: 20px;">
          <h4 style="font-size: 1rem; margin-bottom: 12px; color: var(--accent-cyan); display: flex; align-items: center; gap: 8px;">
            ${ICONS.time} Timestamp → Human Date
          </h4>
          <div style="display: flex; gap: 10px; margin-bottom: 14px;">
            <input type="text" id="ts-input-epoch" class="font-mono" placeholder="Enter Unix timestamp...">
            <button id="ts-btn-conv-epoch" class="btn btn-primary btn-sm">Convert</button>
          </div>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 10px;">
            <div class="result-box" style="font-size: 0.85rem;"><span id="ts-out-iso">ISO 8601: -</span></div>
            <div class="result-box" style="font-size: 0.85rem;"><span id="ts-out-utc">UTC: -</span></div>
            <div class="result-box" style="font-size: 0.85rem;"><span id="ts-out-local">Local: -</span></div>
            <div class="result-box" style="font-size: 0.85rem;"><span id="ts-out-relative" style="color: var(--accent-green);">Relative: -</span></div>
          </div>
        </div>
        <div style="background: var(--bg-glass-card); border: 1px solid var(--border-subtle); border-radius: var(--radius-lg); padding: 20px;">
          <h4 style="font-size: 1rem; margin-bottom: 12px; color: var(--accent-purple); display: flex; align-items: center; gap: 8px;">
            ${ICONS.time} Human Date → Unix Timestamp
          </h4>
          <div style="display: grid; grid-template-columns: 1fr auto; gap: 10px; margin-bottom: 14px;">
            <input type="datetime-local" id="ts-input-date" style="padding: 8px 12px;">
            <button id="ts-btn-conv-date" class="btn btn-purple btn-sm">Convert</button>
          </div>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
            <div class="result-box" style="font-size: 0.85rem;">
              <span>Seconds: <strong id="ts-out-sec" style="color: var(--accent-cyan);">-</strong></span>
              <button class="btn btn-secondary btn-sm copy-ts-val-btn" data-target="ts-out-sec" style="padding: 2px 8px; font-size: 0.72rem;">${ICONS.copy} Copy</button>
            </div>
            <div class="result-box" style="font-size: 0.85rem;">
              <span>Milliseconds: <strong id="ts-out-ms" style="color: var(--accent-purple);">-</strong></span>
              <button class="btn btn-secondary btn-sm copy-ts-val-btn" data-target="ts-out-ms" style="padding: 2px 8px; font-size: 0.72rem;">${ICONS.copy} Copy</button>
            </div>
          </div>
        </div>
      </div>
    `;

    const liveVal = container.querySelector('#ts-live-val');
    const inputEpoch = container.querySelector('#ts-input-epoch');
    const convEpochBtn = container.querySelector('#ts-btn-conv-epoch');
    const outIso = container.querySelector('#ts-out-iso');
    const outUtc = container.querySelector('#ts-out-utc');
    const outLocal = container.querySelector('#ts-out-local');
    const outRelative = container.querySelector('#ts-out-relative');

    const inputDate = container.querySelector('#ts-input-date');
    const convDateBtn = container.querySelector('#ts-btn-conv-date');
    const outSec = container.querySelector('#ts-out-sec');
    const outMs = container.querySelector('#ts-out-ms');

    function convertEpoch() {
      let raw = inputEpoch.value.trim();
      if (!raw) return;
      let num = Number(raw);
      if (isNaN(num)) { Toast.error('Invalid numeric timestamp'); return; }
      if (raw.length <= 11) num = num * 1000;

      const date = new Date(num);
      if (isNaN(date.getTime())) { Toast.error('Date out of range'); return; }

      outIso.textContent = `ISO: ${date.toISOString()}`;
      outUtc.textContent = `UTC: ${date.toUTCString()}`;
      outLocal.textContent = `Local: ${date.toLocaleString()}`;
      outRelative.textContent = `Relative: ${Math.round((num - Date.now()) / 60000)} mins from now`;
    }

    function convertDate() {
      const raw = inputDate.value;
      if (!raw) return;
      const date = new Date(raw);
      if (isNaN(date.getTime())) return;
      const ms = date.getTime();
      outSec.textContent = Math.floor(ms / 1000);
      outMs.textContent = ms;
    }

    const ticker = setInterval(() => {
      if (liveVal && liveVal.isConnected) {
        liveVal.textContent = Math.floor(Date.now() / 1000);
      }
    }, 1000);
    liveVal.textContent = Math.floor(Date.now() / 1000);

    container.querySelector('#ts-copy-now-sec').addEventListener('click', (e) => {
      const s = Math.floor(Date.now() / 1000).toString();
      navigator.clipboard.writeText(s).then(() => {
        triggerSparkles(e.clientX, e.clientY);
        Toast.success(`Copied current epoch (${s})`);
      });
    });

    container.querySelector('#ts-copy-now-ms').addEventListener('click', (e) => {
      const m = Date.now().toString();
      navigator.clipboard.writeText(m).then(() => {
        triggerSparkles(e.clientX, e.clientY);
        Toast.success(`Copied current ms (${m})`);
      });
    });

    convEpochBtn.addEventListener('click', convertEpoch);
    inputEpoch.addEventListener('input', convertEpoch);
    convDateBtn.addEventListener('click', convertDate);
    inputDate.addEventListener('change', convertDate);

    container.querySelectorAll('.copy-ts-val-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const val = container.querySelector(`#${btn.getAttribute('data-target')}`).textContent;
        if (val && val !== '-') {
          navigator.clipboard.writeText(val).then(() => {
            triggerSparkles(e.clientX, e.clientY);
            Toast.success(`Copied ${val}`);
          });
        }
      });
    });

    inputEpoch.value = Math.floor(Date.now() / 1000);
    convertEpoch();

    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    inputDate.value = now.toISOString().slice(0, 16);
    convertDate();

    return () => clearInterval(ticker);
  }

  // 8. URL Encoder / Decoder
  function renderUrlEncoder(container) {
    container.innerHTML = `
      <div class="tool-pane">
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
          <div style="display: flex; gap: 8px;">
            <button id="url-mode-encode" class="btn btn-primary btn-sm">Encode URL</button>
            <button id="url-mode-decode" class="btn btn-secondary btn-sm">Decode URL</button>
            <button id="url-mode-component" class="btn btn-secondary btn-sm">Encode Component</button>
          </div>
          <div style="display: flex; gap: 8px;">
            <button id="url-sample-btn" class="btn btn-secondary btn-sm">${ICONS.url} Sample</button>
            <button id="url-clear-btn" class="btn btn-secondary btn-sm">${ICONS.trash} Clear</button>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Input String</label>
          <textarea id="url-input" class="code-area" placeholder="Enter URL or text to encode / decode..." style="min-height: 90px;"></textarea>
        </div>
        <div class="form-group">
          <div class="form-label">
            <span>Processed Output</span>
            <button id="url-copy-btn" class="btn btn-primary btn-sm" style="padding: 4px 10px; font-size: 0.75rem;">${ICONS.copy} Copy</button>
          </div>
          <textarea id="url-output" class="code-area" readonly placeholder="Output will appear here..." style="min-height: 90px; color: var(--accent-cyan);"></textarea>
        </div>
      </div>
    `;

    let currentMode = 'encode';
    const modeEncodeBtn = container.querySelector('#url-mode-encode');
    const modeDecodeBtn = container.querySelector('#url-mode-decode');
    const modeCompBtn = container.querySelector('#url-mode-component');
    const sampleBtn = container.querySelector('#url-sample-btn');
    const clearBtn = container.querySelector('#url-clear-btn');
    const copyBtn = container.querySelector('#url-copy-btn');
    const inputEl = container.querySelector('#url-input');
    const outputEl = container.querySelector('#url-output');

    function process() {
      const raw = inputEl.value;
      if (!raw) { outputEl.value = ''; return; }
      try {
        if (currentMode === 'encode') outputEl.value = encodeURI(raw);
        else if (currentMode === 'decode') outputEl.value = decodeURIComponent(raw);
        else if (currentMode === 'component') outputEl.value = encodeURIComponent(raw);
      } catch (err) {
        outputEl.value = `[Error: ${err.message}]`;
      }
    }

    function setMode(mode) {
      currentMode = mode;
      modeEncodeBtn.className = mode === 'encode' ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm';
      modeDecodeBtn.className = mode === 'decode' ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm';
      modeCompBtn.className = mode === 'component' ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm';
      process();
    }

    modeEncodeBtn.addEventListener('click', () => setMode('encode'));
    modeDecodeBtn.addEventListener('click', () => setMode('decode'));
    modeCompBtn.addEventListener('click', () => setMode('component'));

    sampleBtn.addEventListener('click', () => {
      inputEl.value = 'https://devkit.dev/search?q=developer tools&sort=top#results';
      setMode('encode');
      Toast.info('Loaded sample URL');
    });

    clearBtn.addEventListener('click', () => {
      inputEl.value = '';
      outputEl.value = '';
      Toast.info('URL fields cleared');
    });

    copyBtn.addEventListener('click', (e) => {
      if (!outputEl.value) { Toast.warning('Nothing to copy'); return; }
      navigator.clipboard.writeText(outputEl.value).then(() => {
        triggerSparkles(e.clientX, e.clientY);
        Toast.success('Output copied to clipboard!');
      });
    });

    inputEl.addEventListener('input', process);
    inputEl.value = 'https://example.com/api?user=john doe&token=xyz 123';
    setMode('encode');
    return process;
  }

  // 9. Text Utilities
  function renderTextTools(container) {
    container.innerHTML = `
      <div class="tool-pane">
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px; background: var(--bg-surface-elevated); padding: 14px; border-radius: var(--radius-lg); border: 1px solid var(--border-subtle); text-align: center;">
          <div><div style="font-size: 0.72rem; color: var(--text-muted); text-transform: uppercase;">Words</div><div id="txt-stat-words" style="font-size: 1.25rem; font-weight: 700; color: var(--accent-cyan);">0</div></div>
          <div><div style="font-size: 0.72rem; color: var(--text-muted); text-transform: uppercase;">Characters</div><div id="txt-stat-chars" style="font-size: 1.25rem; font-weight: 700; color: var(--text-primary);">0</div></div>
          <div><div style="font-size: 0.72rem; color: var(--text-muted); text-transform: uppercase;">Lines</div><div id="txt-stat-lines" style="font-size: 1.25rem; font-weight: 700; color: var(--accent-purple);">0</div></div>
          <div><div style="font-size: 0.72rem; color: var(--text-muted); text-transform: uppercase;">Reading Time</div><div id="txt-stat-time" style="font-size: 1.25rem; font-weight: 700; color: var(--accent-green);">0s</div></div>
        </div>
        <div style="display: flex; flex-wrap: wrap; gap: 8px;">
          <button class="btn btn-secondary btn-sm txt-action-btn" data-action="upper">UPPERCASE</button>
          <button class="btn btn-secondary btn-sm txt-action-btn" data-action="lower">lowercase</button>
          <button class="btn btn-secondary btn-sm txt-action-btn" data-action="title">Title Case</button>
          <button class="btn btn-secondary btn-sm txt-action-btn" data-action="camel">camelCase</button>
          <button class="btn btn-secondary btn-sm txt-action-btn" data-action="kebab">kebab-case</button>
          <button class="btn btn-secondary btn-sm txt-action-btn" data-action="snake">snake_case</button>
          <button class="btn btn-secondary btn-sm txt-action-btn" data-action="pascal">PascalCase</button>
          <button class="btn btn-secondary btn-sm txt-action-btn" data-action="reverse">Reverse</button>
          <button class="btn btn-secondary btn-sm txt-action-btn" data-action="dedup">Dedup Lines</button>
          <button class="btn btn-secondary btn-sm txt-action-btn" data-action="clean-spaces">Clean Spaces</button>
          <button class="btn btn-secondary btn-sm txt-action-btn" data-action="strip-empty">Strip Empty</button>
          <button class="btn btn-secondary btn-sm txt-action-btn" data-action="slugify">Slugify</button>
        </div>
        <div class="form-group">
          <div class="form-label">
            <span>Text Area</span>
            <div style="display: flex; gap: 8px;">
              <button id="txt-clear-btn" class="btn btn-secondary btn-sm" style="padding: 2px 8px; font-size: 0.75rem;">${ICONS.trash} Clear</button>
              <button id="txt-copy-btn" class="btn btn-primary btn-sm" style="padding: 2px 8px; font-size: 0.75rem;">${ICONS.copy} Copy</button>
            </div>
          </div>
          <textarea id="txt-editor" class="code-area" placeholder="Type or paste your text here..." style="min-height: 220px; font-family: var(--font-sans); font-size: 0.95rem;"></textarea>
        </div>
      </div>
    `;

    const editor = container.querySelector('#txt-editor');
    const statWords = container.querySelector('#txt-stat-words');
    const statChars = container.querySelector('#txt-stat-chars');
    const statLines = container.querySelector('#txt-stat-lines');
    const statTime = container.querySelector('#txt-stat-time');

    function updateStats() {
      const text = editor.value;
      const chars = text.length;
      const words = text.trim() ? text.trim().split(/\s+/).length : 0;
      const lines = text ? text.split('\n').length : 0;
      const sec = Math.ceil((words / 200) * 60);

      statWords.textContent = words;
      statChars.textContent = chars;
      statLines.textContent = lines;
      statTime.textContent = sec < 60 ? `${sec}s` : `${Math.ceil(sec / 60)}m`;
    }

    function transform(action) {
      const text = editor.value;
      if (!text) return;
      let result = text;
      switch (action) {
        case 'upper': result = text.toUpperCase(); break;
        case 'lower': result = text.toLowerCase(); break;
        case 'title': result = text.replace(/\w\S*/g, (t) => t.charAt(0).toUpperCase() + t.substr(1).toLowerCase()); break;
        case 'camel': result = text.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (m, c) => c.toUpperCase()).replace(/^[A-Z]/, c => c.toLowerCase()); break;
        case 'kebab': result = text.toLowerCase().replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-+|-+$/g, ''); break;
        case 'snake': result = text.toLowerCase().replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_+|_+$/g, ''); break;
        case 'pascal': result = text.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (m, c) => c.toUpperCase()).replace(/^[a-z]/, c => c.toUpperCase()); break;
        case 'reverse': result = text.split('').reverse().join(''); break;
        case 'dedup': result = Array.from(new Set(text.split('\n'))).join('\n'); break;
        case 'clean-spaces': result = text.replace(/[ \t]+/g, ' ').replace(/^\s+|\s+$/gm, ''); break;
        case 'strip-empty': result = text.split('\n').filter(l => l.trim() !== '').join('\n'); break;
        case 'slugify': result = text.toLowerCase().trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9\s-]/g, '').replace(/[\s_-]+/g, '-').replace(/^-+|-+$/g, ''); break;
      }
      editor.value = result;
      updateStats();
      Toast.success(`Applied ${action} transformation`);
    }

    container.querySelectorAll('.txt-action-btn').forEach(btn => {
      btn.addEventListener('click', () => transform(btn.getAttribute('data-action')));
    });

    editor.addEventListener('input', updateStats);
    container.querySelector('#txt-clear-btn').addEventListener('click', () => { editor.value = ''; updateStats(); Toast.info('Text cleared'); });
    container.querySelector('#txt-copy-btn').addEventListener('click', (e) => {
      if (!editor.value) { Toast.warning('Nothing to copy'); return; }
      navigator.clipboard.writeText(editor.value).then(() => {
        triggerSparkles(e.clientX, e.clientY);
        Toast.success('Text copied to clipboard!');
      });
    });

    editor.value = 'DevKit is an all-in-one developer utility platform.\nIt features fast JSON formatting, cryptographic hashing, Base64 encoding, and more.';
    updateStats();
    return updateStats;
  }

  // 10. Lorem Ipsum Generator
  function renderLoremGenerator(container) {
    container.innerHTML = `
      <div class="tool-pane">
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 14px; align-items: center;">
          <div class="form-group">
            <label class="form-label">Generate By</label>
            <select id="lorem-type">
              <option value="paragraphs" selected>Paragraphs</option>
              <option value="sentences">Sentences</option>
              <option value="words">Words</option>
              <option value="lists">HTML List Items</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label"><span>Count: <strong id="lorem-count-val" style="color: var(--accent-cyan);">3</strong></span></label>
            <input type="range" id="lorem-count" class="range-slider" min="1" max="25" value="3">
          </div>
          <label class="toggle-wrapper" style="margin-top: 18px;">
            <span style="font-size: 0.85rem; font-weight: 500;">Start with "Lorem ipsum..."</span>
            <div class="switch"><input type="checkbox" id="lorem-start-standard" checked><span class="slider"></span></div>
          </label>
          <label class="toggle-wrapper" style="margin-top: 18px;">
            <span style="font-size: 0.85rem; font-weight: 500;">Wrap in &lt;p&gt; tags</span>
            <div class="switch"><input type="checkbox" id="lorem-wrap-html"><span class="slider"></span></div>
          </label>
        </div>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 4px;">
          <button id="lorem-gen-btn" class="btn btn-primary btn-sm">${ICONS.refresh} Generate Text</button>
          <button id="lorem-copy-btn" class="btn btn-secondary btn-sm">${ICONS.copy} Copy Text</button>
        </div>
        <div class="form-group">
          <div class="form-label"><span>Generated Text</span><span id="lorem-stats" class="form-hint">3 paragraphs</span></div>
          <textarea id="lorem-output" class="code-area" readonly style="min-height: 240px; font-family: var(--font-sans); font-size: 0.95rem; line-height: 1.7;"></textarea>
        </div>
      </div>
    `;

    const typeSelect = container.querySelector('#lorem-type');
    const countSlider = container.querySelector('#lorem-count');
    const countVal = container.querySelector('#lorem-count-val');
    const startStandardCb = container.querySelector('#lorem-start-standard');
    const wrapHtmlCb = container.querySelector('#lorem-wrap-html');
    const genBtn = container.querySelector('#lorem-gen-btn');
    const copyBtn = container.querySelector('#lorem-copy-btn');
    const outputEl = container.querySelector('#lorem-output');
    const statsEl = container.querySelector('#lorem-stats');

    const VOCAB = ['lorem', 'ipsum', 'dolor', 'sit', 'amet', 'consectetur', 'adipiscing', 'elit', 'sed', 'do', 'eiusmod', 'tempor', 'incididunt', 'ut', 'labore', 'et', 'dolore', 'magna', 'aliqua', 'enim', 'ad', 'minim', 'veniam', 'quis', 'nostrud', 'exercitation', 'ullamco', 'laboris', 'nisi', 'aliquip', 'ex', 'ea', 'commodo', 'consequat', 'duis', 'aute', 'irure', 'in', 'reprehenderit', 'voluptate', 'velit', 'esse', 'cillum', 'fugiat', 'nulla', 'pariatur', 'excepteur', 'sint', 'occaecat', 'cupidatat', 'non', 'proident', 'sunt', 'culpa', 'qui', 'officia', 'deserunt', 'mollit', 'anim', 'id', 'est', 'laborum'];

    function getRandomWord() { return VOCAB[Math.floor(Math.random() * VOCAB.length)]; }

    function generateSentence() {
      const len = Math.floor(Math.random() * 8) + 6;
      const words = [];
      for (let i = 0; i < len; i++) words.push(getRandomWord());
      const s = words.join(' ');
      return s.charAt(0).toUpperCase() + s.slice(1) + '.';
    }

    function generateParagraph() {
      const sc = Math.floor(Math.random() * 3) + 3;
      const sentences = [];
      for (let i = 0; i < sc; i++) sentences.push(generateSentence());
      return sentences.join(' ');
    }

    function generate() {
      const type = typeSelect.value;
      const count = parseInt(countSlider.value, 10);
      countVal.textContent = count;
      let result = '';

      if (type === 'paragraphs') {
        const pList = [];
        for (let i = 0; i < count; i++) {
          let p = generateParagraph();
          if (i === 0 && startStandardCb.checked) p = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. ' + p;
          if (wrapHtmlCb.checked) p = `<p>${p}</p>`;
          pList.push(p);
        }
        result = pList.join('\n\n');
        statsEl.textContent = `${count} paragraphs`;
      } else if (type === 'sentences') {
        const sList = [];
        for (let i = 0; i < count; i++) sList.push(generateSentence());
        result = sList.join(' ');
        statsEl.textContent = `${count} sentences`;
      } else if (type === 'words') {
        const wList = [];
        for (let i = 0; i < count; i++) wList.push(getRandomWord());
        result = wList.join(' ');
        statsEl.textContent = `${count} words`;
      } else if (type === 'lists') {
        const iList = [];
        for (let i = 0; i < count; i++) iList.push(`  <li>${generateSentence()}</li>`);
        result = `<ul>\n${iList.join('\n')}\n</ul>`;
        statsEl.textContent = `${count} list items`;
      }

      outputEl.value = result;
    }

    [typeSelect, countSlider, startStandardCb, wrapHtmlCb].forEach(el => {
      el.addEventListener('input', generate);
      el.addEventListener('change', generate);
    });

    genBtn.addEventListener('click', generate);
    copyBtn.addEventListener('click', (e) => {
      if (!outputEl.value) return;
      navigator.clipboard.writeText(outputEl.value).then(() => {
        triggerSparkles(e.clientX, e.clientY);
        Toast.success('Lorem ipsum copied to clipboard!');
      });
    });

    generate();
    return generate;
  }

  // 11. Developer Calculator & Base Synchronizer
  function renderDeveloperCalculator(container) {
    container.innerHTML = `
      <div class="tool-pane">
        <div style="background: var(--bg-surface-elevated); padding: 18px; border-radius: var(--radius-lg); border: 1px solid var(--border-subtle); display: flex; flex-direction: column; gap: 12px;">
          <h4 style="font-size: 0.95rem; color: var(--accent-cyan); text-transform: uppercase; letter-spacing: 0.05em; font-weight: 700;">
            Multi-Base Synchronizer (32-bit Integer)
          </h4>
          <div class="form-group">
            <div class="form-label"><span style="color: var(--text-primary);">Decimal (Base 10)</span><button class="btn btn-secondary btn-sm copy-base-btn" data-target="calc-dec" style="padding: 2px 8px; font-size: 0.72rem;">${ICONS.copy} Copy</button></div>
            <input type="text" id="calc-dec" class="font-mono" value="255">
          </div>
          <div class="form-group">
            <div class="form-label"><span style="color: var(--accent-cyan);">Hexadecimal (Base 16)</span><button class="btn btn-secondary btn-sm copy-base-btn" data-target="calc-hex" style="padding: 2px 8px; font-size: 0.72rem;">${ICONS.copy} Copy</button></div>
            <input type="text" id="calc-hex" class="font-mono" value="0xFF">
          </div>
          <div class="form-group">
            <div class="form-label"><span style="color: var(--accent-green);">Binary (Base 2)</span><button class="btn btn-secondary btn-sm copy-base-btn" data-target="calc-bin" style="padding: 2px 8px; font-size: 0.72rem;">${ICONS.copy} Copy</button></div>
            <input type="text" id="calc-bin" class="font-mono" value="1111 1111">
          </div>
          <div class="form-group">
            <div class="form-label"><span style="color: var(--accent-purple);">Octal (Base 8)</span><button class="btn btn-secondary btn-sm copy-base-btn" data-target="calc-oct" style="padding: 2px 8px; font-size: 0.72rem;">${ICONS.copy} Copy</button></div>
            <input type="text" id="calc-oct" class="font-mono" value="377">
          </div>
        </div>
        <div style="background: var(--bg-glass-card); border: 1px solid var(--border-subtle); border-radius: var(--radius-lg); padding: 18px; display: flex; flex-direction: column; gap: 12px;">
          <h4 style="font-size: 0.95rem; color: var(--accent-purple); text-transform: uppercase; letter-spacing: 0.05em; font-weight: 700;">
            Expression & Bitwise Evaluator
          </h4>
          <div style="display: flex; gap: 8px;">
            <input type="text" id="calc-expr" class="font-mono" value="(128 >> 2) | 0x0F" style="font-size: 1rem;">
            <button id="calc-eval-btn" class="btn btn-primary btn-sm" style="padding: 0 18px;">= Calculate</button>
          </div>
          <div style="display: flex; flex-wrap: wrap; gap: 6px;">
            <button class="btn btn-secondary btn-sm calc-op-btn" data-op=" & ">AND (&)</button>
            <button class="btn btn-secondary btn-sm calc-op-btn" data-op=" | ">OR (|)</button>
            <button class="btn btn-secondary btn-sm calc-op-btn" data-op=" ^ ">XOR (^)</button>
            <button class="btn btn-secondary btn-sm calc-op-btn" data-op=" ~">NOT (~)</button>
            <button class="btn btn-secondary btn-sm calc-op-btn" data-op=" << ">L-Shift (&lt;&lt;)</button>
            <button class="btn btn-secondary btn-sm calc-op-btn" data-op=" >> ">R-Shift (&gt;&gt;)</button>
          </div>
          <div class="result-box highlight" style="font-size: 1.1rem; margin-top: 4px;">
            <span>Result: <strong id="calc-result-val" style="color: var(--accent-cyan);">47</strong></span>
            <button id="calc-copy-res" class="btn btn-secondary btn-sm" style="padding: 2px 8px; font-size: 0.75rem;">${ICONS.copy} Copy</button>
          </div>
        </div>
      </div>
    `;

    const decInput = container.querySelector('#calc-dec');
    const hexInput = container.querySelector('#calc-hex');
    const binInput = container.querySelector('#calc-bin');
    const octInput = container.querySelector('#calc-oct');
    const exprInput = container.querySelector('#calc-expr');
    const evalBtn = container.querySelector('#calc-eval-btn');
    const resultVal = container.querySelector('#calc-result-val');
    const copyResBtn = container.querySelector('#calc-copy-res');

    function formatBinary(binStr) {
      const clean = binStr.replace(/\s+/g, '');
      return clean.replace(/(\d{4})(?=\d)/g, '$1 ');
    }

    function updateBasesFromInt(num) {
      if (isNaN(num)) return;
      num = num | 0;
      decInput.value = num.toString(10);
      hexInput.value = '0x' + (num >>> 0).toString(16).toUpperCase();
      binInput.value = formatBinary((num >>> 0).toString(2).padStart(8, '0'));
      octInput.value = (num >>> 0).toString(8);
    }

    decInput.addEventListener('input', () => {
      const num = parseInt(decInput.value.trim(), 10);
      if (!isNaN(num)) updateBasesFromInt(num);
    });

    hexInput.addEventListener('input', () => {
      const num = parseInt(hexInput.value.trim().replace(/^0x/i, ''), 16);
      if (!isNaN(num)) updateBasesFromInt(num);
    });

    binInput.addEventListener('input', () => {
      const num = parseInt(binInput.value.replace(/\s+/g, ''), 2);
      if (!isNaN(num)) updateBasesFromInt(num);
    });

    octInput.addEventListener('input', () => {
      const num = parseInt(octInput.value.trim(), 8);
      if (!isNaN(num)) updateBasesFromInt(num);
    });

    function evaluateExpression() {
      const expr = exprInput.value.trim();
      if (!expr) return;
      try {
        const res = Function(`"use strict"; return (${expr});`)();
        resultVal.textContent = res;
        resultVal.style.color = 'var(--accent-cyan)';
        if (typeof res === 'number' && Number.isFinite(res)) {
          updateBasesFromInt(Math.floor(res));
        }
      } catch (err) {
        resultVal.textContent = 'Syntax Error';
        resultVal.style.color = 'var(--accent-red)';
      }
    }

    evalBtn.addEventListener('click', evaluateExpression);
    exprInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); evaluateExpression(); }
    });

    container.querySelectorAll('.calc-op-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        exprInput.value += btn.getAttribute('data-op');
        exprInput.focus();
      });
    });

    copyResBtn.addEventListener('click', (e) => {
      const val = resultVal.textContent;
      if (!val || val.includes('Error')) return;
      navigator.clipboard.writeText(val).then(() => {
        triggerSparkles(e.clientX, e.clientY);
        Toast.success(`Copied result (${val})`);
      });
    });

    container.querySelectorAll('.copy-base-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const val = container.querySelector(`#${btn.getAttribute('data-target')}`).value;
        navigator.clipboard.writeText(val).then(() => {
          triggerSparkles(e.clientX, e.clientY);
          Toast.success(`Copied ${val}`);
        });
      });
    });

    evaluateExpression();
    return evaluateExpression;
  }

  // =========================================================================
  // TOOLS REGISTRY
  // =========================================================================
  const TOOLS = [
    {
      id: 'password-generator',
      name: 'Password Generator',
      description: 'Generate ultra-secure passwords with custom length, character sets, entropy scoring, and strength analysis.',
      category: 'Security',
      tags: ['password', 'generator', 'security', 'auth', 'random', 'secret'],
      icon: ICONS.password,
      render: (el) => renderPasswordGenerator(el)
    },
    {
      id: 'json-formatter',
      name: 'JSON Formatter & Validator',
      description: 'Format, validate, beautify, and inspect JSON payloads with precise syntax error pointers and line numbers.',
      category: 'JSON',
      tags: ['json', 'format', 'beautify', 'validate', 'lint', 'schema'],
      icon: ICONS.jsonFormat,
      render: (el) => renderJsonFormatter(el, 'format')
    },
    {
      id: 'json-minifier',
      name: 'JSON Minifier',
      description: 'Compress JSON into a lightweight single-line format and view file size reduction statistics.',
      category: 'JSON',
      tags: ['json', 'minify', 'compress', 'compact', 'optimize'],
      icon: ICONS.jsonMinify,
      render: (el) => renderJsonFormatter(el, 'minify')
    },
    {
      id: 'uuid-generator',
      name: 'UUID Generator (v4)',
      description: 'Generate cryptographically random RFC 4122 v4 UUIDs individually or in bulk with custom formatting.',
      category: 'Generators',
      tags: ['uuid', 'guid', 'v4', 'generator', 'random', 'unique', 'id'],
      icon: ICONS.uuid,
      render: (el) => renderUuidGenerator(el)
    },
    {
      id: 'base64-tool',
      name: 'Base64 Encoder / Decoder',
      description: 'Convert plain text and binary files to and from standard or URL-safe Base64 strings instantly.',
      category: 'Encoding',
      tags: ['base64', 'encode', 'decode', 'btoa', 'atob', 'binary', 'urlsafe'],
      icon: ICONS.base64,
      render: (el) => renderBase64Tool(el)
    },
    {
      id: 'hash-generator',
      name: 'Hash Generator',
      description: 'Compute MD5, SHA-1, SHA-256, SHA-384, and SHA-512 cryptographic hashes using native Web Crypto APIs.',
      category: 'Security',
      tags: ['hash', 'sha256', 'sha512', 'sha1', 'md5', 'crypto', 'checksum', 'security'],
      icon: ICONS.hash,
      render: (el) => renderHashGenerator(el)
    },
    {
      id: 'color-converter',
      name: 'Color Converter & Harmonizer',
      description: 'Convert between HEX, RGB, HSL, and CMYK formats with WCAG contrast scoring and dynamic shade palettes.',
      category: 'Web',
      tags: ['color', 'hex', 'rgb', 'hsl', 'cmyk', 'palette', 'picker', 'contrast', 'css'],
      icon: ICONS.color,
      render: (el) => renderColorConverter(el)
    },
    {
      id: 'timestamp-converter',
      name: 'Timestamp & Epoch Utility',
      description: 'Convert Unix epoch timestamps to UTC, ISO 8601, local dates and relative time with a live epoch ticker.',
      category: 'Time',
      tags: ['timestamp', 'epoch', 'unix', 'time', 'date', 'iso8601', 'utc'],
      icon: ICONS.timestamp,
      render: (el) => renderTimestampConverter(el)
    },
    {
      id: 'url-encoder',
      name: 'URL Encoder / Decoder',
      description: 'Encode and decode URLs or components, inspect query parameters and build clean request links.',
      category: 'Web',
      tags: ['url', 'uri', 'encode', 'decode', 'query', 'params', 'http'],
      icon: ICONS.url,
      render: (el) => renderUrlEncoder(el)
    },
    {
      id: 'text-tools',
      name: 'Text Utilities & Converters',
      description: 'Transform casing, slugify, deduplicate lines, clean whitespace, and analyze reading time & word count.',
      category: 'Text',
      tags: ['text', 'case', 'camelcase', 'kebabcase', 'uppercase', 'wordcount', 'slugify'],
      icon: ICONS.textTools,
      render: (el) => renderTextTools(el)
    },
    {
      id: 'lorem-generator',
      name: 'Lorem Ipsum Generator',
      description: 'Generate customizable dummy placeholder paragraphs, sentences, words, and HTML markup for rapid prototyping.',
      category: 'Generators',
      tags: ['lorem', 'ipsum', 'placeholder', 'dummy', 'text', 'generator'],
      icon: ICONS.lorem,
      render: (el) => renderLoremGenerator(el)
    },
    {
      id: 'developer-calculator',
      name: 'Developer Calculator & Bases',
      description: 'Perform math calculations, bitwise operations (AND, OR, XOR, shifts), and live Decimal/Hex/Binary sync.',
      category: 'Utilities',
      tags: ['calculator', 'binary', 'hex', 'decimal', 'octal', 'bitwise', 'math', 'converter'],
      icon: ICONS.calc,
      render: (el) => renderDeveloperCalculator(el)
    }
  ];

  // =========================================================================
  // APPLICATION ENGINE
  // =========================================================================
  class AppEngine {
    constructor() {
      this.tools = TOOLS;
      this.currentCategory = 'all';
      this.currentQuery = '';

      // DOM Elements
      this.toolsGrid = document.getElementById('all-tools-grid');
      this.favoritesGrid = document.getElementById('favorites-grid');
      this.favoritesSection = document.getElementById('favorites-section');
      this.recentsGrid = document.getElementById('recents-grid');
      this.recentsSection = document.getElementById('recents-section');
      this.clearRecentsBtn = document.getElementById('clear-recents-btn');
      this.themeToggleBtn = document.getElementById('theme-toggle-btn');
      this.soundToggleBtn = document.getElementById('sound-toggle-btn');
      this.mobileMenuBtn = document.getElementById('mobile-menu-btn');
      this.sidebar = document.getElementById('app-sidebar');
      this.sidebarBackdrop = document.getElementById('sidebar-backdrop');
      this.statToolsCount = document.getElementById('stat-tools-count');
      this.statFavCount = document.getElementById('stat-fav-count');
      this.searchInput = document.getElementById('global-search-input');
      this.headerSearchBtn = document.getElementById('header-search-btn');

      this.init();
    }

    init() {
      this.initTheme();
      this.initSoundToggle();
      this.initCanvasBackground();
      this.initSidebarNav();
      this.initMobileDrawer();
      this.initSearch();
      this.initStats();
      this.renderAllSections();

      if (this.clearRecentsBtn) {
        this.clearRecentsBtn.addEventListener('click', () => {
          Storage.clearRecents();
          this.renderRecentsSection();
          Toast.info('Recent history cleared');
        });
      }

      if (this.themeToggleBtn) {
        this.themeToggleBtn.addEventListener('click', () => this.toggleTheme());
      }

      document.addEventListener('keydown', (e) => {
        if (e.key === '?' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
          this.showShortcutsModal();
        }
      });
    }

    initSoundToggle() {
      if (this.soundToggleBtn) {
        this.updateSoundIcon();
        this.soundToggleBtn.addEventListener('click', () => {
          const enabled = SoundFX.toggle();
          this.updateSoundIcon();
          Toast.info(`Sound effects ${enabled ? 'enabled' : 'muted'}`);
        });
      }
    }

    updateSoundIcon() {
      if (this.soundToggleBtn) {
        const enabled = SoundFX.isEnabled();
        this.soundToggleBtn.innerHTML = enabled ? ICONS.volumeHigh : ICONS.volumeMute;
        this.soundToggleBtn.title = `Sound FX: ${enabled ? 'Enabled' : 'Muted'}`;
        this.soundToggleBtn.classList.toggle('active', enabled);
      }
    }

    initTheme() {
      const savedTheme = Storage.getTheme();
      document.documentElement.setAttribute('data-theme', savedTheme);
      this.updateThemeIcon(savedTheme);
    }

    toggleTheme() {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      Storage.setTheme(next);
      this.updateThemeIcon(next);
      Toast.info(`Switched to ${next} theme`);
    }

    updateThemeIcon(theme) {
      if (this.themeToggleBtn) {
        this.themeToggleBtn.innerHTML = theme === 'dark' ? ICONS.moon : ICONS.sun;
      }
    }

    initSidebarNav() {
      const navItems = document.querySelectorAll('.sidebar-nav .nav-item');
      navItems.forEach(item => {
        item.addEventListener('click', () => {
          SoundFX.playClick();
          navItems.forEach(i => i.classList.remove('active'));
          item.classList.add('active');
          this.currentCategory = item.getAttribute('data-category') || 'all';
          this.filter();
          this.closeMobileDrawer();
        });
      });
    }

    initMobileDrawer() {
      if (this.mobileMenuBtn) {
        this.mobileMenuBtn.addEventListener('click', () => {
          SoundFX.playClick();
          this.sidebar.classList.toggle('drawer-open');
          this.sidebarBackdrop.classList.toggle('active');
        });
      }
      if (this.sidebarBackdrop) {
        this.sidebarBackdrop.addEventListener('click', () => this.closeMobileDrawer());
      }
    }

    closeMobileDrawer() {
      if (this.sidebar) this.sidebar.classList.remove('drawer-open');
      if (this.sidebarBackdrop) this.sidebarBackdrop.classList.remove('active');
    }

    initSearch() {
      if (this.searchInput) {
        this.searchInput.addEventListener('input', (e) => {
          this.currentQuery = e.target.value.trim().toLowerCase();
          this.filter();
        });
      }

      if (this.headerSearchBtn) {
        this.headerSearchBtn.addEventListener('click', () => {
          if (this.searchInput) {
            this.searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
            this.searchInput.focus();
            this.searchInput.select();
          }
        });
      }

      document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
          e.preventDefault();
          if (this.searchInput) {
            this.searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
            this.searchInput.focus();
            this.searchInput.select();
          }
        }
      });
    }

    filter() {
      const filtered = this.tools.filter(t => {
        const matchesCategory = this.currentCategory === 'all' || t.category.toLowerCase() === this.currentCategory.toLowerCase();
        if (!matchesCategory) return false;
        if (!this.currentQuery) return true;
        const q = this.currentQuery;
        return t.name.toLowerCase().includes(q) ||
               t.description.toLowerCase().includes(q) ||
               t.category.toLowerCase().includes(q) ||
               (t.tags && t.tags.some(tag => tag.toLowerCase().includes(q)));
      });
      this.renderToolsGrid(filtered);
    }

    initStats() {
      if (this.statToolsCount) this.statToolsCount.textContent = this.tools.length;
      this.updateFavCount();
    }

    updateFavCount() {
      if (this.statFavCount) {
        this.statFavCount.textContent = Storage.getFavorites().length;
      }
    }

    renderAllSections() {
      this.renderFavoritesSection();
      this.renderRecentsSection();
      this.renderToolsGrid(this.tools);
    }

    renderFavoritesSection() {
      const favIds = Storage.getFavorites();
      const favTools = this.tools.filter(t => favIds.includes(t.id));

      if (favTools.length === 0) {
        this.favoritesSection.style.display = 'none';
        return;
      }

      this.favoritesSection.style.display = 'flex';
      this.favoritesGrid.innerHTML = '';
      favTools.forEach(tool => this.favoritesGrid.appendChild(this.createToolCard(tool)));
    }

    renderRecentsSection() {
      const recentIds = Storage.getRecents();
      const recentTools = recentIds.map(id => this.tools.find(t => t.id === id)).filter(Boolean);

      if (recentTools.length === 0) {
        this.recentsSection.style.display = 'none';
        return;
      }

      this.recentsSection.style.display = 'flex';
      this.recentsGrid.innerHTML = '';
      recentTools.forEach(tool => this.recentsGrid.appendChild(this.createToolCard(tool)));
    }

    renderToolsGrid(toolsList) {
      this.toolsGrid.innerHTML = '';

      if (toolsList.length === 0) {
        this.toolsGrid.innerHTML = `
          <div class="empty-state" style="grid-column: 1 / -1;">
            <div class="empty-state-icon">${ICONS.web}</div>
            <h3 style="margin-bottom: 8px;">No matching tools found</h3>
            <p>Try searching for a different keyword or choose another category from the sidebar.</p>
          </div>
        `;
        return;
      }

      toolsList.forEach(tool => this.toolsGrid.appendChild(this.createToolCard(tool)));
    }

    createToolCard(tool) {
      const card = document.createElement('div');
      card.className = 'tool-card';
      card.setAttribute('data-tool-id', tool.id);

      const isFav = Storage.isFavorite(tool.id);

      card.innerHTML = `
        <div>
          <div class="tool-card-top">
            <div class="tool-card-icon">${tool.icon}</div>
            <div class="tool-card-actions">
              <button class="fav-btn ${isFav ? 'active heart-pop' : ''}" title="${isFav ? 'Remove from favorites' : 'Add to favorites'}" aria-label="Favorite">
                ${isFav ? ICONS.heartFilled : ICONS.heart}
              </button>
            </div>
          </div>
          <div class="tool-card-body">
            <h3 class="tool-card-title">${tool.name}</h3>
            <p class="tool-card-desc">${tool.description}</p>
          </div>
        </div>
        <div class="tool-card-footer">
          <span class="category-tag">${tool.category}</span>
          <span class="open-tool-btn">Open Tool <span style="display:inline-flex; align-items:center;">${ICONS.arrowRight}</span></span>
        </div>
      `;

      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -4;
        const rotateY = ((x - centerX) / centerX) * 4;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });

      card.addEventListener('click', (e) => {
        if (e.target.closest('.fav-btn')) return;
        this.openTool(tool);
      });

      const favBtn = card.querySelector('.fav-btn');
      favBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const added = Storage.toggleFavorite(tool.id);
        favBtn.classList.toggle('active', added);
        favBtn.classList.toggle('heart-pop', added);
        favBtn.innerHTML = added ? ICONS.heartFilled : ICONS.heart;
        favBtn.title = added ? 'Remove from favorites' : 'Add to favorites';

        if (added) {
          triggerSparkles(e.clientX, e.clientY);
          SoundFX.playPop();
        } else {
          SoundFX.playClick();
        }

        this.updateFavCount();
        this.renderFavoritesSection();
        Toast.show(added ? `Added "${tool.name}" to favorites` : `Removed from favorites`, added ? 'success' : 'info');
      });

      return card;
    }

    openTool(tool) {
      Storage.addRecent(tool.id);
      this.renderRecentsSection();

      Modal.open(tool, (bodyEl) => {
        if (typeof tool.render === 'function') {
          const executeHandler = tool.render(bodyEl);
          if (executeHandler) Modal.onExecuteCallback = executeHandler;
        }
      });
    }

    showShortcutsModal() {
      Modal.open({
        name: 'Keyboard Shortcuts',
        description: 'Speed up your workflow with global keyboard commands',
        icon: ICONS.calc
      }, (bodyEl) => {
        bodyEl.innerHTML = `
          <div style="display: flex; flex-direction: column; gap: 14px;">
            <div class="result-box" style="padding: 12px 18px;">
              <span><kbd class="kbd-badge">Ctrl + K</kbd> or <kbd class="kbd-badge">Cmd + K</kbd></span>
              <span style="color: var(--accent-cyan); font-weight: 600;">Focus global search bar</span>
            </div>
            <div class="result-box" style="padding: 12px 18px;">
              <span><kbd class="kbd-badge">ESC</kbd></span>
              <span style="color: var(--accent-cyan); font-weight: 600;">Close active tool modal</span>
            </div>
            <div class="result-box" style="padding: 12px 18px;">
              <span><kbd class="kbd-badge">Ctrl + Enter</kbd></span>
              <span style="color: var(--accent-cyan); font-weight: 600;">Execute active tool operation</span>
            </div>
            <div class="result-box" style="padding: 12px 18px;">
              <span><kbd class="kbd-badge">?</kbd></span>
              <span style="color: var(--accent-cyan); font-weight: 600;">Open this shortcuts dialog</span>
            </div>
          </div>
        `;
      });
    }

    initCanvasBackground() {
      const canvas = document.getElementById('particle-canvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      let width, height;
      let particles = [];
      let mouse = { x: null, y: null, radius: 150 };

      const resize = () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      };

      window.addEventListener('resize', resize);
      window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
      });
      window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
      });

      resize();
      const count = Math.min(60, Math.floor((width * height) / 20000));

      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.6,
          vy: (Math.random() - 0.5) * 0.6,
          radius: Math.random() * 2 + 1,
          color: Math.random() > 0.5 ? 'rgba(0, 242, 254, 0.6)' : 'rgba(157, 78, 221, 0.6)'
        });
      }

      const animate = () => {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];

          if (mouse.x !== null && mouse.y !== null) {
            const dx = mouse.x - p.x;
            const dy = mouse.y - p.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < mouse.radius) {
              const force = (mouse.radius - dist) / mouse.radius;
              p.x -= (dx / dist) * force * 2;
              p.y -= (dy / dist) * force * 2;
            }
          }

          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();

          for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const dx = p.x - p2.x;
            const dy = p.y - p2.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 130) {
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.strokeStyle = `rgba(0, 242, 254, ${0.15 * (1 - dist / 130)})`;
              ctx.lineWidth = 0.7;
              ctx.stroke();
            }
          }
        }

        requestAnimationFrame(animate);
      };

      animate();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      window.DevKitApp = new AppEngine();
    });
  } else {
    window.DevKitApp = new AppEngine();
  }

})();
