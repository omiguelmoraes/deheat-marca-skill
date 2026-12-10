# E-mail e newsletter

Status: Em decisão · No guia: https://deheat-sistema.vercel.app/aplicacoes/email/

Newsletter, e-mail de campanha e assinatura, dentro do que o programa de e-mail mostra.

E-mail é o formato com menos recurso: o Gmail e o Outlook não carregam fonte da web, não rodam script e cortam boa parte do CSS. A marca entra pela textura em imagem, pelo número e pela ordem da página, não pelo efeito.

## Estrutura

| Parte | Como é |
| --- | --- |
| Topo | imagem com a textura e o logo branco, 600 × 150 na tela (arquivo em 1200 × 300). É o único logo do e-mail |
| Abertura | rótulo, título e um parágrafo curto |
| Número | número grande em mono, o selo embaixo e a linha que explica, como em [O número](https://deheat-sistema.vercel.app/fundamentos/o-numero/) |
| Corpo | uma coluna, parágrafos de até 4 linhas, um intertítulo por assunto |
| Botão | um por e-mail, azul `#2c4e64`, texto branco, 48 px de altura, raio 4 |
| Rodapé | site, LinkedIn e quem envia, como em [Contatos](https://deheat-sistema.vercel.app/marca/contatos/), mais o link de descadastro. Sem repetir o logo |

Largura de 600 px, fundo branco, margem de 32 px (24 no celular). A escala de texto está em [Tipografia](https://deheat-sistema.vercel.app/fundamentos/tipografia/#escala-por-formato).

## Fonte

Declare `font-family: 'DM Sans', Arial, sans-serif` no texto e `'DM Mono', Arial, sans-serif` no número. Quase todo programa vai mostrar Arial, e tudo bem: a hierarquia vem do tamanho, não do peso. O título fica em peso 500 declarado; no Arial ele aparece regular, e não vira negrito pra compensar.

## Selo em texto

Sem imagem nem CSS, o selo é um caractere antes da palavra: `■ MEDIDO`, `▦ SIMULADO`, `□ ESTIMADO`. Em e-mail só de texto, a origem vai entre parênteses depois do número: `−70% (medido)`.

## O que não entra

- Textura no meio do texto. Ela fica só no topo e, se houver, numa faixa antes do rodapé.
- Imagem com texto dentro, além do topo. Título e número são sempre texto, pra ler com imagem bloqueada.
- Mais de um botão, GIF animado e fundo escuro no corpo.

## Assinatura

Nome em DM Sans 500, cargo e e-mail em 400 na cor de apoio, site embaixo. Sem logo em imagem, sem ícone, sem frase motivacional.

> **Em decisão (proposta atual, pode mudar):** Em definição: se a newsletter tem nome próprio e entra em [Submarcas](https://deheat-sistema.vercel.app/marca/submarcas/).
