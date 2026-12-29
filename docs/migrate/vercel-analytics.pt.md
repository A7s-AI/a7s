---
title: Vercel Web Analytics
description: Um prompt que leva um site do Vercel Web Analytics para o A7s.
---

O Vercel Web Analytics vem do pacote `@vercel/analytics`: um componente `<Analytics />` no layout raiz e `track(name, properties)` para eventos personalizados, no navegador ou no servidor.

| Vercel Web Analytics | A7s |
| --- | --- |
| `<Analytics />` de `@vercel/analytics` | a tag de script do A7s no layout raiz |
| `track('Signup', { plan: 'pro' })` no navegador | `a7s('Signup', { plan: 'pro' })` |
| `track()` de `@vercel/analytics/server` | sem equivalente no servidor: envie o evento a partir da página que a pessoa vê em seguida |
| `beforeSend` para ocultar páginas | a tag só nas páginas que você quer contar |

O Speed Insights (`@vercel/speed-insights`) mede desempenho, o que o A7s não faz; mantenha-o se você o usa.

O Vercel Web Analytics não guarda nada no navegador. O A7s guarda um ID aleatório por padrão; se você quiser manter essa característica, use o [modo sem cookies](/pt/docs/privacy-options).

Se o site roda na Vercel, o exemplo de Next.js em [Coleta no servidor](/pt/docs/server-side) informa os rastreadores de IA que nunca executam JavaScript.

## O prompt

```text
A chave do meu site no A7s é SITE_KEY. Migre a análise deste projeto do Vercel Web Analytics para o A7s em duas etapas. Faça a etapa 1 agora e pare.

Etapa 1, lado a lado:
- Adicione estas duas linhas, nesta ordem, dentro do <head> do layout raiz, uma única vez, ao lado de <Analytics />:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Não adicione o atributo integrity a esta tag. O script é atualizado, e os navegadores passariam a se recusar a carregá-lo.
  O script conta as visualizações de página sozinho, inclusive as mudanças de rota. Não adicione chamadas de visualização de página.
- Ao lado de cada chamada track(name, properties) de @vercel/analytics feita no navegador, adicione window.a7s?.(name, properties) com as mesmas propriedades. Mantenha as chamadas.
- Para chamadas track() de @vercel/analytics/server, encontre a página que a pessoa vê depois daquela ação e proponha ali uma chamada a7s(). Não adicione chamadas no servidor.
- Não envie endereços de e-mail, nomes nem IDs de usuário ao A7s.
- Não mexa em @vercel/speed-insights.
- No fim, liste cada evento que você mapeou e cada um que não conseguiu mapear.

Etapa 2, só quando eu pedir: remova <Analytics />, todas as chamadas track() e o pacote @vercel/analytics.
```
