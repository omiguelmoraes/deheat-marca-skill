# Site

Atualizado em 15/12/2026. Se conflitar com o que você já sabe, vale este texto. No guia: https://deheat-sistema.vercel.app/aplicacoes/site/

Como o site herda o sistema. Página, botão, formulário e tela de produto.

## Exemplos

Topo, dobra de case e a versão de celular.

Texto sobre a textura segue [Fundo térmico](fundamentos-texturas.md).

## Página

- Tamanhos de texto em [Tipografia](fundamentos-tipografia.md) e grade em [Grid e composição](fundamentos-grid-e-composicao.md), nas linhas do computador e do celular. O celular vale abaixo de 700 px.
- **Navegação:** logo à esquerda, até cinco links, um botão à direita. No celular, os links vão pra um menu.
- **Botão:** DM Sans 500, raio 4, altura 48, texto numa linha só. Principal em azul `#2c4e64` com texto branco; em fundo escuro, branco com texto azul 900. Um botão principal por seção; o segundo vira link de texto com seta.
- **Formulário:** rótulo acima do campo, campo com fio `#e2e5e6` e raio 4, botão no fim. Mensagem de erro em texto, embaixo do campo.
- **Movimento:** `deheat-motion.js` com a marcação `data-m`, como em [Movimento](fundamentos-movimento.md). A cena "Do pixel pro nítido" é `data-m="nitido"`.
- **Textura no celular:** o `termico.js` engrossa o pixel sozinho em tela estreita. Não troque por imagem.

## Tela de produto e painel

Só a parte visual. O que cada indicador mostra e quando ele alerta é do time de produto.

- Tamanhos na linha "Tela de produto" de [Tipografia](fundamentos-tipografia.md). Blocos em cartão branco com raio 16, sobre azul 50.
- **Indicador:** rótulo em mono, número grande, e embaixo a comparação. Um selo de origem por bloco quando todos têm a mesma.
- **Alerta:** laranja, sempre com ícone e a palavra, nunca só a cor. Na tela o laranja é só isso: o destaque de gráfico e de tabela vai no azul da marca.
