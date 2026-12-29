---
title: Opções de privacidade
description: Filtre URLs no navegador, mascare caminhos dinâmicos e escolha como reconhecer visitantes recorrentes.
---

## Filtrar URLs antes do envio

A filtragem de URLs, o armazenamento do identificador do visitante e o consentimento são independentes. Mesmo sem cookies, os scripts originais `a7s.js` e `a7s-quality.js` podem enviar a URL completa da página, incluindo a consulta e o fragmento, e a referência fornecida pelo navegador. Troque o script e publique o site novamente. Somente adicionar atributos aos arquivos originais não ativa a filtragem.

Use `standard` para medir campanhas. Se não precisar de campanhas nem de referências, escolha `strict`. Ambos mantêm a origem e o caminho, removem o fragmento e contam a visita mesmo ao remover parâmetros.

```html
<script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
```

**Não adicione o atributo `integrity` a esta tag.** Ele faz o navegador comparar o arquivo com um hash fixo, então, depois da nossa próxima atualização, o navegador recusaria o script e os dados parariam de chegar.

`standard` mantém até cinco campos de campanha (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`) e apenas a origem da referência. IDs de clique em anúncios reconhecidos são substituídos por indicadores de presença como `gclid=1`. Os demais parâmetros, incluindo `ref` e `source`, são removidos. `strict` remove toda a consulta e a referência. Mais visitas podem passar a aparecer como diretas.

Por exemplo, um site de viagens pode preservar o nome da campanha e retirar o termo de busca sem perder a visita.

```text
https://travel.example/tours?utm_campaign=spring&q=lake#map
  standard → https://travel.example/tours?utm_campaign=spring
  strict   → https://travel.example/tours
```

Para omitir toda a consulta e a referência, use `data-url-privacy="strict"`. Os filtros valem para navegação em SPA, eventos automáticos e personalizados e receita. Para medir a qualidade do tráfego, use `a7s-quality-privacy.js` com os mesmos atributos.

Mantenha apenas valores UTM cujo conteúdo você controla. Os caminhos e os valores permitidos também podem conter dados pessoais. Esta tag mantém dois campos UTM, remove a referência e mascara segmentos dinâmicos de duas rotas.

```html
<script defer data-site="SITE_KEY"
  data-url-privacy="standard"
  data-utm-allowlist="utm_source,utm_campaign"
  data-referrer="none"
  data-mask-paths="/orders/:id,/users/:name"
  referrerpolicy="no-referrer"
  src="https://a7s.ai/js/a7s-privacy.js"></script>
```

A regra `/orders/:id` transforma `/orders/42/items` em `/orders/:id/items`. A comparação usa segmentos inteiros desde o início do caminho e diferencia maiúsculas de minúsculas. Use até 32 padrões separados por vírgulas, cada um com até 256 caracteres e sem barra final. Cada padrão exige um marcador como `:id`. Um padrão inválido pode impedir o envio.

Para retirar uma propriedade ou cancelar um evento, defina uma função global síncrona no seu JavaScript **antes** do script de análise. Adicione `data-before-send="filterA7s"` à tag. Use somente o nome da função, sem parênteses nem pontos. Se o seu próprio código insere a tag, por exemplo após o consentimento, também não defina `integrity` ali.

```js
window.filterA7s = function (event) {
  const path = new URL(event.url).pathname;
  if (path === '/private' || path.startsWith('/private/')) return null;
  if (event.props) delete event.props.search_text;
  return event;
};
```

A função recebe `name`, `url`, `referrer` e `props` após a filtragem. Mantenha o nome. Você pode alterar a URL absoluta da mesma origem ou as propriedades e devolver o evento. A URL é filtrada novamente. Devolva `null` ou `false` para cancelar.

> **Aviso:** Se a função estiver ausente, lançar erro ou devolver uma Promise ou um resultado inválido, o envio é ignorado silenciosamente. **Nunca defina essa função apenas para usuários conectados — caso contrário, todos os visitantes não conectados terão o envio ignorado e o site inteiro deixará de ser contado.** Defina-a em todas as páginas para devolver o evento para visitantes comuns e `null` para visitas que você deseja excluir.

## Verificar as solicitações

No painel Rede do navegador, inspecione o carregamento do script e `/api/event` na primeira visita, após uma mudança de rota na SPA e em um evento personalizado. Confira a página (`u`), a referência (`r`), as propriedades (`p`) e o cabeçalho HTTP `Referer`. `referrerpolicy="no-referrer"` controla a transferência do script. O script de privacidade omite esse cabeçalho ao enviar eventos, mesmo com um proxy da mesma origem.

O banco de estatísticas guarda o host e o caminho da página, os campos UTM disponíveis e, para referências externas, o host e o caminho disponível. A URL armazenada não contém a consulta bruta. Nos scripts originais ou em eventos do servidor, `ref` ou `source` podem determinar a fonte quando falta `utm_source`. Os nomes dos parâmetros de anúncios podem influenciar a classificação do canal.

Evite dados pessoais em nomes de eventos, propriedades e URLs. Mascare explicitamente os caminhos sensíveis. Filtre separadamente os eventos enviados pelo servidor e os registros do proxy. Mantenha os controles de consentimento. As mudanças valem apenas para solicitações futuras.

## O padrão: um ID de visitante aleatório

Por padrão, o script guarda um ID aleatório no armazenamento local do navegador, com o nome `a7s_vid`, para que um visitante que volta amanhã seja contado como o mesmo visitante. O ID é gerado no navegador e não diz nada sobre a pessoa. O A7s armazena só um hash de mão única desse ID combinado com o site, então o mesmo navegador tem IDs sem relação entre si em dois sites.

É isso que mantém precisos os visitantes recorrentes, as visitas ao longo de vários dias e a atribuição de pagamentos à primeira origem. `a7s('visitor')` retorna o ID, para que o seu servidor possa indicar quem comprou quando [informar um pagamento](/pt/docs/revenue).

## Modo sem cookies

Alguns sites não podem guardar nada no navegador. Para esses:

1. Adicione `data-cookieless` à tag:

   ```html
   <script defer data-cookieless data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
   ```

2. Ative **Sem cookies** nas configurações do site, para que um ID enviado por uma página que ainda tem a tag antiga seja ignorado.

Com isso, o script não armazena nada. Um visitante é reconhecido por um hash de um valor aleatório que muda todos os dias às 00:00 UTC, do site, do endereço IP e do user agent. O valor diário antigo é descartado, então a mesma pessoa não pode ser ligada de um dia para o outro, e o hash não pode ser revertido em um endereço.

O que você perde: um visitante que volta em outro dia conta como um novo visitante, e um pagamento feito em um dia posterior é atribuído à visita daquele dia. `a7s('visitor')` retorna `null`, então um servidor que informa pagamentos envia, no lugar do ID, o endereço IP e o user agent do comprador, que só coincidem no mesmo dia.

Se você envia eventos por um [proxy primário confiável](/pt/docs/script) com `X-A7s-Proxy-Token` e `X-A7s-Client-IP`, o modo sem cookies volta a usar o hash diário com sal baseado no endereço IP real de cada visitante. Apenas proxies antigos sem token (que omitem `X-A7s-Proxy-Token`) chegam com o endereço do proxy e agrupam visitantes com o mesmo user agent.

## Eventos que não puderam ser entregues

Quando uma solicitação falha ou nosso servidor responde com erro, o script envia o evento de novo: depois de alguns segundos, em seguida com intervalos cada vez maiores e, se o visitante já saiu, na próxima página do seu site que ele abrir. Até lá, o evento espera no armazenamento local com o nome `a7s_q_` e a chave do seu site, no máximo 30 eventos por até 24 horas. A filtragem de URLs, as máscaras de caminho e a sua função de eventos já foram aplicadas a ele. Cada evento leva um número aleatório, então é contado uma vez só, mesmo que chegue duas vezes, e é contado no momento em que aconteceu.

Com `data-cookieless`, nada é gravado no navegador: os eventos esperam só na página aberta. Ativar `a7s_ignore` também apaga os eventos em espera.

## Limites de privacidade do proxy primário confiável

- **Geolocalização apenas local — nunca enviada a APIs externas:** Quando o seu proxy fornece cabeçalhos geográficos explícitos válidos (`X-A7s-Country`, `X-A7s-Region`, `X-A7s-City`), o A7s os utiliza primeiro. Quando não são enviados — ou quando região/cidade precisam ser completadas dentro do mesmo país — o A7s resolve `X-A7s-Client-IP` localmente em nossos servidores com o banco integrado **DB-IP City Lite** (CC BY 4.0, [db-ip.com](https://db-ip.com)). Endereços IP de visitantes nunca são enviados a APIs externas de geolocalização.
- **Sem armazenamento de IP bruto e limitação de taxa com HMAC unidirecional:** No modo proxy, o A7s aplica hash HMAC unidirecional às chaves de limite de taxa (IPv4 ou IPv6 `/64`) e nunca grava endereços IP brutos nos eventos analíticos, registros de receita ou logs da aplicação. Os logs de acesso de qualquer CDN ou proxy reverso sob seu controle continuam regidos pelas suas próprias políticas.
- **Apenas hashes de tokens de proxy:** O token de proxy do site é exibido uma única vez ao ser gerado ou rotacionado. O A7s armazena no banco de dados somente um hash unidirecional e um prefixo curto, nunca o token em texto puro.

## O que o A7s nunca armazena

- Endereços IP. Eles são usados enquanto a requisição é tratada e não são gravados no banco de dados de análise.
- O texto completo do user agent. Só o navegador, o sistema operacional e o dispositivo lidos a partir dele são mantidos.
- Qualquer coisa que acompanhe uma pessoa de um site para outro.

## Consentimento

O A7s não mostra um banner de consentimento. Se o seu site precisa pedir o consentimento dos visitantes depende das leis que se aplicam a ele e das outras ferramentas que ele usa. Esta página e a nossa [política de privacidade](/pt/privacy) descrevem exatamente o que o A7s armazena, para que você possa decidir; no modo sem cookies, o script não armazena absolutamente nada no navegador.

## Onde ficam os dados

As estatísticas são armazenadas em servidores nos Estados Unidos.
