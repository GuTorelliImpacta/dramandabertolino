# Perguntas para a Dra. Amanda

O site é o primeiro contato do paciente com o consultório. O que faz uma seção "A dentista" valer a leitura são fatos que só a Dra. sabe. Nada abaixo precisa de texto bonito: respostas curtas, do jeito que ela falaria, bastam.

## Obrigatório (entra na ficha da seção)
1. Número do CRO-SP.
2. Faculdade e ano de formação.
3. Especializações, aperfeiçoamentos e cursos (nome do curso, instituição, ano). Só o que tem certificado.
4. Desde quando atende (ano).

## O que mais pesa na decisão do paciente
5. Em 2 ou 3 frases: por que escolheu a odontologia e o que ela prioriza no atendimento.
6. Que tipo de caso atende mais e com o que ela mais gosta de trabalhar?
7. Aparelho invisível: é credenciada na SouSmile? Atende outras marcas de alinhador? Também trabalha com aparelho fixo?
8. Clareamento: faz de consultório, caseiro supervisionado ou os dois?
9. Quais tratamentos de fato oferece (lista real, com o nome que ela usa)?
10. Atende crianças? Atende urgência?
11. Que equipamentos usa e vale citar (escâner intraoral, radiografia digital, etc.)?
12. Como é a rotina de biossegurança (esterilização, materiais descartáveis)? Um parágrafo curto basta.

## Para as perguntas frequentes
13. Formas de pagamento e parcelamento. Atende convênio?
14. Duração média da primeira consulta.
15. A primeira consulta já inclui limpeza ou exame de imagem?
16. As respostas do site sobre contenção, duração do alinhador e sensibilidade no clareamento batem com o que ela explica aos pacientes? (ver a seção "Perguntas frequentes" do site)

## Material
17. Fotos dela atendendo, do consultório e da recepção, em alta resolução (de preferência no celular, sem filtro, a partir de 1600 px de largura). Um retrato novo.
18. Logo, se tiver (arquivo vetorial ou PNG grande).
19. Posso publicar o e-mail do Linktree?
20. Prints de 5 a 10 avaliações do Google que ela autoriza usar (sem nome do paciente).

## Validar
21. O CRO-SP orienta publicar harmonização facial neste momento? (decisão judicial recente sobre a regulamentação; hoje o site mantém o tratamento com texto conservador)

## Como as respostas entram no site
- Itens 1 a 4 e 5: preencher `site.cro` e `doctor.*` em `src/content.mjs`; só o que tiver resposta aparece.
- Itens 6 a 12: viram o texto de "Como a Dra. decide o tratamento" e os cartões de tratamento.
- Itens 13 a 16: ajustam e ampliam as perguntas frequentes.
- Itens 17 a 20: substituem as imagens provisórias.
