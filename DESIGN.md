# DESIGN.md: Dra. Amanda Bertolino

Sistema visual **"parede do consultório"**: uma parede branca onde cada bloco de conteúdo é um quadro pendurado. Nasceu da foto do consultório (parede branca, quadrinhos de papelaria, cadeira lilás com encosto framboesa). Contexto de negócio em `PRODUCT.md`; decisões e porquês em `docs/prd/dra-amanda-bertolino.md`.

## Cor (estratégia: paleta completa, tema claro)
Cena: pessoa na pausa do almoço, celular na mão, luz do dia → claro.
| Papel | Token | Hex | Uso |
|---|---|---|---|
| Parede (fundo) | `--wall` | `#F5F5F2` | fundo da página, barra do celular |
| Papel | `--paper` | `#FFFFFF` | interior dos quadros |
| Tinta | `--ink` | `#2B2428` | texto, molduras de 1px, prego |
| Tinta suave | `--ink-soft` | `#5A4F55` | texto de apoio (7,5:1 na parede) |
| Framboesa | `--framboesa` | `#A7385D` | botão, links, blocos grandes (hoje, horários, aparelho invisível), foco |
| Framboesa funda | `--framboesa-deep` | `#8A2C4B` | hover do botão, borda de quadro framboesa |
| Framboesa suave | `--framboesa-soft` | `#FBE9EF` | texto secundário sobre framboesa |
| Lilás | `--lilac` | `#C9B8CC` | superfície: quadro "A dentista" e quadro do dente |
| Folha | `--folha` | `#2D6A4F` | ponto "aberto agora", confirmação |
Contraste verificado no QA (AA em todo texto visível). Erro de formulário: `#B3261E`.
Amostrado de foto (não há logo): trocar a paleta se o logo trouxer outra.

## Tipografia
- **Bricolage Grotesque** (display), variável, peso 500, `letter-spacing` -0.012 a -0.03em. Títulos, hora de hoje, frase da primeira consulta.
- **Hanken Grotesk** (texto), 400/500/600. Corpo 16/1.6, apoio 15, rótulos 14, mínimo 13.
- Hospedadas em `/fonts` (woff2 latin, `font-display: swap`, preload).
- Escala: H1 `clamp(2rem, 1.1rem + 3vw, 3rem)`; H2 `clamp(1.5rem, 1.1rem + 1.4vw, 2rem)`; H3 `clamp(1.25rem, 1.1rem + .5vw, 1.5rem)`; frase de destaque `clamp(1.5rem, .9rem + 2.5vw, 2.5rem)`.
- `text-wrap: balance` em títulos, `pretty` em parágrafos.

## Forma
- Raio único: **2px**. Sem sombras. Profundidade vem de borda (1px tinta) e de cor.
- **Quadro** (`.frame`): borda 1px tinta, interior branco, **prego e fio** no topo (`::before`). Variantes: `--mat` (passe-partout, para fotos), `--framboesa`, `--lilac`, `--big`.
- Grade de 12 colunas (máx. 1200px). O quadro é **reservado a objetos** (foto da dentista, mapa, montador, detalhe do tratamento). Texto corrido, listas e perguntas ficam soltos na parede ou em faixa de cor, nunca em caixa. No máximo duas caixas aninhadas.
- **Faixas de cor de borda a borda** (`.band`): `--framboesa` (primeira consulta, texto branco puro) e `--lilac` (A dentista, tinta). Ritmo da página: parede (hero) → índice → faixa framboesa → faixa lilás → parede (perguntas, horários). Texto secundário em faixa é tingido do matiz, nunca cinza.
- Elemento gráfico próprio: o **dente** em linha única (`#tooth`, favicon, quadro do hero).
- Fotos sempre dentro de quadro com passe-partout; cor natural, sem filtro, sem cantos arredondados.

## Movimento
Entrada do hero (uma vez, à prova de falha, 1,1 s): H1 sobe linha a linha de máscaras (700 ms, 80 ms entre linhas); sublinha e ações sobem 14 px com fade (520 ms, 60 ms de intervalo); os três quadros assentam de escala 1.05 e 0.6° para repouso em 900 ms. Easing `cubic-bezier(.16,1,.3,1)`.
**Dois momentos guiados, cada um amarrado ao significado:**
1. **Frase da primeira consulta** acende palavra por palavra com a rolagem (branco de 40% para 100% sobre a faixa framboesa; sem JS ou com `prefers-reduced-motion`, 100%).
2. **Trilha da primeira consulta** (`.path`): um fio vertical se preenche conforme a rolagem (`--p`, marcador a 62% da altura da tela), os pontos acendem em ordem e um dente em linha única percorre o fio. Sem JS ou com reduced motion, o fio fica cheio e todos os passos visíveis.
Além disso, o índice de tratamentos troca o painel aberto (180 ms, `@keyframes tx-in`), e as perguntas abrem como accordion nativo.
Hover só em `(hover: hover) and (pointer: fine)`: botão escurece e sobe 1px (press .985), link desenha sublinhado da esquerda. Nunca: reveal por seção, parallax, vidro, tilt, carrossel.

## Componentes
Botão (`.btn`, `--sm`), link (`.link`), quadro (só para objetos), hero em parede, **índice de tratamentos** (`.tx`: lista tipográfica grande; no desktop, a linha ativa ganha o dente à frente e o painel de detalhe "Para quem, Como é, Depois" aparece ao lado; no celular, accordion; `role=region`, setas, Home e End; o link "Escolher este assunto no agendamento" preenche o montador), **trilha da primeira consulta** (`.path`: fio, pontos e dente, quatro passos sem número), faixas (`.band`), seção da dentista (texto aberto, retrato em quadro, ficha `.ficha` que só renderiza o que tem dado, lista "como decide o tratamento" em três colunas `.approach`), **perguntas** (`.qa`: `<details name="faq">` exclusivo, ícone de mais e menos, primeira aberta, filetes de 1px), **horários** (tabela aberta com a linha de hoje em framboesa e endereço solto ao lado do mapa), mapa incorporado, montador de mensagem do WhatsApp, barra de ação do celular, menu de tela cheia.
Superfícies do navegador tematizadas: seleção, caret, scrollbar, `accent-color`, anel de foco framboesa 2px (branco sobre framboesa), números tabulares nos horários.

## Proibido neste cliente
Azul-clínico, estetoscópio, sorriso de banco de imagem, cards iguais com ícone, faixa de números, eyebrow acima de título, numeração 01/02/03 em itens paralelos, a mesma moldura (quadro com borda) em todas as seções, grade de cards iguais, texto em gradiente, vidro, emoji como ícone, bolha de WhatsApp junto da barra, reveal em toda seção, rosto de paciente, antes e depois, preço, selo "especialista".
