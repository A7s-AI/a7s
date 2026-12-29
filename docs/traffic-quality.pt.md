---
title: Qualidade do tráfego
description: Investigue picos de tráfego direto e compare visitas com e sem interação desde a página de entrada.
---

[Plausible](https://plausible.io/docs/bot-traffic-filtering) verifica a automação do navegador, bots conhecidos, redes de data centers e padrões incomuns. O [Google Analytics](https://support.google.com/analytics/answer/18765056?hl=en) também exclui bots conhecidos. Uma automação que imita um navegador comum e passa por esses filtros pode ser contabilizada junto com visitantes reais nas duas ferramentas. A visão padrão do A7s também pode incluí-la. Qualidade do tráfego permite comparar essas visitas pela interação observada.

## Qualidade do tráfego

Para medir a qualidade do tráfego, troque `a7s-privacy.js` por `a7s-quality-privacy.js`. No modo compatível, troque `a7s.js` por `a7s-quality.js`. Preserve a chave, os atributos, a fila e os controles de consentimento. Atualize a rota do proxy se necessário. Carregue apenas um script.

```html
<script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-quality-privacy.js"></script>
```

**Não adicione o atributo `integrity` a esta tag.** Ele faz o navegador comparar o arquivo com um hash fixo, então, depois da nossa próxima atualização, o navegador recusaria o script e os dados parariam de chegar.

A primeira visualização não depende de uma interação. Para parar de coletar sinais de qualidade, volte ao script correspondente sem esse recurso. Os dados existentes expiram com os dados brutos. [Privacidade de URLs](/pt/docs/privacy-options)

## Como funciona

Escolha um período com dados brutos. Abaixo do gráfico, abra Qualidade do tráfego e selecione um grupo para ver as visitas desde a primeira página. Clique novamente para remover o filtro. Um visitante pode aparecer em vários grupos. Um clique na segunda página preserva a primeira página e a origem.

Acima dos grupos aparece o número de visitas medidas. A taxa de interação usa apenas essas visitas. Com 40 visitas com entrada, 10 sem entrada e 50 não medidas, a parcela é 40% do total e 80% das medidas.

| Qualidade do tráfego | Como funciona |
| --- | --- |
| Interação confiável · `trusted` | Pelo menos uma página registrou uma entrada confiável. |
| Sem interação observada · `quiet` | Todas as páginas foram medidas. Não houve entrada observada nem indícios suficientes de automação. Alguém pode ler sem interagir. |
| Possível automação · `suspected` | Vários sinais incomuns coincidem. Verifique as páginas de entrada. |
| Não medido · `unknown` | Nenhuma interação observada e pelo menos uma página sem medição, ou nenhuma página vista. Os totais importados não têm sessões para filtrar. |

O A7s considera as teclas, toques, ações do ponteiro e da roda do mouse que o navegador marca como confiáveis. O deslocamento do ponteiro deve atingir dois pixels CSS. A rolagem sozinha não basta. [WebDriver](https://www.w3.org/TR/webdriver2/#actions) também pode gerar eventos confiáveis. Uma visita direta em computador requer uma única página medida, sem entrada nem eventos personalizados comuns e 30 minutos de inatividade. Além disso, exige um caminho típico de máquina, um documento inicial com status 404 ou 410, as quatro dimensões de janela zeradas ou dez visitas assim em pelo menos seis caminhos profundos distintos na mesma hora UTC, com o mesmo host, país e versões de navegador e sistema.

A primeira visualização é registrada imediatamente. Cada visualização envia no máximo um sinal adicional nos primeiros 30 minutos, sem conteúdo de teclas nem coordenadas. O sinal segue a retenção dos dados brutos e não altera duração, rejeição nem cota. Com [`data-cookieless`](/pt/docs/privacy-options), nada é armazenado no navegador. As visitas do grupo “Possível automação” ainda contam na cota humana. A receita filtrada retorna `null`.

## Visitas que chegam em grupo

Alguns programas abrem as páginas de um site uma após a outra e se apresentam sempre como um novo visitante, muitas vezes com o Google como origem. Outros enviam muitos visitantes às mesmas poucas páginas ao mesmo tempo. A linha **Visitas possivelmente automatizadas**, no topo de **Qualidade do tráfego**, conta essas visitas. Ela funciona com qualquer versão do script e aparece quando existem visitas assim. A partir de 5% dos visitantes, um aviso abaixo do número de visitantes leva até ela.

**Cada um em uma página diferente.** Essas visitas são marcadas quando tudo isto é verdade:

- Pelo menos 10 visitantes de computador vindos do mesmo buscador, ou pelo menos 20 de qualquer outra origem, chegaram nos mesmos dez minutos com o mesmo país e sistema operacional.
- Pelo menos 90% deles abriram páginas diferentes.
- No máximo 10% fizeram algo além de abrir essa página. Quem fez algo mais nunca é marcado.

**Muitos nas mesmas poucas páginas.** Muitos visitantes chegam diretamente e ao mesmo tempo, do mesmo país e com o mesmo sistema operacional, e abrem repetidamente as mesmas poucas páginas. Eles são marcados quando quase nenhum faz nada e há outros sinais de que se trata de um programa. Não dizemos aqui quais são esses sinais e limites, para que os programas não consigam contorná-los. Se um visitante assim abriu várias páginas, todas são marcadas.

**O que “nenhuma ação” significa depende do seu script.** Com a qualidade do tráfego ativada, o A7s vê cliques, toques, teclas e a roda do mouse. Sem ela, o A7s só sabe quais páginas foram abertas e que ninguém gerou um evento personalizado. Pessoas que leram uma página e saíram podem estar entre elas, então trate o número como um indício.

**O número de visitantes não muda.** Avaliamos o grupo, sem provar nada sobre um visitante específico, por isso os dados originais são mantidos. As visualizações marcadas **não são cobradas** nem contam para os marcos de visitantes. Escolha **Ocultar estas visitas** para ver o painel sem elas. Na API, use `filter=quality:is_not:batch`. Painéis compartilhados e públicos não mostram a linha.

As marcas aparecem cerca de 45 minutos após a visita e podem ser retiradas se o visitante fizer algo mais no mesmo dia. **Possível automação** é outra coisa: examina visitas diretas uma a uma. Uma visita pode estar nas duas.

Acha que marcamos pessoas reais? Escreva para [support@a7s.ai](mailto:support@a7s.ai) com o site e a data.

## [API](/pt/docs/api) · [MCP](/pt/docs/mcp)

Use `dim=quality` ou `get_breakdown` com `dimension: "quality"`. Os operadores `is` e `is_not` selecionam sessões completas. Use o ID do site no endereço do painel e sua chave de API.

```sh
curl -H "Authorization: Bearer $A7S_API_KEY" "https://a7s.ai/api/sites/$SITE_ID/stats/breakdown?period=7d&lens=human&dim=quality"
curl -H "Authorization: Bearer $A7S_API_KEY" "https://a7s.ai/api/sites/$SITE_ID/stats/breakdown?period=7d&lens=human&dim=entry_page&filter=quality:is:suspected"
```

`get_top_stats`

```json
{"site_id":"SITE_ID","period":"7d","lens":"human","filters":[{"dimension":"quality","operator":"is","value":"trusted"}]}
```
