# Tabela e gráfico

Status: Em decisão · No guia: https://deheat-sistema.vercel.app/fundamentos/tabela-e-grafico/

Como o dado aparece quando é mais de um número. Tabela sem caixa, gráfico com uma série em destaque.

Tabela e gráfico seguem a mesma ordem de [O número](https://deheat-sistema.vercel.app/fundamentos/o-numero/): primeiro a conclusão, depois o dado que sustenta. O título diz o que o leitor deve ver. O desenho só confirma.

> **Por quê:** Engenheiro confia em tabela e gráfico, e desconfia de enfeite. Fio fino, número em mono e uma cor de destaque deixam o material com cara de instrumento, que é a mesma lógica da régua e do número em destaque.

## Antes de desenhar

| O que você tem | Forma |
| --- | --- |
| Um número | número em destaque, sem gráfico |
| Até três números paralelos | chips ou faixa de números |
| O mesmo item com vários atributos | tabela de dados |
| Duas ou três opções comparadas | tabela comparativa |
| Quem faz o quê | matriz |
| Itens comparados numa medida só | barras deitadas |
| Uma medida ao longo do tempo | linha |
| Uma medida por período, com um pico | colunas |

Se o gráfico tem menos de quatro valores, ele vira número. Quando quem pediu a peça pediu o gráfico, vale o pedido: o gráfico entra, com o número principal no título. Se a tabela tem mais de sete linhas num slide, ela se divide em dois slides ou vai pro relatório.

## Tabela de dados

- Exemplo no guia: Uma linha em destaque, total com fio forte

| Regra | Como é |
| --- | --- |
| Caixa | não tem. Sem borda em volta, sem fio vertical e sem linha zebrada |
| Fios | um fio forte em cima, fios finos entre as linhas e um fio forte antes do total |
| Cabeçalho | DM Mono, caixa alta, pequeno, na cor de apoio |
| Número | DM Mono, alinhado à direita |
| Unidade | vai no cabeçalho, uma vez. Não se repete em cada célula |
| Texto | DM Sans, alinhado à esquerda. A primeira coluna leva o peso médio |
| Destaque | uma linha, com fundo azul 50 e um fio laranja na borda. Nunca texto colorido |
| Vazio | travessão, nunca zero nem célula em branco |
| Maturidade | o nível vai no bloco da [régua de maturidade](https://deheat-sistema.vercel.app/fundamentos/cor/), não escrito por extenso |

## Tabela comparativa

Quando a tabela compara opções, cada opção é uma coluna e a recomendada leva o fundo azul 50 de cima a baixo.

- Exemplo no guia: A coluna recomendada em destaque

A DeHeat apresenta as opções e o custo real de cada uma. A tabela mostra todas com o mesmo peso de texto, e o destaque só marca qual delas o estudo sustenta.

## Matriz

Matriz de responsabilidade, de risco ou de prioridade. A letra vai num quadrado, e o peso do quadrado segue o peso do papel.

- Exemplo no guia: Matriz de responsabilidade

- Exemplo no guia: A mesma matriz em fundo escuro

## Gráfico

Uma série leva o destaque e o resto recua. O título é a conclusão, escrita em frase.

- Exemplo no guia: Barras deitadas, uma em destaque

- Exemplo no guia: Colunas, o pico em destaque

- Exemplo no guia: Antes e depois

- Exemplo no guia: Em fundo escuro

### Cores do gráfico

Séries de gráfico. Uma série leva o destaque e o resto recua. No máximo três séries com cor. Em fundo escuro, a base e o contexto trocam pelos valores -escuro.
- base: #2c4e64 (Série principal)
- contexto: #b4c7d3 (O que serve de comparação: antes, média, demais itens)
- destaque: #ef7c3d (A série ou a barra de que a peça fala. Uma por gráfico)
- modelo: #40c3b2 (Simulado, previsto, gêmeo digital)
- base-escuro: #b4c7d3 (Série principal em fundo escuro)
- contexto-escuro: #3f6077 (Comparação em fundo escuro)

| Papel | Cor | Quando |
| --- | --- | --- |
| Base | azul | gráfico de uma série só, sem destaque |
| Contexto | azul 200 | o que serve de comparação: o antes, a média, os outros itens |
| Destaque | laranja | a barra ou a linha de que o título fala. Uma por gráfico |
| Modelo | turquesa | simulado, previsto, gêmeo digital, ao lado do medido |

No máximo três séries com cor. A quarta em diante vira contexto, ou o gráfico se divide em gráficos pequenos lado a lado.

> **Por quê:** As cores institucionais sozinhas não separam série. Terracota e verde ficam quase iguais pra quem tem daltonismo. O laranja e o turquesa já são as cores de dado da marca e se distinguem do azul em qualquer visão. Como eles têm pouco contraste com o branco, todo destaque leva o valor escrito ao lado.

### Traço e rótulo

| Regra | Como é |
| --- | --- |
| Barra e coluna | finas, com o espaço maior que a barra. Ponta com raio de 4 e base reta |
| Linha | 2 px na tela, 4 px no slide de 1920. Ponto só no fim da linha |
| Grade | só fios horizontais, finos, na cor do fio da tabela. Sem moldura |
| Eixo | DM Mono pequeno, na cor de apoio. A unidade vai no subtítulo |
| Rótulo | o nome vai junto da série, sem caixa de legenda. Valor escrito só no destaque e no último ponto |
| Texto | sempre na cor de texto. Quem leva a cor é a barra ou a linha |
| Fonte | embaixo, dizendo se o dado é [medido ou estimado](https://deheat-sistema.vercel.app/fundamentos/o-numero/) |

### Cada régua no seu assunto

A [régua de temperatura](https://deheat-sistema.vercel.app/fundamentos/cor/) só colore gráfico em que a medida é temperatura. Maturidade usa os blocos da régua de maturidade. Nos outros casos valem as cores do gráfico, acima.

**Faz · Redesenhar**
O gráfico que sai do software de simulação é redesenhado com estas regras antes de entrar em slide, proposta ou post.

**Não faz · Colar o print**
Print de planilha ou de software, pizza, rosca, 3D, sombra, degradê na barra, dois eixos verticais no mesmo gráfico.

## Pra IA

Quem gera tabela ou gráfico com IA pode colar este bloco no pedido:

```
Tabela DeHeat: sem borda externa, sem fio vertical, sem zebra. Fio superior #0f1b24, fios entre linhas #e2e5e6.
Cabeçalho em DM Mono caixa alta pequeno, cor #5f6c73. Números em DM Mono alinhados à direita, unidade só no cabeçalho.
Destaque de linha ou coluna: fundo #eef3f6. Célula vazia: travessão.
Gráfico DeHeat: título é a conclusão em frase. Uma série em destaque #ef7c3d, as outras em #b4c7d3.
Série única sem destaque: #2c4e64. Simulado ou previsto: #40c3b2. No máximo três séries com cor.
Barras finas com ponta de raio 4, linha de 2 px, grade só horizontal #e2e5e6, sem moldura.
Eixos em DM Mono na cor #5f6c73, textos em DM Sans na cor #0f1b24. Sem legenda em caixa: nome ao lado da série.
Nunca pizza, rosca, 3D, sombra, degradê ou dois eixos verticais. Fonte embaixo, dizendo se o dado é medido ou estimado.
Fundo escuro #0f1b24: série base #b4c7d3, contexto #3f6077, fios #26394a.
```

> **Em decisão (proposta atual, pode mudar):** Os dados dos exemplos são fictícios.
