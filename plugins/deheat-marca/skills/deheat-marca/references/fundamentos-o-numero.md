# O número

Status: Pronto · No guia: https://deheat-sistema.vercel.app/fundamentos/o-numero/

O número vem antes do gráfico, e diz de onde veio.

1. **O número primeiro, grande.** É o único formato que sobrevive a um print no WhatsApp.
2. **Uma linha dizendo o que ele é.** Sem ela, o número é ruído.
3. **O gráfico como apoio.** Tom apagado, uma série destacada.
4. **Vários números, o mesmo tamanho.** Quando são indicadores paralelos, nenhum grita mais que o outro.

## Como o número aparece

- **Em DM Mono.** O número e a unidade vão em mono. O rótulo acima também. A linha que explica vai em DM Sans.
- **Reais sem espaço.** Escreve-se R$678 mil, com o cifrão colado no número. Em mono o espaço abre um buraco.
- **O maior elemento da peça.** Nada no quadro é maior que o número, nem o título.
- **Uma linha embaixo.** Curta, dizendo o que o número mede e de onde vem.

## Um número em destaque

A base é o número centralizado, com o [fundo térmico](https://deheat-sistema.vercel.app/fundamentos/texturas/) em vale, que sobe pelas laterais e deixa o meio livre. A partir dela mudam a cor, o lado da textura e o peso do número.

| Variação | Como é | Quando |
| --- | --- | --- |
| Base | número no meio, textura em vale | o resultado é o assunto do slide |
| Cor | a mesma estrutura na rampa fria | assunto de frio, ou pra série não repetir |
| Lado | textura em quadro de um lado, número no fundo claro | material claro, proposta e relatório |
| Elemento | o calor sobe por um lado e o número fica no outro | o número divide o slide com uma frase |
| Menos destaque | número menor, texto maior, textura clara na base | o número apoia um argumento |

## Vários números

Com mais de um número, a textura recua e os números ficam do mesmo tamanho. Se um deles importa mais, ele vai pra uma placa e os outros viram apoio.

| Variação | Como é | Quando |
| --- | --- | --- |
| Base | três números centralizados, textura na base | resultados paralelos, de projetos diferentes |
| Lado | textura no painel, números em lista | quatro números do mesmo projeto |
| Hierarquia | um número em placa e dois de apoio | um resultado puxa os outros |
| Evolução | etapas em degraus, com seta | o número cresce de etapa em etapa |
| Muito dado | um cartão por número, com ícone | cinco ou mais, cada um de um assunto |

## No post

No post 4:5 o número ocupa a largura. A textura muda de cor, de forma e de lugar pra série não repetir.

| Variação | Como é |
| --- | --- |
| Base | vale, tudo centralizado, só o símbolo em cima |
| Cor | rampa fria, centralizado, logo pequeno |
| Claro | número em cima, textura em quadro embaixo |
| Placa | número num cartão sobre a textura |
| Dois números | textura estreita na lateral |

Os outros modelos de slide e post estão em [Variações de layout](https://deheat-sistema.vercel.app/aplicacoes/variacoes-de-layout/).

## Selo de origem

Dado medido e potencial calculado são coisas diferentes, e o leitor precisa saber qual é qual. O selo de origem diz isso ao lado do número. Ele usa o pixel da textura: quanto mais firme o dado, mais cheio o quadrado.

| Selo | Quando usar |
| --- | --- |
| Medido, quadrado cheio | Saiu de medição feita pela DeHeat: no diagnóstico, antes da obra, ou depois da entrega. Inclui a conta direta sobre a medição, como o −70% de CAPEX calculado depois de 30 dias medindo. É o número de case e de diagnóstico |
| Simulado, quadrado em xadrez | Saiu de modelo ou simulação com os dados do cliente. É o número de estudo e de proposta. Na dúvida entre simulado e estimado, pergunte a quem fez a conta |
| Estimado, quadrado em contorno | Conta de referência, com premissa de mercado. Dimensiona a conversa, não promete |

- Vale pra número de resultado e de desempenho: economia, redução de consumo ou de emissão, payback, eficiência, COP, disponibilidade, custo por tonelada.
- Dado que veio do cliente (conta de energia, consumo do sistema dele, orçamento, contagem feita por ele) não leva selo: leva a fonte numa nota curta, como `Fonte: sistema do cliente, 2025`.
- Dado de terceiro (número de mercado, norma, estudo publicado) também não leva selo: leva a fonte e o ano, como `Fonte: [FONTE], 2024`. Sem a fonte, fica `[FONTE]` e a pergunta pro usuário.
- Meta não leva selo: é escrita como meta (`meta 98%`).
- Conta feita a partir de números com selo (payback, percentual) leva o selo mais fraco entre eles: medido com simulado vira simulado.
- Origem desconhecida: o número entra com `[ORIGEM]` no lugar do selo, e a pergunta vai pro usuário. Nunca escolha o selo por conta própria.
- Não vale pra preço, prazo, contagem (anos de empresa, projetos, clientes) nem dado de norma ou de catálogo.
- Um selo por número, acima dele ou no fim da linha. Em tabela, vira uma coluna.
- O selo é o quadrado e a palavra em DM Mono, sem caixa nem pill, na cor do texto e no tamanho do rótulo. Nunca no laranja.
- Quando o slide inteiro tem a mesma origem, ela vai uma vez só, no rótulo de cima.
- Com o selo, a nota de rodapé do tipo "indicadores conforme cenários estudados" deixa de ser necessária.

> **Em decisão (proposta atual, pode mudar):** Falta confirmar com a DeHeat os três nomes e o medido valendo também pro diagnóstico. Se simulado e estimado forem a mesma coisa no dia a dia, o selo fica com dois estados.

> **Atenção:** Qualquer número e qualquer nome de cliente passam pela [aprovação técnica](https://deheat-sistema.vercel.app/governanca/quem-aprova/).
