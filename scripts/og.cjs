// Gera src/public/img/og.jpg (1200x630) a partir de uma composição HTML. Uso: node scripts/og.cjs
const { chromium } = require('playwright');
const path = require('node:path');
const fs = require('node:fs');
const os = require('node:os');
const root = path.resolve(__dirname, '..');
const html = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:B;src:url(file://${root}/src/public/fonts/bricolage-grotesque.woff2);font-weight:200 800}
@font-face{font-family:H;src:url(file://${root}/src/public/fonts/hanken-grotesk.woff2);font-weight:100 900}
*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;background:#f5f5f2;font-family:H;color:#2b2428;display:flex;align-items:center;padding:0 80px;gap:64px;position:relative;overflow:hidden}
.t{flex:1}.b{display:flex;align-items:center;gap:14px;margin-bottom:44px;color:#a7385d}.b span{font:500 30px B;color:#2b2428;letter-spacing:-.015em}
svg{width:46px;height:46px}h1{font:500 70px/1.04 B;letter-spacing:-.03em}p{margin-top:28px;font-size:30px;color:#5a4f55;line-height:1.35}
.f{position:relative;width:440px;background:#fff;border:2px solid #2b2428;padding:16px}.f img{display:block;width:100%;box-shadow:0 0 0 1px rgba(43,36,40,.22)}
.f:before{content:"";position:absolute;left:50%;top:-34px;width:12px;height:34px;transform:translateX(-50%);background:radial-gradient(circle at 50% 6px,#2b2428 5px,transparent 5.5px),linear-gradient(#2b2428,#2b2428) 50% 12px/2px 22px no-repeat}
.m{position:absolute;right:80px;bottom:56px;background:#a7385d;color:#fff;font:500 30px B;padding:16px 26px;border:2px solid #8a2c4b}
</style><body><div class="t"><div class="b"><svg viewBox="0 0 64 64"><path d="M21 14.5c-5.2 0-7.8 4.2-7.2 9 .6 4.8 2.6 7.8 3 13 .4 5.6.6 11.2 3.8 12.6 2.6 1.1 3.6-4.2 4.6-8.8.6-2.8 2-4.4 3.8-4.4s3.2 1.6 3.8 4.4c1 4.6 2 9.9 4.6 8.8 3.2-1.4 3.4-7 3.8-12.6.4-5.2 2.4-8.2 3-13 .6-4.8-2-9-7.2-9-4 0-5.6 2.4-8 2.4s-4-2.4-8-2.4z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/></svg><span>Dra. Amanda Bertolino</span></div>
<h1>Dentista na Vila Albertina</h1><p>Zona Norte de São Paulo<br>Atendimento de segunda a sábado</p></div>
<div class="f"><img src="file://${root}/src/public/img/consultorio-770.jpg"></div></body>`;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  const tmp = path.join(os.tmpdir(), 'og-dra-amanda.html');
  fs.writeFileSync(tmp, html);
  await p.goto('file://' + tmp, { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(400);
  await p.screenshot({ path: path.join(root, 'src/public/img/og.jpg'), type: 'jpeg', quality: 88 });
  await b.close();
  console.log('og ok');
})();
