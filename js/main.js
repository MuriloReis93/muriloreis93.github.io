/* ==========================================================================
   Portfólio — Murilo Reis
   Cada recurso da página fica em uma função própria, chamada no final.
   ========================================================================== */
(function () {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const root = document.documentElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  const store = {
    get(key) { try { return localStorage.getItem(key); } catch (e) { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* navegação privada */ } }
  };

  let lang = 'pt';
  const langListeners = [];

  /* ---------- Idioma (PT / EN) ------------------------------------------- */
  function setupLanguage() {
    const btn = $('#langToggle');
    // Guarda o texto original em português de cada elemento traduzível
    $$('[data-en]').forEach(el => { el.dataset.pt = el.textContent; });
    $$('[data-en-html]').forEach(el => { el.dataset.ptHtml = el.innerHTML; });
    $$('[data-en-ph]').forEach(el => { el.dataset.ptPh = el.getAttribute('placeholder'); });
    $$('[data-en-label]').forEach(el => { el.dataset.ptLabel = el.getAttribute('aria-label'); });

    const apply = next => {
      lang = next;
      const en = next === 'en';
      $$('[data-en]').forEach(el => { el.textContent = en ? el.dataset.en : el.dataset.pt; });
      $$('[data-en-html]').forEach(el => { el.innerHTML = en ? el.dataset.enHtml : el.dataset.ptHtml; });
      $$('[data-en-ph]').forEach(el => el.setAttribute('placeholder', en ? el.dataset.enPh : el.dataset.ptPh));
      $$('[data-en-label]').forEach(el => el.setAttribute('aria-label', en ? el.dataset.enLabel : el.dataset.ptLabel));
      root.lang = en ? 'en' : 'pt-BR';
      if (btn) btn.textContent = en ? 'PT' : 'EN';
      langListeners.forEach(fn => fn());
    };

    apply(store.get('murilo-lang') === 'en' ? 'en' : 'pt');
    if (btn) btn.addEventListener('click', () => {
      const next = lang === 'en' ? 'pt' : 'en';
      apply(next);
      store.set('murilo-lang', next);
    });
  }

  /* ---------- Tema claro / escuro ---------------------------------------- */
  function setupTheme() {
    const btn = $('#themeToggle');
    const icon = $('#themeIcon');
    const meta = $('meta[name="theme-color"]');
    const apply = mode => {
      if (mode === 'light') root.setAttribute('data-theme', 'light');
      else root.removeAttribute('data-theme');
      if (icon) icon.textContent = mode === 'light' ? '☀' : '☾';
      if (meta) meta.setAttribute('content', mode === 'light' ? '#f3f5fe' : '#0b0b0d');
    };
    apply(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');
    if (btn) btn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      apply(next);
      store.set('murilo-theme', next);
    });
  }

  /* ---------- Menu do celular -------------------------------------------- */
  function setupMenu() {
    const btn = $('#navToggle');
    const sheet = $('#navSheet');
    if (!btn || !sheet) return;
    const set = open => {
      sheet.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? '×' : '≡';
    };
    btn.addEventListener('click', () => set(sheet.hidden));
    $$('a', sheet).forEach(a => a.addEventListener('click', () => set(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
    window.addEventListener('resize', () => { if (window.innerWidth > 760) set(false); });
  }

  /* ---------- Intro "Welcome to my Portfolio Website" -------------------- */
  function setupIntro() {
    const intro = $('#intro');
    if (!intro || root.classList.contains('no-intro')) return false;

    root.style.overflow = 'hidden';
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      intro.classList.add('is-done');
      root.style.overflow = '';
      try { sessionStorage.setItem('murilo-intro', '1'); } catch (e) {}
      setTimeout(() => { intro.style.display = 'none'; }, 1500);
    };
    setTimeout(() => { const t = $('#introTitle'); if (t) t.classList.add('is-solid'); }, 2450);
    setTimeout(finish, 3200);
    intro.addEventListener('click', finish);
    document.addEventListener('keydown', finish, { once: true });
    return true;
  }

  /* ---------- Céu estrelado no fundo ------------------------------------- */
  function setupStars() {
    const cv = $('#stars');
    if (!cv || reducedMotion) return;
    const ctx = cv.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, stars = [];

    const resize = () => {
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = Math.max(1, w * dpr); cv.height = Math.max(1, h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(260, (w * h) / 6200));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() < 0.12 ? 1.5 + Math.random() * 0.9 : 0.4 + Math.random() * 0.8,
        a: 0.25 + Math.random() * 0.7,
        depth: 0.4 + Math.random() * 1.4,
        vx: (Math.random() - 0.5) * 0.045,
        vy: -0.012 - Math.random() * 0.05,
        phase: Math.random() * Math.PI * 2
      }));
    };
    resize();
    window.addEventListener('resize', resize);

    let t = 0;
    const draw = () => {
      t += 0.016;
      ctx.clearRect(0, 0, w, h);
      const light = root.getAttribute('data-theme') === 'light';
      const base = light ? '35,37,50' : '233,233,237';
      const glow = light ? '74,74,80' : '255,255,255';
      const scroll = window.scrollY;
      for (const s of stars) {
        s.x += s.vx; s.y += s.vy;
        if (s.y < -4) { s.y = h + 4; s.x = Math.random() * w; }
        if (s.x < -4) s.x = w + 4; else if (s.x > w + 4) s.x = -4;
        const y = ((s.y - scroll * 0.035 * s.depth) % (h + 8) + h + 8) % (h + 8) - 4;
        const alpha = s.a * (0.55 + 0.45 * Math.sin(t * (0.7 + s.depth * 0.6) + s.phase)) * (light ? 0.5 : 1);
        ctx.beginPath();
        ctx.arc(s.x, y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(' + (s.r > 1.4 ? glow : base) + ',' + alpha.toFixed(3) + ')';
        ctx.fill();
        if (s.r > 1.4) {
          ctx.beginPath();
          ctx.arc(s.x, y, s.r * 3.4, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(' + glow + ',' + (alpha * 0.09).toFixed(3) + ')';
          ctx.fill();
        }
      }
      requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);
  }

  /* ---------- Código sendo digitado no hero ------------------------------ */
  function setupTyping(delay) {
    const el = $('#codeType');
    if (!el) return;
    const src =
      'const murilo = {\n' +
      '  nome: "Murilo Reis",\n' +
      '  curso: "Engenharia de Software",\n' +
      '  foco: "Full Stack",\n' +
      '  stack: ["TypeScript", "React", "Node.js", "PostgreSQL"],\n' +
      '  abertoParaEstagio: true,\n' +
      '};';
    if (reducedMotion) { el.textContent = src; return; }
    let i = 0;
    const tick = () => {
      if (i > src.length) { setTimeout(() => { i = 0; tick(); }, 4200); return; }
      el.textContent = src.slice(0, i++);
      setTimeout(tick, src[i - 1] === '\n' ? 90 : 22 + Math.random() * 28);
    };
    setTimeout(tick, delay);
  }

  /* ---------- Elementos aparecem ao rolar -------------------------------- */
  function setupReveal() {
    const items = $$('[data-reveal]');
    const mock = $('#granaMock');
    if (!('IntersectionObserver' in window)) {
      items.forEach(n => n.classList.add('is-in'));
      if (mock) mock.classList.add('is-in');
      return;
    }
    const io = new IntersectionObserver(entries => {
      let i = 0;
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.style.transitionDelay = (i++ * 70) + 'ms';
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    items.forEach(n => io.observe(n));

    if (mock) {
      const mo = new IntersectionObserver(es => {
        if (es[0].isIntersecting) { mock.classList.add('is-in'); mo.disconnect(); }
      }, { threshold: 0.4 });
      mo.observe(mock);
    }
  }

  /* ---------- Crachá: balança, estica e pode ser arrastado --------------- */
  function setupBadge() {
    const stage = $('#badgeStage');
    const rope = $('#badgeRope');
    const card = $('#badgeCard');
    if (!stage || !rope || !card) return;

    const REST = 182;       // comprimento da fita em repouso (px)
    const MAX = 430;        // o máximo que dá pra esticar
    const GRAVITY = 0.5;
    const SPRING = 0.08;    // força elástica da fita
    const DAMPING = 0.994;  // perto de 1 = balança por mais tempo

    // Posição do topo do crachá em relação ao ponto onde a fita está presa
    const pos = { x: reducedMotion ? 0 : 70, y: reducedMotion ? REST : REST - 20 };
    const vel = { x: 0, y: 0 };
    let dragging = false;
    let grab = { x: 0, y: 0 };
    let target = { x: 0, y: 0 };
    let visible = true;
    let last = performance.now();

    const pivot = () => {
      const r = stage.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + 12 };
    };

    const render = () => {
      const dist = Math.hypot(pos.x, pos.y);
      const angle = Math.atan2(pos.x, pos.y);           // 0 = pendurado reto
      const tilt = Math.max(-0.5, Math.min(0.5, vel.x * 0.025));
      rope.style.height = Math.max(20, dist) + 'px';
      rope.style.transform = 'rotate(' + (-angle).toFixed(4) + 'rad)';
      card.style.transform =
        'translate(' + pos.x.toFixed(2) + 'px,' + (pos.y - REST).toFixed(2) + 'px) ' +
        'rotate(' + (-angle - tilt).toFixed(4) + 'rad)';
    };

    const step = now => {
      const dt = Math.min(2.5, (now - last) / 16.667); // normaliza para 60 fps
      last = now;
      if (dragging) {
        const px = pos.x, py = pos.y;
        pos.x += (target.x - pos.x) * Math.min(1, 0.35 * dt);
        pos.y += (target.y - pos.y) * Math.min(1, 0.35 * dt);
        vel.x = (pos.x - px) / dt;
        vel.y = (pos.y - py) / dt;
      } else {
        let ax = 0, ay = GRAVITY;
        const dist = Math.hypot(pos.x, pos.y) || 1;
        if (dist > REST) {
          const f = SPRING * (dist - REST);
          ax -= f * pos.x / dist;
          ay -= f * pos.y / dist;
        }
        vel.x = (vel.x + ax * dt) * Math.pow(DAMPING, dt);
        vel.y = (vel.y + ay * dt) * Math.pow(DAMPING, dt);
        pos.x += vel.x * dt;
        pos.y += vel.y * dt;
      }
      render();
      if (visible) requestAnimationFrame(step);
    };

    const pointerTarget = e => {
      const p = pivot();
      let x = e.clientX - p.x - grab.x;
      let y = e.clientY - p.y - grab.y;
      const d = Math.hypot(x, y);
      if (d > MAX) { x *= MAX / d; y *= MAX / d; }
      target = { x, y };
    };

    card.addEventListener('pointerdown', e => {
      const p = pivot();
      grab = { x: e.clientX - p.x - pos.x, y: e.clientY - p.y - pos.y };
      dragging = true;
      card.classList.add('is-grabbing');
      card.setPointerCapture(e.pointerId);
      pointerTarget(e);
      e.preventDefault();
    });
    card.addEventListener('pointermove', e => { if (dragging) pointerTarget(e); });
    const release = () => { dragging = false; card.classList.remove('is-grabbing'); };
    card.addEventListener('pointerup', release);
    card.addEventListener('pointercancel', release);

    // Pausa a física quando o crachá sai da tela (economiza bateria)
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(es => {
        const was = visible;
        visible = es[0].isIntersecting;
        if (visible && !was) { last = performance.now(); requestAnimationFrame(step); }
      }).observe(stage);
    }
    render();
    requestAnimationFrame(step);
  }

  /* ---------- Rolagem: barra de progresso, parallax e menu ativo --------- */
  function setupScroll() {
    const bar = $('#progress');
    const title = reducedMotion ? null : $('#heroTitle');
    const aboutImg = reducedMotion ? null : $('#aboutImg');
    const links = $$('[data-nav]');
    let ticking = false;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar) bar.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
      if (title && y < 900) {
        title.style.transform = 'translateY(' + (y * -0.12).toFixed(1) + 'px)';
        title.style.opacity = String(Math.max(0, 1 - y / 620));
      }
      if (aboutImg) {
        const r = aboutImg.getBoundingClientRect();
        const off = Math.max(-14, Math.min(14, (r.top + r.height / 2 - window.innerHeight / 2) * 0.05));
        aboutImg.style.transform = 'scale(1.08) translateY(' + (-off).toFixed(1) + 'px)';
      }
      let active = '';
      links.forEach(l => {
        const s = document.getElementById(l.dataset.nav);
        if (s && s.getBoundingClientRect().top <= window.innerHeight * 0.4) active = l.dataset.nav;
      });
      links.forEach(l => l.classList.toggle('is-active', l.dataset.nav === active));
    };
    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* ---------- Luz que segue o mouse -------------------------------------- */
  function setupPointerGlow() {
    const spot = $('#spot');
    const feature = $('#featureGrana');
    if (!finePointer || reducedMotion) { if (spot) spot.style.display = 'none'; return; }
    window.addEventListener('pointermove', e => {
      if (spot) {
        spot.style.opacity = '1';
        spot.style.left = e.clientX + 'px';
        spot.style.top = e.clientY + 'px';
      }
    }, { passive: true });
    if (feature) feature.addEventListener('pointermove', e => {
      const r = feature.getBoundingClientRect();
      feature.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      feature.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  }

  /* ---------- Demo da ListaDeTarefas ------------------------------------- */
  function setupTodos() {
    const form = $('#todoForm');
    const input = $('#todoInput');
    const list = $('#todoList');
    const count = $('#todoCount');
    const clear = $('#todoClear');
    const filters = $$('#todoFilters [data-filter]');
    if (!form || !list) return;

    const KEY = 'murilo-todos-v2';
    let items;
    try { items = JSON.parse(store.get(KEY) || 'null'); } catch (e) { items = null; }
    if (!Array.isArray(items)) items = [
      { text: 'Revisar o portfólio', done: true },
      { text: 'Estudar testes com Vitest', done: false },
      { text: 'Publicar o próximo projeto', done: false }
    ];
    let filter = 'todas';
    const save = () => store.set(KEY, JSON.stringify(items));
    const t = (pt, en) => (lang === 'en' ? en : pt);

    const paint = () => {
      list.innerHTML = '';
      const shown = items.filter(it => filter === 'todas' || (filter === 'abertas' ? !it.done : it.done));
      if (!shown.length) {
        const li = document.createElement('li');
        li.className = 'empty';
        li.textContent = filter === 'feitas'
          ? t('Nenhuma tarefa concluída ainda.', 'Nothing completed yet.')
          : t('Nenhuma tarefa aqui.', 'No tasks here.');
        list.appendChild(li);
      }
      shown.forEach(it => {
        const li = document.createElement('li');

        const check = document.createElement('button');
        check.type = 'button';
        check.className = 'todo-check' + (it.done ? ' is-done' : '');
        check.textContent = it.done ? '✓' : '';
        check.setAttribute('aria-label', it.done ? t('Marcar como aberta', 'Mark as open') : t('Marcar como feita', 'Mark as done'));
        check.addEventListener('click', () => { it.done = !it.done; save(); paint(); });

        const text = document.createElement('span');
        text.className = 'todo-text' + (it.done ? ' is-done' : '');
        text.textContent = it.text;

        const del = document.createElement('button');
        del.type = 'button';
        del.className = 'todo-del';
        del.textContent = '×';
        del.setAttribute('aria-label', t('Excluir tarefa', 'Delete task'));
        del.addEventListener('click', () => { items.splice(items.indexOf(it), 1); save(); paint(); });

        li.append(check, text, del);
        list.appendChild(li);
      });

      const open = items.filter(i => !i.done).length;
      if (count) count.textContent = lang === 'en'
        ? items.length + (items.length === 1 ? ' task' : ' tasks') + ' · ' + open + ' open'
        : items.length + (items.length === 1 ? ' tarefa' : ' tarefas') + ' · ' + open + (open === 1 ? ' aberta' : ' abertas');
      filters.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === filter)));
    };

    form.addEventListener('submit', e => {
      e.preventDefault();
      const value = input.value.trim();
      if (!value) return;
      items.unshift({ text: value, done: false });
      input.value = '';
      save(); paint();
    });
    filters.forEach(b => b.addEventListener('click', () => { filter = b.dataset.filter; paint(); }));
    if (clear) clear.addEventListener('click', () => { items = items.filter(i => !i.done); save(); paint(); });
    langListeners.push(paint);
    paint();
  }

  /* ---------- Formulário de contato (envia pelo FormSubmit) -------------- */
  function setupContactForm() {
    const form = $('#contactForm');
    const msg = $('#formMsg');
    const send = $('#fSend');
    if (!form) return;
    const EMAIL = 'murilortso2@gmail.com';
    const say = (text, kind) => {
      if (!msg) return;
      msg.textContent = text;
      msg.className = 'form-msg' + (kind ? ' is-' + kind : '');
    };
    const t = (pt, en) => (lang === 'en' ? en : pt);

    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (form.elements._honey && form.elements._honey.value) return; // robô
      const data = {
        nome: $('#fName').value.trim(),
        email: $('#fEmail').value.trim(),
        mensagem: $('#fMsg').value.trim(),
        _subject: 'Nova mensagem do portfólio — ' + $('#fName').value.trim(),
        _template: 'table'
      };
      send.disabled = true;
      say(t('Enviando…', 'Sending…'));
      try {
        const res = await fetch('https://formsubmit.co/ajax/' + EMAIL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data)
        });
        const json = await res.json().catch(() => ({}));
        if (res.ok && String(json.success) === 'true') {
          form.reset();
          say(t('Mensagem enviada! Respondo assim que puder.', "Message sent! I'll reply as soon as I can."), 'ok');
        } else {
          throw new Error(json.message || 'erro');
        }
      } catch (err) {
        say(t('Não consegui enviar agora. Escreva direto para ', "Couldn't send right now. Please write to ") + EMAIL, 'err');
      } finally {
        send.disabled = false;
      }
    });
  }

  /* ---------- Inicialização ---------------------------------------------- */
  const run = fn => { try { fn(); } catch (e) { console.error(e); } };
  run(setupLanguage);
  run(setupTheme);
  run(setupMenu);
  let introShown = false;
  run(() => { introShown = setupIntro(); });
  run(setupStars);
  run(() => setupTyping(introShown ? 3600 : 500));
  run(setupReveal);
  run(setupBadge);
  run(setupScroll);
  run(setupPointerGlow);
  run(setupTodos);
  run(setupContactForm);
})();
