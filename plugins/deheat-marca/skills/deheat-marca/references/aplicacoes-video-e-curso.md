# Vídeo e curso

Status: Em decisão · No guia: https://deheat-sistema.vercel.app/aplicacoes/video-e-curso/

Abertura, crédito de fala, cartela de dado e encerramento.

Vídeo usa as mesmas peças do deck: textura, número, selo e logo. A escala de texto está em [Tipografia](https://deheat-sistema.vercel.app/fundamentos/tipografia/#escala-por-formato), a margem em [Grid e composição](https://deheat-sistema.vercel.app/fundamentos/grid-e-composicao/#outros-formatos) e o movimento em [Movimento](https://deheat-sistema.vercel.app/fundamentos/movimento/).

O conteúdo educacional explica o problema e as possibilidades. Ele não ensina a executar o serviço.

## Formatos

| Formato | Tamanho | Onde |
| --- | --- | --- |
| Horizontal | 1920 × 1080 | YouTube, curso, evento, LinkedIn |
| Vertical | 1080 × 1920 | reels, stories, shorts |
| Thumbnail | 1280 × 720 | capa do YouTube e do curso |

## As peças

| Peça | Como é | Tempo |
| --- | --- | --- |
| Vinheta de abertura | a entrada do logo sobre azul 900 ou sobre a textura fria | até 3 s |
| Título | rótulo e título à esquerda, textura à direita, como a capa do deck | 3 a 4 s |
| Crédito de fala | nome em DM Sans 500 e cargo em 400 na cor de apoio, numa placa lisa azul 900, raio 16, no canto inferior esquerdo dentro da margem | 5 s, entra com o primeiro corte da fala |
| Cartela de dado | número em DM Mono com selo e uma linha que explica, como o slide de número | 4 a 6 s, o número para pelo menos 2,5 s depois de contar |
| Frase na tela | uma frase por cartela, entrando palavra por palavra | tempo de ler: 1 s a cada 3 palavras, mais 1 s |
| Encerramento | logo, site e a chamada sobre a textura quente | 3 a 5 s |

- Uma peça por vez na tela. Crédito de fala não divide a tela com frase nem com cartela.
- O crédito sai depois de 5 s, sem animação de saída. Entre cenas, a troca é a cortina de pixel.
- A cartela de dado segue [O número](https://deheat-sistema.vercel.app/fundamentos/o-numero/): selo de origem, nada inventado.
- Overlay transparente (crédito, cartela pra pôr sobre a gravação) leva o texto sempre numa placa, nunca solto sobre a imagem.

## Vertical

O topo e a base do 9:16 ficam embaixo da interface do app: 260 px no topo e 380 na base são só fundo e textura. Título e número ficam no meio, com 64 px de margem nas laterais. O reel precisa fazer sentido sem som, então toda fala importante vira frase na tela.

## Legenda

DM Sans 500 em branco, 44 px no horizontal, até duas linhas de 32 caracteres, centralizada sobre uma faixa azul 900 a 80%. Fica acima do crédito de fala quando os dois aparecem.

## Thumbnail

Título de até cinco palavras, de 120 a 160 px, sobre a textura. Logo pequeno num canto. Número grande quando o vídeo é sobre um resultado, com o selo. Sem rosto recortado com contorno, seta ou emoji.

## Arquivo

| Uso | Formato |
| --- | --- |
| Vídeo final | MP4 H.264, 30 qps, no tamanho do formato |
| Overlay com transparência | MOV ProRes 4444 ou WebM com alfa |
| Thumbnail | PNG ou JPG |

> **Em decisão (proposta atual, pode mudar):** Em definição: o template pra baixar, a trilha sonora e se o curso tem uma abertura própria.
