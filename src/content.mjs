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

// Texto provisório, a validar com a Dra. `who`, `how` e `after` alimentam o painel de cada tratamento.
export const treatments = [
  {
    id: 'consulta',
    title: 'Consulta e limpeza',
    subject: 'consulta e limpeza',
    text: 'Avaliação da boca inteira, limpeza e orientação de higiene. É por aqui que o plano de tratamento começa.',
    who: 'Quem não vai ao dentista há algum tempo, sente um incômodo ou quer começar um plano de tratamento.',
    how: 'Exame da boca inteira, limpeza e orientação de higiene.',
    after: 'A Dra. explica o que encontrou e propõe os próximos passos.',
  },
  {
    id: 'restauracoes',
    title: 'Restaurações',
    subject: 'restaurações',
    text: 'Tratamento de cárie e de dentes quebrados ou desgastados, com restauração na cor do dente.',
    who: 'Quem tem cárie ou um dente quebrado, lascado ou desgastado.',
    how: 'A parte afetada é removida e o dente é restaurado na cor dele.',
    after: 'A Dra. orienta como manter o dente restaurado.',
  },
  {
    id: 'clareamento',
    title: 'Clareamento dental',
    subject: 'clareamento dental',
    text: 'Clareia os dentes depois de avaliar as gengivas e o estado de cada dente. A técnica é escolhida na consulta.',
    who: 'Quem quer dentes mais claros e não tem cárie nem inflamação na gengiva.',
    how: 'Avaliação das gengivas e do estado de cada dente; a técnica é escolhida na consulta.',
    after: 'Pode haver sensibilidade passageira; a Dra. explica como lidar com ela.',
  },
  {
    id: 'aparelho',
    title: 'Aparelho invisível',
    subject: 'aparelho invisível',
    text: 'Alinhadores transparentes para alinhar os dentes, com a SouSmile. O plano sai depois da avaliação e do escaneamento dos dentes.',
    who: 'Quem quer alinhar os dentes com alinhadores transparentes, quando o caso permite.',
    how: 'Avaliação, escaneamento dos dentes e plano com a SouSmile. Os alinhadores são trocados em sequência.',
    after: 'Retornos periódicos para ajuste e, no fim, a contenção para manter os dentes no lugar.',
  },
  {
    id: 'harmonizacao',
    title: 'Harmonização facial',
    subject: 'harmonização facial',
    text: 'Procedimentos estéticos do rosto, indicados depois de uma avaliação da face e dos dentes. Sem avaliação, não há procedimento.',
    who: 'Quem busca ajustes estéticos no rosto.',
    how: 'Avaliação da face e dos dentes antes de qualquer procedimento.',
    after: 'A indicação e o acompanhamento ficam com a Dra.',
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

// Seção "A dentista". Só entra na página o que tiver valor: os campos null/[] ficam ocultos.
// Preencha com os dados que a Dra. confirmar (ver docs/perguntas-para-a-dra.md). Nada aqui pode ser inventado.
export const doctor = {
  lead: 'Cirurgiã-dentista com atendimento em odontologia geral, aparelho invisível e harmonização facial no mesmo consultório.',
  leadNoHof: 'Cirurgiã-dentista com atendimento em odontologia geral e aparelho invisível no mesmo consultório.',
  formacao: null, // ex.: 'Odontologia, Universidade X (ano)'
  especializacoes: [], // ex.: ['Ortodontia, Instituição Y']
  cursos: [], // ex.: ['Alinhadores transparentes, SouSmile']
  desde: null, // ex.: 2019 (ano em que começou a atender)
  historia: null, // texto curto nas palavras dela: por que escolheu a odontologia, o que prioriza
  // Como ela decide o tratamento. Texto provisório, a validar com a Dra.
  approach: [
    {
      title: 'Dentes e rosto na mesma avaliação',
      text: 'Clareamento, aparelho e harmonização partem do mesmo exame, para o plano considerar o sorriso inteiro.',
      textNoHof: 'Clareamento e aparelho partem do mesmo exame, para o plano considerar o sorriso inteiro.',
    },
    {
      title: 'Alinhador só quando o caso permite',
      text: 'Nem todo caso se resolve com aparelho invisível. Quando não resolve, a Dra. explica o motivo e apresenta as alternativas.',
    },
    {
      title: 'Saúde antes da estética',
      text: 'Cáries e inflamação na gengiva entram no plano antes do clareamento ou de qualquer procedimento estético.',
    },
  ],
};

// Passo a passo da primeira consulta. Texto provisório, a validar com a Dra.
export const steps = [
  { title: 'Mensagem', text: 'Você escolhe o assunto e o melhor dia, e o WhatsApp abre com a mensagem pronta.' },
  { title: 'Exame', text: 'Avaliação clínica da boca e, quando indicado, escaneamento dos dentes.' },
  { title: 'Plano', text: 'A duração depende do caso e só é definida depois do exame. Etapas e retornos são explicados antes de começar.' },
  { title: 'Acompanhamento', text: 'Aparelho e outros tratamentos pedem consultas periódicas para ajuste e para ver a evolução.' },
];

// Perguntas frequentes (respostas visíveis). Texto provisório, a validar com a Dra.
export const faq = [
  {
    q: 'O aparelho invisível serve para qualquer caso?',
    a: 'Não. A indicação depende da movimentação que os dentes precisam e é definida na avaliação. Quando o alinhador não resolve, a Dra. apresenta outras opções.',
  },
  {
    q: 'Quanto tempo dura o tratamento com alinhadores?',
    a: 'Depende do caso e da rotina de uso. A duração só é definida depois do exame e do escaneamento dos dentes.',
  },
  {
    q: 'O que é a contenção?',
    a: 'É a fase final, com um aparelho que mantém os dentes na posição nova. Sem ela, os dentes podem voltar a se mover.',
  },
  {
    q: 'O clareamento causa sensibilidade?',
    a: 'Pode causar sensibilidade passageira. Por isso o exame vem antes: a Dra. avalia dentes e gengivas e escolhe a técnica.',
  },
  {
    q: 'Como marco uma consulta?',
    a: 'Pelo WhatsApp, escolhendo o assunto e o melhor dia. O consultório atende de segunda a sábado.',
  },
];
