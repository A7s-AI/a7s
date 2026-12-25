---
title: API
description: Leia suas estatísticas em JSON, com uma chave de API ou a partir de um painel público.
---

A API do A7s retorna os números do seu painel em JSON: os números principais, séries temporais, as principais páginas e origens, os sistemas de IA que leem o seu site, o que está acontecendo agora e a receita. Todos os endpoints são somente leitura. Para perguntar a um assistente de IA em vez de escrever requisições, conecte-o ao [servidor MCP](/pt/docs/mcp), que responde com os mesmos números.

[Qualidade do tráfego](/pt/docs/traffic-quality) · `dim=quality` · `filter=quality:is:trusted` · `is` / `is_not` · `trusted`, `quiet`, `suspected`, `unknown`

## Crie uma chave

Em **Configurações → Chaves de API**, escolha **Criar chave de API**, dê um nome a ela e copie a chave. Ela é mostrada uma única vez: só um hash dela é armazenado, então uma chave perdida não pode ser mostrada de novo; revogue-a e crie outra. O proprietário, os administradores e os membros de um espaço de trabalho podem criar e revogar chaves; os visualizadores podem ver quais chaves existem.

A chave pertence ao espaço de trabalho, não à pessoa que a criou. Ela lê todos os sites do espaço de trabalho e nada mais, não pode alterar nada, mostra quando foi usada pela última vez e deixa de funcionar no momento em que é revogada.

## Autenticação

Envie a chave como um token bearer:

```sh
curl https://a7s.ai/api/sites \
  -H "Authorization: Bearer a7s_…"
```

```json
{
  "data": [
    {
      "id": "st_4f9k2m",
      "domain": "example.com",
      "name": "Example",
      "timezone": "Asia/Shanghai",
      "workspaceId": "ws_7Hq2Lr0m"
    }
  ]
}
```

O `id` de um site é o que todos os endpoints de estatísticas recebem. Há mais duas formas de acesso, descritas [abaixo](#painéis-públicos-e-links-de-compartilhamento): um site cujo painel é público pode ser lido sem nenhuma credencial, e um link de compartilhamento abre os sites que ele cobre.

## Estatísticas

Todo endpoint de estatísticas tem a forma

```
GET https://a7s.ai/api/sites/{site_id}/stats/{name}
```

e responde `{ "data": …, "meta": … }`. `meta` diz quais datas foram lidas e como (veja [Respostas](#respostas)).

### Números principais

`top`: visitantes, visualizações de página, visitas de IA, a parcela de IA no tráfego, visitantes indicados por assistentes de IA e receita, com os mesmos números para o período imediatamente anterior.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/top?period=7d" \
  -H "Authorization: Bearer a7s_…"
```

```json
{
  "data": {
    "visitors": 25445,
    "pageviews": 36579,
    "aiVisits": 18127,
    "aiShare": 0.3314,
    "aiReferredVisitors": 10023,
    "revenueUsd": 4779,
    "previous": { "visitors": 25578, "pageviews": 37067, "aiVisits": 18706, "aiShare": 0.3354, "aiReferredVisitors": 10172, "revenueUsd": 5844 }
  },
  "meta": {
    "siteId": "st_4f9k2m",
    "timezone": "Asia/Shanghai",
    "range": { "from": "2026-12-02", "to": "2026-12-08" },
    "previousRange": { "from": "2026-11-25", "to": "2026-12-01", "until": "2026-12-01T19:52:06+08:00" },
    "dailyOnly": false,
    "source": "events",
    "rawFrom": null,
    "hasRevenue": true
  }
}
```

| Campo | Significado |
| --- | --- |
| `visitors` | Pessoas únicas. |
| `pageviews` | Visualizações de página feitas por pessoas. |
| `aiVisits` | Requisições de rastreadores de IA, de assistentes de IA lendo uma página para alguém e de agentes de IA. |
| `aiShare` | `aiVisits / (pageviews + aiVisits)`, de 0 a 1. |
| `aiReferredVisitors` | Pessoas únicas que chegaram por um assistente de IA. |
| `revenueUsd` | Pagamentos e renovações menos reembolsos, em dólares americanos. |

Mecanismos de busca, ferramentas de SEO e outros bots nunca entram nesses números.

### Séries temporais

`timeseries`: um ponto por hora, dia ou mês, com pessoas e visitas de IA lado a lado.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/timeseries?period=30d&metric=pageviews" \
  -H "Authorization: Bearer a7s_…"
```

`metric` é o que a série de pessoas conta: `visitors` (o padrão), `pageviews`, `events`, `aiReferredVisitors` ou `revenueUsd`. `interval` é `hour` (até 31 dias), `day` (até 1.100 dias) ou `month`; por padrão, horas para um ou dois dias, dias até um ano e meses acima disso. Cada ponto é `{ "t": …, "human": …, "ai": … }`.

### Valores principais

`breakdown`: os valores de uma dimensão, do maior para o menor: principais páginas, origens, países, campanhas, agentes de IA e assim por diante.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/breakdown?period=7d&dim=page&lens=ai&limit=5" \
  -H "Authorization: Bearer a7s_…"
```

`dim` é uma das [dimensões](#filtros). `limit` aceita de 1 a 1.000 linhas (100 por padrão), `offset` pula linhas para a página seguinte, `search` mantém os valores que contêm um texto, e `orderBy` ordena por `visitors`, `pageviews` ou `aiVisits`. Cada linha tem `key`, `visitors`, `pageviews`, `aiVisits` e `revenueUsd`; a receita é atribuída pelo primeiro contato do visitante que pagou e só existe para origens, canais, páginas de entrada e países.

### Leitores de IA

`ai-readers`: quais clientes automatizados leem o site, uma linha por agente, com o fornecedor, a classe (`ai_crawler`, `ai_fetch`, `ai_agent`, ou `bot` para os outros bots, listados por último), as visitas, as páginas que leu e quando veio pela última vez.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/ai-readers?period=30d" \
  -H "Authorization: Bearer a7s_…"
```

### Neste momento

`realtime`: pessoas e clientes de IA ativos nos últimos cinco minutos, e os últimos trinta minutos, minuto a minuto.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/realtime" \
  -H "Authorization: Bearer a7s_…"
```

Para ver de onde vieram as pessoas dos últimos trinta minutos ou o que elas leram, consulte `breakdown` ou `ai-readers` com `period=realtime`.

### Receita

`revenue`: a receita conforme a origem pela qual os visitantes pagantes chegaram pela primeira vez, com pedidos e reembolsos.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/revenue?period=month&by=channel" \
  -H "Authorization: Bearer a7s_…"
```

`by` é `source` (o padrão), `channel`, `page` (a página de entrada) ou `country`. Veja [Receita](/pt/docs/revenue) para saber como os pagamentos são informados e atribuídos.

## Períodos

As datas são dias no fuso horário do site, com as duas pontas incluídas. Informe um `period` com nome ou então `from` e `to`:

| Parâmetro | Valor |
| --- | --- |
| `period` | `today`, `yesterday`, `24h` (das 00:00 de ontem até agora), `month` (desde o dia 1º), `year` (desde 1º de janeiro) ou um número de dias terminando hoje: `7d`, `30d`, `90d`… O padrão é `30d`. |
| `from`, `to` | Datas no formato `YYYY-MM-DD`, com no máximo 3.660 dias entre elas. |
| `period=realtime` | Os últimos trinta minutos, para `breakdown` e `ai-readers`. |

Enquanto um período ainda está em andamento, o período com que ele é comparado termina no mesmo horário do dia: às 10h30, `today` é comparado com o dia anterior até as 10h30. `meta.previousRange.until` diz onde ele terminou.

## Visão

`lens` escolhe o que é contado, e cada número mantém o seu significado:

| `lens` | Conta |
| --- | --- |
| `all` (padrão) | pessoas e IA |
| `human` | só pessoas; `aiVisits` é 0 |
| `ai` | só IA; os números sobre pessoas são 0 |

## Filtros

`filter` restringe o que é contado, no formato `dimension:operator:value`, e pode ser repetido:

```
filter=country:is:US&filter=page:is_not:/admin
```

Filtros em dimensões diferentes precisam valer todos ao mesmo tempo; vários filtros `is` na mesma dimensão aceitam qualquer um dos seus valores. Os valores são comparados exatamente, inclusive maiúsculas e minúsculas. Os operadores são `is` e `is_not`.

| Dimensão | Valores |
| --- | --- |
| `source` | De onde as pessoas vieram: `Google`, `ChatGPT`, `Direct` ou o domínio de referência. |
| `channel` | `direct`, `search`, `ai`, `social`, `referral`, `email`, `paid` |
| `campaign` | A `utm_campaign` com que a visita chegou. |
| `page` | Um caminho, como `/pricing`. |
| `country` | Um código de duas letras, como `US`. |
| `device` | `desktop`, `mobile`, `tablet` |
| `browser`, `os` | Nomes como `Chrome` ou `iOS`. |
| `agent` | Um cliente de IA ou bot, como `GPTBot`. |
| `event` | `pageview` ou o nome de um [evento personalizado](/pt/docs/custom-events). |

Um pagamento carrega só a origem, o canal, a página de entrada e o país: com um filtro em qualquer outra coisa, a receita é `null`.

## Respostas

As respostas são em JSON. Respostas de 1 KiB ou mais oferecem suporte a `Accept-Encoding: br` (preferencial) e `gzip` — envie `Accept-Encoding: br, gzip` (ou `curl --compressed`) para reduzir o volume transferido em detalhamentos grandes e séries temporais.

Respostas bem-sucedidas ficam em cache por pouco tempo para acelerar leituras repetidas: o `Cache-Control` permite reutilização no cliente por 30 segundos em requisições autenticadas (e `no-store` para links de compartilhamento protegidos por senha). No servidor, os endpoints em tempo real atualizam em até ~10 segundos, intervalos que incluem o dia atual atualizam entre 15 e 60 segundos, e intervalos históricos encerrados ou visões do Search Console / Cloudflare permanecem em cache por mais tempo, sendo invalidados automaticamente após novas importações ou sincronizações. Os detalhamentos de qualidade do tráfego são sempre revalidados, sem retornar instantâneos desatualizados.

Toda resposta sobre um intervalo informa, em `meta`:

| Campo | Significado |
| --- | --- |
| `source` | `events` quando os números vêm de eventos brutos, com contagens únicas exatas; `daily` quando vêm de totais diários, cujas contagens únicas são estimativas com margem de cerca de meio por cento. |
| `dailyOnly` | `true` quando o intervalo começa antes dos eventos brutos completos mais antigos do site (por retenção ou histórico importado anterior). Esse intervalo é lido apenas dos totais diários: filtros, campanhas e pontos por hora são recusados. |
| `rawFrom` | A primeira data local (`YYYY-MM-DD`) com eventos brutos completos — por retenção, uma retenção anterior menor ou totais diários importados antes da coleta ao vivo — ou `null` quando os eventos brutos cobrem todo o histórico. |
| `dailyReason` | Opcional; presente quando `source` é `daily` e omitido para `events`. `retention` (fora da retenção do plano), `pre_live` (anterior aos primeiros eventos brutos completos, como histórico importado) ou `long_range` (intervalo sem filtros acima de 31 dias lido dos totais diários por velocidade). |
| `hasRevenue` | `false` para um site que nunca informou receita, para que a receita possa ser omitida em vez de aparecer como $&nbsp;0. |

O tempo de retenção dos eventos brutos depende do plano; veja [Planos e limites](/pt/docs/plans-and-limits). Os totais diários são mantidos para sempre em todos os planos. Intervalos sem filtros acima de 31 dias usam totais diários automaticamente (`dailyReason: "long_range"`); adicionar qualquer filtro volta aos eventos brutos exatos. Em datas importadas de outra ferramenta, os visitantes são somados por estimativa diária enquanto os dias ao vivo são deduplicados no período.

## Painéis públicos e links de compartilhamento

Quando o painel de um site é público, todos os endpoints de estatísticas respondem por ele sem credenciais, pelo ID do site:

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/top?period=7d"
```

A receita fica fora de um painel público até que o proprietário escolha mostrá-la também: até lá, os campos de receita são `null`, `meta.hasRevenue` é `false` e o endpoint de receita responde `revenue_hidden`. Os pagamentos também não são contados como eventos, e um filtro no evento `revenue` responde `revenue_hidden`, então o número de pedidos também fica privado. Um painel público não aparece em `/api/sites`, e torná-lo privado de novo o fecha imediatamente.

Um link de compartilhamento abre um site, ou todos os sites de um espaço de trabalho, para pessoas sem conta, seja o painel público ou não. Passe o token dele como `?share=a7s_share_…` ou como o token bearer. Um link pode pedir uma senha, enviada como `X-Share-Password`, e pode ocultar a receita, da mesma forma descrita acima. Um link deixa de funcionar quando é revogado.

## Erros

Uma recusa tem sempre o mesmo formato:

```json
{ "error": { "code": "invalid_range", "message": "\"to\" must not be earlier than \"from\".", "parameter": "to" } }
```

`code` é estável, para programas; `message` é para pessoas; `parameter` indica o parâmetro com problema, quando há um.

| Status | Códigos | Quando |
| --- | --- | --- |
| 400 | `invalid_parameter`, `invalid_range`, `invalid_filter`, `invalid_dimension`, `invalid_metric`, `invalid_option`, `range_too_long` | Um parâmetro é desconhecido, repetido ou não aceito; a mensagem diz qual. |
| 400 | `filters_unavailable`, `dimension_unavailable`, `interval_unavailable` | Um filtro, um detalhamento por campanha ou pontos por hora em datas cobertas apenas pelos totais diários. |
| 401 | `unauthorized`, `invalid_api_key`, `invalid_share_token`, `share_password_required` | Faltam credenciais para um site que não é público, ou as credenciais não são válidas. |
| 403 | `revenue_hidden` | A receita não é mostrada para essas credenciais. |
| 404 | `site_not_found` | O site não existe, ou as suas credenciais não podem lê-lo. |
| 429 | `rate_limited` | Requisições demais; `Retry-After` diz quando tentar de novo. |
| 503 | `unavailable` | As estatísticas estão indisponíveis ou ocupadas por um momento; `Retry-After`, quando presente, diz quando tentar de novo. |
| 504 | `query_timeout` | A consulta levou mais de 15 segundos; encurte o intervalo ou remova filtros. |

Parâmetros desconhecidos são recusados em vez de ignorados, para que um filtro digitado errado não devolva, sem aviso, números sem filtro.

## Limites de taxa

| O quê | Limite |
| --- | --- |
| Requisições por chave de API | 60 em quaisquer 10 segundos e 600 por hora, compartilhados com o servidor MCP |
| Requisições por endereço de cliente | 600 por minuto, com ou sem credenciais |
| Detalhamentos com `search` por endereço de cliente | 60 por minuto, além dos limites acima |
| Consultas a um painel público ou aos links de compartilhamento dele | 4 ao mesmo tempo e mais algumas na fila; acima disso, `429` com `Retry-After` |
| Tentativas de senha em um link de compartilhamento | 10 em 10 minutos por endereço e 100 por hora por link |
| Linhas | Até 1.000 por resposta de detalhamento ou de receita, 500 leitores de IA |

## Endpoints extras e modos de comparação (GSC, Cloudflare, DoW)

- `GET /api/sites/{id}/stats/sessions?period=30d&compare=dow` — métricas de sessão (incl. scroll e tempo ativo).
- `GET /api/sites/{id}/stats/gsc?period=30d&view=summary|timeseries|queries|pages|countries|devices|opportunities` — Search Console e 4 radares de SEO.
- `GET /api/sites/{id}/stats/cloudflare?period=30d&view=summary|timeseries|crawlers|paths&kind=ai_crawl|error_4xx|error_5xx` — edge Cloudflare e crawlers de IA.
- `compare=previous|dow|yoy`, `interval=hour|day|week|month`, operadores `is`, `is_not`, `contains`, `is_not_contains` e todas as 21 dimensões (`utm_*`, `entry_page`, `exit_page`, `region`, `city`, `browser_version`, `os_version`, `prop_key`).

## Selo SVG ao vivo e API pública de versão

Qualquer site com painel público expõe um selo SVG em tempo real sem credenciais:

```markdown
![A7s Live Analytics](https://a7s.ai/api/sites/st_4f9k2m/badge.svg?theme=dark&metric=auto)
```

Parâmetros: `theme=dark|light` e `metric=auto|live|30d`.

Versão pública de produção (CalVer, sem autenticação, com CORS):

```sh
curl "https://a7s.ai/api/version"
# {"version":"v2026.12.10.20","releasedAt":"2026-12-10T...Z"}
```
