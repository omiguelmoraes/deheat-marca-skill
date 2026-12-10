# Guia para IA

Status: Em decisão · No guia: https://deheat-sistema.vercel.app/recursos/ia/

O kit da marca pra qualquer IA. Um link, um zip ou a skill do Claude, e o que a IA nunca decide sozinha.

A IA só acerta a marca quando recebe a regra antes do pedido. O kit da marca junta o passo a passo, as regras e os arquivos (logo, fontes, textura pronta, ícones e ilustrações) e funciona em qualquer IA: ChatGPT, Claude, Gemini ou a que você já usa.

| Jeito | Serve pra | Esforço |
| --- | --- | --- |
| Colar o link | qualquer IA, a qualquer momento | uma frase por conversa |
| Enviar o kit em zip | PowerPoint, Word e PDF, quando a IA não acessa a internet | um arquivo por conversa ou projeto |
| Instalar no Claude | quem usa o Claude todo dia | 2 minutos, uma vez |

## Colar o link

Comece a conversa com esta frase, antes do pedido:

```
Antes de qualquer coisa, leia https://github.com/omiguelmoraes/deheat-marca-skill inteiro e siga o passo a passo. É o kit da marca da DeHeat.
```

O link abre no ChatGPT, no Gemini e no Claude. O texto traz o passo a passo e o endereço de cada arquivo. Em peça HTML, a IA puxa o logo, as fontes e a textura direto desses endereços. É o caminho mais simples e o que todo mundo deve usar primeiro.

## Enviar o kit em zip

Pra gerar PowerPoint, Word ou PDF, a maioria das IAs monta o arquivo num ambiente que não acessa a internet. Aí ela precisa do logo e da fonte em mãos.

1. Baixe o [kit da marca em zip](https://deheat-sistema.vercel.app/skill/deheat-marca.zip).
2. Envie o zip na conversa junto com a frase: "Use o kit da marca da DeHeat. Comece pelo LEIA-PRIMEIRO.md."
3. Pra não repetir, deixe o zip fixo onde a sua IA guarda arquivos: num Projeto do ChatGPT ou do Claude, ou num Gem do Gemini, com a mesma frase nas instruções.

Quando o guia mudar, baixe o zip de novo. A data de geração está no começo do LEIA-PRIMEIRO.

## Instalar no Claude

No Claude, o kit pode virar uma skill que ele usa sozinho sempre que o pedido for da DeHeat, e que se atualiza quando o guia muda.

1. No Claude, abra **Personalizar**, depois **Plugins**.
2. Escolha **Adicionar** e **Adicionar marketplace**, e cole `https://github.com/omiguelmoraes/deheat-marca-skill`. Não precisa de conta no GitHub.
3. Instale o plugin **deheat-marca** e deixe a sincronização automática ligada.
4. Em **Configurações**, **Recursos**, deixe ligada a execução de código e criação de arquivos.

> **Por quê:** É um kit só, e não um por IA ou por tipo de peça. As regras, os arquivos e o passo a passo são os mesmos no link, no zip e na skill do Claude, e saem destas páginas a cada atualização do guia.

## Como pedir

O que mais melhora o resultado é pedir em dois passos.

1. Primeiro o objetivo de cada slide, em uma linha, sem desenhar nada.
2. Depois o formato de cada um, pela tabela de [Que formato usar](https://deheat-sistema.vercel.app/aplicacoes/que-formato-usar/).

Diga sempre a peça, o formato e pra quem é: "apresentação comercial, 16:9, pra diretor industrial".

## A textura

O kit já traz o fundo térmico pronto: em HTML a IA usa o script da textura, e em PowerPoint, Word e PDF usa as imagens prontas em 16:9, 4:5, 9:16, A4 e quadrado. Pra outra forma ou outra cor, baixe no [gerador](https://deheat-sistema.vercel.app/recursos/gerador/) e anexe na conversa.

## O que a IA nunca decide sozinha

| Assunto | Regra |
| --- | --- |
| Número e resultado | vem de vocês, dizendo se é medido, simulado ou estimado. A IA deixa o lugar marcado |
| Nome de cliente e depoimento | só com autorização, e passa pela aprovação técnica |
| Logo | sempre o arquivo. A IA não redesenha nem reescreve o nome |
| Imagem | nada gerado por IA. Foto real, textura ou ilustração da biblioteca |
| Afirmação técnica nova | passa pela [aprovação técnica](https://deheat-sistema.vercel.app/governanca/quem-aprova/) |

> **Em decisão (proposta atual, pode mudar):** Em definição: modelos de slide prontos em PowerPoint e o resto da biblioteca de ilustração.
