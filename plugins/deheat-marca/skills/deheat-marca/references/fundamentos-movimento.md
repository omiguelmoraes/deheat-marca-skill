# Movimento

Status: Em decisão · No guia: https://deheat-sistema.vercel.app/fundamentos/movimento/

Como a marca se move no site e em vídeo. O calor sobe, o pixel fica nítido, uma coisa de cada vez.

O movimento da DeHeat vem dos mesmos elementos da marca parada: a textura, o número, o selo, a sequência, a régua e o logo. Nenhum efeito novo entra só porque a peça se mexe.

## Princípios

1. **O calor sobe.** Tudo entra de baixo pra cima, como a textura. Nada gira, quica ou vem de lado.
2. **Do pixel pro nítido.** A imagem começa em pixel grosso e afina. É a ideia de maturidade virando movimento.
3. **Um movimento por vez.** Primeiro o fundo, depois o texto, depois o detalhe. Nunca os três juntos.
4. **Devagar e firme.** Entradas de 0,5 a 0,8 segundo, desacelerando no fim. Depois de entrar, a peça para.

## No site

Cada quadro é uma seção de página. As cenas repetem sozinhas; clique pra rodar de novo. Os botões de cor e de forma trocam a textura de todas ao mesmo tempo.

| Cena | O que se move | Onde usar |
| --- | --- | --- |
| Abertura de página | a textura sobe, depois o título entra linha a linha | topo de página |
| Do pixel pro nítido | a textura afina do pixel grosso até o normal | abertura de seção sobre maturidade e método |
| Número | o número conta até o valor, o fio cresce, o selo e a frase fecham | resultado e case |
| Cards em cascata | os cards entram um depois do outro | lista de frentes, etapas, serviços |
| Régua | a barra enche até o nível e o marcador acompanha | diagnóstico e maturidade |
| Entrada do logo | as três partes do símbolo se encaixam, o nome abre, a frase vem por último | abertura e fechamento de vídeo, tela de carregamento |

No hover, card e botão crescem no máximo 2%. Nada muda de cor nem ganha sombra.

## Em reels

Em 9:16. Cada quadro é uma cena de 4 a 7 segundos, e um reel é uma sequência delas.

| Cena | O que se move | Quando |
| --- | --- | --- |
| Abertura com frase | a frase entra palavra por palavra, no ritmo da fala | primeiro quadro |
| Dado | a placa sobe, o número conta, o selo fecha | resultado |
| Sequência | um passo por batida: o número salta e o texto acompanha | como funciona, etapas |
| Troca de cena e fechamento | uma cortina de pixel sobe, troca a cena e o logo fecha | entre cenas e no fim |

## Em slides

Deck e página em HTML podem ter o mesmo movimento. O arquivo [`deheat-motion.js`](https://deheat-sistema.vercel.app/deheat-motion.js) aplica as entradas a partir de uma marcação no HTML, e o movimento roda quando o slide entra na tela. Em PDF e impressão o slide sai parado, com tudo no lugar.

| Marcação | Onde vai | O que faz |
| --- | --- | --- |
| `data-m="textura"` | no bloco que envolve a textura | sobe e aparece, sempre primeiro |
| `data-m="sobe"` | no título | sobe de trás de uma máscara, linha a linha. As linhas são as que o navegador quebrou, sem `<br>` |
| `data-m="nitido"` | no bloco que envolve a textura | começa em pixel grosso e fica nítida em quatro degraus (a cena "Do pixel pro nítido") |
| `data-m="aparece"` | em rótulo, apoio, selo, card | sobe um pouco e aparece |
| `data-m="conta"` | no número | conta do zero até o valor escrito |
| `data-m="cresce"` | em fio, barra e régua | cresce da esquerda |
| `data-m="palavras"` | em frase de vídeo | entra palavra por palavra |

- A ordem de entrada é a ordem do HTML. Não precisa definir atraso.
- Seção mais alta que a tela anima quando 40% da altura da tela está nela.
- No máximo cinco elementos com movimento por slide. Tabela, parágrafo longo e número de página entram parados.
- Movimento só na primeira vez que o slide aparece numa apresentação ao vivo. Em material enviado pra ler, sem movimento.
- Tela que troca de estado sem trocar de seção (pergunta do quiz, resultado, aba de painel): monte o estado novo e chame `DeHeatMotion.roda(secao)`. As entradas rodam de novo, na mesma ordem. Nunca escreva uma transição própria pra isso.
- Saída não tem animação. O elemento sai junto com a seção, e entre cenas de vídeo a troca é a cortina de pixel.

## Em vídeo

Vale o mesmo movimento, nos mesmos tempos: vinheta, cartela, crédito de fala e reel usam as cenas desta página. Se o vídeo é montado a partir de HTML gravado, use as mesmas marcações `data-m`. No editor de vídeo (Premiere, After Effects, CapCut), reproduza à mão: entrada de baixo pra cima, desacelerando, uma coisa por vez, sem os efeitos prontos do editor.

## Tempos

| Elemento | Duração | Como entra |
| --- | --- | --- |
| Textura | 1,6 s | sobe 28% da altura e aparece |
| Linha de título | 0,7 s, 0,12 s entre linhas | sobe de trás de uma máscara |
| Palavra, em reel | 0,5 s, 0,14 a 0,16 s entre palavras | sobe de trás de uma máscara |
| Texto de apoio, selo e rótulo | 0,6 s | sobe um pouco e aparece, sempre depois do título |
| Número | 1,4 s | conta do zero ao valor, desacelerando |
| Fio e régua | 1,6 a 2,2 s | cresce da esquerda |
| Card | 0,6 s, 0,14 s entre cards | sobe um pouco e aparece |
| Cortina de pixel | 1,2 s | sobe até cobrir e abre |

A curva é sempre de desaceleração: rápido no começo, suave no fim. Depois da entrada, só a textura continua se movendo, no [pulso](https://deheat-sistema.vercel.app/fundamentos/texturas/#movimento) da rampa.

**Não faz · O que não entra**
Giro, quique, zoom rápido, texto digitado letra a letra, brilho, sombra animada e transição de lado. Também não entra movimento em material de leitura: proposta, relatório e tabela ficam parados.

> **Em decisão (proposta atual, pode mudar):** Falta testar os reels em vídeo no Instagram e medir o peso das cenas num site real antes de fechar os tempos.
