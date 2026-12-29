---
title: Google Analytics 4
description: Um prompt que leva um site do GA4 para o A7s, incluindo eventos e compras.
---

## Importar histórico do GA4 em 1 clique (OAuth ou CSV)

Abra **Configurações do site → `#ga4-import`**, conecte o Google Analytics 4 via OAuth somente leitura (`analytics.readonly`, além de `openid` e `email` apenas para identificar e exibir a conta Google conectada — sem permissões de escrita ou gerenciamento do GA4) e importe até **2 anos** de dados diários com proteção automática de data de corte. Também é possível enviar CSVs do GA4 em `#import-history`.

O GA4 é carregado pelo snippet `gtag.js` (`googletagmanager.com/gtag/js?id=G-…`) ou pelo Google Tag Manager. Os eventos são enviados com `gtag('event', …)`, e as compras são o evento `purchase`, com `value`, `currency` e `transaction_id`.

| GA4 | A7s |
| --- | --- |
| o snippet `gtag.js` | a tag de script do A7s |
| visualizações de página, enviadas automaticamente | visualizações de página, enviadas automaticamente, inclusive em aplicações de página única |
| `gtag('event', 'sign_up', { method: 'email' })` | `a7s('sign_up', { method: 'email' })` |
| `gtag('event', 'purchase', { value, currency, transaction_id })` | `a7s('revenue', { amount: value, currency, orderId: transaction_id })` |
| User-ID e propriedades do usuário | nada: o A7s não identifica pessoas |
| medição otimizada (rolagens, cliques de saída, downloads) | nada automático; adicione uma chamada `a7s()` onde precisar |

## O prompt

```text
A chave do meu site no A7s é SITE_KEY. Migre a análise deste projeto do Google Analytics 4 para o A7s em duas etapas. Faça a etapa 1 agora e pare.

Etapa 1, lado a lado:
- Adicione estas duas linhas, nesta ordem, dentro do <head> de todas as páginas, uma única vez, ao lado do código do GA4 que já existe:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Não adicione o atributo integrity a esta tag. O script é atualizado, e os navegadores passariam a se recusar a carregá-lo.
  O script conta as visualizações de página sozinho, inclusive as mudanças de rota. Não adicione chamadas de visualização de página.
- Ao lado de cada chamada gtag('event', name, params), adicione window.a7s?.(name, props), em que props mantém os mesmos parâmetros (strings, números ou booleanos), no máximo 16. Mantenha as chamadas gtag.
- Ao lado de gtag('event', 'purchase', ...), adicione window.a7s?.('revenue', { amount: value, currency, orderId: transaction_id }).
- Não passe user_id, endereços de e-mail, nomes nem outros dados pessoais ao A7s.
- Se o GA4 roda pelo Google Tag Manager, não altere o contêiner. Em vez disso, diga quais tags e acionadores eu preciso revisar.
- No fim, liste cada evento que você mapeou e cada um que não conseguiu mapear.

Etapa 2, só quando eu pedir: remova o gtag.js, o ID da métrica do GA4, todas as chamadas gtag() e quaisquer pacotes e variáveis de ambiente do GA4.
```

## Depois da troca

Configurações que ficam na interface do Google, como eventos principais, públicos ou vínculos com o Google Ads, não têm nada para mover no seu código; o agente não consegue levá-las. Se o Google Tag Manager servia só ao GA4, remova também o snippet dele na etapa 2.

## Importação histórica do GA4 em 1 clique (OAuth) e eventos automáticos

Abra **Configurações → Integrações**, conecte o **Google Analytics 4** via OAuth somente leitura e importe seu histórico diário com proteção contra duplicidade na data de virada. O `a7s-privacy.js` também oferece `data-outbound-links`, `data-file-downloads`, `data-scroll-depth` e `data-form-submissions`.
