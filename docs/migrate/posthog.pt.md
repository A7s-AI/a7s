---
title: PostHog
description: Um prompt que leva a análise web de um site do PostHog para o A7s.
---

O PostHog é carregado com `posthog-js` ou com o snippet dele e iniciado com `posthog.init('phc_…', { … })`. Ele registra visualizações de página e, com o autocapture, cliques e mudanças em formulários; os seus próprios eventos passam por `posthog.capture(name, properties)`.

O PostHog também faz análise de produto, gravação de sessões, feature flags e experimentos, o que o A7s não faz. Se você usa algum desses recursos, mantenha o PostHog para isso e migre só a análise web: visualizações de página, origens e os seus eventos principais.

| PostHog | A7s |
| --- | --- |
| `posthog.init(…)` | a tag de script do A7s |
| `$pageview`, capturado automaticamente | visualizações de página, enviadas automaticamente, inclusive em aplicações de página única |
| `posthog.capture('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| autocapture de cliques e campos | nada automático; adicione uma chamada `a7s()` onde precisar |
| `posthog.identify(…)`, grupos, propriedades de pessoa | nada: o A7s não identifica pessoas |
| `capture()` de uma biblioteca de servidor | sem equivalente no servidor: envie o evento a partir da página que a pessoa vê em seguida |
| um evento de compra com valor | `a7s('revenue', { amount, currency, orderId })` |

## O prompt

```text
A chave do meu site no A7s é SITE_KEY. Adicione o A7s ao lado do PostHog neste projeto, para a análise web. Faça a etapa 1 agora e pare.

Etapa 1, lado a lado:
- Adicione estas duas linhas, nesta ordem, dentro do <head> de todas as páginas, uma única vez:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Não adicione o atributo integrity a esta tag. O script é atualizado, e os navegadores passariam a se recusar a carregá-lo.
  O script conta as visualizações de página sozinho, inclusive as mudanças de rota. Não adicione chamadas de visualização de página.
- Ao lado de cada chamada posthog.capture(name, properties) feita no navegador para um evento principal (cadastro, compra, upgrade e afins), adicione window.a7s?.(name, props) com até 16 das propriedades dele (strings, números ou booleanos). Pule os eventos que só servem para a análise de produto e mantenha todas as chamadas do PostHog.
- Para compras, adicione window.a7s?.('revenue', { amount, currency, orderId }) com o valor real em unidades da moeda e o ID do pedido.
- Não passe dados de identify(), propriedades de pessoa, endereços de e-mail nem nomes ao A7s.
- No fim, liste cada evento que você mapeou e cada um que pulou.

Etapa 2, só quando eu pedir: remova a captura de visualizações de página do PostHog (capture_pageview) se eu mantiver o PostHog para outras coisas, ou remova o PostHog por completo se eu não mantiver.
```
