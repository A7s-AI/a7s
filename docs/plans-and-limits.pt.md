---
title: Planos e limites
description: O que cada plano inclui, o que conta para ele e o que acontece quando um espaço de trabalho passa do limite.
---

Comece grátis com analytics web e de IA, suba para **Indie** para atribuição de receita, Search Console completo e limites maiores, ou escale no **Pro** com alto volume, dados brutos ilimitados e arquivamento permanente do Cloudflare.

| Plano | Por mês | Por ano | Visualizações humanas/mês | Sites | Vagas | Eventos brutos |
| --- | --- | --- | --- | --- | --- | --- |
| Gratuito | $&nbsp;0 | $&nbsp;0 | 100 mil | 5 | 1 | 30 dias |
| Indie | $&nbsp;9 | $&nbsp;90 | 500 mil | 15 | 2 | 365 dias |
| Pro · 2 mi | $&nbsp;19 | $&nbsp;190 | 2 milhões | 50 | 5 | Sem limite |
| Pro · 5 mi | $&nbsp;29 | $&nbsp;290 | 5 milhões | 100 | 10 | Sem limite |
| Pro · 10 mi | $&nbsp;49 | $&nbsp;490 | 10 milhões | Sem limite | Sem limite | Sem limite |
| Pro · 20 mi | $&nbsp;79 | $&nbsp;790 | 20 milhões | Sem limite | Sem limite | Sem limite |
| Pro · 50 mi | $&nbsp;129 | $&nbsp;1.290 | 50 milhões | Sem limite | Sem limite | Sem limite |
| Pro · 100 mi | $&nbsp;199 | $&nbsp;1.990 | 100 milhões | Sem limite | Sem limite | Sem limite |

Um ano custa dez meses. Os preços são em dólares americanos. Os planos pagos são assinaturas cobradas antecipadamente; elas se renovam até você cancelar, o que pode ser feito a qualquer momento nas configurações de cobrança do espaço de trabalho.

## Recursos e limites de API por plano

| Recurso | Gratuito | Indie | Pro |
| --- | --- | --- | --- |
| Consultas MCP e API HTTP / mês | 100 | 1.000 | 10.000 – 500.000 |
| Chaves de API ativas | 1 | 5 | Sem limite |
| Links de compartilhamento | 3 (com selo) | 20 (sem selo) | 100 (sem selo) |
| Funis por site | 1 | Sem limite | Sem limite |
| Google Search Console | 30 dias, 5.000 linhas/dia, top 5 por radar | 16 meses, 25.000 linhas/dia, 4 radares completos | 16 meses, 25.000 linhas/dia, 4 radares completos |
| Conectores de receita (Stripe, Creem, Waffo, Dodo Payments) | — | Incluído | Incluído |
| Arquivo permanente Cloudflare e checagem 4xx/5xx | — | — | Incluído |
| Créditos mensais de SEO e IA | 100 créditos de teste (ao conectar GSC) | 1.800 / mês | 4.000 – 40.000 / mês |

## O que conta

Só as visualizações de página feitas por pessoas contam para um plano: as visualizações de página que o A7s classifica como humanas, somadas ao longo de um mês do calendário, em UTC, em todos os sites do espaço de trabalho.

As visitas de rastreadores, assistentes e agentes de IA e de outros bots aparecem nos seus relatórios e nunca são cobradas. Os eventos personalizados também não. Para manter o serviço justo, cada um tem um limite mensal de dez vezes as visualizações de página do plano: um espaço de trabalho no plano gratuito pode registrar até 1 milhão de visitas de IA e de bots em um mês do calendário (UTC) e, à parte, até 1 milhão de eventos personalizados. Quando um espaço de trabalho atinge um desses limites, o A7s deixa de armazenar esse tipo de evento até o início do mês seguinte ou até um plano maior aumentar o limite. As visualizações de página feitas por pessoas e os pagamentos continuam sendo registrados, e os proprietários e administradores do espaço de trabalho recebem um único e-mail.

Chamadas MCP (exceto `list_sites`) e consultas da API HTTP compartilham a cota mensal de API do espaço de trabalho (mês do calendário UTC). Leitura no painel web, painéis públicos, links de compartilhamento e resumos Markdown do Ask AI não contam.

## Ao passar do limite

Quando um espaço de trabalho usa 80% das visualizações de página do mês, os proprietários e administradores dele recebem um e-mail. Passar da cota não interrompe nada e não custa nada a mais; eles recebem outro e-mail. Se o espaço de trabalho não fizer upgrade em sete dias, o A7s deixa de coletar novos eventos dos sites dele até o upgrade ou até o início do mês seguinte, e eles são avisados. Um plano maior cuja cota as visualizações de página do mês já ultrapassam ganha um prazo próprio de sete dias. As estatísticas já coletadas continuam disponíveis.

Sites, vagas, links de compartilhamento, chaves de API e funis são limites rígidos: criações além do limite são recusadas até liberar espaço ou subir de plano. Cada conta pode ter um espaço de trabalho gratuito; ao assinar um plano pago, é possível criar mais (até dez espaços de trabalho próprios).

## Dados mantidos

Os eventos brutos permitem filtrar e combinar os relatórios como você quiser. No plano gratuito, eles são mantidos por 30 dias; no Indie, por 365 dias (1 ano); no Pro, sem limite de tempo. Os totais diários são mantidos para sempre em todos os planos, então os períodos mais antigos continuam mostrando visitantes, visualizações de página, origens e páginas por dia. Se um espaço de trabalho volta para um plano menor, os eventos brutos mais antigos que a nova retenção são excluídos.

## Teste e reembolsos

Não há um período de teste à parte: o plano gratuito não expira e dispensa cartão. O primeiro pagamento de um espaço de trabalho é reembolsado integralmente se você pedir em até 14 dias; escreva para [support@a7s.ai](mailto:support@a7s.ai).
