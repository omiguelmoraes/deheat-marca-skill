# Cor

Atualizado em 15/12/2026. Se conflitar com o que você já sabe, vale este texto. No guia: https://deheat-sistema.vercel.app/fundamentos/cor/

Paleta institucional, fundos, escala tonal e as cores de temperatura.

A marca tem dois grupos de cor. As institucionais são a base de toda peça. As de temperatura aparecem onde tem calor ou número.

## Institucionais

Pelo menos uma está presente em toda peça.
- azul: #2c4e64 (Cor do logo. Registro Clareza.)
- terracota: #8f4e3d (Registro Inconformismo.)
- verde: #5a7a49 (Registro Causa e Comunidade.)

O azul é a cor da marca. O verde entra em usos pontuais, como sustentabilidade ou uma categoria do blog, e não abre capa, apresentação comercial, proposta nem topo do site.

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

## Temperatura

Do frio ao quente. Só pra temperatura e dado, nunca pra maturidade ou progresso.
- frio: #152d50
- violeta: #5a3a6a
- magenta: #9c3150
- laranja: #ef7c3d
- ambar: #f0c060

Essas cores só aparecem em temperatura e dado: o [fundo térmico](fundamentos-texturas.md), a régua, o número em destaque e os estados da ilustração. Nunca viram cor institucional.

- Régua de temperatura, do frio ao quente, em fundo claro: #152d50, #5a3a6a, #9c3150, #ef7c3d, #f0c060
- Régua de temperatura, do frio ao quente, em fundo escuro: #152d50, #5a3a6a, #9c3150, #ef7c3d, #f0c060

## Destaque

Cada slide liso ou página de documento leva um acento em laranja `#ef7c3d`, num só tipo de elemento: a linha das etapas, os ícones, um número, o preço ou as setas.

- O destaque laranja de um gráfico ou de uma tabela conta como esse acento. Com ele na página, nada mais fica laranja.
- Nunca em texto corrido nem no selo de origem.
- Página de texto, sumário, tabela e matriz densas ficam sem acento.

## Maturidade

A régua de temperatura não serve pra maturidade nem pra progresso, porque azul lê como frio e ruim, e nível baixo não é nenhuma das duas coisas. Maturidade ganha uma régua própria, de cinco níveis.

- Régua de maturidade, cinco níveis, do mais baixo ao mais alto, em fundo claro: #dfe7ec, #b4c7d3, #7f9fb3, #2c4e64, #0f1b24
- Régua de maturidade, cinco níveis, do mais baixo ao mais alto, em fundo escuro: #2a3f4f, #3f6077, #7f9fb3, #b4c7d3, #eef3f6

A régua de temperatura é um gradiente contínuo. A de maturidade é feita de blocos, um por nível, na escala do azul: a cor ganha peso conforme o nível sobe, escurece em fundo claro e clareia em fundo escuro.

O guia define só a forma e a cor. O nome de cada nível vem do método em uso, e quem pede a peça informa. Sem o nome, a régua sai com a posição, de 1 a 5.

> **Por quê:** Bloco separa nível, gradiente mostra faixa. Na escala do azul os níveis se distinguem até em preto e branco e não disputam com as cores de temperatura.

## Gráfico

As cores de série de gráfico ficam em [Tabela e gráfico](fundamentos-tabela-e-grafico.md).

> **Atenção:** Os valores desta página vêm do arquivo [/tokens.json](https://deheat-sistema.vercel.app/tokens.json), que é a fonte. Nenhuma peça usa cor fora dele.
