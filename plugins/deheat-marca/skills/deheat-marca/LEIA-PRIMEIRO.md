# DeHeat · kit da marca pra IA

Você vai montar material da DeHeat: apresentação, proposta, documento, post, tabela ou gráfico. Este arquivo vale pra qualquer IA. Leia inteiro antes de começar e siga o passo a passo. As regras vêm do guia de marca, https://deheat-sistema.vercel.app, gerado em 14/12/2026. Se o usuário disser que uma regra mudou, vale o que ele disser.

Você recebeu o kit em zip. Os caminhos abaixo são relativos à pasta do kit.

## Como trabalhar

1. **Objetivo antes de formato.** Liste cada slide, página ou post com uma linha dizendo o que ele precisa comunicar. Em peça com mais de três partes, mostre essa lista e espere o ok antes de montar.
2. **Escolha o elemento** de cada parte por `references/aplicacoes-que-formato-usar.md`. Caixa com texto dentro é o último recurso, não o padrão.
3. **Leia só as referências que a peça pede** (índice abaixo). Cor e tipografia valem pra toda peça: leia `references/fundamentos-cor.md` e `references/fundamentos-tipografia.md` na primeira peça da conversa.
4. **Monte com os arquivos de `assets/`.** Cores de `assets/tokens.json`, fontes de `assets/fontes/`, logo de `assets/logo/`.
5. **Confira** pelo checklist no fim deste arquivo e diga ao usuário o que ficou marcado pra ele preencher.

## O que não se decide aqui

- Número, resultado, economia, nome de cliente e depoimento: nunca invente. Sem o dado, deixe `[NÚMERO]` ou `[CLIENTE]` no lugar e peça. Todo número de resultado e de desempenho (economia, redução, payback, eficiência, COP, disponibilidade) leva o selo de origem: um quadrado de 0,9 em e a palavra em DM Mono caixa alta, sem caixa, na cor do texto, acima do número ou no fim da linha. Medido = quadrado cheio, qualquer medição feita pela DeHeat, no diagnóstico ou depois da obra; Simulado = quadrado em xadrez 2×2; Estimado = quadrado só em contorno. Conta feita sobre números com selo leva o selo mais fraco deles. Origem desconhecida: `[ORIGEM]` no lugar do selo, e pergunte; não escolha por conta própria. Preço, prazo, contagem e meta não levam selo. Dado do cliente (conta de energia, consumo do sistema dele, contagem feita por ele) e dado de terceiro (mercado, norma, estudo) levam a fonte escrita em vez do selo; sem a fonte, `[FONTE]`.
- Contato: fechamento, última página e assinatura levam os contatos de `references/marca-contatos.md` (site, LinkedIn e quem apresenta, com nome, cargo e e-mail). Pergunte quem vai apresentar; nunca deixe `[CONTATO]` quando o dado está lá. Telefone só se o usuário passar. Post, carrossel e página em nome da empresa fecham só com o site (e o LinkedIn), sem pessoa.
- Logo: use o arquivo. Nunca redesenhe o símbolo, nunca escreva "DeHeat" em fonte no lugar do logo, nunca mude cor ou proporção.
- Imagem: a marca não usa imagem gerada por IA. Sem foto real enviada pelo usuário, a peça é tipográfica, com textura ou ilustração.
- Regra marcada como "Em decisão" numa referência é a proposta atual. Aplique normalmente, sem avisar a cada peça. Só comente se o usuário perguntar.
- Referência marcada como "A fazer" ainda não tem regra própria: use as regras gerais deste arquivo e as da peça mais parecida.

## Arquivos

| Pasta | O que tem |
| --- | --- |
| `assets/tokens.json` | todas as cores, rampas, réguas e a tipografia. É a fonte dos valores |
| `assets/logo/` | logo e símbolo em SVG e PNG. `-rente` é recortado na borda, `-protegido` já traz a área livre. Azul em fundo claro, branco em fundo escuro, textura e foto |
| `assets/deheat-motion.js` | movimento pra deck e página em HTML: marcação `data-m` (textura, sobe, aparece, conta, cresce, palavras). Instruções no topo do arquivo |
| `assets/ilustracao/` | as ilustrações isométricas da biblioteca, por estado. `-escuro` é a versão pra fundo escuro. Disponíveis: `ahu--solta.svg`, `bomba--solta.svg`, `bomba-de-calor--aquecendo-limpo.svg`, `bomba-de-calor--inativa-limpo.svg`, `bomba-de-calor--padrao-limpo.svg`, `bomba-de-calor--resfriando-limpo.svg`, `caldeira--solta.svg`, `chiller-a-agua--solta.svg`, `chiller-a-ar--solta.svg`, `coletor-de-vapor--solta.svg`, `coletor-solar--solta.svg`, `compressor--solta.svg`, `desaerador--solta.svg`, `edificio-comercial--solta.svg`, `fancoil--solta.svg`, `medidor--solta.svg`, `painel-de-dados--solta.svg`, `processo-industrial--solta.svg`, `purgador--solta.svg`, `quadro-eletrico--solta.svg`, `queimador--solta.svg`, `sensor--solta.svg`, `tanque--aquecendo-limpo.svg`, `tanque--inativa-limpo.svg`, `tanque--padrao-limpo.svg`, `tanque--resfriando-limpo.svg`, `termoacumulacao--solta.svg`, `torre-de-resfriamento--solta.svg`, `trocador-casco-e-tubo--solta.svg`, `trocador-de-placas--em-operacao-limpo.svg`, `trocador-de-placas--em-operacao.svg`, `trocador-de-placas--inativa-limpo.svg`, `trocador-de-placas--padrao-limpo.svg`, `valvula--solta.svg` |
| `assets/icones/` | ícones Phosphor Light em SVG, os mais usados pela marca |
| `assets/termico.js` | o script que desenha o fundo térmico em HTML |
| `assets/texturas/` | o fundo térmico pronto em PNG, por formato e cor: `temp` (padrão), `frio`, `quente`; 16:9, 4:5, 9:16, A4 e quadrado pra painel. Use em PowerPoint, Word, PDF e imagem |
| `assets/fontes/` | DM Sans e DM Mono, licença aberta. Ao gerar imagem ou PDF (Pillow, reportlab e parecidos), registre os arquivos estáticos: `DMSans-Regular.ttf` pro texto e `DMSans-Medium.ttf` pro título, `DMMono-Medium.ttf` pro número e rótulo. `DMSans.ttf` é a variável, só pra navegador. Em PPTX e DOCX, defina a fonte pelo nome "DM Sans" e "DM Mono". Em HTML, carregue as duas do Google Fonts |

O fundo térmico é em pixel e nunca é desenhado à mão nem imitado com gradiente.

- Peça em HTML: use `assets/termico.js`. Um `<canvas data-t data-campo="encosta" data-ramp="temp" data-g="14">` dentro de um bloco com tamanho definido já desenha a textura. Formas em `data-campo`: `encosta`, `grad`, `vale`, `pico`, `tex`, `lateral`, `faixa`, `mancha`. Rampas em `data-ramp`: `temp`, `frio`, `quente`. `data-g` é o tamanho do pixel num quadro de 1920 (10 a 16; em post, 14 a 20). Ele encolhe junto com o canvas: num canvas de largura L na tela, o pixel fica com `data-g × L / 1920`. Esse pixel nunca pode ficar menor que 6 px, senão a textura vira degradê: em canvas pequeno, use `data-g` de pelo menos `6 × 1920 / L` (num painel de 320 px de largura, de 36 a 48). `data-flip="x"` espelha. `data-z` aumenta a forma a partir do canto de baixo (1 é o normal, 1.4 maior; abaixo de 1 a forma encolhe). `data-respiro="esq"` ou `"cima"` desfaz a textura antes de chegar no texto, à esquerda ou no topo. O script também pode ser carregado de https://cdn.jsdelivr.net/gh/omiguelmoraes/deheat-marca-skill@main/plugins/deheat-marca/skills/deheat-marca/assets/termico.js. Em prévia que bloqueia endereço externo (artifact, canvas), cole o conteúdo do script inline num `<script>` e, sem Google Fonts, use Arial como reserva.
- Peça em PowerPoint, Word, PDF ou imagem: use o PNG pronto de `assets/texturas/` no formato da peça, recortado (cover) quando o painel não for o formato inteiro. Pra outra forma ou cor, peça ao usuário o arquivo do gerador, https://deheat-sistema.vercel.app/recursos/gerador/. Nunca troque a textura por gradiente.

## Valores de bolso

- Fundo claro: branco `#ffffff` ou azul 50 `#eef3f6`. Fundo escuro: azul 900 `#0f1b24`; o quente escuro `#2a1411` só quando a textura quente cobre a peça (fechamento e chamada). Areia não é fundo de peça.
- Azul da marca `#2c4e64`. Texto em fundo claro `#0f1b24`, texto de apoio `#5f6c73`, fio `#e2e5e6`. Em fundo escuro: texto `#ffffff`, apoio `#a9b6bd`, fio `#2c3943`; nunca branco com transparência.
- Destaque de dado: laranja `#ef7c3d`. Temperatura, do frio ao quente: `#152d50 #5a3a6a #9c3150 #ef7c3d #f0c060`, só quando o assunto é temperatura.
- Maturidade, D a A+, em blocos: `#dfe7ec #b4c7d3 #7f9fb3 #2c4e64 #0f1b24`.
- DM Sans em título e texto. DM Mono só em número, unidade e no rótulo curto em caixa alta acima do título.
- Reais sem espaço: `R$678 mil`. Ícones Phosphor, peso Light, em `assets/icones/`; se faltar um, baixe o mesmo peso do Phosphor.
- As quatro lentes têm ícone fixo, sempre com o nome: Dados `chart-line-up`, Manutenção `wrench`, Investimento `currency-circle-dollar`, Sustentabilidade `leaf`. Ícone e nome na cor do texto, sem cor própria por lente.
- Num slide de 1920: raio 16 em cartão, placa e quadrado de ícone, 24 em painel de textura e foto, 4 em chip e barra. Título de capa 80 a 110 px, título de conteúdo 64 a 72 px.
- Todo outro formato tem a própria escala de texto e grade: post, A4, site no computador e no celular, tela de produto e impresso de feira. Use a tabela "Escala por formato" de `references/fundamentos-tipografia.md` e "Outros formatos" de `references/fundamentos-grid-e-composicao.md`. Nunca reduza a escala do slide na proporção.
- Slide 1920 × 1080: margem 120, 12 colunas, calha 24. Post 1080 × 1350: margem 72, 6 colunas.
- Peso: título DM Sans 500, texto 400, rótulo e número em DM Mono 500. Segunda metade do título bicolor em `#2c4e64` no fundo claro; em fundo escuro o título fica todo branco.

## Deck, em resumo

Detalhe em `references/aplicacoes-montagem-de-slide.md`. Leia antes de montar qualquer apresentação.

- O formato é o de uso, não o de origem. Vai ser apresentado: 16:9, mesmo sendo proposta. Vai ser lido ou impresso (proposta enviada, leave behind, relatório, contrato): A4 em pé, como em `references/aplicacoes-proposta.md`.
- Textura em no máximo metade dos slides: capa, fechamento, número, frase, placas. Lista longa, etapas, tabela e matriz ficam lisas.
- Capa com texto à esquerda e textura à direita. Na capa e no fechamento a textura sangra até as bordas do slide (topo, base e lado de fora), sem moldura, raio nem margem; painel com raio só em slide interno.
- Palavra-chave em pill, não no rótulo (eyebrow). O rótulo é a categoria ou a seção, um só, acima do título; pill é a palavra-chave ou o público, de uma a quatro. Os dois podem estar na peça, nunca com a mesma palavra. Cada pill tem a largura do próprio texto (`width: fit-content`, em linha com `flex-wrap`), nunca numa grade de colunas iguais.
- Título centralizado em composição simétrica, à esquerda nas outras.
- Um acento laranja por slide liso, num só tipo de elemento. O destaque laranja de gráfico ou tabela conta como esse acento.
- Gráfico com menos de quatro valores vira número, a não ser que o usuário tenha pedido o gráfico.
- Sumário, roteiro e agenda levam só o número e a linha, sem ícone.
- Número da página no canto inferior direito, `03 / 14`. Sem cabeçalho repetido, sem logo nos slides internos, rodapé só pra ressalva.
- Símbolo de fundo só onde o logo não aparece.
- Print não entra. Gráfico é refeito com os dados; sem os dados, fica a conclusão em texto e o número, e a figura é listada como pendência na resposta, nunca como caixa no slide.
- Título com linhas de largura parecida, sem palavra sozinha na última linha: `text-wrap: balance` em todo título e `text-wrap: pretty` no texto, em HTML, sem `<br>` forçando a quebra; quebra ajustada à mão em PowerPoint.
- Slide não tem botão nem link sublinhado. Não copie barra de navegação nem botão do material de origem.
- Slide de case: sem nome de cliente por padrão. O título é o contexto (`Hospital, 300 leitos`), em problema, solução e resultado. Só com o nome autorizado pelo usuário: foto da instalação ou logo do cliente no painel de imagem, pedidos ao usuário. Sem a imagem, textura no lugar, e a foto entra como pendência na resposta. Nunca busque logo de terceiro por conta própria.
- No máximo três níveis de texto por bloco (rótulo, nome, descrição). Passou disso, divida em mais slides.
- Centralize o conteúdo na altura, entre o título e o rodapé. Nada colado em cima com vazio embaixo.
- Evolução em estágios pode usar a mesma ilustração em estados diferentes, do apagado ao vivo.
- Quando um exemplo do guia e a regra escrita divergirem, vale a regra escrita.
- Movimento, só em deck apresentado ao vivo, página de site em HTML e vídeo, quando o usuário pedir ou a peça já tiver: inclua `assets/deheat-motion.js` e marque com `data-m`. Ordem: textura, título, apoio, detalhe. No máximo cinco elementos por slide; tabela e parágrafo longo ficam parados. Nunca escreva animação própria (giro, quique, zoom, letra a letra): pra textura que começa em pixel grosso e fica nítida, use `data-m="nitido"`. Título com `data-m="sobe"` não precisa de `<br>`. Tela que troca de estado sem trocar de seção (quiz, resultado, aba): monte o estado novo e chame `DeHeatMotion.roda(secao)`. Saída não tem animação.

## Outros formatos, em resumo

- **Documento A4** (proposta enviada, relatório, diagnóstico): conteúdo começa no topo da página, sem centralizar na altura; cabeçalho com o nome do documento em mono; número `03 / 11` no rodapé; textura na capa e no fechamento, e no miolo só em faixa. Detalhe em `references/aplicacoes-proposta.md`.
- **Post e carrossel:** um argumento por tela, título até 3 linhas, logo só na capa e no fechamento, número da tela `02 / 10`. Detalhe em `references/aplicacoes-post-e-carrossel.md`.
- **Site e tela de produto:** botão, navegação, formulário e estados de alerta em `references/aplicacoes-site.md`.
- **Vídeo** (vinheta, crédito de fala, cartela, reel, thumbnail): tempos, área segura do 9:16 e arquivo em `references/aplicacoes-video-e-curso.md`.
- **E-mail e newsletter:** 600 px, uma coluna, textura só na imagem do topo, Arial como reserva, selo em caractere (`■ MEDIDO`). Detalhe em `references/aplicacoes-email.md`.
- **Feira e evento:** tamanho da letra pela distância de leitura, versão sem logo e arquivo pra gráfica em `references/aplicacoes-feira-e-evento.md`.
- **Ilustração:** arquivo que termina em `--solta` é peça sem conexão desenhada, só no estado padrão e em fundo claro. Entra sozinha (capa, slide de equipamento, post) e nunca ligada em diagrama. Só bomba de calor, tanque e trocador de placas têm estados e conexões. **Equipamento que não está em `assets/ilustracao/`:** não desenhe nem troque por ícone. Use o nome do equipamento em texto, ou a ilustração mais próxima que exista, e liste a ilustração como pendência.

## Índice das referências

**Marca**

- `references/marca-como-usar.md` · Primeiros passos [Pronto]. Dois testes de quinze minutos pra conhecer o guia usando. Depois, por onde entrar conforme o que você faz.
- `references/marca-posicionamento.md` · Posicionamento [Em decisão]. Categoria, papel, promessa e assinatura. O que a DeHeat é e o que ela não faz.
- `references/marca-personalidade-e-tom.md` · Personalidade e tom [Pronto]. Como a marca é, como fala e como é percebida. Os três tons de conversa e os três testes do conselheiro.
- `references/marca-palavras-proibidas.md` · Palavras proibidas [Pronto]. O que a marca nunca escreve, e por quê.
- `references/marca-submarcas.md` · Submarcas e parceria [Em decisão]. Como assinar produto, método e comunidade, e como o logo fica ao lado de outra marca.
- `references/marca-contatos.md` · Contatos [Pronto]. Site, e-mail e LinkedIn da DeHeat e de quem apresenta. É o que entra no fechamento, na assinatura e no rodapé.

**Fundamentos**

- `references/fundamentos-logo.md` · Logo [Em decisão]. Anatomia, versões por fundo, área de não-interferência, redução e usos proibidos.
- `references/fundamentos-simbolo.md` · Símbolo [Pronto]. Quando o símbolo aparece sozinho e como ele vira imagem.
- `references/fundamentos-cor.md` · Cor [Pronto]. Paleta institucional, fundos, escala tonal e as cores de temperatura.
- `references/fundamentos-tipografia.md` · Tipografia [Pronto]. DM Sans em tudo, DM Mono no dado e no rótulo.
- `references/fundamentos-grid-e-composicao.md` · Grid e composição [Pronto]. Margem, grade e zonas de conteúdo, em proporção, para slide, post e vídeo.
- `references/fundamentos-imagem.md` · Imagem [Em decisão]. O que qualifica uma foto para a marca, e quando a peça é tipográfica.
- `references/fundamentos-texturas.md` · Fundo térmico [Pronto]. A textura da marca. Um mapa de temperatura em pixel, do frio ao quente.
- `references/fundamentos-movimento.md` · Movimento [Em decisão]. Como a marca se move no site e em vídeo. O calor sobe, o pixel fica nítido, uma coisa de cada vez.
- `references/fundamentos-o-numero.md` · O número [Pronto]. O número vem antes do gráfico, e diz de onde veio.
- `references/fundamentos-tabela-e-grafico.md` · Tabela e gráfico [Pronto]. Como o dado aparece quando é mais de um número. Tabela sem caixa, gráfico com uma série em destaque.
- `references/fundamentos-icones.md` · Ícones [Pronto]. Família, traço e como o ícone entra junto de um dado.
- `references/fundamentos-ilustracao.md` · Ilustração e diagrama [Em decisão]. Biblioteca própria de equipamentos térmicos, em traço isométrico.

**Aplicações**

- `references/aplicacoes-que-formato-usar.md` · Que formato usar [Em decisão]. Do que você quer comunicar até o elemento e o layout. O primeiro passo de qualquer peça.
- `references/aplicacoes-variacoes-de-layout.md` · Variações de layout [Em decisão]. Oito modelos de slide e post, com cinco variações cada.
- `references/aplicacoes-montagem-de-slide.md` · Montagem de slide [Pronto]. Deck comercial e qualquer apresentação. As regras que valem pra todo slide, do alinhamento ao número da página.
- `references/aplicacoes-proposta.md` · Proposta [Em decisão]. A proposta em A4, da capa ao fechamento. As partes, o que se repete em cada página e as medidas.
- `references/aplicacoes-feira-e-evento.md` · Feira e evento [Em decisão]. Banner, testeira, roll-up e material de mesa.
- `references/aplicacoes-post-e-carrossel.md` · Post e carrossel [Em decisão]. Post, carrossel e capa da página, no LinkedIn e no Instagram.
- `references/aplicacoes-video-e-curso.md` · Vídeo e curso [Em decisão]. Abertura, crédito de fala, cartela de dado e encerramento.
- `references/aplicacoes-email.md` · E-mail e newsletter [Em decisão]. Newsletter, e-mail de campanha e assinatura, dentro do que o programa de e-mail mostra.
- `references/aplicacoes-site.md` · Site [Em decisão]. Como o site herda o sistema. Página, botão, formulário e tela de produto.

**Recursos**

- `references/recursos-downloads.md` · Downloads [Pronto]. Logo, símbolo, textura, fontes e tokens, prontos pra usar.
- `references/recursos-gerador.md` · Gerador de textura e imagem [Em decisão]. Escolha o formato, a cor e o modelo, escreva o texto e baixe o arquivo pronto.
- `references/recursos-ia.md` · Guia para IA [Em decisão]. Como pôr o kit da marca no Claude, no Gemini e no ChatGPT, e o que a IA nunca decide sozinha.

**Governança**

- `references/governanca-quem-aprova.md` · Quem aprova o quê [Pronto]. Aprovação por tipo de risco, não por tipo de peça. E o checklist antes de publicar.

## Checklist antes de entregar

- [ ] Cada parte tem um objetivo e o elemento certo pra ele
- [ ] Só cores dos tokens, com o azul presente
- [ ] DM Sans e DM Mono, mono só em dado e rótulo
- [ ] Logo do arquivo, na versão certa pro fundo, com a área livre
- [ ] Em deck: textura em no máximo metade dos slides, número de página no canto inferior direito, sem cabeçalho repetido
- [ ] Número antes do gráfico, com o selo de origem (medido, simulado ou estimado), e nenhum número inventado
- [ ] Tabela sem caixa e gráfico com uma série em destaque
- [ ] Nenhuma palavra proibida, e o texto passa nos três testes do conselheiro (`references/marca-personalidade-e-tom.md`)
- [ ] O que ficou marcado pro usuário preencher está listado na resposta

## Todos os arquivos

- assets/deheat-motion.js
- assets/fontes/DMMono-Medium.ttf
- assets/fontes/DMMono-Regular.ttf
- assets/fontes/DMSans-Medium.ttf
- assets/fontes/DMSans-Regular.ttf
- assets/fontes/DMSans.ttf
- assets/fontes/OFL.txt
- assets/icones/chart-line-up.svg
- assets/icones/clock.svg
- assets/icones/currency-circle-dollar.svg
- assets/icones/drop.svg
- assets/icones/factory.svg
- assets/icones/fan.svg
- assets/icones/fire.svg
- assets/icones/gauge.svg
- assets/icones/hospital.svg
- assets/icones/leaf.svg
- assets/icones/lightning.svg
- assets/icones/magnifying-glass.svg
- assets/icones/pipe.svg
- assets/icones/seal-check.svg
- assets/icones/snowflake.svg
- assets/icones/thermometer-cold.svg
- assets/icones/thermometer-hot.svg
- assets/icones/wind.svg
- assets/icones/wrench.svg
- assets/ilustracao/ahu--solta.svg
- assets/ilustracao/bomba--solta.svg
- assets/ilustracao/bomba-de-calor--aquecendo-escuro-limpo.svg
- assets/ilustracao/bomba-de-calor--aquecendo-limpo.svg
- assets/ilustracao/bomba-de-calor--inativa-escuro-limpo.svg
- assets/ilustracao/bomba-de-calor--inativa-limpo.svg
- assets/ilustracao/bomba-de-calor--padrao-escuro-limpo.svg
- assets/ilustracao/bomba-de-calor--padrao-limpo.svg
- assets/ilustracao/bomba-de-calor--resfriando-escuro-limpo.svg
- assets/ilustracao/bomba-de-calor--resfriando-limpo.svg
- assets/ilustracao/caldeira--solta.svg
- assets/ilustracao/chiller-a-agua--solta.svg
- assets/ilustracao/chiller-a-ar--solta.svg
- assets/ilustracao/coletor-de-vapor--solta.svg
- assets/ilustracao/coletor-solar--solta.svg
- assets/ilustracao/compressor--solta.svg
- assets/ilustracao/desaerador--solta.svg
- assets/ilustracao/edificio-comercial--solta.svg
- assets/ilustracao/fancoil--solta.svg
- assets/ilustracao/medidor--solta.svg
- assets/ilustracao/painel-de-dados--solta.svg
- assets/ilustracao/processo-industrial--solta.svg
- assets/ilustracao/purgador--solta.svg
- assets/ilustracao/quadro-eletrico--solta.svg
- assets/ilustracao/queimador--solta.svg
- assets/ilustracao/sensor--solta.svg
- assets/ilustracao/tanque--aquecendo-escuro-limpo.svg
- assets/ilustracao/tanque--aquecendo-limpo.svg
- assets/ilustracao/tanque--inativa-escuro-limpo.svg
- assets/ilustracao/tanque--inativa-limpo.svg
- assets/ilustracao/tanque--padrao-escuro-limpo.svg
- assets/ilustracao/tanque--padrao-limpo.svg
- assets/ilustracao/tanque--resfriando-escuro-limpo.svg
- assets/ilustracao/tanque--resfriando-limpo.svg
- assets/ilustracao/termoacumulacao--solta.svg
- assets/ilustracao/torre-de-resfriamento--solta.svg
- assets/ilustracao/trocador-casco-e-tubo--solta.svg
- assets/ilustracao/trocador-de-placas--em-operacao-escuro-limpo.svg
- assets/ilustracao/trocador-de-placas--em-operacao-limpo.svg
- assets/ilustracao/trocador-de-placas--em-operacao.svg
- assets/ilustracao/trocador-de-placas--inativa-escuro-limpo.svg
- assets/ilustracao/trocador-de-placas--inativa-limpo.svg
- assets/ilustracao/trocador-de-placas--padrao-escuro-limpo.svg
- assets/ilustracao/trocador-de-placas--padrao-limpo.svg
- assets/ilustracao/valvula--solta.svg
- assets/logo/logo-horizontal-3cores-rente.png
- assets/logo/logo-horizontal-3cores-rente.svg
- assets/logo/logo-horizontal-branco-protegido.png
- assets/logo/logo-horizontal-branco-protegido.svg
- assets/logo/logo-horizontal-branco-rente.png
- assets/logo/logo-horizontal-branco-rente.svg
- assets/logo/logo-horizontal-protegido.png
- assets/logo/logo-horizontal-protegido.svg
- assets/logo/logo-horizontal-rente.png
- assets/logo/logo-horizontal-rente.svg
- assets/logo/logo-vertical-rente.png
- assets/logo/logo-vertical-rente.svg
- assets/logo/simbolo-branco.png
- assets/logo/simbolo-branco.svg
- assets/logo/simbolo.png
- assets/logo/simbolo.svg
- assets/termico.js
- assets/texturas/textura-frio-16x9.png
- assets/texturas/textura-quente-16x9.png
- assets/texturas/textura-temp-16x9.png
- assets/texturas/textura-temp-4x5.png
- assets/texturas/textura-temp-9x16.png
- assets/texturas/textura-temp-a4.png
- assets/texturas/textura-temp-painel-1x1.png
- assets/texturas/textura-temp-vale-16x9.png
- assets/tokens.json
