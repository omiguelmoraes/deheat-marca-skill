# Ilustração e diagrama

Atualizado em 15/12/2026. Se conflitar com o que você já sabe, vale este texto. No guia: https://deheat-sistema.vercel.app/fundamentos/ilustracao/

Biblioteca própria de equipamentos térmicos, em traço isométrico.

A DeHeat tem uma biblioteca própria de equipamentos térmicos, desenhada em traço e em projeção isométrica a 30°. São peças genéricas, sem marca nem modelo de fabricante.

## O traço

- Cantos e chão sempre arredondados.
- Volume por face: topo branco, uma lateral clara e a outra mais escura.
- O contexto em volta da peça fica em traço cinza.
- A cor de temperatura é o único gradiente da ilustração, e ela guia o olhar.
- Sem sombra realista e sem 3D. A linguagem é chapada.

## A biblioteca

Três peças já têm os quatro estados e as conexões desenhadas, e são as que entram em diagrama.

As outras existem no estado padrão, em fundo claro, ainda sem conexão. O arquivo delas termina em `--solta`. Entram sozinhas, em capa, slide de equipamento e post, e não são ligadas em diagrama.

## Quatro estados por peça

Cada peça existe em quatro estados de cor, em fundo claro e em fundo escuro.

| Estado | Quando |
| --- | --- |
| Inativa | a peça está na cena, mas fora do assunto |
| Padrão | a peça compõe a cena, sem destaque |
| Aquecendo | a peça é o destaque e trabalha no quente, em laranja |
| Resfriando | a peça é o destaque e trabalha no frio, em azul |

## Conexões

Cada bocal de tubulação é desenhado, numerado e tem sentido e fluido definidos. A posição segue o arquivo de portas do aplicativo de simulação da DeHeat, então o tubo sai sempre do lugar certo.

No trocador de placas, os bocais são: 1 entrada quente, 2 saída quente, 3 entrada fria, 4 saída fria.

> **Atenção:** Quem monta diagrama, pessoa ou IA, liga tubo só em bocal numerado. Peça sem conexão desenhada não entra em diagrama.

## Cena ou peça

A cena completa, com várias peças ligadas, só entra quando a peça de comunicação explica um sistema: case, método, diagrama. Fora disso a ilustração vira uma peça só, grande, em zoom. Cena larga é pro formato horizontal. No formato vertical entram poucas peças grandes, descendo na tela.

Três leituras da mesma cena: o sistema inteiro, o modo guiado (o resto apaga, um ativo acende e entra a chamada com o dado) e o recorte de um ativo de perto.

## Quando a peça não existe

Se o equipamento não está na biblioteca, ele aparece pelo nome em texto, ou pela peça mais próxima que exista, e a ilustração fica como pendência. Não se desenha a peça nem se troca por ícone.

Os ícones simples do material educacional, como fogo, fábrica, água e floco de neve, são da [Phosphor](fundamentos-icones.md), como todo ícone da marca.
