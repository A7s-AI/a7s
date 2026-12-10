---
title: A tag de script
description: O que o script de < 2 KB do A7s faz, os atributos que ele lê e a função a7s().
---

```html
<script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
<script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
```

A segunda linha é a tag (`< 2 KB` com gzip): coloque-a dentro do `<head>` em todas as páginas que você quer contar. Com `defer`, o navegador renderiza a página primeiro. A primeira linha, um stub, é opcional. Ela guarda as chamadas a `a7s()` que o seu código faz antes de o script carregar, e o script as envia depois da primeira visualização de página.

## O que ele faz

- Envia uma visualização de página quando uma página carrega e novamente quando o caminho muda pela History API do navegador, como fazem as aplicações de página única. Uma nova query string ou um `#` no mesmo caminho não é uma nova página (a menos que você ative `data-hash-routing`). Uma página pré-renderizada pelo navegador só conta quando alguém a visualiza.
- Guarda um identificador aleatório no armazenamento local do navegador, para que um visitante que volta seja contado uma vez só. [Opções de privacidade](/pt/docs/privacy-options) explica esse identificador e como desativá-lo.
- Define `a7s()` para os seus próprios eventos, para pagamentos e para o ID do visitante.
- Não envia nada a partir de `localhost`, `127.0.0.1` e outros endereços locais, a menos que a tag tenha `data-debug`.

Cada evento é uma pequena requisição com o endereço da página, o endereço de referência, a largura da janela, se o navegador declara estar sob automação e o identificador do visitante. O país, o navegador, o sistema operacional, o dispositivo e a origem da visita são deduzidos do nosso lado. O endereço IP não é armazenado.

## Atributos

| Atributo | Significado |
| --- | --- |
| `data-site` | A chave do site. Obrigatório. |
| `data-cookieless` | Não guarda nada no navegador. Use junto com a configuração Sem cookies do site; veja [Opções de privacidade](/pt/docs/privacy-options). |
| `data-debug` | Envia também a partir de `localhost` e registra cada evento no console do navegador. |
| `data-api` | Envia os eventos para este endereço, para um proxy no seu próprio domínio. Veja abaixo. |
| `data-outbound-links` | Registra automaticamente cliques em links externos `http(s)` como `outbound` com `{ url }`. |
| `data-file-downloads` | Registra automaticamente cliques em links comuns de arquivos para download (PDF, ZIP, CSV, DMG etc.) como `file_download` com `{ url }`. |
| `data-scroll-depth` | Envia um evento `engagement` condicionado à visibilidade (`{ scroll_depth, engagement_time_ms }`) quando o visitante sai ou muda de página. Excluído do cálculo da taxa de rejeição. |
| `data-hash-routing` | Conta mudanças de navegação por hash `#` como visualizações de página (para SPAs baseadas em hash). |
| `data-form-submissions` | Registra automaticamente envios nativos de `<form>` como `form_submit` com `{ form }` (usando `data-a7s-form`, `id`, `name` ou caminho). |

Você também pode rastrear cliques diretamente no HTML sem escrever JavaScript usando `data-a7s-event="signup"` (com atributos opcionais `data-a7s-prop-<key>="value"`) — ou classes existentes `class="plausible-event-name=Signup plausible-event-prop-plan=pro"`, em que `+` vira espaço.

## A função a7s()

```js
a7s('signup');                                                          // um evento personalizado
a7s('signup', { plan: 'pro' });                                         // com propriedades
a7s('revenue', { amount: 19.99, currency: 'EUR', orderId: 'ord_123' }); // um pagamento
a7s('visitor');                                                         // o ID de visitante deste navegador
a7s('visitor', (id) => {});                                             // o mesmo, também antes de o script carregar
```

[Eventos personalizados](/pt/docs/custom-events) e [Receita](/pt/docs/revenue) descrevem essas chamadas.

Sem o stub, `a7s` só existe depois que o script é executado. Nesse caso, chame a função como `window.a7s?.()` depois do evento `load` da página, para que nada falhe quando um bloqueador de conteúdo tiver barrado o script:

```js
window.addEventListener('load', () => window.a7s?.('signup'));
```

Em TypeScript, declare a função uma vez, por exemplo em `a7s.d.ts`:

```ts
interface A7s {
  (name: 'visitor', callback?: (id: string | null) => void): string | null;
  (name: string, props?: Record<string, string | number | boolean>): void;
}
interface Window {
  a7s?: A7s;
}
```

## Suas próprias visitas

Para deixar suas próprias visitas fora dos números, abra o seu site, depois o console do navegador, e execute:

```js
localStorage.setItem('a7s_ignore', 'true');
```

A partir daí, esse navegador não envia nada para o site. Remova o item para voltar a ser contado.

## Um proxy no seu próprio domínio

Alguns bloqueadores de conteúdo barram requisições para serviços de análise. Com `data-api`, o script envia os eventos para um endereço no seu próprio domínio, por exemplo `data-api="/a7s/event"`. Esse endereço precisa repassar cada requisição para `https://a7s.ai/api/event` com o corpo inalterado e com o cabeçalho `User-Agent` do navegador, que o A7s usa para distinguir pessoas de clientes automatizados.

O A7s passa então a ver o endereço IP do seu proxy em vez do endereço de cada visitante. Isso tem três efeitos: o limite de 600 eventos por minuto de um mesmo endereço para um mesmo site passa a valer para todos os seus visitantes juntos (1.200 por minuto se o seu proxy for um Cloudflare Worker, cujo endereço o A7s conta por site), o país de todas as visitas fica vazio e a contagem sem cookies deixa de distinguir visitantes cujos navegadores enviam o mesmo user agent, por isso os junta.

## Quais eventos são mantidos

Um evento só é mantido quando a página pertence ao site: ao domínio principal dele, a um dos seus subdomínios ou a qualquer **domínio alias** configurado (em Configurações do site → Geral). Cópias da sua tag em domínios não relacionados não contam nada.

Navegadores com bloqueadores de conteúdo podem barrar o script, e essas visitas não são contadas. A [coleta no servidor](/pt/docs/server-side) e a [integração com a Cloudflare](/pt/docs/integrations#cloudflare) não são afetadas por bloqueadores e capturam com clareza rastreadores de IA automatizados e eventos verificados no servidor.
