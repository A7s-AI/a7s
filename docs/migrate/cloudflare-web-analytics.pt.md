---
title: Cloudflare Web Analytics
description: Troque o beacon da Cloudflare pelo A7s e conte os rastreadores de IA na borda.
---

O Cloudflare Web Analytics é um script beacon, `static.cloudflareinsights.com/beacon.min.js`, com um token `data-cf-beacon`. Em sites atrás do proxy da Cloudflare, ele também pode ser injetado automaticamente, e nesse caso nada dele aparece no seu código. Ele não tem eventos personalizados, então não há nenhum para mapear.

| Cloudflare Web Analytics | A7s |
| --- | --- |
| o script beacon | a tag de script do A7s |
| injeção automática em sites com proxy | nada a injetar: adicione a tag e desative a injeção na Cloudflare quando fizer a troca |
| visualizações de página | visualizações de página, inclusive em aplicações de página única |

Os números de tráfego da própria Cloudflare para uma zona contam todas as requisições, sejam de pessoas, de rastreadores ou de arquivos estáticos. O A7s conta as pessoas com o script e a IA com a [coleta no servidor](/pt/docs/server-side). Se o seu site está na Cloudflare, o exemplo de Worker daquela página informa os rastreadores de IA diretamente na borda.

O beacon não guarda nada no navegador. O A7s guarda um ID aleatório por padrão; se você quiser manter essa característica, use o [modo sem cookies](/pt/docs/privacy-options).

## O prompt

```text
A chave do meu site no A7s é SITE_KEY. Migre a análise deste projeto do Cloudflare Web Analytics para o A7s em duas etapas. Faça a etapa 1 agora e pare.

Etapa 1, lado a lado:
- Adicione estas duas linhas, nesta ordem, dentro do <head> de todas as páginas, uma única vez:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Não adicione o atributo integrity a esta tag. O script é atualizado, e os navegadores passariam a se recusar a carregá-lo.
  O script conta as visualizações de página sozinho, inclusive as mudanças de rota. Não adicione chamadas de visualização de página.
- Mantenha qualquer tag beacon.min.js que já exista. Se não houver nenhuma no código, me avise: provavelmente a Cloudflare está injetando o beacon, e eu vou conferir no painel.
- No fim, liste os arquivos que você alterou.

Etapa 2, só quando eu pedir: remova a tag beacon.min.js e o token dela. Lembre-me de desativar a injeção automática no painel da Cloudflare, se ela estava ativada.
```
