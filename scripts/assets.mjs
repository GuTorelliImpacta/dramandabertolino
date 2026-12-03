// Gera imagens otimizadas e copia as fontes para src/public. Rode: npm run assets
import sharp from 'sharp';
import { copyFileSync, mkdirSync } from 'node:fs';

const out = 'src/public';
mkdirSync(`${out}/img`, { recursive: true });
mkdirSync(`${out}/fonts`, { recursive: true });

copyFileSync(
  'node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2',
  `${out}/fonts/bricolage-grotesque.woff2`
);
copyFileSync(
  'node_modules/@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2',
  `${out}/fonts/hanken-grotesk.woff2`
);

// Foto do consultório (miniatura do Google, 770 px): 560 e 770 em AVIF, WebP e JPEG.
const consultorio = 'docs/prd/assets/consultorio-google.jpg';
for (const w of [560, 770]) {
  const base = sharp(consultorio).resize({ width: w });
  await base.clone().avif({ quality: 55, effort: 6 }).toFile(`${out}/img/consultorio-${w}.avif`);
  await base.clone().webp({ quality: 80 }).toFile(`${out}/img/consultorio-${w}.webp`);
  await base.clone().jpeg({ quality: 82, mozjpeg: true }).toFile(`${out}/img/consultorio-${w}.jpg`);
}

// Retrato (200 px, vindo do Linktree): exibido em até 200 px.
const retrato = 'docs/prd/assets/retrato-linktree.jpg';
await sharp(retrato).avif({ quality: 60 }).toFile(`${out}/img/retrato-200.avif`);
await sharp(retrato).webp({ quality: 85 }).toFile(`${out}/img/retrato-200.webp`);
await sharp(retrato).jpeg({ quality: 88, mozjpeg: true }).toFile(`${out}/img/retrato-200.jpg`);

// Ícones a partir do SVG do dente.
await sharp('src/public/favicon.svg', { density: 384 }).resize(180, 180).png().toFile(`${out}/apple-touch-icon.png`);
await sharp('src/public/favicon.svg', { density: 384 }).resize(512, 512).png().toFile(`${out}/icon-512.png`);
console.log('assets ok');
