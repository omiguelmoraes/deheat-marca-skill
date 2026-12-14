# Ilustração e diagrama

Status: Em decisão · No guia: https://deheat-sistema.vercel.app/fundamentos/ilustracao/

Biblioteca própria de equipamentos térmicos, em traço isométrico.

A DeHeat tem uma biblioteca própria de equipamentos térmicos, desenhada em traço e em projeção isométrica a 30°. São peças genéricas, sem marca nem modelo de fabricante.

> **Por quê:** Equipamento genérico mostra o sistema sem indicar fornecedor, o que combina com uma engenharia independente. E ocupa o lugar que seria de imagem gerada por IA, que a marca não usa.

## O traço

- Cantos e chão sempre arredondados.
- Volume por face: topo branco, uma lateral clara e a outra mais escura.
- O contexto em volta da peça fica em traço cinza.
- A cor de temperatura é o único gradiente da ilustração, e ela guia o olhar.
- Sem sombra realista e sem 3D. A linguagem é chapada.

## A biblioteca

Três peças já têm os quatro estados e as conexões desenhadas, e são as que entram em diagrama.

- Exemplo no guia: Bomba de calor
- Exemplo no guia: Tanque
- Exemplo no guia: Trocador de placas

As outras existem no estado padrão, em fundo claro, ainda sem conexão. O arquivo delas termina em `--solta`. Entram sozinhas, em capa, slide de equipamento e post, e não são ligadas em diagrama.

- Exemplo no guia: Caldeira
- Exemplo no guia: Queimador
- Exemplo no guia: Desaerador
- Exemplo no guia: Coletor de vapor
- Exemplo no guia: Purgador
- Exemplo no guia: Trocador casco e tubo
- Exemplo no guia: Chiller a ar
- Exemplo no guia: Chiller a água
- Exemplo no guia: Torre de resfriamento
- Exemplo no guia: Termoacumulação
- Exemplo no guia: AHU
- Exemplo no guia: Fancoil
- Exemplo no guia: Bomba
- Exemplo no guia: Compressor
- Exemplo no guia: Válvula
- Exemplo no guia: Coletor solar
- Exemplo no guia: Sensor
- Exemplo no guia: Medidor
- Exemplo no guia: Painel de dados
- Exemplo no guia: Quadro elétrico
- Exemplo no guia: Processo industrial
- Exemplo no guia: Edifício comercial

## Quatro estados por peça

Cada peça existe em quatro estados de cor, em fundo claro e em fundo escuro.

- Exemplo no guia: Inativa
- Exemplo no guia: Padrão
- Exemplo no guia: Aquecendo
- Exemplo no guia: Resfriando

- Exemplo no guia: Inativa, em fundo escuro
- Exemplo no guia: Padrão, em fundo escuro
- Exemplo no guia: Aquecendo, em fundo escuro
- Exemplo no guia: Resfriando, em fundo escuro

| Estado | Quando |
| --- | --- |
| Inativa | a peça está na cena, mas fora do assunto |
| Padrão | a peça compõe a cena, sem destaque |
| Aquecendo | a peça é o destaque e trabalha no quente, em laranja |
| Resfriando | a peça é o destaque e trabalha no frio, em azul |

## Conexões

Cada bocal de tubulação é desenhado, numerado e tem sentido e fluido definidos. A posição segue o arquivo de portas do aplicativo de simulação da DeHeat, então o tubo sai sempre do lugar certo.

- Exemplo no guia: Trocador de placas, com as quatro conexões

| Nº | Conexão | Sentido | Fluido |
| --- | --- | --- | --- |
| 1 | Entrada quente | entra | quente |
| 2 | Saída quente | sai | quente |
| 3 | Entrada fria | entra | frio |
| 4 | Saída fria | sai | frio |

> **Atenção:** Quem monta diagrama, pessoa ou IA, liga tubo só em bocal numerado. Peça sem conexão desenhada não entra em diagrama.

## Cena ou peça

A cena completa, com várias peças ligadas, só entra quando a peça de comunicação explica um sistema: case, método, diagrama. Fora disso a ilustração vira uma peça só, grande, em zoom. Cena larga é pro formato horizontal. No formato vertical entram poucas peças grandes, descendo na tela.

Três leituras da mesma cena: o sistema inteiro, o modo guiado (o resto apaga, um ativo acende e entra a chamada com o dado) e o recorte de um ativo de perto.

## Quando a peça não existe

Se o equipamento não está na biblioteca, ele aparece pelo nome em texto, ou pela peça mais próxima que exista, e a ilustração fica como pendência. Não se desenha a peça nem se troca por ícone.

> **Em decisão (proposta atual, pode mudar):** A lista de peças e os nomes passam por validação técnica. Em definição: os estados e as conexões das peças que hoje são soltas, e a versão delas em fundo escuro.

Os ícones simples do material educacional, como fogo, fábrica, água e floco de neve, são da [Phosphor](https://deheat-sistema.vercel.app/fundamentos/icones/), como todo ícone da marca.
