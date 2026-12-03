// QA com Playwright sobre dist/ servido em localhost. Uso: node scripts/qa.cjs [pasta-de-screenshots]
// Pré-requisito: npm run build && npm start (porta 4173).
const { chromium } = require('playwright');
const fs = require('node:fs');

const BASE = process.env.BASE || 'http://localhost:4173';
const OUT = process.argv[2] || 'qa-shots';
fs.mkdirSync(OUT, { recursive: true });

const results = [];
const check = (name, ok, extra = '') => {
  results.push({ name, ok });
  console.log(`${ok ? 'ok   ' : 'FALHA'} ${name}${extra ? ' · ' + extra : ''}`);
};
const ignorable = (u) => /google\.com|gstatic/.test(u);

(async () => {
  const browser = await chromium.launch();

  /* 1) viewports: overflow, H1, alt, console, screenshots */
  for (const w of [320, 390, 768, 1024, 1440]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: w < 700 ? 800 : 900 } });
    const page = await ctx.newPage();
    const errs = [];
    page.on('console', (m) => m.type() === 'error' && !ignorable(m.text()) && errs.push(m.text()));
    page.on('requestfailed', (r) => !ignorable(r.url()) && errs.push('falhou: ' + r.url()));
    page.on('response', (r) => r.status() >= 400 && !ignorable(r.url()) && errs.push(`${r.status()} ${r.url()}`));
    await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1700);
    // rola a página para disparar o carregamento das imagens lazy antes de contar as quebradas
    await page.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += 600) { window.scrollTo({ top: y, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 80)); }
      window.scrollTo({ top: 0, behavior: 'instant' });
    });
    await page.waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 5000 }).catch(() => {});
    await page.waitForTimeout(300);
    const m = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth > window.innerWidth,
      h1: document.querySelectorAll('h1').length,
      noAlt: [...document.images].filter((i) => !i.hasAttribute('alt')).length,
      broken: [...document.images].filter((i) => !i.complete || i.naturalWidth === 0).map((i) => `${i.currentSrc || i.src}|${i.complete}|${i.naturalWidth}`),
    }));
    check(`${w}px sem scroll lateral`, !m.overflow);
    if (w === 390) {
      check('1 H1 por página', m.h1 === 1);
      check('imagens com alt', m.noAlt === 0);
      check(`imagens carregam ${m.broken.join(' ; ')}`, m.broken.length === 0);
    }
    check(`${w}px console e rede sem erros`, errs.length === 0, errs.join(' | '));
    await page.screenshot({ path: `${OUT}/home-${w}.png`, fullPage: true });
    await ctx.close();
  }

  /* 2) hero: CTA visível sem rolar em 390; quadro a 100 ms; reduced motion */
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await ctx.newPage();
    await page.goto(BASE + '/', { waitUntil: 'commit' });
    await page.waitForTimeout(100);
    await page.screenshot({ path: `${OUT}/home-390-100ms.png` });
    await page.waitForTimeout(1800);
    const box = await page.locator('.hero [data-cta="primary"]').boundingBox();
    check('CTA do hero dentro da dobra em 390x844', box && box.y + box.height <= 844, box ? `y=${Math.round(box.y)}` : '');
    await ctx.close();

    const rm = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    const p2 = await rm.newPage();
    await p2.goto(BASE + '/', { waitUntil: 'commit' });
    await p2.waitForTimeout(150);
    const state = await p2.evaluate(() => {
      const s = document.querySelector('.line > span');
      const e = document.querySelector('[data-enter]');
      return { span: getComputedStyle(s).transform, op: getComputedStyle(e).opacity };
    });
    check('reduced motion: nada escondido', state.span === 'none' && state.op === '1', JSON.stringify(state));
    await p2.screenshot({ path: `${OUT}/home-1440-reduced.png` });
    await rm.close();
  }

  /* 3) sem JavaScript: informação inteira e CTA alternativo */
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 800 }, javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto(BASE + '/', { waitUntil: 'load' });
    const r = await page.evaluate(() => ({
      h1: getComputedStyle(document.querySelector('.line > span')).transform,
      rows: document.querySelectorAll('.hours tr').length,
      formVisible: getComputedStyle(document.querySelector('.builder__form')).display !== 'none',
      altCta: getComputedStyle(document.querySelector('.no-js-only')).display !== 'none',
      stmt: getComputedStyle(document.querySelector('.statement .w')).color,
    }));
    check('sem JS: H1 visível', r.h1 === 'none');
    check('sem JS: 7 dias de horário na tabela', r.rows === 7);
    check('sem JS: formulário oculto e link do WhatsApp visível', !r.formVisible && r.altCta);
    check('sem JS: frase da primeira consulta em branco pleno sobre a faixa framboesa', r.stmt === 'rgb(255, 255, 255)', r.stmt);
    await ctx.close();
  }

  /* 4) status "aberto agora" com relógio simulado (fuso de São Paulo = UTC-3) */
  const cases = [
    ['2026-12-03T18:00:00Z', /Aberto agora · fecha às 18h/, 'quinta 15h'],
    ['2026-12-03T14:00:00Z', /Abre hoje às 13h/, 'quinta 11h'],
    ['2026-12-03T22:00:00Z', /Fechado agora · abre amanhã às 13h/, 'quinta 19h'],
    ['2026-12-05T19:00:00Z', /Fechado agora · abre segunda-feira às 13h/, 'sábado 16h'],
    ['2026-12-06T15:00:00Z', /Fechado agora · abre amanhã às 13h/, 'domingo 12h'],
    ['2026-12-05T14:00:00Z', /Aberto agora · fecha às 14h30/, 'sábado 11h'],
  ];
  for (const [iso, re, label] of cases) {
    const ctx = await browser.newContext({ viewport: { width: 1024, height: 800 } });
    const page = await ctx.newPage();
    await page.clock.install({ time: new Date(iso) });
    await page.goto(BASE + '/', { waitUntil: 'load' });
    await page.waitForTimeout(200);
    const chip = await page.locator('[data-today-chip-text]').textContent();
    const today = await page.locator('.hours tr.is-today th').textContent();
    check(`status ${label}`, re.test(chip), `${chip} · linha: ${today}`);
    await ctx.close();
  }

  /* 5) montador do WhatsApp */
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    await ctx.route(/wa\.me/, (r) => r.fulfill({ status: 200, contentType: 'text/html', body: 'wa' })); // rede da sessão bloqueia wa.me
    const page = await ctx.newPage();
    await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    await page.locator('#agendar').scrollIntoViewIfNeeded();
    await page.locator('.builder__form button[type=submit]').click();
    const err = await page.locator('.field__err').textContent();
    check('montador: erro nomeia o campo', /Digite seu nome/.test(err), err);
    await page.fill('#f-nome', 'Marina');
    await page.selectOption('#f-assunto', 'clareamento dental');
    await page.selectOption('#f-dia', 'sábado');
    const out = await page.locator('.builder__out').textContent();
    check('montador: prévia atualiza', /Marina/.test(out) && /clareamento dental/.test(out) && /sábado/.test(out), out);
    const popup = ctx.waitForEvent('page', { timeout: 4000 }).catch(() => null);
    await page.locator('.builder__form button[type=submit]').click();
    const np = await popup;
    const url = np ? np.url() : '';
    check('montador: abre wa.me com a mensagem', /wa\.me\/5511986357594\?text=/.test(url) && url.includes(encodeURIComponent('Marina')), url.slice(0, 90));
    const note = await page.locator('[data-builder-note]').textContent();
    check('montador: confirmação diz o que foi feito', /Abrimos o WhatsApp/.test(note));
    await ctx.close();
  }

  /* 6) orçamento de CTAs em 390: nenhuma tela com a ação principal duas vezes; barra some após clique */
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await ctx.newPage();
    await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1600);
    const total = await page.locator('main [data-cta="primary"]').evaluateAll((els) => els.filter((e) => e.offsetParent !== null).length);
    check('2 botões da ação principal no conteúdo (hero e montador)', total === 2, String(total));
    check('sem bolha flutuante de WhatsApp', (await page.locator('[class*="float"], [class*="bubble"]').count()) === 0);
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    let worst = 0;
    let barSeen = false;
    for (let y = 0; y < height; y += 700) {
      await page.evaluate((yy) => window.scrollTo(0, yy), y);
      await page.waitForTimeout(450);
      const n = await page.evaluate(() => {
        const vh = window.innerHeight;
        const vis = (el) => {
          const r = el.getBoundingClientRect();
          const cs = getComputedStyle(el);
          return cs.visibility !== 'hidden' && r.width > 0 && r.bottom > 0 && r.top < vh;
        };
        return [...document.querySelectorAll('[data-cta="primary"], [data-cta="bar"]')].filter(vis).length;
      });
      const barOn = await page.evaluate(() => document.querySelector('[data-action-bar]').classList.contains('is-visible'));
      barSeen = barSeen || barOn;
      worst = Math.max(worst, n);
    }
    check('nenhuma tela mostra a ação principal duas vezes', worst <= 1, `máx. ${worst}`);
    check('barra do celular aparece em algum momento', barSeen);
    await page.evaluate(() => window.scrollTo(0, 1500));
    await page.waitForTimeout(500);
    await ctx.pages()[0].evaluate(() => document.querySelector('.hero [data-cta="primary"]').addEventListener('click', (e) => e.preventDefault()));
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(400);
    await page.locator('.hero [data-cta="primary"]').click();
    await page.evaluate(() => window.scrollTo(0, 1500));
    await page.waitForTimeout(500);
    const barAfter = await page.evaluate(() => document.querySelector('[data-action-bar]').classList.contains('is-visible'));
    check('barra não volta depois do clique na ação principal', !barAfter);
    await ctx.close();

    const d = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const dp = await d.newPage();
    await dp.goto(BASE + '/', { waitUntil: 'networkidle' });
    await dp.evaluate(() => window.scrollTo(0, 1800));
    await dp.waitForTimeout(400);
    check('barra não existe no desktop', !(await dp.evaluate(() => document.querySelector('[data-action-bar]').classList.contains('is-visible') && getComputedStyle(document.querySelector('[data-action-bar]')).display !== 'none')));
    await d.close();
  }

  /* 7) menu mobile */
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await ctx.newPage();
    await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    const btn = page.locator('.menu-btn');
    check('menu fechado: aria-expanded=false', (await btn.getAttribute('aria-expanded')) === 'false');
    await btn.click();
    check('menu aberto: aria-expanded=true e itens visíveis', (await btn.getAttribute('aria-expanded')) === 'true' && (await page.locator('.nav.is-open a:has-text("Horários")').isVisible()));
    await page.screenshot({ path: `${OUT}/menu-390.png` });
    await page.keyboard.press('Escape');
    check('Esc fecha o menu e devolve o foco', (await btn.getAttribute('aria-expanded')) === 'false' && (await page.evaluate(() => document.activeElement.className)) === 'menu-btn');
    await ctx.close();
  }

  /* 8) revelação de palavras e contraste */
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    const before = await page.locator('.statement .w.on').count();
    await page.locator('#primeira-consulta').scrollIntoViewIfNeeded();
    await page.evaluate(() => window.scrollBy(0, 400));
    await page.waitForTimeout(500);
    const after = await page.locator('.statement .w.on').count();
    const total = await page.locator('.statement .w').count();
    check('revelação: palavras acendem com a rolagem', before === 0 && after > 0, `${before} → ${after}/${total}`);
    await page.screenshot({ path: `${OUT}/reveal-1440.png` });

    await page.evaluate(() => document.querySelectorAll('.statement .w').forEach((w) => w.classList.add('on')));
    await page.waitForTimeout(400);
    const low = await page.evaluate(() => {
      const lum = (c) => { const a = c.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2]; };
      const parse = (s) => { const m = s.match(/[\d.]+/g).map(Number); return { c: m.slice(0, 3), a: m.length > 3 ? m[3] : 1 }; };
      const bgOf = (el) => { let e = el; while (e) { const p = parse(getComputedStyle(e).backgroundColor); if (p.a > 0.99) return p.c; e = e.parentElement; } return [245, 245, 242]; };
      const bad = [];
      document.querySelectorAll('body *').forEach((el) => {
        if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) return;
        if (el.closest('details:not([open]) > :not(summary), .sr-only, [hidden]')) return;
        const cs = getComputedStyle(el);
        if (cs.visibility === 'hidden' || cs.display === 'none') return;
        const fg = parse(cs.color).c;
        const bg = bgOf(el);
        const L1 = lum(fg); const L2 = lum(bg);
        const ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
        const size = parseFloat(cs.fontSize);
        const large = size >= 24 || (size >= 18.66 && Number(cs.fontWeight) >= 700);
        if (ratio < (large ? 3 : 4.5)) bad.push(`${el.tagName.toLowerCase()}.${el.className}: ${ratio.toFixed(2)}`);
      });
      return bad;
    });
    check('contraste AA em todo texto visível', low.length === 0, low.slice(0, 6).join(' | '));
    const small = await page.evaluate(() => [...document.querySelectorAll('body *')].filter((el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) && parseFloat(getComputedStyle(el).fontSize) < 13 && !el.closest('.sr-only')).length);
    check('nenhum texto abaixo de 13px', small === 0, String(small));
    await ctx.close();
  }

  /* 9) página de privacidade e 404 */
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 800 } });
    const page = await ctx.newPage();
    const r = await page.goto(BASE + '/privacidade/', { waitUntil: 'networkidle' });
    check('/privacidade/ responde 200 com 1 H1', r.status() === 200 && (await page.locator('h1').count()) === 1);
    check('privacidade: sem barra nem CTA principal', (await page.locator('[data-cta="primary"], [data-action-bar]').count()) === 0);
    await page.screenshot({ path: `${OUT}/privacidade-390.png`, fullPage: true });
    const nf = await page.goto(BASE + '/nao-existe', { waitUntil: 'load' });
    check('404 personalizado', nf.status() === 404);
    await ctx.close();
  }

  await browser.close();
  const failed = results.filter((r) => !r.ok);
  console.log(`\n${results.length - failed.length}/${results.length} checagens ok`);
  process.exit(failed.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
