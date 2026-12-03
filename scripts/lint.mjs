// Lint de conteúdo sobre dist/: sinais de texto de IA, limites de SEO e mapa de repetição.
import { readFileSync } from 'node:fs';

const html = readFileSync('dist/index.html', 'utf8');
const meta = (re) => (html.match(re) || [])[1] || '';
const title = meta(/<title>(.*?)<\/title>/);
const description = meta(/<meta name="description" content="(.*?)"/);
const body = html.split('<body>')[1].replace(/<script[\s\S]*?<\/script>/g, '').replace(/<svg[\s\S]*?<\/svg>/g, '');
const text = body.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const lower = text.toLowerCase();

const errors = [];
const warn = [];

const banned = [
  'elevar', 'potencializ', 'alavanc', 'soluç', 'excelên', 'inovador', 'experiência única', 'paixão',
  'jornada', 'ecossistema', 'no coração de', 'saiba mais', 'descubra', 'confira', 'clique aqui',
  'não é só', 'pronto para', ', garantindo', 'lorem', 'melhor dentista', 'garantid', 'promoç', 'desconto',
  'antes e depois', 'especialista', 'premium', 'transforme', 'transformar', 'de verdade', 'honest', 'autêntic',
  'com carinho', 'cuidado', 'sob medida', 'referência em', 'qualidade',
];
for (const w of banned) if (lower.includes(w)) errors.push(`palavra proibida: "${w}"`);
if (/\[[^\]]*\]/.test(text)) errors.push('colchetes no texto visível');
if (/confirmar|preencher|ilustrativ/i.test(text.replace(/Sobre esta proposta[\s\S]*$/, ''))) errors.push('marcador de pendência fora do bloco "Sobre esta proposta"');
const dashes = (text.match(/[—–]/g) || []).length;
const excl = (text.match(/!/g) || []).length;
if (dashes > 0) warn.push(`travessões: ${dashes}`);
if (excl > 0) errors.push(`exclamações: ${excl}`);

if (title.length > 60) errors.push(`title com ${title.length} caracteres (máx. 60)`);
if (description.length > 155) errors.push(`description com ${description.length} caracteres (máx. 155)`);
if (description.length < 80) errors.push('description curta');

const visible = text.replace(/Sobre esta proposta[\s\S]*$/, '');
const count = (re) => (visible.match(re) || []).length;
const rules = [
  ['nota 5,0 aparece uma vez', count(/5,0/g), 1],
  ['"Agendar consulta" tem uma redação (sem variações)', count(/Agendar (a )?consulta/gi) >= 3 ? 1 : 0, 1],
  ['CEP aparece uma vez (seção de horários; o rodapé não repete)', count(/02340-000/g), 1],
];
for (const [name, got, want] of rules) if (got !== want) errors.push(`${name}: esperado ${want}, obtido ${got}`);

const h1 = (html.match(/<h1[\s>]/g) || []).length;
if (h1 !== 1) errors.push(`H1 na home: ${h1}`);
if ((html.match(/<img(?![^>]*\balt=)/g) || []).length) errors.push('imagem sem alt');

const words = text.replace(/Sobre esta proposta[\s\S]*$/, '').split(' ').length;
console.log(`palavras visíveis na home: ${words}`);
warn.forEach((w) => console.log('aviso:', w));
if (errors.length) { errors.forEach((e) => console.error('erro:', e)); process.exit(1); }
console.log('lint ok');
