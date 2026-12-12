---
title: Opções de privacidade
description: O que o script guarda no navegador, o modo sem cookies e o que o A7s nunca armazena.
---

## O padrão: um ID de visitante aleatório

Por padrão, o script guarda um ID aleatório no armazenamento local do navegador, com o nome `a7s_vid`, para que um visitante que volta amanhã seja contado como o mesmo visitante. O ID é gerado no navegador e não diz nada sobre a pessoa. O A7s armazena só um hash de mão única desse ID combinado com o site, então o mesmo navegador tem IDs sem relação entre si em dois sites.

É isso que mantém precisos os visitantes recorrentes, as visitas ao longo de vários dias e a atribuição de pagamentos à primeira origem. `a7s('visitor')` retorna o ID, para que o seu servidor possa indicar quem comprou quando [informar um pagamento](/pt/docs/revenue).

## Modo sem cookies

Alguns sites não podem guardar nada no navegador. Para esses:

1. Adicione `data-cookieless` à tag:

   ```html
   <script defer data-cookieless data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
   ```

2. Ative **Sem cookies** nas configurações do site, para que um ID enviado por uma página que ainda tem a tag antiga seja ignorado.

Com isso, o script não armazena nada. Um visitante é reconhecido por um hash de um valor aleatório que muda todos os dias às 00:00 UTC, do site, do endereço IP e do user agent. O valor diário antigo é descartado, então a mesma pessoa não pode ser ligada de um dia para o outro, e o hash não pode ser revertido em um endereço.

O que você perde: um visitante que volta em outro dia conta como um novo visitante, e um pagamento feito em um dia posterior é atribuído à visita daquele dia. `a7s('visitor')` retorna `null`, então um servidor que informa pagamentos envia, no lugar do ID, o endereço IP e o user agent do comprador, que só coincidem no mesmo dia.

Se você envia eventos por um [proxy primário confiável](/pt/docs/script) com `X-A7s-Proxy-Token` e `X-A7s-Client-IP`, o modo sem cookies volta a usar o hash diário com sal baseado no endereço IP real de cada visitante. Apenas proxies antigos sem token (que omitem `X-A7s-Proxy-Token`) chegam com o endereço do proxy e agrupam visitantes com o mesmo user agent.

## Limites de privacidade do proxy primário confiável

- **Geolocalização apenas local — nunca enviada a APIs externas:** Quando o seu proxy fornece cabeçalhos geográficos explícitos válidos (`X-A7s-Country`, `X-A7s-Region`, `X-A7s-City`), o A7s os utiliza primeiro. Quando não são enviados — ou quando região/cidade precisam ser completadas dentro do mesmo país — o A7s resolve `X-A7s-Client-IP` localmente em nossos servidores com o banco integrado **DB-IP City Lite** (CC BY 4.0, [db-ip.com](https://db-ip.com)). Endereços IP de visitantes nunca são enviados a APIs externas de geolocalização.
- **Sem armazenamento de IP bruto e limitação de taxa com HMAC unidirecional:** No modo proxy, o A7s aplica hash HMAC unidirecional às chaves de limite de taxa (IPv4 ou IPv6 `/64`) e nunca grava endereços IP brutos nos eventos analíticos, registros de receita ou logs da aplicação. Os logs de acesso de qualquer CDN ou proxy reverso sob seu controle continuam regidos pelas suas próprias políticas.
- **Apenas hashes de tokens de proxy:** O token de proxy do site é exibido uma única vez ao ser gerado ou rotacionado. O A7s armazena no banco de dados somente um hash unidirecional e um prefixo curto, nunca o token em texto puro.

## O que o A7s nunca armazena

- Endereços IP. Eles são usados enquanto a requisição é tratada e não são gravados no banco de dados de análise.
- O texto completo do user agent. Só o navegador, o sistema operacional e o dispositivo lidos a partir dele são mantidos.
- Query strings, exceto `utm_source`, `utm_medium` e `utm_campaign`.
- Qualquer coisa que acompanhe uma pessoa de um site para outro.

## Consentimento

O A7s não mostra um banner de consentimento. Se o seu site precisa pedir o consentimento dos visitantes depende das leis que se aplicam a ele e das outras ferramentas que ele usa. Esta página e a nossa [política de privacidade](/pt/privacy) descrevem exatamente o que o A7s armazena, para que você possa decidir; no modo sem cookies, o script não armazena absolutamente nada no navegador.

## Onde ficam os dados

As estatísticas são armazenadas em servidores nos Estados Unidos.
