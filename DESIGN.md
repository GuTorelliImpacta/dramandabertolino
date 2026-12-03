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
- Grade de 12 colunas (máx. 1200px); quadros em larguras e alturas diferentes (`margin-top` irregular), como quadros pendurados. Nada se sobrepõe.
- Elemento gráfico próprio: o **dente** em linha única (`#tooth`, favicon, quadro do hero).
- Fotos sempre dentro de quadro com passe-partout; cor natural, sem filtro, sem cantos arredondados.

## Movimento
Entrada do hero (uma vez, à prova de falha, 1,1 s): H1 sobe linha a linha de máscaras (700 ms, 80 ms entre linhas); sublinha e ações sobem 14 px com fade (520 ms, 60 ms de intervalo); os três quadros assentam de escala 1.05 e 0.6° para repouso em 900 ms. Easing `cubic-bezier(.16,1,.3,1)`.
**Momento de destaque:** a frase da primeira consulta acende palavra por palavra com a rolagem (cor de 26% para 100%; sem JS ou com `prefers-reduced-motion`, 100%).
Hover só em `(hover: hover) and (pointer: fine)`: botão escurece e sobe 1px (press .985), link desenha sublinhado da esquerda. Nunca: reveal por seção, parallax, vidro, tilt, carrossel.

## Componentes
Botão (`.btn`, `--sm`), link (`.link`), quadro, hero em parede, `hang` (tratamentos), passo a passo da primeira consulta (`.steps`: quatro quadros numerados e escalonados na parede, a ordem informa), ficha da dentista (`.ficha`: pares rótulo e valor, só renderiza o que tem dado), lista "como decide o tratamento" (`.approach`), perguntas frequentes (`.faq`: quadros com resposta visível, sem accordion), tabela de horários com linha de hoje, mapa incorporado, montador de mensagem do WhatsApp, barra de ação do celular, menu de tela cheia.
Superfícies do navegador tematizadas: seleção, caret, scrollbar, `accent-color`, anel de foco framboesa 2px (branco sobre framboesa), números tabulares nos horários.

## Proibido neste cliente
Azul-clínico, estetoscópio, sorriso de banco de imagem, cards iguais com ícone, faixa de números, eyebrow acima de título, numeração 01/02/03 em itens paralelos (exceção: o passo a passo da primeira consulta, onde a ordem informa), texto em gradiente, vidro, emoji como ícone, bolha de WhatsApp junto da barra, reveal em toda seção, rosto de paciente, antes e depois, preço, selo "especialista".
