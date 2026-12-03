/* =========================================================
   GUILI MONGHIRO — Portfolio runtime
   Modules: theme · nav · cursor · loader/intro · globe ·
            work (projects) · reveal · demos
   ========================================================= */
(() => {
  'use strict';

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /** Reads the current accent as an "r, g, b" string (changes with theme). */
  let ACCENT = '';
  const readAccent = () => { ACCENT = getComputedStyle(root).getPropertyValue('--accent-rgb').trim() || '162, 89, 255'; };
  readAccent();

  /** Runs a rAF loop only while `el` is on screen (saves CPU/battery). */
  function loopWhileVisible(el, frame) {
    let on = false, id = 0;
    const tick = (t) => { frame(t); id = requestAnimationFrame(tick); };
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !on) { on = true; id = requestAnimationFrame(tick); }
      else if (!e.isIntersecting && on) { on = false; cancelAnimationFrame(id); }
    }).observe(el);
  }

  /* ======================= THEME ======================= */
  const Theme = {
    get: () => (root.getAttribute('data-theme') === 'light' ? 'light' : 'dark'),
    commit(theme) {
      root.setAttribute('data-theme', theme);
      try { localStorage.setItem('gm-theme', theme); } catch (e) { /* private mode */ }
      $('meta[name="theme-color"]').setAttribute('content', theme === 'light' ? '#f2efe7' : '#060606');
      $$('[data-theme-toggle]').forEach((b) => b.setAttribute('aria-pressed', String(theme === 'light')));
      readAccent();
      window.dispatchEvent(new CustomEvent('themechange', { detail: theme }));
    },
    /** Switch theme; the new world floods out of (x, y) like an eclipse ending. */
    set(theme, x = innerWidth / 2, y = innerHeight / 2) {
      if (theme === Theme.get()) return;
      if (!document.startViewTransition || reduced) {
        document.body.classList.add('no-vt');
        Theme.commit(theme);
        setTimeout(() => document.body.classList.remove('no-vt'), 650);
        return;
      }
      const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      const vt = document.startViewTransition(() => Theme.commit(theme));
      vt.ready.then(() => {
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
          { duration: 950, easing: 'cubic-bezier(.7,0,.2,1)', pseudoElement: '::view-transition-new(root)' }
        );
      });
    },
    toggle(x, y) { Theme.set(Theme.get() === 'dark' ? 'light' : 'dark', x, y); }
  };
  Theme.commit(Theme.get());

  const centerOf = (el) => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  $$('[data-theme-toggle]').forEach((b) => b.addEventListener('click', () => Theme.toggle(...centerOf(b))));
  $$('.mode-word').forEach((b) => b.addEventListener('click', () => Theme.set(b.dataset.set, ...centerOf(b))));
  document.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() !== 't' || e.metaKey || e.ctrlKey || e.altKey) return;
    if (/input|textarea|select/i.test(e.target.tagName) || e.target.isContentEditable) return;
    const b = $('[data-theme-toggle]');
    Theme.toggle(...centerOf(b));
  });
  // Follow the OS only while the user hasn't chosen explicitly
  matchMedia('(prefers-color-scheme: light)').addEventListener('change', (e) => {
    let saved = null; try { saved = localStorage.getItem('gm-theme'); } catch (_) { }
    if (!saved) Theme.set(e.matches ? 'light' : 'dark');
  });

  /* ======================= NAV ======================= */
  const burger = $('#nav-burger'), mnav = $('#mobile-nav');
  function setMobileNav(open) {
    mnav.classList.toggle('open', open);
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mnav.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  }
  burger.addEventListener('click', () => setMobileNav(!mnav.classList.contains('open')));
  $$('#mobile-nav a').forEach((a) => a.addEventListener('click', () => setMobileNav(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMobileNav(false); });

  const nav = $('.site-nav'), prog = $('#scroll-prog');
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - innerHeight;
      prog.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
      nav.classList.toggle('scrolled', scrollY > 40);
      const gw = $('#globe-wrap');
      if (gw && !reduced && innerWidth > 900) gw.style.transform = `translateY(calc(-50% + ${scrollY * 0.25}px))`;
      ticking = false;
    });
  }, { passive: true });

  // Active section highlight
  const links = $$('.nav-links a');
  const activeObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['work', 'services', 'about', 'kinetix-section', 'contact'].forEach((id) => { const el = document.getElementById(id); if (el) activeObs.observe(el); });

  /* ======================= MARQUEE ======================= */
  const leftWords = ['React', 'TypeScript', 'GSAP', 'Three.js', 'Django', 'PostgreSQL', 'EduFirst', 'EventStores', 'SYNÉCLÉSIA', 'Pellicula', 'Claude API', 'Kinshasa DRC', 'SaaS', 'Motion'];
  const rightWords = ['Africa', 'Full-stack', 'Python', 'Kotlin', 'JWT Auth', 'WeasyPrint', 'Vite', 'REST API', 'Mobile Money', 'Multi-tenant', 'AI Reports', 'WebGL', 'Kinetix'];
  function buildBand(id, arr, accent) {
    const el = document.getElementById(id);
    let html = '';
    for (let i = 0; i < 2; i++) arr.forEach((w, j) => { html += `<span class="float-word${accent && j % 4 === 0 ? ' accent-w' : ''}">${esc(w)}</span>`; });
    el.innerHTML = html;
  }
  buildBand('fl-left', leftWords, true);
  buildBand('fl-right', rightWords, false);

  /* ======================= CURSOR ======================= */
  if (finePointer && !reduced) {
    document.body.classList.add('has-cursor');
    const dot = $('#cur-dot'), ring = $('#cur-ring'), cv = $('#cur-trail'), ctx = cv.getContext('2d');
    const fit = () => { const d = Math.min(devicePixelRatio, 2); cv.width = innerWidth * d; cv.height = innerHeight * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
    fit(); addEventListener('resize', fit);
    let mx = -200, my = -200, rx = -200, ry = -200; const trail = [];
    addEventListener('mousemove', (e) => {
      mx = e.clientX; my = e.clientY;
      trail.push({ x: mx, y: my }); if (trail.length > 20) trail.shift();
      dot.style.transform = `translate(${mx - 2.5}px, ${my - 2.5}px)`;
    }, { passive: true });
    (function loop() {
      rx += (mx - rx) * 0.14; ry += (my - ry) * 0.14;
      ring.style.transform = `translate(${rx - 17}px, ${ry - 17}px)`;
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      for (let i = 0; i < trail.length; i++) {
        const f = i / trail.length;
        ctx.beginPath(); ctx.arc(trail[i].x, trail[i].y, f * 4, 0, 6.283);
        ctx.fillStyle = `rgba(${ACCENT},${f * 0.35})`; ctx.fill();
      }
      if (trail.length) trail.shift();
      requestAnimationFrame(loop);
    })();
    document.addEventListener('mouseover', (e) => {
      const view = e.target.closest('.wc-inner');
      const mag = e.target.closest('a,button,.chip,.stat-box,.service-card,.k-client');
      document.body.classList.toggle('cur-view', !!view);
      document.body.classList.toggle('mag', !view && !!mag);
    });
  }

  /* ======================= TEXT SCRAMBLE ======================= */
  const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@%&';
  function scramble(el, word, ms = 900) {
    if (reduced) { el.textContent = word; return; }
    let i = 0; const total = ms / 40;
    const iv = setInterval(() => {
      el.textContent = word.split('').map((c, j) => (c === ' ' || i / total > j / word.length) ? c : CHARS[(Math.random() * CHARS.length) | 0]).join('');
      if (++i > total) { el.textContent = word; clearInterval(iv); }
    }, 40);
  }
  function startHeroScramble() {
    const el = $('#scr-word');
    const words = ['CREATIVE', 'FULLSTACK', 'KINSHASA', 'FOUNDER', 'DESIGNER', 'BUILDER', 'VISIONARY'];
    let wi = 0;
    setInterval(() => { wi = (wi + 1) % words.length; scramble(el, words[wi]); }, 2600);
  }
  const cw = $('#contact-word');
  cw.addEventListener('mouseenter', () => scramble(cw, 'LET’S TALK', 700));

  /* ======================= LOADER → INTRO ======================= */
  const loader = $('#loader');
  function revealHero() {
    const lines = $$('.hero-title .line > span');
    const intro = $$('[data-intro]');
    if (window.gsap && !reduced) {
      gsap.to(lines, { y: 0, duration: 1.2, stagger: 0.13, ease: 'power4.out' });
      gsap.to(intro, { opacity: 1, duration: 0.9, stagger: 0.15, delay: 0.2 });
    } else {
      lines.forEach((l) => (l.style.transform = 'none'));
      intro.forEach((el) => (el.style.opacity = 1));
    }
    setTimeout(startHeroScramble, 800);
    initGlobe();
  }
  function openDoors() {
    if (!window.gsap || reduced) { loader.remove(); revealHero(); return; }
    const tl = gsap.timeline({ onComplete: () => { loader.remove(); revealHero(); } });
    tl.to('.door-left', { xPercent: -100, duration: 1.3, ease: 'power4.inOut' }, 0.25)
      .to('.door-right', { xPercent: 100, duration: 1.3, ease: 'power4.inOut' }, 0.25)
      .to('#loader-center', { opacity: 0, duration: 0.4, ease: 'power2.in' }, 0.25);
  }
  (function runLoader() {
    const seen = sessionStorage.getItem('gm-seen');   // shorter loader on repeat visits within a session
    const step = seen ? 25 : 9;
    let p = 0;
    const num = $('#loader-num'), fill = $('#loader-fill'), name = $('#loader-name-inner');
    const iv = setInterval(() => {
      p = Math.min(100, p + Math.random() * step + 2);
      num.textContent = String(Math.floor(p)).padStart(2, '0');
      fill.style.transform = `translateX(${p - 100}%)`;
      if (p >= 30) name.classList.add('in');
      if (p >= 100) { clearInterval(iv); sessionStorage.setItem('gm-seen', '1'); setTimeout(openDoors, 300); }
    }, reduced ? 10 : 55);
  })();

  /* ======================= GLOBE (Three.js) ======================= */
  function initGlobe() {
    const canvas = $('#globe-canvas');
    if (!window.THREE || !canvas) return;
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    const size = () => { const w = canvas.offsetWidth, h = canvas.offsetHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); };
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 2.6;
    size(); addEventListener('resize', size);

    const color = () => new THREE.Color(`rgb(${ACCENT})`);
    const wireMat = new THREE.MeshBasicMaterial({ color: color(), wireframe: true, transparent: true, opacity: 0.18 });
    const group = new THREE.Group(); scene.add(group);
    group.add(new THREE.Mesh(new THREE.SphereGeometry(1, 32, 32), wireMat));

    const N = 400, pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const phi = Math.acos(-1 + (2 * i) / N), th = Math.sqrt(N * Math.PI) * phi;
      pos.set([Math.sin(phi) * Math.cos(th), Math.sin(phi) * Math.sin(th), Math.cos(phi)], i * 3);
    }
    const dotGeo = new THREE.BufferGeometry(); dotGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const dotMat = new THREE.PointsMaterial({ color: color(), size: 0.028, transparent: true, opacity: 0.8 });
    group.add(new THREE.Points(dotGeo, dotMat));

    const arcMat = new THREE.LineBasicMaterial({ color: color(), transparent: true, opacity: 0.28 });
    for (let k = 0; k < 18; k++) {
      const a = ((Math.random() * N) | 0) * 3, b = ((Math.random() * N) | 0) * 3;
      const p1 = new THREE.Vector3(pos[a], pos[a + 1], pos[a + 2]), p2 = new THREE.Vector3(pos[b], pos[b + 1], pos[b + 2]);
      const mid = p1.clone().add(p2).multiplyScalar(0.5).normalize().multiplyScalar(1.3);
      group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(new THREE.QuadraticBezierCurve3(p1, mid, p2).getPoints(30)), arcMat));
    }
    const recolor = () => {
      const c = color(), light = Theme.get() === 'light';
      [wireMat, dotMat, arcMat].forEach((m) => m.color.copy(c));
      wireMat.opacity = light ? 0.28 : 0.18; arcMat.opacity = light ? 0.4 : 0.28;
    };
    recolor(); addEventListener('themechange', recolor);

    let tx = 0, ty = 0, t = 0;
    addEventListener('mousemove', (e) => { ty = (e.clientX / innerWidth - 0.5) * 0.8; tx = (e.clientY / innerHeight - 0.5) * 0.4; }, { passive: true });
    loopWhileVisible($('#hero'), () => {
      t += 0.004;
      group.rotation.y += (ty - group.rotation.y) * 0.03 + 0.003;
      group.rotation.x += (tx - group.rotation.x) * 0.03;
      dotMat.opacity = 0.55 + Math.sin(t * 2) * 0.25;
      renderer.render(scene, camera);
    });
  }

  /* ======================= WORK ======================= */
  const PROJECTS = window.PROJECTS || [];
  const CATS = [
    ['all', 'All'], ['saas', 'SaaS'], ['web', 'Web'], ['ai', 'AI'], ['mobile', 'Mobile'], ['brand', 'Brand'], ['learning', 'Learning']
  ];
  const featured = PROJECTS.filter((p) => p.featured);
  const archive = PROJECTS.filter((p) => !p.featured).sort((a, b) => b.year - a.year);
  const host = (u) => { try { return new URL(u).host; } catch (e) { return ''; } };

  $('#work-filters').innerHTML = CATS.map(([k, label]) => {
    const n = k === 'all' ? PROJECTS.length : PROJECTS.filter((p) => p.cats.includes(k)).length;
    return n ? `<button class="filter-btn" type="button" data-filter="${k}" aria-pressed="${k === 'all'}">${label}<sup>${n}</sup></button>` : '';
  }).join('');

  $('#work-grid').innerHTML = featured.map((p, i) => `
    <article class="work-card${p.flagship ? ' is-wide' : ''}" data-cats="${p.cats.join(' ')}">
      <button class="wc-inner" type="button" data-open="${esc(p.id)}" aria-label="Open case study: ${esc(p.title)}">
        <div class="wc-frame">
          <div class="wc-chrome" aria-hidden="true"><i></i><i></i><i></i><span class="wc-url">${esc(host(p.url))}</span></div>
          <div class="wc-shot">
            ${p.flagship ? '<span class="wc-badge">Flagship</span>' : ''}
            <img src="${esc(p.image)}" alt="Screenshot of ${esc(p.title)}" loading="lazy" decoding="async" width="1200" height="750">
            <span class="wc-glow"></span>
          </div>
        </div>
        <div class="wc-meta">
          <span class="wc-num">${String(i + 1).padStart(2, '0')}</span>
          <div>
            <span class="wc-title">${esc(p.title)}</span>
            <div class="wc-kind">${esc(p.kind)}</div>
            <p class="wc-sum">${esc(p.summary)}</p>
            <div class="wc-tags">${p.stack.slice(0, 5).map((s) => `<span>${esc(s)}</span>`).join('')}</div>
          </div>
          <span class="wc-year">${p.year}</span>
        </div>
      </button>
    </article>`).join('');

  $('#archive-list').innerHTML = archive.map((p) => {
    const tag = p.url ? 'a' : 'div';
    const attrs = p.url ? `href="${esc(p.url)}" target="_blank" rel="noopener"` : '';
    return `<${tag} class="arch-row" ${attrs} data-cats="${p.cats.join(' ')}">
      <span class="arch-year">${p.year}</span>
      <span class="arch-title">${esc(p.title)}<small>${esc(p.summary)}</small></span>
      <span class="arch-kind">${esc(p.kind)}</span>
      <span class="arch-stack">${esc(p.stack.join(' · '))}</span>
      <span class="arch-arrow" aria-hidden="true">${p.url ? '↗' : '·'}</span>
    </${tag}>`;
  }).join('');

  function applyFilter(cat) {
    let nf = 0, na = 0;
    $$('.work-card').forEach((c) => {
      const show = cat === 'all' || c.dataset.cats.split(' ').includes(cat);
      c.classList.toggle('is-hidden', !show);
      c.classList.remove('enter');
      if (show) { nf++; void c.offsetWidth; c.classList.add('enter'); c.style.animationDelay = `${(nf - 1) * 70}ms`; }
    });
    $$('.arch-row').forEach((r) => {
      const show = cat === 'all' || r.dataset.cats.split(' ').includes(cat);
      r.classList.toggle('is-hidden', !show); if (show) na++;
    });
    $('#work-count').textContent = `— ${String(nf + na).padStart(2, '0')} PROJECTS`;
    $('#archive-count').textContent = `${String(na).padStart(2, '0')} entries`;
    $('#work-empty').style.display = nf ? 'none' : 'block';
  }
  $('#work-filters').addEventListener('click', (e) => {
    const b = e.target.closest('[data-filter]'); if (!b) return;
    $$('[data-filter]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    applyFilter(b.dataset.filter);
  });
  applyFilter('all');

  // 3D tilt + spotlight on cards
  if (finePointer && !reduced) {
    $$('.wc-inner').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        card.style.setProperty('--ry', `${(px - 0.5) * 6}deg`);
        card.style.setProperty('--rx', `${(0.5 - py) * 5}deg`);
        card.style.setProperty('--mx', `${px * 100}%`);
        card.style.setProperty('--my', `${py * 100}%`);
      });
      card.addEventListener('mouseleave', () => { card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg'); });
    });
  }

  // Case-study dialog
  const dlg = $('#case');
  function openCase(id) {
    const p = PROJECTS.find((x) => x.id === id); if (!p) return;
    $('#case-content').innerHTML = `
      <div class="case-shot"><img src="${esc(p.image)}" alt="Screenshot of ${esc(p.title)}"></div>
      <div class="case-body">
        <div>
          <p class="case-kind">${esc(p.kind)} — ${p.year}</p>
          <h2 id="case-title">${esc(p.title)}</h2>
          <p>${esc(p.details || p.summary)}</p>
          <div class="case-actions">
            ${p.url ? `<a class="btn btn-primary" href="${esc(p.url)}" target="_blank" rel="noopener">Visit live site <span class="arr">↗</span></a>` : ''}
            <button class="btn btn-outline" type="button" data-close>Back to work</button>
          </div>
        </div>
        <div class="case-side">
          ${p.role ? `<div><h4>Role</h4><p>${esc(p.role)}</p></div>` : ''}
          ${p.features ? `<div><h4>Highlights</h4><ul class="case-feats">${p.features.map((f) => `<li>${esc(f)}</li>`).join('')}</ul></div>` : ''}
          <div><h4>Stack</h4><div class="chips">${p.stack.map((s) => `<span class="chip">${esc(s)}</span>`).join('')}</div></div>
        </div>
      </div>`;
    dlg.showModal();
    dlg.scrollTop = 0;
    document.body.style.overflow = 'hidden';
    history.replaceState(null, '', '#work/' + p.id);
  }
  dlg.addEventListener('close', () => { document.body.style.overflow = ''; history.replaceState(null, '', '#work'); });
  dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); });
  $('#work-grid').addEventListener('click', (e) => { const b = e.target.closest('[data-open]'); if (b) openCase(b.dataset.open); });
  // Deep link: /#work/edufirst opens that case study
  const deep = location.hash.match(/^#work\/([\w-]+)/);
  if (deep) setTimeout(() => openCase(deep[1]), 2600);

  /* ======================= REVEAL + COUNTERS ======================= */
  const revObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); revObs.unobserve(e.target); } });
  }, { threshold: 0.08 });
  $$('.reveal').forEach((el) => revObs.observe(el));

  const cntObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target, end = +el.dataset.count, t0 = performance.now(), d = reduced ? 1 : 1400;
      (function step(now) {
        const k = Math.min(1, (now - t0) / d);
        el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(step);
      })(t0);
      cntObs.unobserve(el);
    });
  }, { threshold: 0.6 });
  $$('[data-count]').forEach((el) => cntObs.observe(el));

  $('#year').textContent = new Date().getFullYear();

  /* ======================= DEMOS ======================= */
  if (!reduced) {
    // 1. Stagger grid
    (() => {
      const box = $('#demo-stagger'); const COLS = 9, ROWS = 4, dots = [];
      for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
        const d = document.createElement('div'); d.className = 'demo-dot';
        d.style.cssText = `left:${(c / (COLS - 1)) * 80 + 10}%;top:${(r / (ROWS - 1)) * 70 + 15}%;opacity:0;transform:scale(0)`;
        box.appendChild(d); dots.push(d);
      }
      const run = () => {
        dots.forEach((d, i) => setTimeout(() => { d.style.transition = 'opacity .4s, transform .4s cubic-bezier(.23,1,.32,1)'; d.style.opacity = 1; d.style.transform = 'scale(1)'; }, i * 40));
        setTimeout(() => dots.forEach((d) => { d.style.opacity = 0; d.style.transform = 'scale(0)'; }), dots.length * 40 + 800);
        setTimeout(run, dots.length * 40 + 1600);
      };
      run();
    })();

    // 2. Orbits
    (() => {
      const box = $('#demo-orbit');
      const center = document.createElement('div');
      center.style.cssText = 'position:absolute;width:14px;height:14px;border-radius:50%;background:var(--accent);box-shadow:0 0 16px var(--accent);top:50%;left:50%;transform:translate(-50%,-50%)';
      box.appendChild(center);
      const rings = [[70, 4, 8, 1], [110, 7, 6, .6], [155, 11, 5, .4]].map(([size, speed, ds, op]) => {
        const ring = document.createElement('div');
        ring.style.cssText = `position:absolute;width:${size}px;height:${size}px;border-radius:50%;border:1px solid rgba(var(--accent-rgb),.22);top:50%;left:50%`;
        const dot = document.createElement('div');
        dot.style.cssText = `position:absolute;width:${ds}px;height:${ds}px;border-radius:50%;background:var(--accent);opacity:${op};top:-${ds / 2}px;left:50%;margin-left:-${ds / 2}px`;
        ring.appendChild(dot); box.appendChild(ring);
        return { ring, speed, a: Math.random() * 360 };
      });
      loopWhileVisible(box, () => rings.forEach((r) => { r.a += 360 / (r.speed * 60); r.ring.style.transform = `translate(-50%,-50%) rotate(${r.a}deg)`; }));
    })();

    // 3. Scramble words
    (() => {
      const el = $('#tw-text'); const words = ['INTERFACE', 'ANIMATION', 'CREATIVITY', 'KINSHASA', 'FULLSTACK', 'IMMERSIVE'];
      let wi = 0; setInterval(() => { wi = (wi + 1) % words.length; scramble(el, words[wi], 600); }, 2200);
    })();

    // 4. Wave bars
    (() => {
      const box = $('#demo-wave'); const bars = [];
      for (let i = 0; i < 28; i++) { const b = document.createElement('div'); b.className = 'wave-bar'; b.style.left = `${(i / 27) * 84 + 8}%`; box.appendChild(b); bars.push(b); }
      let t = 0;
      loopWhileVisible(box, () => {
        t += 0.06;
        bars.forEach((b, i) => { const h = 18 + Math.sin(t + i * 0.45) * 16 + Math.sin(t * 1.7 + i * 0.3) * 10; b.style.height = h + 'px'; b.style.opacity = 0.4 + (h - 10) / 60; });
      });
    })();

    // 5. Particles
    (() => {
      const box = $('#demo-particles'), cv = $('#pc'), ctx = cv.getContext('2d');
      let W = 0, H = 0;
      const fit = () => { W = cv.width = box.offsetWidth; H = cv.height = box.offsetHeight; };
      fit(); addEventListener('resize', fit);
      const pts = Array.from({ length: 55 }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.5, vy: (Math.random() - 0.5) * 0.5, r: Math.random() * 2.5 + 1 }));
      const m = { x: -999, y: -999 };
      box.addEventListener('pointermove', (e) => { const r = box.getBoundingClientRect(); m.x = e.clientX - r.left; m.y = e.clientY - r.top; });
      box.addEventListener('pointerleave', () => { m.x = m.y = -999; });
      loopWhileVisible(box, () => {
        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = `rgba(${ACCENT},.8)`;
        pts.forEach((p) => {
          const dx = p.x - m.x, dy = p.y - m.y, d = Math.hypot(dx, dy);
          if (d < 80 && d > 0) { p.vx += (dx / d) * 0.4; p.vy += (dy / d) * 0.4; }
          p.vx *= 0.97; p.vy *= 0.97; p.x = (p.x + p.vx + W) % W; p.y = (p.y + p.vy + H) % H;
          p.vx += (Math.random() - 0.5) * 0.02; p.vy += (Math.random() - 0.5) * 0.02;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
        });
        ctx.lineWidth = 0.8;
        for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
          const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
          if (d < 70) { ctx.strokeStyle = `rgba(${ACCENT},${(1 - d / 70) * 0.35})`; ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke(); }
        }
      });
    })();

    // 6. Lissajous path
    (() => {
      const path = $('#morph-path'), dot = $('#morph-dot'); let t = 0, dt = 0;
      loopWhileVisible(path.closest('.feat-demo'), () => {
        t += 0.012; dt += 0.018;
        let d = '';
        for (let i = 0; i <= 120; i++) {
          const a = (i / 120) * Math.PI * 2;
          d += `${i ? 'L' : 'M'}${(100 + 70 * Math.sin(3 * a + t * 0.4)).toFixed(1)},${(100 + 70 * Math.sin(2 * a)).toFixed(1)}`;
        }
        path.setAttribute('d', d + 'Z');
        const len = path.getTotalLength(), p = path.getPointAtLength((dt * 60) % len);
        dot.setAttribute('cx', p.x); dot.setAttribute('cy', p.y);
        path.style.opacity = 0.5 + Math.sin(t * 3) * 0.3;
      });
    })();
  } else {
    $('#tw-text').textContent = 'INTERFACE';
  }
})();
