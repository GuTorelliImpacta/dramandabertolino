# Spec de tarefas: site da Dra. Amanda Bertolino

PRD: `docs/prd/dra-amanda-bertolino.md` · Data: 2026-12-03

## Ecossistema carregado
| Skill | Carregada | Momentos |
|---|---|---|
| impeccable | sim | pensadora (Passo 6) e orquestra (Passo 0); texto completo ainda no contexto em T02 e no QA, sem recarga extra |
| tasteskill | sim | pensadora (Passos 3, 5, 7) e orquestra (Passo 0); copy revisada em T04 e no lint |
| motionsites | sim | pensadora (Passo 6) e orquestra (Passo 0); implementada em T03 e T08 |
Observação: não houve compactação de contexto entre os passos; por isso as skills foram carregadas uma vez neste fluxo e não de novo nos pontos de risco.

## Stack e decisões
- **HTML + CSS + JS puros**, gerados por `scripts/build.mjs` a partir de `src/content.mjs` (fonte única de fatos). O PRD pede site estático leve; a stack padrão da skill (Next.js) foi dispensada porque o repositório estava vazio e o PRD manda (JS < 8 KB, sem framework, sem dependência em runtime).
- Hospedagem: Vercel estática (`vercel.json`: build, saída `dist`, CSP, HSTS, Referrer-Policy, Permissions-Policy).
- Branch: `claude/inspiring-babbage-gzncil` (definida pelo ambiente da sessão; no lugar de `feat/site-<slug>`).
- Revisão independente por subagente **não** foi aberta (o ambiente só permite subagentes quando o usuário pede); foi feita uma passada separada, relendo só PRD e screenshots (ver "Revisão").

## Tokens (resumo; completo em DESIGN.md)
Parede `#F5F5F2`, tinta `#2B2428`, framboesa `#A7385D` (hover `#8A2C4B`), lilás `#C9B8CC`, folha `#2D6A4F`. Bricolage Grotesque 500 + Hanken Grotesk. Raio 2px, sem sombra, quadro com prego.

## Receita de movimento (motionsites 4, 5, 9, 10)
- Entrada do hero: classe `js` no `<head>` (boot.js) esconde só quando há JS; `is-in` aplicada em 2 rAF e, no máximo, 1,5 s. H1 em linhas mascaradas 700 ms / 80 ms; sublinha e ações 520 ms / 60 ms; quadros 900 ms de escala 1.05 + 0.6° → repouso. `cubic-bezier(.16,1,.3,1)`.
- Assinatura: revelação de palavras ligada ao scroll (rAF, passivo), uma vez, em `#primeira-consulta`. Fallback: sem JS ou reduced motion, tinta 100%.
- Hover só com `(hover:hover) and (pointer:fine)`. `prefers-reduced-motion`: tudo em repouso.
- Falhas cobertas: página em branco se a animação falhar (estado de repouso + timeout), scroll lateral (`overflow-x: clip`), interação de hover no toque, barra do celular em reduced motion (sem transição).

## Mapa PRD → tarefas
Seção 8 (design) → T02, T03, T08 · seção 9 (arquitetura) → T05 · seção 10 (copy) → T04 · seção 11 (contato e mapa) → T07 · seção 12 (não funcionais) → T09–T11 · seção 14 (aceite) → T12.

## Tarefas
- [x] **T01 Setup.** `package.json`, `.gitignore`, `scripts/{assets,build,serve,lint,qa,og}`, `src/`. Pronto: `npm run build` gera `dist/`.
- [x] **T02 Tokens, fontes, base e piso de acabamento.** `src/css/style.css`: tokens por papel, fontes hospedadas, header sticky, menu de tela cheia, barra do celular, superfícies do navegador (seleção, caret, scrollbar, foco, `accent-color`, numerais tabulares). Skill: impeccable 5 (piso), 6 (`colorize`, `typeset`, `layout`). Pronto: contraste AA e nenhum texto < 13px (QA).
- [x] **T03 Movimento base.** Entrada do hero à prova de falha e camada de hover. Skill: motionsites 4, 5, 9, 10. Pronto: reduced motion sem nada escondido; sem JS o H1 aparece.
- [x] **T04 Conteúdo editável.** `src/content.mjs` com fatos e copy do PRD (provisórios marcados). Skill: tasteskill 2, 3, 5. Pronto: `npm run lint` verde (sem palavras proibidas, sem colchetes, `title` ≤ 60, `description` ≤ 155).
- [x] **T05 Home completa e checkpoint.** Hero, tratamentos, primeira consulta, A dentista, horários, rodapé. Screenshots 390 e 1440 revisados; teste da memória: "parede branca com quadros em framboesa e o horário de hoje". Skill: tasteskill 5 (serviço), impeccable 3.4.
- [x] **T06 Página de privacidade e 404.** Sem CTA e sem barra (papel `legal`).
- [x] **T07 Contato e mapa.** `iframe` do Google Maps carregado na página, endereço em texto, "Traçar rota" secundário, WhatsApp com mensagem.
- [x] **T08 Assinatura de movimento.** Revelação de palavras. Skill: motionsites 6, 7, 8.
- [x] **T09 Interações úteis.** Status "aberto agora" + tabela com hoje marcado (relógio simulado em 6 cenários); montador do WhatsApp (erro nomeia o campo, prévia, `wa.me`, confirmação). Sem JS: tabela completa e link direto.
- [x] **T10 SEO técnico.** Metadados, canonical, Open Graph (1200×630, `og.jpg`), JSON-LD `Dentist` sem `aggregateRating`, sitemap, robots.
- [x] **T11 Segurança e performance.** CSP sem `unsafe-inline`, sem terceiros além do mapa, imagens AVIF/WebP, fontes preloaded.
- [x] **T12 QA e aceite.** `npm run qa` (44 checagens), `npm run lint`, revisão visual.
- [x] **T13 DESIGN.md e README.**
- [x] **T14 Deploy público** (Vercel): https://dramandabertolino.vercel.app (projeto `dramandabertolino`, deploy de produção `READY`, proteção por SSO e senha desligadas). A resposta pela ferramenta da Vercel veio com HTTP 200, o HTML esperado e os cabeçalhos de segurança do `vercel.json`. Não foi possível abrir a URL anonimamente a partir da sessão (o proxy bloqueia `vercel.app`); conferir uma vez no celular.

## Rodada 2: seção da dentista, passo a passo e perguntas (2026-12-03)
Pedido do usuário: a seção "A dentista" estava genérica (escritório, nota) e o site precisa informar bem no primeiro contato. Referências lidas: clinicaviotto.com.br, trivanni.com.br (landing de alinhadores) e drabeatriziza.com.
Padrões adotados, adaptados ao sistema "parede do consultório": CRO e dados da profissional em ficha (Beatriz, Viotto); processo em passos numerados (Viotto, Trivanni); FAQ com resposta visível e FAQPage no JSON-LD (Trivanni); critério de indicação explícito, "nem todo caso é de alinhador" (Trivanni); história na voz da dentista (Viotto, Beatriz).
Descartados de propósito: depoimentos e avaliações citadas, "resultados garantidos", "referência", "tecnologia de ponta", licenciados, famosos, depoimentos com nome (regras do CFO e da tasteskill).
- [x] **T15 Seção "A dentista" com ficha e critério de decisão.** Skill: tasteskill 2, 3, 4; impeccable 5. Sai a frase do escritório; nota 5,0 vira link. Campos de `doctor` ocultos até haver dado real.
- [x] **T16 Passo a passo da primeira consulta** (`.steps`).
- [x] **T17 Perguntas frequentes** (`.faq`, 5 respostas visíveis, FAQPage). Fora do menu: com 5 itens o cabeçalho quebrava em duas linhas entre 960 e 1100 px.
- Teste: QA 44/44; checagem de imagens passou a rolar a página com `scroll-behavior: instant` (o CSS usa `smooth`).

## Revisão (passada separada, só PRD + screenshots)
Veredito: publicar como proposta. Achados e correções feitas:
1. Texto secundário ilegível nos quadros framboesa (especificidade de CSS): corrigido, QA de contraste cobre.
2. H1 em 4 linhas no desktop e vazio acima do título: grade 6fr/5fr, H1 máx. 3rem, centralização vertical.
3. `window.open(..., 'noopener')` retorna `null` e navegava a página inteira para o WhatsApp: corrigido (`opener = null` depois de abrir) e coberto por teste.
4. Canto escuro herdado do arredondamento do print na foto do consultório: recorte refeito (754×590).
5. Prévia da mensagem "sobre consulta e limpeza" e "...." duplo: frase reescrita ("assunto: …") e placeholder "(seu nome)".
Pendências de conteúdo (não resolvíveis no código): ver `README.md` e PRD seção 3.
Não verificado: mapa incorporado (a rede da sessão bloqueia o Google; conferir no link publicado), Lighthouse (medir no link publicado).

## Rodada 3: fugir do padrão de quadrados (2026-12-03)
Pedido do usuário: o site repetia uma só estrutura (quadros), e ele quer interações variadas e criatividade pelo site todo, mantendo layout, paleta e tema. Referências relidas: clinicaviotto.com.br, trivanni.com.br, drabeatriziza.com (faixas de cor, índices tipográficos, passo a passo guiado, accordion de perguntas).
Skill: impeccable 3.3, 5 e 6 (`critique`, `bolder`), com ritmo de scroll de estúdio; tasteskill 5 (serviço: passos só quando a ordem informa, FAQ `<details>` com a primeira aberta) e regra da casa 5; motionsites 2 e 7 (um momento de destaque, o segundo amarrado ao significado) e 10 (rAF passivo, fallback).
Regra de design nova: o quadro é só para objetos (retrato, mapa, montador, detalhe do tratamento); o resto vai solto na parede ou em faixa de cor.
- [x] **T18 Tratamentos como índice.** Lista tipográfica com dente na linha ativa e painel de detalhe; accordion no celular; setas, Home e End; `[data-pick]` preenche o assunto do montador e atualiza a prévia.
- [x] **T19 Primeira consulta em faixa framboesa com trilha.** Frase em branco que acende por palavra; fio que enche com a rolagem; dente marcador; sem JS ou reduced motion tudo visível.
- [x] **T20 A dentista em faixa lilás.** Texto aberto, retrato em quadro, "Como a Dra. decide" em três colunas separadas por filete.
- [x] **T21 Perguntas em accordion nativo** (`<details name="faq">`, primeira aberta, FAQPage mantido).
- [x] **T22 Horários abertos.** Tabela sem moldura, linha de hoje em framboesa, endereço solto; mapa e montador seguem em quadro por serem objetos.
- Testes: lint ok (914 palavras); QA 44/44 (a checagem da frase sem JS passou a esperar branco, porque a frase agora está sobre a faixa framboesa); teclado do índice, `data-pick` e accordion de perguntas verificados em script; screenshots em 390 e 1440 revisados. Sem scroll lateral.
- Não verificado: Lighthouse e mapa (rede da sessão); `/impeccable critique` formal por revisor independente (subagente não aberto sem pedido do usuário; a revisão foi feita por mim nos screenshots).
