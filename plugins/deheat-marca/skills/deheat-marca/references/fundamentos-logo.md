# Logo

Status: Em decisão · No guia: https://deheat-sistema.vercel.app/fundamentos/logo/

Anatomia, versões por fundo, área de não-interferência, redução e usos proibidos.

O logo da DeHeat tem duas partes, o símbolo e o logotipo. Ele sempre vem do arquivo original. Ninguém redesenha, redigita nem recompõe o logo, nem designer, nem IA.

> **Por quê:** O símbolo é lido como gota, chama, semente ou galho, e todas as leituras servem à marca. Por isso ele não muda de desenho de uma peça pra outra: quem muda é o fundo.

## Qual versão usar

Existem três versões de cor. A escolha depende só do fundo.

| Fundo da peça | Versão do logo |
| --- | --- |
| Branco ou azul 50 | Azul, a preferencial |
| Azul 900 ou outro fundo escuro liso | Branca |
| Fundo térmico, gradiente ou textura, em qualquer cor | Branca |
| Fundo térmico claro, em areia | Azul |
| Foto | Branca sobre uma área escura e calma da foto. Sem área calma, o logo sai da foto e vai pra uma faixa lisa |

- Certo: Fundo branco, logo azul
- Certo: Azul 50, logo azul
- Certo: Azul 900, logo branco
- Certo: Fundo térmico, logo branco
- Certo: Fundo térmico claro, logo azul
- Errado: Logo colorido sobre gradiente

### A versão em três cores

A versão com o símbolo em azul, terracota e verde só entra em fundo branco e liso, em material institucional: papelaria, assinatura de e-mail, rodapé de documento. Ela nunca vai sobre gradiente, textura, foto ou fundo escuro, porque as três cores brigam com as cores do fundo e o símbolo some.

Na dúvida entre a colorida e a azul, use a azul.

> **Por quê:** O fundo térmico já traz cor. Quando o fundo tem cor, o logo fica numa cor só e a peça continua com um ponto de atenção. Com o logo colorido por cima, são dois.

### Regra pra IA

Quem gera peça com IA pode colar este bloco no pedido:

```
Logo DeHeat: usar sempre o arquivo SVG original, sem redesenhar e sem reescrever o nome com outra fonte.
Fundo branco ou azul claro: logo azul (#2c4e64).
Fundo escuro, gradiente, textura ou foto: logo branco.
Logo em três cores: só em fundo branco liso.
Manter livre em volta do logo um espaço igual a metade da altura da letra D.
Largura mínima do logo: 76 px na tela, 19 mm no impresso. Abaixo disso, usar só o símbolo.
```

## Área de não-interferência

Nada entra no espaço em volta do logo: texto, ícone, borda da peça, outra marca.

O arquivo `logo-horizontal.svg` já tem margem embutida, e ela é desigual: 113 px nas laterais, 189 em cima e 165 embaixo, num quadro de 970 × 565. Quem alinha pela borda do arquivo deixa o logo um pouco abaixo do centro e gasta espaço à toa. Por isso o guia traz duas versões recortadas:

- `-rente`: recortada na borda do desenho, pra quem alinha no olho ou pelo grid.
- `-protegido`: com a área de não-interferência de 3x já embutida. É a mais segura pra quem não é designer e pra IA: basta não deixar nada encostar na borda do arquivo.

## Redução

O mínimo do logo horizontal é 76 px de largura na tela e 19 mm no impresso. Com a assinatura ao lado, 100 px e 25 mm.

Abaixo de 76 px o logotipo perde leitura, e aí entra só o símbolo. É o caso de favicon, ícone de aplicativo e foto de perfil.

> **Em decisão (proposta atual, pode mudar):** Em 16 px os três pedaços do símbolo quase se fecham num borrão. Favicon e ícone de app pedem uma versão do símbolo com os vãos mais abertos, em definição.

## Usos proibidos

- Não faz: Reescrever o nome com outra fonte. O nome é desenho, não é texto digitado. Vale pra IA também.
- Não faz: Esticar ou achatar. A proporção do arquivo não muda.
- Não faz: Girar ou inclinar. 
- Não faz: Trocar a cor. Só azul, branco ou a versão em três cores.
- Não faz: Sombra, contorno ou brilho. 
- Não faz: Mudar a posição ou o tamanho das partes. O símbolo sozinho pode. O que não pode é montar outro arranjo.
- Não faz: Encostar texto no logo. A área de 3x vale pra tudo.

## O símbolo fora do logo

O símbolo também funciona como elemento gráfico: recorte grande com o fundo térmico por dentro, margem, textura. Essas regras ficam na página [Símbolo](https://deheat-sistema.vercel.app/fundamentos/simbolo/).

> **Em decisão (proposta atual, pode mudar):** Em definição: a proporção do símbolo ao lado do nome, na vertical, em ícone e em avatar, o logo com a assinatura "Seu conselheiro na gestão de ativos térmicos" e a regra de [submarcas e parceria](https://deheat-sistema.vercel.app/marca/submarcas/).
