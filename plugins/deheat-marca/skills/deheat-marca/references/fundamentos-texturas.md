# Fundo térmico

Status: Em decisão · No guia: https://deheat-sistema.vercel.app/fundamentos/texturas/

A textura da marca. Um mapa de temperatura em pixel, do frio ao quente.

O fundo térmico é a textura da DeHeat. É um mapa de temperatura em pixel, que sai de um ponto quente e esfria até o fundo da peça. A borda se desfaz aos poucos em vez de terminar num corte, e o desenho lembra leitura de sensor.

- Exemplo no guia: Rampa de temperatura, o padrão
- Exemplo no guia: Rampa fria

> **Por quê:** O pixel não usa desfoque nem sombra, então sobrevive a PDF comprimido e a impressão, e não se confunde com o desfoque que virou marca de material feito por IA. Ele conversa com a ilustração, que também é chapada. E assina a peça sem o logo, o que resolve a palestra técnica em evento que não aceita logo de empresa.

## Nitidez é maturidade

O pixel tem um sentido. Pixel grosso é pouco dado e pouca clareza. Conforme a maturidade do cliente sobe, a imagem fica mais nítida. A DeHeat é a lente.

- Exemplo no guia: Pouco dado
- Exemplo no guia: Primeiras medições
- Exemplo no guia: Dado confiável

O pixel nunca é mais grosso do que o dado que a peça mostra. Pixel grande demais ao lado de um gráfico fino dispersa. E o tamanho do pixel acompanha o tamanho da peça: fino demais, ele perde a textura e vira degradê.

## Oito formas

Não existe um fundo único carimbado em tudo. Cada forma deixa a área lisa num lugar diferente, e é o lugar do texto que decide qual entra. Todas giram pros quatro lados.

- Exemplo no guia: Encosta · painel e capa
- Exemplo no guia: Subida · faixa e base
- Exemplo no guia: Vale · número no meio
- Exemplo no guia: Pico · título em cima
- Exemplo no guia: Chama · texto no canto oposto
- Exemplo no guia: Lateral · coluna ao lado do texto
- Exemplo no guia: Faixa · banner e divisória
- Exemplo no guia: Mancha · fundo inteiro

A forma nunca fica centralizada. Ela nasce de baixo ou de um canto e cresce pra cima, grande. Forma circular não faz parte da família.

## Rampas

Todas nos [tokens](https://deheat-sistema.vercel.app/tokens.json).

- Exemplo no guia: Temperatura, o padrão
- Exemplo no guia: Frio, abre
- Exemplo no guia: Quente, fecha
- Exemplo no guia: Verde
- Exemplo no guia: Marrom
- Exemplo no guia: Claro

| Rampa | Onde |
| --- | --- |
| Temperatura | padrão. Vai do azul 900 ao âmbar |
| Frio | abertura de apresentação e de carrossel, assunto de refrigeração |
| Quente | fechamento e chamada |
| Verde e marrom | material mais neutro, em que a temperatura não é o assunto |
| Claro | peça de fundo branco |

Apresentação e carrossel abrem no frio e fecham no quente, na chamada.

> **Em decisão (proposta atual, pode mudar):** Em definição: a versão clara em verde e nas outras cores, além de areia e azul.

## Texto e textura

Título curto pode ir direto sobre a parte escura da textura. Texto longo pede uma área lisa, e são três jeitos de resolver:

| Jeito | Como é |
| --- | --- |
| Painel | a textura ocupa uma parte do quadro e o texto fica na parte lisa |
| Placa | a textura ocupa o quadro e o texto vai num cartão liso por cima |
| Respiro | a textura se desfaz antes de chegar no texto |

Quanto de textura entra em cada tipo de conteúdo está em [Que formato usar](https://deheat-sistema.vercel.app/aplicacoes/que-formato-usar/), e os modelos em [Variações de layout](https://deheat-sistema.vercel.app/aplicacoes/variacoes-de-layout/).

## Chapado, sem volume

O pixel é cor chapada. Sem sombra, sem desfoque e sem leitura tridimensional.

**Faz · Pixel chapado**
Quadrado de cor sólida, com degraus de cor próximos entre vizinhos.

**Não faz · Volume**
Sombra projetada, borda desfocada, espessura ou blocos em perspectiva.

## Com foto e ilustração

A textura não passa por cima de foto. Com foto ela fica atrás, em azul tonal quase sem cor, ou sai da peça.

Em definição: o pixel como tratamento da própria imagem, com parte da foto ou da ilustração em pixel e parte nítida.

> **Em decisão (proposta atual, pode mudar):** Em definição: um elemento de cor pros layouts de imagem em fundo branco, sem textura, como uma linha ou a régua em divisória.

## Movimento

Em vídeo e no site a forma fica parada. Um pulso nasce no núcleo quente e atravessa a textura até a borda. O ritmo segue a temperatura.

- Exemplo no guia: O pulso na rampa de temperatura

| Rampa | Ciclo |
| --- | --- |
| Frio | perto de 14 s |
| Temperatura | perto de 7 s |
| Quente | perto de 5 s |

**Não faz · Movimento sem direção**
Partes que giram cada uma pra um lado, ou que se movem sem relação entre si.

## Como ela chega em cada ferramenta

A textura sai do [gerador](https://deheat-sistema.vercel.app/recursos/gerador/) como arquivo pronto.

| Ferramenta | Arquivo | Como aplicar |
| --- | --- | --- |
| PowerPoint, Google Slides, Canva | PNG | imagem de fundo do slide ou recortada num quadro |
| Word, proposta e relatório | PNG em A4 | na capa e no fechamento. No miolo, só numa faixa na abertura de capítulo ou ao lado do número principal, até um quarto da página |
| Figma e Illustrator | SVG | vetor editável, com uma camada por cor |
| Gráfica, banner e estande | SVG ou PNG grande | o pixel é quadrado e chapado, sem degradê pra gráfica errar |
| Slide e site com movimento | vídeo | [loop de 7 segundos](https://deheat-sistema.vercel.app/texturas/textura-temp-16x9.mp4) como fundo |
| IA, GPT e Claude | PNG pronto | a IA recebe o arquivo pronto e este guia como referência |
