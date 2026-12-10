# Grid e composição

Status: A fazer · No guia: https://deheat-sistema.vercel.app/fundamentos/grid-e-composicao/

Margem, grade e zonas de conteúdo, em proporção, para slide, post e vídeo.

A grade existe pra que duas pessoas diferentes cheguem em peças parecidas. Ela é uma só, descrita em proporção, e vale pros três formatos que a DeHeat mais usa.

## A grade em proporção

Tudo sai da largura do quadro.

| Medida | Regra | Em 1920 | Em 1280 | Em 1080 |
| --- | --- | --- | --- | --- |
| Margem | 1/16 da largura | 120 | 80 | 72 |
| Colunas | 12 no horizontal, 6 no vertical | 12 | 12 | 6 |
| Calha | 1/80 da largura no horizontal | 24 | 16 | 24 |
| Passo de espaçamento | múltiplos de 8 | 8 | 8 | 8 |

Os valores são arredondados pro múltiplo de 8 mais próximo. Em 1080 a conta da margem dá 67,5 e fica 72.

## Slide 1920 × 1080

- Exemplo no guia: Slide e vídeo 16:9

O título começa em 160, o conteúdo ocupa de 400 a 940 e o rodapé fica em 1000. O 1280 × 720 é o mesmo desenho multiplicado por 2/3.

- Exemplo no guia: Slide 1280 × 720

## Post 1080 × 1350

- Exemplo no guia: Post 4:5

No vertical a grade cai pra 6 colunas. Duas colunas de texto lado a lado não cabem com leitura confortável: o texto ocupa as 6 e a imagem entra acima ou abaixo.

## Outros formatos

| Formato | Margem | Colunas | Observação |
| --- | --- | --- | --- |
| Documento A4 | 18 mm | 6, calha 5 mm | conteúdo começa no topo da página, sem centralizar na altura |
| Site no computador | 80 px | 12, calha 24 | conteúdo até 1280 px de largura |
| Site no celular | 24 px | 4, calha 16 | uma coluna de texto; imagem acima ou abaixo |
| Tela de produto | 32 px, 16 no celular | 12, calha 16 | blocos em cartão com raio 16 |
| Impresso de feira | 1/16 da largura, como no slide | 6 a 12 | o terço de baixo pode ficar escondido por balcão ou pessoas |
| Vídeo 16:9 | 120 px, como o slide | 12, calha 24 | texto nunca fora da margem; crédito de fala no canto inferior esquerdo |
| Vídeo 9:16 | 64 px nas laterais, 260 no topo, 380 na base | 4, calha 16 | topo e base ficam embaixo da interface do app |
| E-mail | 32 px, 24 no celular | 1 | 600 px de largura, uma coluna |

## Como compor

- Conteúdo centralizado na sua área. O título de slide também é centralizado, num bloco estreito de até 8 colunas.
- Rótulo, título e parágrafo andam juntos, com 16 px entre um e outro.
- Imagem ao lado de texto fica alinhada no mesmo eixo vertical do texto.
- Número em destaque vai sozinho e centralizado. No slide 1920, o número tem de 120 a 200 px, como na escala de [Tipografia](https://deheat-sistema.vercel.app/fundamentos/tipografia/#escala-por-formato).
- Um bloco domina, ou o argumento vira lista.
- Grade de blocos iguais só quando os itens são de fato paralelos.
- Sem bloco dentro de bloco.
- Margem generosa. Área vazia é recurso.

> **Por quê:** Bloco de título largo demais cansa a leitura no telão. Com até 8 colunas, o título quebra em duas linhas curtas e o olho volta pro começo sem se perder.

## O que ainda entra nesta página

- Posição do logo em cada formato
- Exemplos de certo e errado lado a lado, com peças reais
