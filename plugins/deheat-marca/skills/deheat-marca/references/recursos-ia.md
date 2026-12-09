# Guia para IA

Status: Em decisão · No guia: https://deheat-sistema.vercel.app/recursos/ia/

Três jeitos de pôr a marca dentro do Claude e do ChatGPT, e o que a IA nunca decide sozinha.

A IA só acerta a marca quando recebe a regra antes do pedido. Este guia inteiro existe em texto puro pra isso, e em três formatos de entrega. Escolha pelo que você usa.

| Você usa | Caminho | Esforço |
| --- | --- | --- |
| Claude | instalar a skill pelo GitHub, uma vez | 2 minutos |
| ChatGPT | criar um projeto com o guia, uma vez | 5 minutos |
| Qualquer IA, ou uma conversa avulsa | colar o link do guia | a cada conversa |

## Claude: a skill da marca

A skill é um pacote com as regras, as cores, as fontes e o logo. Depois de instalada, o Claude usa sozinho sempre que o pedido for material da DeHeat, sem ninguém colar nada.

A skill mora num repositório no GitHub: [github.com/omiguelmoraes/deheat-marca-skill](https://github.com/omiguelmoraes/deheat-marca-skill). Não precisa de conta no GitHub.

1. No Claude, abra **Personalizar**, depois **Plugins**.
2. Escolha **Adicionar** e **Adicionar marketplace**, e cole o endereço do repositório.
3. Instale o plugin **deheat-marca** e deixe a sincronização automática ligada.
4. Em **Configurações**, **Recursos**, deixe ligada a execução de código e criação de arquivos. É o que permite gerar PowerPoint, PDF e imagem.

Quando o guia mudar, o repositório é atualizado e o Claude puxa a versão nova sozinho. A skill é montada a partir destas páginas, então sai sempre igual ao guia.

Se preferir instalar por arquivo, baixe [deheat-marca.zip](https://deheat-sistema.vercel.app/skill/deheat-marca.zip) e envie em **Personalizar**, **Skills**, **Adicionar**, **Enviar skill**. Nesse caminho, a cada mudança do guia é preciso baixar e enviar de novo.

> **Por quê:** É uma skill só, e não uma por tipo de peça. Cor, tipografia, logo e tom valem pra toda peça, e várias skills teriam que repetir essa base e sair do passo entre si. Dentro dela, cada assunto é um arquivo separado, e o Claude abre só o que a peça pede.

## ChatGPT: um projeto com o guia

1. Crie um projeto chamado DeHeat.
2. Nas instruções do projeto, cole o bloco abaixo.
3. Nos arquivos do projeto, envie o [texto do guia](https://deheat-sistema.vercel.app/llms.txt) salvo como arquivo, o [tokens.json](https://deheat-sistema.vercel.app/tokens.json) e os logos de [Downloads](https://deheat-sistema.vercel.app/recursos/downloads/).
4. Toda conversa de material da DeHeat começa dentro desse projeto.

```
Você monta material da DeHeat seguindo o guia de marca que está nos arquivos deste projeto.
Antes de montar, liste cada slide ou página com uma linha dizendo o que ele precisa comunicar e espere o ok.
Escolha o elemento de cada parte pela seção "Que formato usar". Caixa com texto dentro é o último recurso.
Use só as cores e a tipografia dos tokens. O logo vem do arquivo, nunca redesenhado nem reescrito em fonte.
Nunca invente número, nome de cliente ou depoimento: deixe o lugar marcado e peça.
Não gere imagem por IA. Sem foto real, a peça é tipográfica, com textura ou ilustração.
```

## Qualquer IA: o link

Cole no começo da conversa, antes do pedido:

```
Leia https://deheat-sistema.vercel.app/llms.txt inteiro antes de responder. É o guia de marca da DeHeat.
```

Serve pra uma conversa avulsa ou pra uma IA em que não dá pra instalar nada. O limite é que a IA lê o texto, mas não recebe logo nem fonte.

## Como pedir

O que mais melhora o resultado é pedir em dois passos.

1. Primeiro o objetivo de cada slide, em uma linha, sem desenhar nada.
2. Depois o formato de cada um, pela tabela de [Que formato usar](https://deheat-sistema.vercel.app/aplicacoes/que-formato-usar/).

Diga sempre a peça, o formato e pra quem é: "apresentação comercial, 16:9, pra diretor industrial".

## A textura

A IA não desenha o fundo térmico. Baixe o arquivo no [gerador](https://deheat-sistema.vercel.app/recursos/gerador/) e anexe na conversa junto com o pedido. Sem o arquivo, a skill monta a peça com fundo azul liso e avisa onde a textura entra.

## O que a IA nunca decide sozinha

| Assunto | Regra |
| --- | --- |
| Número e resultado | vem de vocês, dizendo se é medido ou estimado. A IA deixa o lugar marcado |
| Nome de cliente e depoimento | só com autorização, e passa pela aprovação técnica |
| Logo | sempre o arquivo. A IA não redesenha nem reescreve o nome |
| Imagem | nada gerado por IA. Foto real, textura ou ilustração da biblioteca |
| Afirmação técnica nova | passa pela [aprovação técnica](https://deheat-sistema.vercel.app/governanca/quem-aprova/) |

> **Em decisão (proposta atual, pode mudar):** Em definição: a textura dentro da skill, pra não depender do gerador, modelos de slide prontos em PowerPoint e a biblioteca de ilustração. Diga no fim da página o que a IA errou, com o pedido que você fez.
