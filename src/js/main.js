(() => {
  'use strict';
  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const store = {
    get: (k) => { try { return sessionStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { sessionStorage.setItem(k, v); } catch { /* sem armazenamento */ } },
  };

  /* ---- entrada do hero: o conteúdo nasce visível; um timeout força o estado final ---- */
  const enter = () => root.classList.add('is-in');
  requestAnimationFrame(() => requestAnimationFrame(enter));
  setTimeout(enter, 1500);

  /* ---- status "aberto agora" e dia de hoje (fuso de São Paulo) ---- */
  const hoursEl = $('#hours-data');
  const hours = hoursEl ? JSON.parse(hoursEl.textContent) : [];
  const DAY = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];
  const toMin = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
  const fmt = (t) => { const [h, m] = t.split(':'); return m === '00' ? `${Number(h)}h` : `${Number(h)}h${m}`; };

  const nowSP = () => {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Sao_Paulo', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23',
    }).formatToParts(new Date());
    const get = (t) => parts.find((p) => p.type === t).value;
    const d = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[get('weekday')];
    return { d, min: Number(get('hour')) * 60 + Number(get('minute')) };
  };

  const computeStatus = () => {
    const { d, min } = nowSP();
    const today = hours.find((h) => h.d === d);
    let state = 'closed';
    let text = '';
    if (today && today.o) {
      const o = toMin(today.o);
      const c = toMin(today.c);
      if (min >= o && min < c) { state = 'open'; text = `Aberto agora · fecha às ${fmt(today.c)}`; }
      else if (min < o) { state = 'soon'; text = `Abre hoje às ${fmt(today.o)}`; }
    }
    if (!text) {
      for (let i = 1; i <= 7; i += 1) {
        const nd = (d + i) % 7;
        const h = hours.find((x) => x.d === nd);
        if (h && h.o) { text = `Fechado agora · abre ${i === 1 ? 'amanhã' : DAY[nd]} às ${fmt(h.o)}`; break; }
      }
    }
    return { d, today, state, text };
  };

  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  const renderStatus = () => {
    if (!hours.length) return;
    const { d, today, state, text } = computeStatus();
    const todayHours = today && today.o ? `${fmt(today.o)} às ${fmt(today.c)}` : 'Fechado hoje';

    const day = $('[data-today-day]');
    const hrs = $('[data-today-hours]');
    const chip = $('[data-today-chip]');
    const chipText = $('[data-today-chip-text]');
    if (day) day.textContent = `Hoje, ${DAY[d]}`;
    if (hrs) hrs.textContent = todayHours;
    if (chip && chipText) { chip.hidden = false; chip.dataset.state = state; chipText.textContent = text; }

    $$('.hours tr').forEach((tr) => {
      const on = Number(tr.dataset.d) === d;
      tr.classList.toggle('is-today', on);
      if (on) tr.setAttribute('aria-current', 'date'); else tr.removeAttribute('aria-current');
    });
    const status = $('[data-status]');
    if (status) status.textContent = `${cap(DAY[d])}: ${todayHours}. ${text}.`.replace('..', '.');
  };
  renderStatus();
  setInterval(renderStatus, 60 * 1000);

  /* ---- menu mobile ---- */
  const btn = $('.menu-btn');
  const nav = $('#menu');
  const closeMenu = (returnFocus) => {
    if (!nav || !btn) return;
    nav.classList.remove('is-open');
    btn.setAttribute('aria-expanded', 'false');
    btn.textContent = 'Menu';
    document.body.classList.remove('menu-open');
    if (returnFocus) btn.focus();
  };
  if (btn && nav) {
    btn.addEventListener('click', () => {
      const open = !nav.classList.contains('is-open');
      if (!open) { closeMenu(false); return; }
      nav.classList.add('is-open');
      btn.setAttribute('aria-expanded', 'true');
      btn.textContent = 'Fechar';
      document.body.classList.add('menu-open');
      syncBar();
    });
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) closeMenu(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('is-open')) closeMenu(true); });
    window.matchMedia('(min-width: 960px)').addEventListener('change', (e) => { if (e.matches) closeMenu(false); });
  }

  /* ---- item do menu da seção atual ---- */
  if ('IntersectionObserver' in window && nav) {
    const links = $$('.nav a[href^="#"]:not(.btn)');
    const map = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => a.removeAttribute('aria-current'));
        const a = map.get(en.target.id);
        if (a) a.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }

  /* ---- momento de destaque: palavras acendem e o dente percorre o fio, com a rolagem ---- */
  const statement = $('[data-reveal]');
  const path = $('[data-path]');
  if (statement && !reduce) {
    const words = $$('.w', statement);
    const steps = path ? $$('.path__step', path) : [];
    root.classList.add('reveal-on');
    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = window.innerHeight;
      const r = statement.getBoundingClientRect();
      const center = r.top + r.height / 2;
      const p = Math.min(1, Math.max(0, (0.95 * vh - center) / (0.5 * vh)));
      const lit = Math.round(p * words.length);
      words.forEach((w, i) => w.classList.toggle('on', i < lit));
      if (path) {
        const pr = path.getBoundingClientRect();
        const marker = 0.62 * vh;
        const q = Math.min(1, Math.max(0, (marker - pr.top) / pr.height));
        path.style.setProperty('--p', q.toFixed(4));
        steps.forEach((li) => li.classList.toggle('on', li.getBoundingClientRect().top + 14 < marker));
      }
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
  }

  /* ---- tratamentos: índice que abre um painel por vez (sem JS, tudo fica aberto) ---- */
  const tx = $('[data-tx]');
  if (tx) {
    const items = $$('.tx__item', tx);
    const tooth = '<svg class="tooth tx__tooth" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><use href="#tooth"/></svg>';
    const btns = items.map((item) => {
      const head = $('.tx__head', item);
      const name = $('.tx__name', head);
      const panel = $('.tx__panel', item);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tx__btn';
      btn.id = `${panel.id}-btn`;
      btn.setAttribute('aria-controls', panel.id);
      btn.insertAdjacentHTML('afterbegin', tooth);
      btn.appendChild(name);
      head.appendChild(btn);
      panel.setAttribute('role', 'region');
      panel.setAttribute('aria-labelledby', btn.id);
      return btn;
    });
    const open = (idx, focus) => {
      btns.forEach((b, i) => {
        const on = i === idx;
        b.setAttribute('aria-expanded', String(on));
        $('#' + b.getAttribute('aria-controls')).hidden = !on;
      });
      if (focus) btns[idx].focus();
    };
    btns.forEach((b, i) => {
      b.addEventListener('click', () => {
        const isOpen = b.getAttribute('aria-expanded') === 'true';
        // em telas largas sempre há um painel aberto; no celular o toque no aberto recolhe
        if (isOpen && window.matchMedia('(max-width: 959px)').matches) {
          b.setAttribute('aria-expanded', 'false');
          $('#' + b.getAttribute('aria-controls')).hidden = true;
        } else if (!isOpen) open(i);
      });
      b.addEventListener('keydown', (e) => {
        const k = { ArrowDown: 1, ArrowUp: -1, Home: 'first', End: 'last' }[e.key];
        if (k === undefined) return;
        e.preventDefault();
        const next = k === 'first' ? 0 : k === 'last' ? btns.length - 1 : (i + k + btns.length) % btns.length;
        btns[next].focus();
        if (window.matchMedia('(min-width: 960px)').matches) open(next);
      });
    });
    open(0);
    $$('[data-pick]', tx).forEach((a) => a.addEventListener('click', () => {
      const sel = $('#f-assunto');
      if (!sel) return;
      sel.value = a.dataset.pick;
      sel.dispatchEvent(new Event('input', { bubbles: true }));
    }));
  }

  /* ---- montador de mensagem do WhatsApp ---- */
  const form = $('.builder__form');
  if (form) {
    const cfg = JSON.parse($('#builder-data').textContent);
    const out = $('.builder__out', form);
    const note = $('[data-builder-note]', form);
    const err = $('.field__err', form);
    const nome = form.elements.nome;
    const message = () => {
      const who = nome.value.trim() || '(seu nome)';
      const subject = form.elements.assunto.value;
      const day = form.elements.dia.value;
      const dayText = day === 'qualquer dia' ? 'Posso em qualquer dia.' : `O melhor dia para mim é ${day}.`;
      return `Olá, Dra. Amanda! Meu nome é ${who}. Quero agendar uma consulta (assunto: ${subject}). ${dayText}`;
    };
    const refresh = () => { out.textContent = message(); };
    form.addEventListener('input', () => {
      refresh();
      if (nome.value.trim()) { err.textContent = ''; nome.removeAttribute('aria-invalid'); }
    });
    refresh();
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      note.textContent = '';
      if (!nome.value.trim()) {
        err.textContent = 'Digite seu nome para montar a mensagem.';
        nome.setAttribute('aria-invalid', 'true');
        nome.focus();
        return;
      }
      store.set('cta-done', '1');
      const url = `https://wa.me/${cfg.whatsapp}?text=${encodeURIComponent(message())}`;
      const w = window.open(url, '_blank');
      if (w) w.opener = null; // com 'noopener' o retorno é sempre null e não dá para detectar bloqueio de pop-up
      else window.location.href = url;
      note.textContent = 'Abrimos o WhatsApp com a mensagem acima. Confirme o envio por lá.';
      syncBar();
    });
  }

  /* ---- barra de ação do celular ---- */
  const bar = $('[data-action-bar]');
  const heroCta = $('.hero [data-cta="primary"]');
  const state = { heroGone: false, ctaVisible: false, footerVisible: false };
  function syncBar() {
    if (!bar) return;
    const menuOpen = nav && nav.classList.contains('is-open');
    const show = state.heroGone && !state.ctaVisible && !state.footerVisible && !menuOpen && store.get('cta-done') !== '1';
    document.body.classList.toggle('has-bar', show);
    bar.classList.toggle('is-visible', show);
    if (show) bar.hidden = false;
  }
  if (bar && heroCta && 'IntersectionObserver' in window) {
    bar.hidden = false;
    new IntersectionObserver((es) => {
      es.forEach((en) => { state.heroGone = !en.isIntersecting && en.boundingClientRect.top < 0; });
      syncBar();
    }).observe(heroCta);
    const others = $$('[data-cta="primary"]').filter((el) => el !== heroCta && el.offsetParent !== null);
    const io2 = new IntersectionObserver((es) => {
      es.forEach((en) => { en.target.__vis = en.isIntersecting; });
      state.ctaVisible = others.some((el) => el.__vis);
      syncBar();
    });
    others.forEach((el) => io2.observe(el));
    const foot = $('.site-footer');
    if (foot) {
      new IntersectionObserver((es) => { es.forEach((en) => { state.footerVisible = en.isIntersecting; }); syncBar(); }).observe(foot);
    }
  }

  /* ---- depois do primeiro clique na ação principal, a barra não volta nesta visita ---- */
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-cta]')) { store.set('cta-done', '1'); syncBar(); }
  });
})();
