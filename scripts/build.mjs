// Gera dist/ a partir de src/. Rode: npm run build
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import {
  site, hours, treatments, firstVisit, subjects, preferredDays, fmtTime, doctor, steps, faq,
  addressLine, mapsEmbed, mapsLink, mapsRoute, waLink, waDefault,
} from '../src/content.mjs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const hof = site.showHof;
const items = treatments.filter((t) => hof || !t.hof);
const subjectList = subjects.filter((s) => hof || !s.hof);
const countWord = { 4: 'Quatro', 5: 'Cinco' }[items.length] || String(items.length);
const a = site.address;

const title = `Dentista na Vila Albertina | ${site.name}`;
const description = hof
  ? 'Consultório da Dra. Amanda Bertolino na Vila Albertina, Zona Norte de SP. Odontologia, aparelho invisível e harmonização facial, de segunda a sábado.'
  : 'Consultório da Dra. Amanda Bertolino na Vila Albertina, Zona Norte de SP. Odontologia e aparelho invisível, de segunda a sábado.';
const ogImage = `${site.url}/img/og.jpg`;

const hoursRows = hours
  .map((h) => `<tr data-d="${h.d}"><th scope="row">${h.label}</th><td>${h.open ? `${fmtTime(h.open)} às ${fmtTime(h.close)}` : 'Fechado'}</td></tr>`)
  .join('\n            ');

const hoursJson = JSON.stringify(hours.map(({ d, open, close }) => ({ d, o: open, c: close })));

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Dentist',
  name: hof ? site.legalName : `${site.name} - Odontologia`,
  url: `${site.url}/`,
  image: ogImage,
  telephone: site.phoneTel,
  address: {
    '@type': 'PostalAddress',
    streetAddress: `${a.street}, ${a.complement}`,
    addressLocality: a.city,
    addressRegion: a.uf,
    postalCode: a.zip,
    addressCountry: 'BR',
    areaServed: a.district,
  },
  openingHoursSpecification: hours
    .filter((h) => h.open)
    .map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][h.d],
      opens: h.open,
      closes: h.close,
    })),
  sameAs: [site.instagram, site.facebook],
};

const tooth = (cls = '') =>
  `<svg class="tooth ${cls}" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><use href="#tooth"/></svg>`;

const sprite = `<svg class="sprite" width="0" height="0" aria-hidden="true" focusable="false"><symbol id="tooth" viewBox="0 0 64 64"><path d="M21 14.5c-5.2 0-7.8 4.2-7.2 9 .6 4.8 2.6 7.8 3 13 .4 5.6.6 11.2 3.8 12.6 2.6 1.1 3.6-4.2 4.6-8.8.6-2.8 2-4.4 3.8-4.4s3.2 1.6 3.8 4.4c1 4.6 2 9.9 4.6 8.8 3.2-1.4 3.4-7 3.8-12.6.4-5.2 2.4-8.2 3-13 .6-4.8-2-9-7.2-9-4 0-5.6 2.4-8 2.4s-4-2.4-8-2.4z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/></symbol></svg>`;

const head = (opts) => `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(opts.title)}</title>
<meta name="description" content="${esc(opts.description)}">
<link rel="canonical" href="${site.url}${opts.path}">
<meta name="theme-color" content="#f5f5f2">
<meta name="color-scheme" content="light">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(opts.title)}">
<meta property="og:description" content="${esc(opts.description)}">
<meta property="og:url" content="${site.url}${opts.path}">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/fonts/bricolage-grotesque.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/hanken-grotesk.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/style.css">
<script src="/js/boot.js"></script>
${opts.extraHead || ''}</head>`;

const header = (home) => `<a class="skip" href="#conteudo">Ir para o conteúdo</a>
<header class="site-header">
  <div class="wrap site-header__in">
    <a class="brand" href="${home ? '#inicio' : '/'}" aria-label="${esc(site.name)}, ${home ? 'início' : 'voltar ao início'}">
      ${tooth('brand__tooth')}
      <span class="brand__text"><span class="brand__name">${esc(site.name)}</span><span class="brand__role">${esc(site.role)}</span></span>
    </a>
    ${home ? `<button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu">Menu</button>
    <nav class="nav" id="menu" aria-label="Principal">
      <ul>
        <li><a href="#tratamentos">Tratamentos</a></li>
        <li><a href="#primeira-consulta">Primeira consulta</a></li>
        <li><a href="#dentista">A dentista</a></li>
        <li><a href="#horarios">Horários</a></li>
        <li class="nav__cta"><a class="btn btn--sm" href="${waLink()}" data-cta="menu" target="_blank" rel="noopener">Agendar consulta</a></li>
      </ul>
    </nav>` : ''}
  </div>
</header>`;

const picture = (name, widths, sizes, alt, w, h, attrs = '') => {
  const set = (ext) => widths.map((x) => `/img/${name}-${x}.${ext} ${x}w`).join(', ');
  const largest = widths[widths.length - 1];
  return `<picture>
          <source type="image/avif" srcset="${set('avif')}" sizes="${sizes}">
          <source type="image/webp" srcset="${set('webp')}" sizes="${sizes}">
          <img src="/img/${name}-${largest}.jpg" srcset="${set('jpg')}" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}" ${attrs}>
        </picture>`;
};

const statementWords = firstVisit.split(' ').map((w) => `<span class="w">${esc(w)}</span>`).join(' ');

const treatmentItems = items
  .map((t) => `<div class="tx__item">
          <h3 class="tx__head"><span class="tx__name">${esc(t.title)}</span></h3>
          <div class="tx__panel" id="tx-${t.id}">
            <div class="frame tx__card">
              <p class="tx__lead">${esc(t.text)}</p>
              <dl class="tx__dl">
                <div><dt>Para quem</dt><dd>${esc(t.who)}</dd></div>
                <div><dt>Como é</dt><dd>${esc(t.how)}</dd></div>
                <div><dt>Depois</dt><dd>${esc(t.after)}</dd></div>
              </dl>
              <a class="link" href="#agendar" data-pick="${esc(t.subject)}">Escolher este assunto no agendamento</a>
            </div>
          </div>
        </div>`)
  .join('\n        ');

const creditoCro = site.cro ? ` · ${esc(site.cro)}` : '';

const fichaRows = [
  site.cro && ['Registro', site.cro],
  doctor.formacao && ['Formação', doctor.formacao],
  doctor.especializacoes.length && ['Especializações', doctor.especializacoes.join('; ')],
  doctor.cursos.length && ['Cursos', doctor.cursos.join('; ')],
  doctor.desde && ['Atende desde', String(doctor.desde)],
].filter(Boolean);
const ficha = fichaRows.length
  ? `<dl class="ficha">\n          ${fichaRows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('\n          ')}\n        </dl>`
  : '';
const historia = doctor.historia ? `<p class="about__story">${esc(doctor.historia)}</p>` : '';
const approach = doctor.approach
  .map((x) => `<li><h4>${esc(x.title)}</h4><p>${esc(hof ? x.text : x.textNoHof || x.text)}</p></li>`)
  .join('\n          ');

const stepItems = steps
  .map((x) => `<li class="path__step"><span class="path__dot" aria-hidden="true"></span><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></li>`)
  .join('\n          ');

const faqItems = faq
  .map((x, i) => `<details class="qa" name="faq"${i === 0 ? ' open' : ''}>
          <summary><h3>${esc(x.q)}</h3><span class="qa__icon" aria-hidden="true"></span></summary>
          <p>${esc(x.a)}</p>
        </details>`)
  .join('\n        ');
const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
};

const footer = `<footer class="site-footer">
  <div class="wrap">
    <p class="foot__id"><strong>${esc(site.name)}</strong> · ${esc(site.role)}${creditoCro}</p>
    <p class="foot__addr">${esc(a.street)}, ${esc(a.complement)}, ${esc(a.district)}, ${esc(a.city)}, ${esc(a.uf)} · <a href="tel:${site.phoneTel}">${esc(site.phone)}</a></p>
    <ul class="foot__links">
      <li><a href="${site.instagram}" target="_blank" rel="noopener">Instagram</a></li>
      <li><a href="${site.facebook}" target="_blank" rel="noopener">Facebook</a></li>
      ${site.email ? `<li><a href="mailto:${esc(site.email)}">${esc(site.email)}</a></li>` : ''}
      <li><a href="/privacidade/">Privacidade</a></li>
    </ul>
    <p class="foot__legal">O conteúdo deste site tem caráter informativo e não substitui a avaliação de um cirurgião-dentista. Resultados variam de pessoa para pessoa.</p>
    <p class="foot__legal">Foto do consultório: Google. Retrato: Linktree da Dra.</p>
  </div>
</footer>`;

const actionBar = `<div class="action-bar" data-action-bar hidden>
  <a class="btn" href="${waLink()}" data-cta="bar" target="_blank" rel="noopener">Agendar consulta</a>
</div>`;

const home = `${head({
  title,
  description,
  path: '/',
  extraHead: `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>\n<script type="application/ld+json">${JSON.stringify(faqLd)}</script>\n`,
})}
<body>
${sprite}
${header(true)}
<main id="conteudo" data-page-role="conversao">

  <section class="hero" id="inicio" aria-labelledby="h1">
    <div class="wrap hero__grid">
      <div class="hero__copy">
        <h1 class="h1" id="h1"><span class="line"><span>Dentista na Vila Albertina,</span></span> <span class="line"><span>Zona Norte de São Paulo</span></span></h1>
        <p class="hero__sub" data-enter data-i="1">${hof ? 'Odontologia geral, aparelho invisível e harmonização facial' : 'Odontologia geral e aparelho invisível'} com a Dra. Amanda Bertolino. Atendimento de segunda a sábado; o agendamento é pelo WhatsApp.</p>
        <div class="hero__actions" data-enter data-i="2">
          <a class="btn" href="${waLink()}" data-cta="primary" target="_blank" rel="noopener">Agendar consulta</a>
          <a class="link" href="#horarios">Ver horários</a>
        </div>
      </div>
      <div class="wall">
        <figure class="frame frame--mat wall__photo" data-settle>
          ${picture('consultorio', [560, 770], '(min-width: 960px) 520px, calc(100vw - 72px)', 'Sala de atendimento do consultório, com cadeira lilás, bancada branca e quadros na parede.', 770, 603, 'fetchpriority="high" decoding="async"')}
        </figure>
        <div class="frame frame--framboesa wall__today" data-settle data-today>
          <p class="today__day" data-today-day>Atendimento</p>
          <p class="today__hours" data-today-hours>Segunda a sábado</p>
          <p class="today__chip" data-today-chip hidden><span class="dot" aria-hidden="true"></span><span data-today-chip-text></span></p>
        </div>
        <div class="frame frame--lilac wall__tooth" data-settle aria-hidden="true">${tooth()}</div>
      </div>
    </div>
  </section>

  <section class="section" id="tratamentos" aria-labelledby="tratamentos-h">
    <div class="wrap">
      <header class="section__head">
        <h2 id="tratamentos-h">Tratamentos</h2>
        <p>${countWord} frentes de atendimento no consultório da Vila Albertina. Escolha uma para ver para quem é e como funciona.</p>
      </header>
      <div class="tx" data-tx>
        ${treatmentItems}
      </div>
    </div>
  </section>

  <section class="band band--framboesa" id="primeira-consulta" aria-labelledby="pc-h">
    <div class="wrap">
      <h2 id="pc-h">Primeira consulta</h2>
      <p class="statement" data-reveal>${statementWords}</p>
      <div class="path" data-path>
        <span class="path__rail" aria-hidden="true"><span class="path__fill"></span>${tooth('path__tooth')}</span>
        <ol>
          ${stepItems}
        </ol>
      </div>
    </div>
  </section>

  <section class="band band--lilac" id="dentista" aria-labelledby="dentista-h">
    <div class="wrap">
      <div class="about">
        <div class="about__text">
          <h2 id="dentista-h">${esc(site.name)}</h2>
          <p class="about__lead">${esc(hof ? doctor.lead : doctor.leadNoHof)}</p>
          ${historia}
          ${ficha}
        </div>
        <figure class="frame frame--mat about__photo">
          ${picture('retrato', [200], '200px', `Retrato da ${site.name}, de jaleco rosa, sorrindo.`, 200, 200, 'loading="lazy" decoding="async"')}
        </figure>
      </div>
      <div class="decide">
        <h3 class="decide__title">Como a Dra. decide o tratamento</h3>
        <ul class="approach">
          ${approach}
        </ul>
        <a class="link" href="${mapsLink}" target="_blank" rel="noopener">Ver as ${site.rating.count} avaliações no Google, nota ${site.rating.score}</a>
      </div>
    </div>
  </section>

  <section class="section" id="perguntas" aria-labelledby="perguntas-h">
    <div class="wrap faq">
      <header class="faq__head">
        <h2 id="perguntas-h">Perguntas frequentes</h2>
        <p>Dúvidas comuns sobre aparelho, clareamento e agendamento.</p>
      </header>
      <div class="faq__list">
        ${faqItems}
      </div>
    </div>
  </section>

  <section class="section" id="horarios" aria-labelledby="horarios-h">
    <div class="wrap visit">
      <h2 id="horarios-h" class="visit__title">Horários e como chegar</h2>
      <div class="hours">
        <p class="hours__status" data-status aria-live="polite">Atendimento de segunda a sábado.</p>
        <table>
          <caption class="sr-only">Horários de atendimento por dia da semana</caption>
          <tbody>
            ${hoursRows}
          </tbody>
        </table>
        <div class="place">
          <h3>Endereço</h3>
          <address>
            <a href="${mapsLink}" target="_blank" rel="noopener">${esc(a.street)}, ${esc(a.complement)}<br>${esc(a.district)} · ${esc(a.city)}, ${esc(a.uf)} · <span class="nowrap">${esc(a.zip)}</span></a>
          </address>
          <p><a href="tel:${site.phoneTel}">${esc(site.phone)}</a></p>
          <a class="link" href="${mapsRoute}" target="_blank" rel="noopener">Traçar rota</a>
        </div>
      </div>
      <div class="frame frame--mat map">
        <iframe src="${mapsEmbed}" title="Mapa do Google com o consultório da ${esc(site.name)}, ${esc(a.street)}, ${esc(a.district)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
      </div>
      <div class="frame builder" id="agendar">
        <h3>Agendar consulta</h3>
        <form class="builder__form js-only" novalidate autocomplete="on">
          <div class="field">
            <label for="f-nome">Seu nome</label>
            <input id="f-nome" name="nome" type="text" autocomplete="given-name" required maxlength="60" aria-describedby="f-nome-err">
            <p class="field__err" id="f-nome-err" role="alert"></p>
          </div>
          <div class="field">
            <label for="f-assunto">Assunto</label>
            <select id="f-assunto" name="assunto">
              ${subjectList.map((s) => `<option value="${esc(s.value)}">${esc(s.label)}</option>`).join('\n              ')}
            </select>
          </div>
          <div class="field">
            <label for="f-dia">Melhor dia</label>
            <select id="f-dia" name="dia">
              ${preferredDays.map((d) => `<option value="${esc(d.value)}">${esc(d.label)}</option>`).join('\n              ')}
            </select>
          </div>
          <div class="builder__preview">
            <p class="builder__label" id="f-prev-l">Mensagem que será enviada</p>
            <output class="builder__out" for="f-nome f-assunto f-dia" aria-live="polite" aria-labelledby="f-prev-l"></output>
          </div>
          <button class="btn" type="submit" data-cta="primary">Agendar consulta</button>
          <p class="builder__note" data-builder-note aria-live="polite"></p>
          <p class="builder__priv">O site não guarda nada do que você digita. Ele só abre o WhatsApp com a mensagem pronta.</p>
        </form>
        <div class="no-js-only">
          <p>Para marcar, chame a Dra. no WhatsApp.</p>
          <a class="btn" href="${waLink()}" data-cta="primary" target="_blank" rel="noopener">Agendar consulta</a>
        </div>
      </div>
    </div>
  </section>

</main>
${footer}
${actionBar}
<script type="application/json" id="hours-data">${hoursJson}</script>
<script type="application/json" id="builder-data">${JSON.stringify({ whatsapp: site.whatsapp, fallback: waDefault })}</script>
<script src="/js/main.js" defer></script>
</body>
</html>
`;

const privacy = `${head({
  title: `Privacidade | ${site.name}`,
  description: 'Como este site trata dados: sem cookies, sem rastreadores e sem formulário que guarde informações.',
  path: '/privacidade/',
  extraHead: '<meta name="robots" content="noindex">\n',
})}
<body>
${sprite}
${header(false)}
<main id="conteudo" data-page-role="legal" class="legal">
  <div class="wrap legal__in">
    <h1 class="h1 h1--small">Privacidade</h1>
    <p>Este site é o cartão de visitas do consultório da ${esc(site.name)}. Ele foi feito para coletar o mínimo possível de dados.</p>
    <h2>O que o site não faz</h2>
    <p>Não usa cookies, não instala rastreadores e não tem análise de audiência de terceiros. As fontes de letra são servidas pelo próprio site.</p>
    <h2>Mensagem pelo WhatsApp</h2>
    <p>O campo de nome e as opções de assunto e dia só montam o texto de uma mensagem no seu navegador. Nada é enviado ou guardado pelo site: quando você clica em Agendar consulta, o WhatsApp abre com a mensagem pronta e o envio fica por sua conta. Depois disso, valem os termos e a política de privacidade do WhatsApp.</p>
    <h2>Mapa</h2>
    <p>O mapa da página inicial é do Google Maps. Ao carregá-lo, o Google pode coletar dados de navegação conforme a política de privacidade dele.</p>
    <h2>Dúvidas e pedidos sobre seus dados (LGPD)</h2>
    <p>Se você conversou com o consultório pelo WhatsApp e quer saber, corrigir ou apagar o que ficou registrado, escreva para <a href="${waLink('Olá! Tenho uma dúvida sobre meus dados pessoais (LGPD).')}" target="_blank" rel="noopener">${esc(site.phone)}</a>.</p>
    <p><a class="link" href="/">Voltar ao início</a></p>
  </div>
</main>
<footer class="site-footer">
  <div class="wrap">
    <p class="foot__id"><strong>${esc(site.name)}</strong> · ${esc(site.role)}${creditoCro}</p>
  </div>
</footer>
</body>
</html>
`;

const notFound = `${head({ title: `Página não encontrada | ${site.name}`, description: 'Página não encontrada.', path: '/404.html', extraHead: '<meta name="robots" content="noindex">\n' })}
<body>
${sprite}
${header(false)}
<main id="conteudo" data-page-role="legal" class="legal">
  <div class="wrap legal__in">
    <h1 class="h1 h1--small">Página não encontrada</h1>
    <p>O endereço que você abriu não existe neste site.</p>
    <p><a class="link" href="/">Voltar ao início</a></p>
  </div>
</main>
</body>
</html>
`;

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist/privacidade', { recursive: true });
cpSync('src/public', 'dist', { recursive: true });
cpSync('src/css', 'dist/css', { recursive: true });
cpSync('src/js', 'dist/js', { recursive: true });
writeFileSync('dist/index.html', home);
writeFileSync('dist/privacidade/index.html', privacy);
writeFileSync('dist/404.html', notFound);
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`);
writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${site.url}/</loc></url>\n</urlset>\n`
);
console.log(`build ok · ${site.url} · harmonização ${hof ? 'visível' : 'oculta'}`);
