---
title: Umami
description: Um prompt que leva um site do Umami para o A7s, incluindo eventos e receita.
---

## Importar histórico do Umami (CSV bruto dividido em 8 tabelas ou CSV resumido)

Envie seu CSV bruto `website_event` do Umami (`created_at`, `session_id`, `url_path`, `referrer_domain`, `country`, `device`, `browser`, `os`, `event_type`, `event_name`) diretamente em **Configurações do site → `#import-history`** — o A7s agrega e divide automaticamente em até **8 tabelas diárias** com deduplicação linha por linha em modo somente anexação.

O Umami é carregado por um script do Umami Cloud ou do seu próprio servidor, com um atributo `data-website-id`. Os eventos são enviados com `umami.track('name', data)` ou por atributos `data-umami-event` em links e botões. A receita é um evento com `revenue` e `currency` nos dados.

| Umami | A7s |
| --- | --- |
| o script do Umami | a tag de script do A7s |
| `umami.track('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| `data-umami-event="signup"` com `data-umami-event-plan="pro"` | um handler de clique que chama `a7s('signup', { plan: 'pro' })` |
| `umami.track('checkout', { revenue: 19.99, currency: 'USD' })` | `a7s('revenue', { amount: 19.99, currency: 'USD', orderId: '…' })`, com o ID do seu pedido |
| `umami.identify(…)` | nada: o A7s não identifica pessoas |

O Umami não guarda nada no navegador. O A7s guarda um ID aleatório por padrão; se você quiser manter essa característica, use o [modo sem cookies](/pt/docs/privacy-options).

## O prompt

```text
A chave do meu site no A7s é SITE_KEY. Migre a análise deste projeto do Umami para o A7s em duas etapas. Faça a etapa 1 agora e pare.

Etapa 1, lado a lado:
- Adicione estas duas linhas, nesta ordem, dentro do <head> de todas as páginas, uma única vez, ao lado do script do Umami:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Não adicione o atributo integrity a esta tag. O script é atualizado, e os navegadores passariam a se recusar a carregá-lo.
  O script conta as visualizações de página sozinho, inclusive as mudanças de rota. Não adicione chamadas de visualização de página.
- Ao lado de cada chamada umami.track(name, data), adicione window.a7s?.(name, data) com os mesmos dados (strings, números ou booleanos), no máximo 16. Mantenha as chamadas do Umami.
- Para elementos com atributos data-umami-event, adicione um handler de clique que chame window.a7s?.(name, props), tirando as props dos atributos data-umami-event-*.
- Onde o Umami recebe revenue e currency, adicione window.a7s?.('revenue', { amount, currency, orderId }) usando o ID do pedido que o código ao redor conhece. Se não houver nenhum, me avise em vez de inventar um.
- Não passe dados de umami.identify(), endereços de e-mail nem nomes ao A7s.
- No fim, liste cada evento que você mapeou e cada um que não conseguiu mapear.

Etapa 2, só quando eu pedir: remova o script do Umami, todas as chamadas umami.* e os atributos data-umami-*, e quaisquer variáveis de ambiente relacionadas.
```
