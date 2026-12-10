# Cor

Status: Em decisão · No guia: https://deheat-sistema.vercel.app/fundamentos/cor/

Paleta institucional, fundos, escala tonal e as cores de temperatura.

A marca tem dois grupos de cor. As institucionais são a base de toda peça. As de temperatura aparecem onde tem calor ou número.

## Institucionais

Pelo menos uma está presente em toda peça.
- azul: #2c4e64 (Cor do logo. Registro Clareza.)
- terracota: #8f4e3d (Registro Inconformismo.)
- verde: #5a7a49 (Registro Causa e Comunidade.)

O azul é a cor da marca. O verde entra em usos pontuais, como sustentabilidade ou uma categoria do blog, e não abre capa, apresentação comercial, proposta nem topo do site.

> **Em decisão (proposta atual, pode mudar):** Em definição: uma cor por tema da governança de ativos térmicos (sustentabilidade em verde, dados em cinza, manutenção em azul, investimento em vermelho). O cinza e o vermelho ainda não existem nos tokens. Até a decisão, as quatro lentes não têm cor própria: cada uma é marcada pelo ícone e pelo nome, na cor do texto.

## Fundos

Peça clara em branco ou azul 50. Peça escura em azul 900. O quente escuro só onde a textura quente cobre a peça.
- branco: #ffffff
- azul-50: #eef3f6
- azul-900: #0f1b24
- quente-escuro: #2a1411 (Só quando a textura quente cobre a peça, no fechamento e na chamada)

Claro e escuro convivem na mesma marca. O que muda de uma peça pra outra é o fundo, não a paleta.

O quente escuro, `#2a1411`, é o tom mais escuro da rampa quente. Ele só vira fundo quando a textura quente cobre a peça, no fechamento e na chamada, pra a textura não terminar num corte contra o azul. Fora disso, o fundo escuro é o azul 900.

## Texto em cada fundo

| Uso | Fundo claro | Fundo escuro |
| --- | --- | --- |
| Título e texto | `#0f1b24` | `#ffffff` |
| Texto de apoio, legenda, rótulo | `#5f6c73` | `#a9b6bd` |
| Fio de tabela, divisória, contorno | `#e2e5e6` | `#2c3943` |

No fundo escuro, o texto de apoio nunca é o branco com transparência: a cor muda conforme o que está atrás. Os valores estão nos grupos `texto` e `texto-escuro` dos tokens.

> **Por quê:** Branco e azul passam tecnologia e deixam o dado em primeiro plano. A areia não é fundo de peça: entra como apoio pontual, em faixa, card ou fundo de foto.

## Secundárias e apoio

Nunca superam as principais em proporção. Nunca no logo.
- navy: #1d323d
- verde-escuro: #2f3f27
- terracota-escuro: #63352c

Texto de apoio, destaque, ícone. Evitar como fundo.
- azul-claro: #467b9d
- verde-claro: #97c97c
- terracota-claro: #ca715a

Branco é o fundo claro padrão. A areia é apoio pontual (faixa, card, fundo de foto). Preto e cinza só em texto.
- areia: #f6ebd8 (Apoio pontual, não é fundo de peça)
- branco: #ffffff (Fundo claro padrão)
- grafite: #333333 (Só texto)
- preto: #000000 (Só texto)

## Escala tonal

A paleta dá as cores, e a escala dá a hierarquia. Sem escala, cada peça inventa a sua. O tom mais escuro de terracota vai em fundo claro e o mais claro vai em fundo escuro.

Completa a paleta com tons intermediários.
- ink: #142a35
- navy: #1d323d
- principal: #2c4e64
- blue2: #45677d
- apoio: #4d7085
- muted: #667983

- escuro: #713b31
- principal: #8f4e3d
- claro: #b86d56
- terra2: #bd755f
- sobre-escuro: #e6b89c

- escuro: #34482d
- principal: #5a7a49
- claro: #68a07a
- sobre-escuro: #97c97c

## Temperatura

Do frio ao quente. Só pra temperatura e dado, nunca pra maturidade ou progresso.
- frio: #152d50
- violeta: #5a3a6a
- magenta: #9c3150
- laranja: #ef7c3d
- ambar: #f0c060

Essas cores só aparecem em temperatura e dado: o [fundo térmico](https://deheat-sistema.vercel.app/fundamentos/texturas/), a régua, o número em destaque e os estados da ilustração. Nunca viram cor institucional. O âmbar e o laranja são candidatos a cor de botão de chamada.

- Régua de temperatura, do frio ao quente, em fundo claro: #152d50, #5a3a6a, #9c3150, #ef7c3d, #f0c060
- Régua de temperatura, do frio ao quente, em fundo escuro: #152d50, #5a3a6a, #9c3150, #ef7c3d, #f0c060

## Maturidade

A régua de temperatura não serve pra maturidade nem pra progresso, porque azul lê como frio e ruim e o nível D não é nenhuma das duas coisas. Maturidade ganha uma régua própria.

- Régua de maturidade, do nível D ao A+, em fundo claro: #dfe7ec, #b4c7d3, #7f9fb3, #2c4e64, #0f1b24
- Régua de maturidade, do nível D ao A+, em fundo escuro: #2a3f4f, #3f6077, #7f9fb3, #b4c7d3, #eef3f6

A régua de temperatura é um gradiente contínuo. A de maturidade é feita de blocos, um por nível, na escala do azul: a cor ganha peso conforme o nível sobe, escurece em fundo claro e clareia em fundo escuro.

> **Por quê:** Bloco separa nível, gradiente mostra faixa. Na escala do azul os níveis se distinguem até em preto e branco e não disputam com as cores de temperatura.

## Gráfico

As cores de série de gráfico ficam em [Tabela e gráfico](https://deheat-sistema.vercel.app/fundamentos/tabela-e-grafico/).

> **Atenção:** Os valores desta página vêm do arquivo [/tokens.json](https://deheat-sistema.vercel.app/tokens.json), que é a fonte. Nenhuma peça usa cor fora dele.
