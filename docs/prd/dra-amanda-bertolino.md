# PRD: site institucional da Dra. Amanda Bertolino

Data: 2026-12-03 · Tipo de negócio (tasteskill): **serviço** (clínica odontológica) · Modo (impeccable): **Persuadir** · Ponto de partida: **site novo** (não há site anterior; a presença atual é Google Maps + Linktree + Instagram).

## 1. Resumo
Site institucional de uma página (Home) mais uma página legal (Privacidade), para o consultório da Dra. Amanda Bertolino, cirurgiã-dentista na Vila Albertina, Zona Norte de São Paulo. Responsivo, estático, rápido em 4G.

- **Conversão principal:** "Agendar consulta" (WhatsApp, mensagem pré-preenchida).
- **Secundárias:** ver horários e endereço; traçar rota; Instagram.
- **Quem chega:** pessoas do bairro e arredores que acham a clínica pelo Google Maps ou pelo Instagram e querem saber três coisas antes de chamar: o que ela trata, quando atende e onde fica.
- **Suposições declaradas:** a lista de tratamentos, o passo a passo da primeira consulta e o texto da seção "A dentista" são **provisórios** (a Dra. não enviou lista de serviços nem história). Estão marcados na seção 7 e saem/entram conforme ela validar. Nenhum preço, convênio, número ou depoimento foi inventado.

## 2. Fatos confirmados (com fonte)
| Fato | Valor | Fonte |
|---|---|---|
| Nome no Google | Dra. Amanda Bertolino - Odontologia e Harmonização Facial | print Google Maps (usuário), 2026-12-03 |
| Categoria | Dentista em São Paulo | print Google Maps |
| Nota | 5,0 com 14 avaliações (só nota; sem textos) | print Google Maps |
| Endereço | R. Maria Amália Lopes Azevedo, 250 - sala 03 - Vila Albertina, São Paulo - SP, 02340-000 | print Google Maps |
| Telefone / WhatsApp | (11) 98635-7594 · `5511986357594` | print Google Maps; Linktree (`api.whatsapp.com/send?phone=5511986357594`) |
| Horários | seg 13:00–17:00 · ter 13:00–18:00 · qua 13:00–18:00 · qui 13:00–18:00 · sex 13:00–18:30 · sáb 10:00–14:30 · dom fechado | print Google Maps (lista expandida) |
| Bio | "Odontologia Especializada" | Linktree (`linktr.ee/DraAmandaBertolino`, lido em 2026-12-03) |
| Links dela | WhatsApp (`wa.me/message/WHATDS3R7IJZC1`), Instagram `@dramandabertolino`, Facebook `/draamandabertolino`, e-mail público no Linktree, "Aparelho Invisível - SouSmile" (agenda SouSmile), endereço (busca no Google) | Linktree |
| Espaço | consultório branco, cadeira em lilás com encosto framboesa, bancada escura, parede com quadros coloridos, autoclave visível; sofá com almofada de lettering e pelúcia de dente | fotos do Google (print do usuário) |
| Região | Zona Norte, subprefeitura Jaçanã/Tremembé; divisa com Tremembé, Mandaqui e Horto Florestal; metrô mais próximo Tucuruvi e Jardim São Paulo-Ayrton Senna (Linha 1-Azul) | ZAP Imóveis, guia de bairros (consultado em 2026-12-03); validar |

Não lido: **Instagram** (a página exige login; não contornei). O nome de usuário e o link vieram do Linktree.

## 3. `[CONFIRMAR]` e regras de integridade
**Pendências que só a Dra. resolve (ordem de importância):**
1. **Número do CRO-SP.** Publicidade odontológica exige nome e inscrição do profissional (Resolução CFO 196/2019; conferir o texto vigente). O rodapé tem o campo pronto, oculto até o número ser preenchido em `site.config`.
2. **Harmonização facial: risco jurídico em andamento.** Em agosto de 2026 a 8ª Turma do TRF1 reconheceu a ilegalidade da Resolução CFO 198/2019, que criou a especialidade; o CFO contesta e há dúvida se a decisão já produz efeitos (fontes na seção 15). O site mantém o tratamento porque o Google dela já o anuncia, em texto conservador e sem a palavra "especialista". Há uma chave `SHOW_HOF` para tirar o bloco em um commit. **Validar com o CRO-SP antes de publicar.**
3. **Lista real de tratamentos** e a ordem de importância para ela.
4. **Parceria com a SouSmile** (aparelho invisível): vem do Linktree; confirmar se pode citar o nome.
5. Convênios, formas de pagamento, duração da primeira consulta, estacionamento: sem resposta, **por isso não há FAQ** (seção 9).
6. Se o telefone (11) 98635-7594 é o mesmo do WhatsApp (o Google e o Linktree usam o mesmo número).
7. E-mail do Linktree no rodapé: confirmar que quer publicá-lo.
8. Texto "com hora marcada" e o passo a passo da primeira consulta: provisórios.

**Regras de integridade:** sem depoimento, número, prêmio, preço, antes e depois, sorteio ou promoção (publicidade odontológica restringe todos; antes e depois só em autorretrato de pessoa física com termo do paciente, o que não cabe numa clínica). Sem logos de terceiros. Sem hotlink de imagem de rede social. Sem rosto de paciente. "Aberto agora" só com o horário confirmado acima.

## 4. Marca
- **Nome:** "Dra. Amanda Bertolino". Não há logo enviado. O site usa uma **marca tipográfica** (nome em Bricolage Grotesque) com um dente simples desenhado em SVG como símbolo, inspirado no quadrinho do dente na parede dela. Substituir quando o logo existir.
- **Paleta amostrada das fotos** (não de logo):
  | Papel | Hex | Origem |
  |---|---|---|
  | Parede | `#F5F5F2` (branco frio, mais claro que o `#CDCDCB` da foto, que sai escurecido) | parede do consultório |
  | Tinta | `#2B2428` (ameixa quase preta) | bancada `#625F61` escurecida |
  | Framboesa (ação, blocos grandes) | `#A7385D` | encosto da cadeira; rosa do jaleco no retrato (`#E02962`, mais vivo) |
  | Lilás (superfície) | `#C9B8CC` | assento da cadeira (`#B9A8BA`–`#CCBBC5`) |
  | Folha (status "aberto") | `#2D6A4F` (escurecido do `#96B38C` dos quadros) | quadro verde da parede |
  Contraste: texto branco em framboesa 6,2:1; framboesa em parede 5,8:1 (AA).
- **Personalidade:** acolhedora e clara, sem infantilizar. Clínica pequena, de uma profissional só, com sala de uma pessoa e cuidado nos detalhes (os quadros, o lettering, o dente de pelúcia).
- **Posicionamento:** dentista de bairro com atendimento do sábado e leque de tratamentos (geral, estética e aparelho invisível).
- **Fraquezas atuais:** Google sem textos de avaliação, fotos pequenas, sem site, Linktree sem lista de serviços, Instagram atrás de login para quem não tem conta.

## 5. Nicho, mercado e voz dos clientes
- **Concorrência local:** não houve pesquisa de campo (rede restrita, Google Maps indisponível). Registro honesto: o desafio no Maps da Zona Norte é ficha com poucas avaliações; o site precisa ser a página que responde "o que ela faz" e "quando abre", o que a ficha não responde.
- **Voz dos clientes:** só nota 5,0 (14). Sem textos; nenhum tema extraído. **Pedir à Dra. 5 a 10 avaliações em print** para a v2.
- **Nicho (odontologia estética de bairro):** buscas de intenção local ("dentista perto de mim", "dentista [bairro]", "clareamento dental [região]", "aparelho invisível [região]"). O que converte: horário visível, WhatsApp a um toque, profissional identificada, ambiente real.
- **Tendência a evitar:** vitrine de antes e depois e preços (proibidos para a clínica) e fotos de banco de pessoas sorrindo.

## 6. Público e jornada
- **Perfis:** (a) mulher de 25–50 anos do bairro procurando avaliação ou clareamento; (b) pessoa que viu o Instagram e quer ver endereço e horário; (c) pai ou mãe/pessoa que precisa tratar uma dor e quer saber se há horário hoje.
- **Objeções:** "é perto?", "atende no sábado?", "como é falar com ela?", "é só estética ou trata também?".
- **Origem:** Google Maps, Instagram, indicação.
- **KPIs:** cliques em "Agendar consulta" (por local: hero, seção, barra), envios do montador de WhatsApp, cliques em "Traçar rota". Sem analytics de terceiros na v1 (privacidade); a Vercel Web Analytics sem cookies é opcional e fica a cargo da Dra.

## 7. Estratégia de conteúdo
**Núcleo:** consultório de uma dentista na Vila Albertina que atende de segunda a sábado e trata do básico (avaliação, limpeza, restauração) ao estético (clareamento, aparelho invisível, harmonização facial).

**Hierarquia:** (1) o que trata; (2) como é a primeira consulta; (3) quem atende e onde; (4) quando e como agendar; (5) prova de apoio (nota 5,0, uma vez).

**Perguntas do cliente → seção:**
1. É dentista de quê, trata o que eu preciso? → Tratamentos
2. O que acontece na primeira consulta? → Primeira consulta
3. Quem vai me atender? → A dentista
4. Como é o consultório? → A dentista (foto)
5. Abre hoje? Que horas? → Horários (status ao vivo)
6. Onde fica e como chego? → Horários e como chegar (mapa)
7. Como marco? → montador de WhatsApp

**Ideia criativa central: "A parede do consultório".** O que a pessoa vê na foto do Google é uma parede branca com quadrinhos coloridos. O site é essa parede: fundo branco-frio, cada bloco de conteúdo é um **quadro** (moldura fina, passe-partout, um pequeno prego no topo) pendurado em posições variadas; os tratamentos são quadros de tamanhos diferentes, o horário de hoje é um quadro framboesa, a foto do consultório é um quadro com passe-partout largo. Aplicado à estrutura e à forma, nunca a trocadilhos nos títulos.

**Interações úteis** (dado real, funcionam sem JavaScript para a informação):
| Interação | Pergunta | Dado | Seção | Sem JS |
|---|---|---|---|---|
| Status "aberto agora" + grade semanal abrindo em hoje e marcando o próximo horário | dá para ir agora? | horários do Google (seção 2), fuso `America/Sao_Paulo` | hero (uma linha) e Horários (grade) | tabela completa dos 7 dias visível, sem status |
| Montador de mensagem do WhatsApp (nome, assunto, melhor dia) com prévia | como começo a conversa? | número `5511986357594`; assuntos = lista de tratamentos | Horários e como chegar | link direto `wa.me` com mensagem padrão |
Orçamento do tipo serviço local: 2 (limite 3). Não entrou galeria (há 1 foto), nem detalhe sob demanda (a Dra. não forneceu o conteúdo).

**Mapa de repetição:** horários e endereço: seção Horários (canônico) e rodapé (só endereço em uma linha e telefone); status "aberto agora" no hero é uma linha e não repete a tabela; nota 5,0: uma vez, em "A dentista"; CTA: plano da seção 9.

**Conteúdo provisório a trocar:** lista de tratamentos e suas descrições; passo a passo da primeira consulta; texto de "A dentista"; citação da SouSmile.

## 8. Identidade e direção de design
**Tipo:** serviço · **Mundo:** parede de quadros do consultório · **Layout:** modular.

**Trilho** (fora da lista): a página de dentista que o nicho sempre entrega (azul-clínico, sorriso de banco de imagem, cards iguais com ícone de dente) e seu oposto previsível (luxo dourado com serifa para harmonização).

**Sete candidatos** (famílias: espaço, papelaria, sinalização, clínico, têxtil, embalagem):
1. **Parede de quadros do consultório** (espaço): branco, quadrinhos de papelaria em rosa, verde e cinza; assinatura: molduras finas e passe-partout em tamanhos variados.
2. **Cartão de retorno** (papelaria): papel pequeno com dia e hora escritos à mão e carimbo; assinatura: campo de data manuscrito.
3. **Escala de cor dos dentes** (clínico): pastilhas A1–D4 em fileira; assinatura: sequência de amostras com código.
4. **Placa "sala 03"** (sinalização): plaquinha de acrílico na porta de prédio comercial; assinatura: número grande, fundo escuro, letras brancas.
5. **Almofada de lettering** (têxtil): preto com letras brancas e verde-água; assinatura: lettering à mão em duas cores.
6. **Prateleira de farmácia** (embalagem): cartelas de escova e fio; assinatura: faixas de cor e selos.
7. **Envelope de esterilização** (clínico): papel com indicador que muda de cor; assinatura: faixa de indicador e carimbo de data.

**Três direções:** (1) *Escala de cor* (candidato 3), (2) *Cartão de retorno* (2), (3) *Parede de quadros* (1).
**Sorteio:** `random.randint(1,3)` → **3**. Comparação com as duas outras: o Cartão de retorno vence em clareza de negócio (fala direto de agenda), mas a Parede vence em identificação (é a sala dela, não a de qualquer dentista) e a Escala de cor cai no visual creme + serifa do calibrador; nenhuma vence a líder nos dois eixos, então a Parede lidera. **Herdado do Cartão de retorno (disciplina, não roupa):** o horário e o próximo passo ficam sempre visíveis e concretos (status do dia no hero, quadro de hoje destacado), nada de saudação vaga.

**Calibração:** passou. Não é creme + serifa terracota (parede branco-frio, grotesca, framboesa); não é neon, editorial itálico nem neobrutalismo. Teste: só pelo nicho ninguém adivinha "parede branca com quadros e framboesa".

**Os 8 eixos**
1. **Arquétipo de layout:** modular/comunitário local. Um sistema de quadros sobre uma malha de 12 colunas, com alturas e alinhamentos variados. Porque é a imagem real da sala dela.
2. **Tipografia:** **Bricolage Grotesque** (display, peso 500, tracking -0.03em, `opsz` alto, largura normal) e **Hanken Grotesk** (texto 400/500). Nenhuma está na lista de padrões de treino. Bricolage tem formas macias de impressão de cartaz, como os quadrinhos da parede; Hanken é neutra e legível em tela pequena. Escala 1440/390: H1 48/32, H2 32/24 (tasteskill, serviço local).
3. **Linguagem de forma:** cantos de 2px, moldura de 1px na tinta, passe-partout branco de 8–20px, prego (ponto de 6px) 12px acima de cada quadro. Elemento próprio: o **dente** do quadro da parede, em linha única, usado como marca e favicon.
4. **Tratamento de imagem:** cor natural, sem filtro, a foto do consultório sempre dentro de um quadro com passe-partout (esconde a baixa resolução e acolhe a foto pequena).
5. **Estratégia de cor:** **Paleta completa** com papéis nomeados (seção 4). Framboesa ocupa 3 quadros grandes (hoje, tratamentos em destaque, fechamento) e o botão; lilás só em um quadro-superfície; folha só no ponto de "aberto". Cena física: mulher na pausa do almoço, olhando o celular sob luz do dia → tema claro.
6. **Ritmo e densidade:** quadros de tamanhos 1/3, 1/2, 2/3 da malha; uma foto só no site, então o respiro vem da cor e do vazio da parede; duas telas curtas de texto e duas de composição.
7. **Movimento:** ver abaixo.
8. **Voz da copy:** direta e prática, de balcão de recepção; frases curtas, verbo no presente, sem diminutivo e sem "cuidado" como adjetivo.

**Assinatura de movimento** (motionsites, negócio local): 
- **Técnica-assinatura:** revelação de palavras ligada ao scroll em um único parágrafo, o da "Primeira consulta" (cada palavra passa de tinta a 22% para 100% conforme a seção sobe). É o **momento de destaque**, na seção `#primeira-consulta`.
- **Apoios:** (a) entrada do hero (H1 linha a linha de máscara, 700ms por linha, 80ms de intervalo; sublinha e botão sobem 12px; quadros do hero assentam de escala 1.05→1 e rotação 0.6°→0 em 900ms); (b) camada de hover só em `(hover:hover)` (botão, quadro com link sobe 2px, link com sublinhado que desenha).
- Nada de reveal por seção, parallax, vidro, shader. `prefers-reduced-motion`: tudo em repouso, texto a 100%.

**Referências** (WebFetch/Browser indisponíveis pela rede restrita: **todas "não verificado ao vivo"**; usadas pelo que o nicho mostra):
| Referência | Nicho | Princípio aproveitado |
|---|---|---|
| Hospital Israelita Albert Einstein (`einstein.br`) | saúde | informação de atendimento e agenda antes de qualquer história |
| Hospital Sírio-Libanês (`hospitalsiriolibanes.org.br`) | saúde | profissional identificada com registro e especialidade |
| Onodera (`onodera.com.br`), segmento relacionado: estética | beleza | serviços como lista objetiva, ação de agendar sempre à mão |
Escala traduzida: são hospitais e redes; a Dra. precisa só do princípio (agenda e identificação), não da complexidade.

**Clichês evitados:** eyebrow acima de título; numeração 01/02/03; hero título de um lado e foto do outro (o hero é uma parede composta); faixa de números; selo logo abaixo do hero; grade de cards iguais com ícone; faixa final de cor com telefone gigante; bolha de WhatsApp somada à barra; texto em gradiente; vidro; emoji como ícone; fade-in em toda seção; avatares empilhados.
**Teste da troca:** com o nome de outra dentista e outro endereço o site deixa de servir (a parede, o quadro de horários e a foto são dela). **Teste da memória:** "uma parede branca com quadrinhos em framboesa e o horário de hoje num quadro".
**Hero (descrição):** primeira tela só com o hero. À esquerda e embaixo, o H1 "Dentista na Vila Albertina, Zona Norte de São Paulo" (um bloco), a sublinha e o botão "Agendar consulta" (dentro da dobra no celular); no restante da parede, três quadros pendurados: o da foto do consultório (grande), um framboesa com "Hoje, quinta: 13h às 18h" e o estado ao vivo, e um pequeno com o símbolo do dente. No celular a parede vira coluna: H1, sublinha, botão, e abaixo o quadro de hoje e a foto.
**Não fazer neste nicho:** azul-clínico com estetoscópio, sorriso de banco de imagem, cards de ícone, "melhor", "garantido", promessa de resultado, desconto, antes e depois, selo "especialista", preço.

## 9. Arquitetura de informação
**Home** (papel: conversão), nesta ordem:
| Tela | id | Ideia única | Imagem/composição | Pergunta |
|---|---|---|---|---|
| 1 | `#inicio` | o que é e quando abre | parede: foto do consultório em quadro + quadro de hoje + quadro-dente | 1, 5 |
| 2 | `#tratamentos` | o que ela trata | cinco quadros tipográficos de tamanhos variados (sem foto); um framboesa | 1 |
| 3 | `#primeira-consulta` | como é a primeira vez | tipografia; **momento de destaque** (revelação de palavras) | 2 |
| 4 | `#dentista` | quem atende e onde | retrato 200px em quadro pequeno + quadro lilás de texto; nota 5,0 | 3, 4 |
| 5 | `#horarios` | quando, onde, como marcar | grade de horários (hoje marcado), mapa incorporado, montador de WhatsApp | 5, 6, 7 |
| — | rodapé | identificação legal | CRO (quando preenchido), endereço em uma linha, telefone, Instagram, Facebook, e-mail, Privacidade, crédito de foto | — |
O site **não tem FAQ** porque as respostas que faltam (convênio, pagamento, duração) não foram fornecidas; entra quando a Dra. responder. **Não há páginas de serviço** (sem conteúdo real para 3 blocos cada).
**Navegação (4 itens + botão):** Tratamentos · Primeira consulta · A dentista · Horários · [Agendar consulta].
**Plano de CTAs:**
| Página | Papel | Ação principal | Fim | Barra celular |
|---|---|---|---|---|
| Home | conversão | hero + montador na tela 5 (uma vez cada); botão no menu (desktop) | a tela 5 é o fechamento (não há bloco "agende já" extra) | sim: aparece após o botão do hero sair, some na tela 5 e no rodapé e após o primeiro clique |
| Privacidade | legal | nenhuma | link "Voltar ao início" | não |
Redação única do botão: **"Agendar consulta"**. Links úteis secundários: "Ver horários", "Traçar rota". Barra do celular usa "Agendar consulta"; sem bolha flutuante.

## 10. Conteúdo final (pt-BR)
**Title:** Dentista na Vila Albertina | Dra. Amanda Bertolino (50 caracteres; a versão com "Zona Norte de SP" passava de 60)
**Meta description:** Consultório da Dra. Amanda Bertolino na Vila Albertina, Zona Norte de SP. Odontologia, aparelho invisível e harmonização facial, de segunda a sábado.

**Hero.** H1: *Dentista na Vila Albertina, Zona Norte de São Paulo.* Sublinha: *Odontologia geral, aparelho invisível e harmonização facial com a Dra. Amanda Bertolino. Atendimento de segunda a sábado; o agendamento é pelo WhatsApp.* Quadro de hoje (JS): *Hoje, quinta: 13h às 18h · Aberto agora* (ou *Abre às 13h* / *Fechado hoje, abre segunda às 13h*). Sem JS: *Atende de segunda a sábado.* Botão: **Agendar consulta**. Link: *Ver horários*.

**Tratamentos.** H2 *Tratamentos.* Intro: *Cinco frentes de atendimento no consultório da Vila Albertina.*
- **Consulta e limpeza.** *Avaliação da boca inteira, limpeza e orientação de higiene. É por aqui que o plano de tratamento começa.*
- **Restaurações.** *Tratamento de cárie e de dentes quebrados ou desgastados, com restauração na cor do dente.*
- **Clareamento dental.** *Clareia os dentes depois de avaliar as gengivas e o estado de cada dente. A técnica é escolhida na consulta.*
- **Aparelho invisível.** *Alinhadores transparentes para alinhar os dentes, com a SouSmile. O plano sai depois da avaliação e do escaneamento dos dentes.*  *(escaneamento: confirmar)*
- **Harmonização facial.** *Procedimentos estéticos do rosto, indicados depois de uma avaliação da face e dos dentes. Sem avaliação, não há procedimento.*
Link da seção: *Agendar consulta* só em forma de link secundário? **Não:** nenhum botão aqui (orçamento).

**Primeira consulta.** H2 *Primeira consulta.* Parágrafo (revelação): *Você conta o que incomoda. A Dra. examina, explica o que encontrou e mostra as opções. O tratamento só começa depois que você entende e aceita o plano.* *(provisório)*

**A dentista.** H2 *Dra. Amanda Bertolino.* Texto: *Cirurgiã-dentista com consultório na sala 03 da Rua Maria Amália Lopes Azevedo, 250, na Vila Albertina. Tem 5,0 de nota no Google, com 14 avaliações.* Link: *Ver avaliações no Google*. CRO: *CRO-SP [número]* quando preenchido. Alt da foto: *Sala de atendimento do consultório, com cadeira lilás, bancada branca e quadros na parede.*

**Horários e como chegar.** H2 *Horários e como chegar.* Tabela dos 7 dias; endereço *R. Maria Amália Lopes Azevedo, 250, sala 03 · Vila Albertina · São Paulo, SP · 02340-000* (link ao Maps) e botão secundário *Traçar rota*. Mapa incorporado.
**Montador:** título *Agendar consulta.* Labels: *Seu nome* · *Assunto* (Consulta e limpeza, Restaurações, Clareamento dental, Aparelho invisível, Harmonização facial, Outro assunto) · *Melhor dia* (segunda a sábado). Prévia: *Olá, Dra. Amanda! Meu nome é {nome}. Quero agendar uma consulta sobre {assunto}. O melhor dia para mim é {dia}.* Botão: **Agendar consulta** (abre WhatsApp). Erro: *Digite seu nome para montar a mensagem.* Confirmação (aviso sob o botão): *Abrimos o WhatsApp com a mensagem acima. Confirme o envio por lá.*

**Rodapé:** *Dra. Amanda Bertolino · Cirurgiã-dentista · CRO-SP [número] · R. Maria Amália Lopes Azevedo, 250, sala 03, Vila Albertina, São Paulo, SP · (11) 98635-7594 · Instagram · Facebook · Privacidade · Foto do consultório: Google.* Sem assinatura espirituosa, sem ano desatualizado.
**Avisos legais:** *O conteúdo deste site tem caráter informativo e não substitui a avaliação de um cirurgião-dentista. Resultados variam de pessoa para pessoa.*
**Privacidade:** o site não usa cookies nem rastreadores; fontes hospedadas no próprio site; o mapa é do Google Maps (o Google pode coletar dados ao carregá-lo); o montador de mensagem não grava nada, só abre o WhatsApp com o texto; contato para dúvidas LGPD pelo WhatsApp; base legal consentimento ao clicar.

## 11. Contato e localização
Endereço, telefone e horários na seção 2. WhatsApp: `https://wa.me/5511986357594?text=<mensagem codificada>` (fallback sem JS: texto padrão "Olá, Dra. Amanda! Quero agendar uma consulta."). **Mapa incorporado:** `https://www.google.com/maps?q=R.+Maria+Am%C3%A1lia+Lopes+Azevedo,+250,+S%C3%A3o+Paulo,+SP,+02340-000&output=embed` (iframe `loading="lazy"`, `title` descritivo); o endereço também em texto; "Traçar rota" → `https://www.google.com/maps/dir/?api=1&destination=<endereço>`. Se a Dra. tiver o código "Incorporar um mapa" oficial, trocar o `src`.

## 12. Requisitos não funcionais
- **Performance:** estático, HTML+CSS+JS puros, fontes variáveis hospedadas (2 arquivos woff2 subset latino), imagens AVIF/WebP no tamanho exibido, iframe do mapa lazy, JS < 8 KB. Meta: LCP < 2,0 s em 4G, CLS < 0,05.
- **SEO local:** `Dentist` JSON-LD (nome, endereço, telefone, horários, `sameAs` Instagram/Facebook; sem `aggregateRating`); NAP idêntico ao Google; canonical; Open Graph com imagem do consultório; `sitemap.xml`, `robots.txt`. Termos: dentista Vila Albertina, dentista Zona Norte SP, aparelho invisível Zona Norte, clareamento dental Zona Norte SP. Checklist da ficha do Google para a Dra.: adicionar o site na ficha, responder avaliações, subir fotos novas com boa resolução, cadastrar serviços e links de agendamento.
- **Acessibilidade WCAG 2.1 AA:** contraste (seção 4), foco visível framboesa 2px, alvos 44px, skip link, `lang="pt-BR"`, headings em ordem, `prefers-reduced-motion`, tabela de horários semântica, `aria-live` educado no status.
- **Segurança e privacidade:** sem formulário que armazene dados; sem terceiros além do mapa; cabeçalhos (CSP com `frame-src` do Google Maps, `X-Content-Type-Options`, `Referrer-Policy`); LGPD conforme seção 10.

## 13. Assets e imagens
| Arquivo | Mostra | Resolução | Origem | Uso |
|---|---|---|---|---|
| `docs/prd/assets/consultorio-google.jpg` | sala de atendimento | 770×612 (print de miniatura do Google) | Google Maps via print do usuário | quadro do hero e OG; exibir ≤ 560 px de largura |
| `docs/prd/assets/retrato-linktree.jpg` | retrato da Dra. | 200×200 (imagem do Linktree) | Linktree/OG | quadro pequeno em "A dentista", ≤ 200 px |
Não usados: miniatura do vídeo (0:59) do print (tem botão de play); capa do print de horários. **Fotos necessárias (pedir à Dra.):** 4 a 6 fotos do consultório em ≥ 1600 px, retrato profissional ≥ 800 px, logo em vetor, foto da fachada/porta da sala 03. Sem fotos substitutas de banco: onde falta foto, a seção é tipográfica.

## 14. Critérios de aceite de produto
- [ ] Home com as 5 seções e rodapé; cada seção responde sua pergunta; sem FAQ; sem página de serviço.
- [ ] Dados idênticos à seção 2; nenhum dado inventado; pendências da seção 3 ausentes da página (rodapé do "Sobre esta proposta" lista tudo).
- [ ] H1 e primeira dobra dizem o que ela faz e onde; fato duro: horário de hoje.
- [ ] Nota 5,0 uma única vez; nenhum depoimento, selo, antes e depois ou preço.
- [ ] Interações: status ao vivo e grade, montador de WhatsApp; ambas funcionam por teclado e no celular, e a informação existe sem JS.
- [ ] CTA principal "Agendar consulta" com uma redação; acima da dobra no celular; barra só na Home e conforme a seção 9; nenhuma tela do celular com a ação duas vezes.
- [ ] Os 8 eixos aplicados; teste da troca e da memória aprovados.
- [ ] Mapa incorporado carrega no endereço certo; contato a um toque.
- [ ] Imagens conforme o inventário; sem legenda sob imagem.
- [ ] Nenhum sinal de texto de IA (tasteskill 3); botões verbo + objeto.
- [ ] Nenhum clichê proibido; piso de acabamento da impeccable (contraste, foco, seleção, scrollbar, caret, numerais tabulares nos horários, `theme-color`).
- [ ] Assinatura de movimento implementada, sem reveal por seção, com `prefers-reduced-motion`.
- [ ] 320/390/768/1024/1440 sem scroll lateral; hero sozinho na primeira tela.
- [ ] **Protótipo de prospecção:** nenhum `[CONFIRMAR]` ou "ilustrativo" na página; rodapé com `<details>` "Sobre esta proposta" (confirmado, fontes, substituto). Esse bloco sai antes de publicar no domínio da Dra.

## 15. Fontes
- Print Google Maps "Dra. Amanda Bertolino - Odontologia e Harmonização Facial" e print da lista de horários (enviados pelo usuário), 2026-12-03.
- Linktree "Dra. Amanda Bertolino", https://linktr.ee/DraAmandaBertolino, lido em 2026-12-03.
- Instagram https://www.instagram.com/dramandabertolino: exige login, não lido.
- ZAP Imóveis, guia de bairros "Vila Albertina": https://www.zapimoveis.com.br/guia-de-bairros/sp+sao-paulo+vila-albertina/ (região e metrô, consultado em 2026-12-03).
- CFO, Resolução 196/2019 (publicidade): https://website.cfo.org.br/wp-content/uploads/2019/01/Resolu%c3%a7%c3%a3o-CFO-196-2019.pdf
- CFO, Resolução 198/2019 (harmonização orofacial): https://website.cfo.org.br/wp-content/uploads/2019/01/Resolu%C3%A7%C3%A3o-CFO-198-2019.pdf
- TRF1 anula a Resolução 198 (agosto de 2026): https://www.gazetasp.com.br/cotidiano/harmonizacao-facial-feita-por-dentistas-e-barrada-pela-justica-e-decisao-pode-mudar-atuacao-em-procedimentos-esteticos/ · https://portal.cfm.org.br/noticias/tribunal-regional-federal-anula-resolucao-que-autorizava-dentistas-a-realizar-harmonizacao-orofacial · https://www.migalhas.com.br/depeso/466338/harmonizacao-orofacial-limites-de-atuacao-e-decisao-do-trf-1 (alcance da decisão não esclarecido).
- Antes e depois e pessoa jurídica: https://www.migalhas.com.br/depeso/320858/fotos-de-antes-e-depois-por-que-os-dentistas-podem-e-os-medicos-nao

## 16. Registro do ecossistema
| Skill | Carregada | Passos | Decisões concretas |
|---|---|---|---|
| tasteskill | sim | 3, 5, 7 | tipo **serviço**; Home sem FAQ e sem páginas de serviço (sem conteúdo real); H1 de categoria + lugar (7 palavras); fato duro = horário de hoje; plano de CTAs com uma redação ("Agendar consulta"); nenhuma suposição de preço, horário ou prova; copy sem palavras da lista, sem "não é X, é Y", sem fecho espirituoso |
| impeccable | sim | 6 | modo Persuadir; sete candidatos (6 famílias); sorteio **3** (parede de quadros); calibração aprovou; fontes Bricolage Grotesque + Hanken Grotesk (nenhuma da lista de padrões); recusados: eyebrow, numeração, cards iguais, faixa de números |
| motionsites | sim | 6 | negócio local: entrada do hero + hover + **revelação de palavras no scroll** como momento de destaque; sem vídeo, shader, vidro; reduced-motion respeitado |
| Observações | | | Instagram não lido; referências não verificadas ao vivo (rede restrita); fotos de baixa resolução, por isso moldura com passe-partout |
