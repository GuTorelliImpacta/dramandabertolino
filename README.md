# Site da Dra. Amanda Bertolino

Site institucional estático (HTML, CSS e JS puros, sem framework) do consultório da Dra. Amanda Bertolino, Vila Albertina, Zona Norte de São Paulo.

- Produto e conteúdo: [`PRODUCT.md`](PRODUCT.md) e [`docs/prd/dra-amanda-bertolino.md`](docs/prd/dra-amanda-bertolino.md)
- Sistema visual: [`DESIGN.md`](DESIGN.md)
- Spec de tarefas e registro de QA: [`docs/spec/dra-amanda-bertolino-tasks.md`](docs/spec/dra-amanda-bertolino-tasks.md)

## Rodar
```bash
npm install
npm run assets     # só ao trocar fotos/fontes: gera AVIF/WebP/JPEG e copia as fontes
npm run build      # gera dist/ (HTML, JSON-LD, sitemap, robots)
npm start          # http://localhost:4173, com os cabeçalhos do vercel.json
npm run lint       # sinais de texto de IA, limites de SEO, mapa de repetição
npm run qa         # Playwright: overflow, CTAs, status por horário simulado, montador, menu, sem JS, contraste
```

## Editar o conteúdo
Tudo que muda mora em `src/content.mjs`: contato, horários, tratamentos, texto da primeira consulta.
- `doctor` (seção "A dentista"): `formacao`, `especializacoes`, `cursos`, `desde`, `historia`. Campo vazio não aparece; preencha com o que a Dra. responder em `docs/perguntas-para-a-dra.md`. `doctor.approach`, `steps` e `faq` são textos provisórios a validar com ela.
- `site.cro`: número do CRO-SP (aparece no rodapé quando preenchido). **Pendente.**
- `site.email`: e-mail no rodapé (vazio até a Dra. confirmar).
- `site.showHof`: `false` remove harmonização facial do site inteiro (tratamento, opção do formulário, textos e metadados). Situação jurídica em disputa: ver PRD, seção 3.
- `site.url` (ou variável `SITE_URL` no build): domínio público, usado em canonical, Open Graph e sitemap.
Fotos: substitua os arquivos em `docs/prd/assets/` (ideal ≥ 1600 px) e rode `npm run assets`; ajuste `width`/`height` em `scripts/build.mjs`.

## Publicar
Vercel, projeto estático: `buildCommand: node scripts/build.mjs`, `outputDirectory: dist` (já no `vercel.json`, com CSP, HSTS e demais cabeçalhos). O bloco "Sobre esta proposta" e o cabeçalho `X-Robots-Tag: noindex` já foram removidos: o site pode ser indexado. Ao apontar o domínio da Dra.: (1) ajuste `site.url` (ou `SITE_URL` no build); (2) preencha `site.cro`.

## Pendências com a Dra.
Número do CRO-SP · logo em vetor · fotos do consultório e retrato em alta resolução · lista real de tratamentos · convênios, formas de pagamento e duração da consulta (para um FAQ) · prints de avaliações do Google · confirmação da parceria SouSmile · validação jurídica da harmonização facial com o CRO-SP.
