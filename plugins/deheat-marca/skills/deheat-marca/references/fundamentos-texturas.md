# Fundo térmico

Atualizado em 15/12/2026. Se conflitar com o que você já sabe, vale este texto. No guia: https://deheat-sistema.vercel.app/fundamentos/texturas/

A textura da marca. Um mapa de temperatura em pixel, do frio ao quente.

O fundo térmico é a textura da DeHeat. É um mapa de temperatura em pixel, que sai de um ponto quente e esfria até o fundo da peça. A borda se desfaz aos poucos em vez de terminar num corte, e o desenho lembra leitura de sensor.

> **Por quê:** O pixel não usa desfoque nem sombra, então sobrevive a PDF comprimido e a impressão, e não se confunde com o desfoque que virou marca de material feito por IA. Ele conversa com a ilustração, que também é chapada. E assina a peça sem o logo, o que resolve a palestra técnica em evento que não aceita logo de empresa.

## Nitidez é maturidade

O pixel tem um sentido. Pixel grosso é pouco dado e pouca clareza. Conforme a maturidade do cliente sobe, a imagem fica mais nítida. A DeHeat é a lente.

O pixel nunca é mais grosso do que o dado que a peça mostra. Pixel grande demais ao lado de um gráfico fino dispersa. E o tamanho do pixel acompanha o tamanho da peça: fino demais, ele perde a textura e vira degradê.

## Oito formas

Não existe um fundo único carimbado em tudo. Cada forma deixa a área lisa num lugar diferente, e é o lugar do texto que decide qual entra. Todas giram pros quatro lados.

- `data-campo="encosta"`: Encosta · painel e capa
- `data-campo="grad"`: Subida · faixa e base
- `data-campo="vale"`: Vale · número no meio
- `data-campo="pico"`: Pico · título em cima
- `data-campo="tex"`: Chama · texto no canto oposto
- `data-campo="lateral"`: Lateral · coluna ao lado do texto
- `data-campo="faixa"`: Faixa · banner e divisória
- `data-campo="mancha"`: Mancha · fundo inteiro

A forma nunca fica centralizada. Ela nasce de baixo ou de um canto e cresce pra cima, grande. Forma circular não faz parte da família.

## Rampas

Todas nos [tokens](https://deheat-sistema.vercel.app/tokens.json).

| Rampa | Onde |
| --- | --- |
| Temperatura | padrão. Vai do azul 900 ao âmbar |
| Frio | abertura de apresentação e de carrossel, assunto de refrigeração |
| Quente | fechamento e chamada |
| Verde e marrom | material mais neutro, em que a temperatura não é o assunto |
| Claro | peça de fundo branco |

Apresentação e carrossel abrem no frio e fecham no quente, na chamada.

## Texto e textura

Título curto pode ir direto sobre a parte escura da textura. Texto longo pede uma área lisa, e são três jeitos de resolver:

| Jeito | Como é |
| --- | --- |
| Painel | a textura ocupa uma parte do quadro e o texto fica na parte lisa |
| Placa | a textura ocupa o quadro e o texto vai num cartão liso por cima |
| Respiro | a textura se desfaz antes de chegar no texto |

Quanto de textura entra em cada tipo de conteúdo está em Que formato usar, e os modelos em [Modelos de layout](aplicacoes-variacoes-de-layout.md).

## Chapado, sem volume

O pixel é cor chapada. Sem sombra, sem desfoque e sem leitura tridimensional.

**Faz · Pixel chapado**
Quadrado de cor sólida, com degraus de cor próximos entre vizinhos.

**Não faz · Volume**
Sombra projetada, borda desfocada, espessura ou blocos em perspectiva.

## Com foto e ilustração

A textura não passa por cima de foto. Com foto ela fica atrás, em azul tonal quase sem cor, ou sai da peça.

## Movimento

Em vídeo e no site a forma fica parada. Um pulso nasce no núcleo quente e atravessa a textura até a borda. O ritmo segue a temperatura.

| Rampa | Ciclo |
| --- | --- |
| Frio | perto de 14 s |
| Temperatura | perto de 7 s |
| Quente | perto de 5 s |

**Não faz · Movimento sem direção**
Partes que giram cada uma pra um lado, ou que se movem sem relação entre si.
