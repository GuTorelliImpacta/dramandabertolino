// Conteúdo e dados do site. É a única fonte de fatos: o HTML, o JSON-LD e o status
// "aberto agora" leem daqui. Texto conforme docs/prd/dra-amanda-bertolino.md.

export const site = {
  name: 'Dra. Amanda Bertolino',
  legalName: 'Dra. Amanda Bertolino - Odontologia e Harmonização Facial', // nome na ficha do Google
  role: 'Cirurgiã-dentista',
  // URL pública; troque pelo domínio próprio quando existir (ou use a variável SITE_URL no build).
  url: (process.env.SITE_URL || 'https://dramandabertolino.vercel.app').replace(/\/$/, ''),
  whatsapp: '5511986357594',
  phone: '(11) 98635-7594',
  phoneTel: '+5511986357594',
  address: {
    street: 'R. Maria Amália Lopes Azevedo, 250',
    complement: 'sala 03',
    district: 'Vila Albertina',
    city: 'São Paulo',
    uf: 'SP',
    zip: '02340-000',
  },
  instagram: 'https://instagram.com/dramandabertolino',
  facebook: 'https://facebook.com/draamandabertolino/',
  // Preencher quando a Dra. confirmar. Com null, o item não aparece na página.
  cro: null, // ex.: 'CRO-SP 00000'
  email: null, // o Linktree dela publica um e-mail; só entra depois de confirmado
  // Harmonização facial: situação jurídica em disputa (TRF1, ago/2026). false remove o tratamento,
  // a opção do formulário e as menções de texto/metadados.
  showHof: true,
  rating: { score: '5,0', count: 14 },
};

export const addressLine = `${site.address.street}, ${site.address.complement} · ${site.address.district} · ${site.address.city}, ${site.address.uf} · ${site.address.zip}`;
export const mapsQuery = `${site.address.street}, ${site.address.city}, ${site.address.uf}, ${site.address.zip}`;
export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(mapsQuery)}&output=embed`;
export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Dra. Amanda Bertolino ${mapsQuery}`)}`;
export const mapsRoute = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapsQuery)}`;

export const waDefault = 'Olá, Dra. Amanda! Quero agendar uma consulta.';
export const waLink = (text = waDefault) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

// d = dia da semana do JavaScript (0 = domingo). Fonte: lista de horários da ficha do Google (2026-12-03).
export const hours = [
  { d: 1, label: 'Segunda-feira', open: '13:00', close: '17:00' },
  { d: 2, label: 'Terça-feira', open: '13:00', close: '18:00' },
  { d: 3, label: 'Quarta-feira', open: '13:00', close: '18:00' },
  { d: 4, label: 'Quinta-feira', open: '13:00', close: '18:00' },
  { d: 5, label: 'Sexta-feira', open: '13:00', close: '18:30' },
  { d: 6, label: 'Sábado', open: '10:00', close: '14:30' },
  { d: 0, label: 'Domingo', open: null, close: null },
];

export const fmtTime = (t) => {
  const [h, m] = t.split(':');
  return m === '00' ? `${Number(h)}h` : `${Number(h)}h${m}`;
};

export const treatments = [
  {
    id: 'consulta',
    title: 'Consulta e limpeza',
    text: 'Avaliação da boca inteira, limpeza e orientação de higiene. É por aqui que o plano de tratamento começa.',
  },
  {
    id: 'restauracoes',
    title: 'Restaurações',
    text: 'Tratamento de cárie e de dentes quebrados ou desgastados, com restauração na cor do dente.',
  },
  {
    id: 'clareamento',
    title: 'Clareamento dental',
    text: 'Clareia os dentes depois de avaliar as gengivas e o estado de cada dente. A técnica é escolhida na consulta.',
  },
  {
    id: 'aparelho',
    title: 'Aparelho invisível',
    text: 'Alinhadores transparentes para alinhar os dentes, com a SouSmile. O plano sai depois da avaliação e do escaneamento dos dentes.',
  },
  {
    id: 'harmonizacao',
    title: 'Harmonização facial',
    text: 'Procedimentos estéticos do rosto, indicados depois de uma avaliação da face e dos dentes. Sem avaliação, não há procedimento.',
    hof: true,
  },
];

export const firstVisit =
  'Você conta o que incomoda. A Dra. examina, explica o que encontrou e mostra as opções. O tratamento só começa depois que você entende e aceita o plano.';

export const subjects = [
  { value: 'consulta e limpeza', label: 'Consulta e limpeza' },
  { value: 'restaurações', label: 'Restaurações' },
  { value: 'clareamento dental', label: 'Clareamento dental' },
  { value: 'aparelho invisível', label: 'Aparelho invisível' },
  { value: 'harmonização facial', label: 'Harmonização facial', hof: true },
  { value: 'outro assunto', label: 'Outro assunto' },
];

export const preferredDays = [
  { value: 'qualquer dia', label: 'Qualquer dia' },
  ...hours.filter((h) => h.open).map((h) => ({ value: h.label.toLowerCase(), label: h.label })),
];
