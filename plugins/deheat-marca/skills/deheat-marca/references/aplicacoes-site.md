# Site

Status: Em decisão · No guia: https://deheat-sistema.vercel.app/aplicacoes/site/

Como o site herda o sistema. Página, botão, formulário e tela de produto.

## Exemplos

Topo, dobra de case e a versão de celular.

Título curto pode ir sobre a parte escura da textura. Texto longo vai numa área lisa, numa placa ou num trecho em que a textura já se desfez. As regras estão em [Fundo térmico](https://deheat-sistema.vercel.app/fundamentos/texturas/).

## Página

- Tamanhos de texto em [Tipografia](https://deheat-sistema.vercel.app/fundamentos/tipografia/) e grade em [Grid e composição](https://deheat-sistema.vercel.app/fundamentos/grid-e-composicao/), nas linhas do computador e do celular. O celular vale abaixo de 700 px.
- **Navegação:** logo à esquerda, até cinco links, um botão à direita. No celular, os links vão pra um menu.
- **Botão:** DM Sans 500, raio 4, altura 48, texto numa linha só. Principal em azul `#2c4e64` com texto branco; em fundo escuro, branco com texto azul 900. Um botão principal por seção; o segundo vira link de texto com seta.
- **Formulário:** rótulo acima do campo, campo com fio `#e2e5e6` e raio 4, botão no fim. Mensagem de erro em texto, embaixo do campo.
- **Movimento:** `deheat-motion.js` com a marcação `data-m`, como em [Movimento](https://deheat-sistema.vercel.app/fundamentos/movimento/). A cena "Do pixel pro nítido" é `data-m="nitido"`.
- **Textura no celular:** o `termico.js` engrossa o pixel sozinho em tela estreita. Não troque por imagem.

> **Em decisão (proposta atual, pode mudar):** Em definição: a cor do botão de chamada. A proposta atual é o azul da marca; o âmbar e o laranja são os candidatos a testar no site.

## Tela de produto e painel

Painel do GAT, diagnóstico, relatório na tela.

- Tamanhos na linha "Tela de produto" de [Tipografia](https://deheat-sistema.vercel.app/fundamentos/tipografia/). Blocos em cartão branco com raio 16, sobre azul 50.
- **Indicador:** rótulo em mono, número grande, e embaixo a comparação (`era 76%`, `meta 98%`). Um selo de origem por bloco quando todos têm a mesma.
- **Piorou ou abaixo da meta:** laranja, sempre com ícone de alerta e a palavra. Nunca só a cor. Na tela, o laranja passa a ser só isso: o destaque de gráfico e de tabela do painel vai no azul da marca, e o laranja fica pra barra ou linha que está em alerta.
- **Melhorou:** sem cor, só a comparação escrita.
- **Nível de maturidade:** a régua em blocos, D a A+.
- **Célula sem dado:** `[NÚMERO]` quando falta o dado, `–` quando não se aplica.
