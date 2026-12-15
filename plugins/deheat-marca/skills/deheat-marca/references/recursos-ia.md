# Guia para IA

Status: Em decisão · No guia: https://deheat-sistema.vercel.app/recursos/ia/

Como pôr o kit da marca no Claude, no Gemini e no ChatGPT, e o que a IA nunca decide sozinha.

A IA só acerta a marca quando recebe a regra antes do pedido. O kit da marca junta o passo a passo, as regras e os arquivos (logo, fontes, textura pronta, ícones e ilustrações). Cada IA recebe o kit de um jeito, e em todas é uma vez só.

| Você usa | Como instalar | Quando o guia muda |
| --- | --- | --- |
| Claude | adicionar o kit pelo GitHub, em 2 minutos | atualiza sozinho |
| Gemini | enviar a pasta da skill, em 2 minutos | enviar a pasta de novo |
| ChatGPT ou outra IA | enviar o kit em zip na conversa ou num projeto | enviar o zip de novo |

Depois de instalar, é só pedir como pediria a qualquer pessoa: "monta um deck de 5 slides apresentando a DeHeat". A IA lista o objetivo de cada slide, espera o seu ok e monta.

## Claude

1. No Claude, abra **Personalizar**, depois **Plugins**.
2. Escolha **Adicionar** e **Adicionar marketplace**, e cole o endereço abaixo. Não precisa de conta no GitHub.

3. Instale o plugin **deheat-marca** e deixe a sincronização automática ligada.
4. Em **Configurações**, **Recursos**, deixe ligada a execução de código e criação de arquivos.

Se a opção de plugin não aparecer, baixe o [kit em zip](https://deheat-sistema.vercel.app/skill/deheat-marca.zip) e envie em **Personalizar**, **Skills**, **Adicionar**, **Enviar skill**.

## Gemini

1. Baixe a [skill pro Gemini](https://deheat-sistema.vercel.app/skill/deheat-marca-gemini.zip) e descompacte. Sai uma pasta chamada `deheat-marca`.
2. No Gemini, abra **Skills**, **Create**, **Upload skill**.
3. Escolha **folder** e selecione a pasta `deheat-marca` inteira.

Quando o guia mudar, remova a skill e envie a pasta nova. A data da versão está no começo do `SKILL.md`.

## ChatGPT e outras IAs

1. Baixe o [kit em zip](https://deheat-sistema.vercel.app/skill/deheat-marca.zip).
2. Crie um projeto (no ChatGPT, **Projetos**, **Novo projeto**) e envie o zip nos arquivos do projeto.
3. Cole o texto abaixo nas instruções do projeto. Toda conversa dentro dele já sai na marca.

Quando o guia mudar, troque o zip e cole o texto de novo.

## Sem o kit, numa conversa avulsa

Pra um pedido rápido em qualquer IA, cole o texto abaixo antes do pedido. Ele leva as regras, mas não os arquivos: logo e textura ficam marcados pra você completar.

> **Por quê:** É um kit só, e não um por IA ou por tipo de peça. As regras, os arquivos e o passo a passo são os mesmos no Claude, no Gemini e no zip, e saem destas páginas a cada atualização do guia. Colar só um link na conversa não funciona: o ChatGPT e o Gemini não abrem o endereço.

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

> **Em decisão (proposta atual, pode mudar):** Em definição: modelos de slide prontos pra reusar, em HTML, e as conexões do resto da biblioteca de ilustração.
