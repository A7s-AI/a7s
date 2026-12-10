---
title: Receita
description: Informe pagamentos pelo navegador ou pelo seu servidor e veja quanto cada origem rende.
---

Quando você informa um pagamento, o A7s o associa ao visitante que pagou e, portanto, à origem que o trouxe: um mecanismo de busca, um assistente de IA, uma newsletter, um link em outro site. Assim, os relatórios mostram a receita ao lado dos visitantes.

Há duas formas de informar um pagamento. O navegador serve para um checkout que termina na sua própria página de sucesso. O seu servidor serve para pagamentos confirmados por um webhook, renovações e reembolsos, e só o seu servidor pode garantir um pagamento: qualquer pessoa pode enviar um a partir de um navegador com a chave do seu site. Depois que o seu servidor passa a informar pagamentos, os pagamentos enviados pelo navegador são ignorados nesse site. Um pedido que o navegador informou antes disso conta uma vez só, desde que o seu servidor o informe com o mesmo ID de pedido.

## Pelo navegador

Na página que confirma o pagamento, uma vez por pedido:

```js
a7s('revenue', { amount: 19.99, currency: 'EUR', orderId: 'ord_123' });
```

| Propriedade | Significado |
| --- | --- |
| `amount` | O valor pago, em unidades da moeda: `19.99`, não `1999`. |
| `currency` | O código ISO 4217 de três letras, em maiúsculas ou minúsculas: `EUR`, `usd`, `CNY`. |
| `orderId` | O seu ID para o pedido. Opcional, mas envie: assim, uma página de agradecimento recarregada conta uma vez só, e o mesmo vale para um pedido que o seu servidor também informa. |

Envie só depois que o pagamento for aprovado. Uma chamada sem valor e moeda válidos não é enviada; com [`data-debug`](/pt/docs/script), o console do navegador explica o motivo. Pagamentos informados por um navegador automatizado que não é um agente de IA, como um teste do seu checkout, não são contados.

## Pelo seu servidor

Pagamentos confirmados por um webhook, renovações e reembolsos vão para o mesmo endpoint da [coleta no servidor](/pt/docs/server-side), com a chave secreta do site:

```sh
curl https://a7s.ai/api/collect \
  -H "Authorization: Bearer $A7S_SECRET_KEY" \
  -H "Content-Type: application/json" \
  -d '{"events":[{"kind":"payment","order_id":"in_123","amount":19.99,"currency":"EUR","visitor":"5f0c1b2a3d4e5f60718293a4b5c6d7e8","t":1796720000}]}'
```

| Campo | Significado |
| --- | --- |
| `kind` | `payment`, `renewal` ou `refund`. Obrigatório. |
| `order_id` | O seu ID para o pedido ou a fatura, com até 256 caracteres. Obrigatório. |
| `amount` | Em unidades da moeda. Um reembolso pode ser enviado com qualquer sinal. Obrigatório. |
| `currency` | O código ISO 4217 de três letras. Obrigatório. |
| `visitor` | O ID de visitante do comprador, vindo do navegador; veja abaixo. |
| `t` | Quando aconteceu, em segundos Unix; o momento atual, se ausente. No máximo 7 dias atrás. |
| `ip`, `ua` | Em um site sem cookies, em vez de `visitor`: o endereço IP e o user agent do comprador. |

Informar de novo o mesmo `kind` e `order_id` não muda nada, então um webhook que chega duas vezes não causa problema, e um reembolso fica ao lado do seu pagamento. Pagamentos podem dividir uma requisição com [eventos de rastreadores](/pt/docs/server-side). O A7s responde `202` com o que manteve, por exemplo `{"accepted": 1, "dropped": 0}`.

### Como passar o visitante pelo checkout

Um pagamento confirmado pelo seu servidor só sabe quem pagou se o navegador disser. `a7s('visitor')` retorna o ID de visitante deste navegador:

```js
const visitor = a7s('visitor'); // um ID de 32 caracteres, ou null em um site sem cookies
```

`a7s('visitor', (id) => {})` faz o mesmo com um callback e funciona também antes de o script carregar, graças ao [stub](/pt/docs/script). Coloque o ID no checkout, por exemplo nos metadados do pedido no seu provedor de pagamento, e envie-o de volta como `visitor` quando o seu webhook informar o pagamento.

Um [site sem cookies](/pt/docs/privacy-options) não tem ID de visitante. Nesse caso, envie o `ip` e o `ua` do comprador, obtidos quando o checkout começa; o A7s encontra a visita, mas só no mesmo dia (UTC).

## Como os pagamentos são atribuídos

Um pagamento é atribuído ao primeiro contato do visitante (a origem e a página que o trouxeram pela primeira vez) e à visita em que o pagamento foi feito. O primeiro contato é guardado por 90 dias, e por 400 dias depois de cada pagamento, para que as renovações ainda o encontrem. O A7s começa a guardar primeiros contatos quando um site recebe o primeiro pagamento; antes disso, um pagamento é atribuído à visita em que foi feito. Um site guarda primeiros contatos de até 5.000 novos visitantes por dia, e de até 50.000 depois que o seu servidor passa a informar pagamentos; o pagamento de um visitante além desse limite é atribuído à visita em que foi feito.

Um pagamento informado pelo seu servidor sem ID de visitante (ou, em um site sem cookies, sem `ip` e `ua`) entra nos totais, mas não é atribuído a nenhuma origem.

## Moedas

Qualquer moeda ISO 4217 é aceita. Os relatórios mostram dólares americanos, convertidos pela taxa de referência do Banco Central Europeu no dia do pagamento. Uma moeda que o banco não cota é mantida, mas não tem valor em dólares e fica de fora dos totais em dólares.

## O que não enviar

Não use um endereço de e-mail ou um ID de cliente como ID do pedido e nunca envie dados de cartão, nomes ou endereços.

## Conectores nativos de pagamento (Stripe, Creem, Waffo, Dodo Payments)

Em **Configurações do site → Pagamentos**, conecte **Stripe**, **Creem**, **Waffo Pancake** ou **Dodo Payments** sem código: registro automático de webhook, **backfill de 365 dias** e Live Delivery Inspector. Veja [Integrações](/pt/docs/integrations).
