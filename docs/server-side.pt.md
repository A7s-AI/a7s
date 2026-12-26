---
title: Coleta no servidor
description: Conte os rastreadores e assistentes de IA que nunca executam JavaScript, a partir do seu servidor ou da borda.
---

[Privacidade de URLs](/pt/docs/privacy-options) · A filtragem de URLs no navegador não cobre solicitações do servidor. Reduza as URLs da página e da referência antes do envio. Remova caminhos e valores sensíveis, inclusive nas propriedades personalizadas.

Rastreadores de empresas de IA e assistentes que carregam uma página para responder à pergunta de alguém baixam o seu HTML e vão embora. Eles nunca executam o script do A7s. Mesmo assim, o seu servidor, ou a borda à frente dele, vê cada uma dessas requisições, e algumas linhas de código ali podem informá-las ao A7s.

## Como funciona

O seu código examina cada requisição. Quando o user agent parece automatizado ou a requisição traz um cabeçalho `Signature-Agent` com a URL de um agente, ele envia um registro curto ao A7s:

```http
POST https://a7s.ai/api/collect
Authorization: Bearer A7S_SECRET_KEY
Content-Type: application/json

{ "events": [ { "t": 1796720000, "u": "https://example.com/docs/api", "ua": "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)", "ip": "20.171.207.1", "r": "", "st": 200 } ] }
```

| Campo | Significado |
| --- | --- |
| `t` | Quando a requisição chegou, em segundos desde 1970 (tempo Unix). O momento atual, se ausente; no máximo 7 dias atrás. |
| `u` | O endereço completo que foi solicitado. |
| `ua` | O cabeçalho `User-Agent`. |
| `ip` | O endereço IP do cliente. |
| `r` | O cabeçalho `Referer`, ou uma string vazia. |
| `st` | O status da resposta. Envie `0`, ou omita o campo, quando o seu código roda antes de a resposta existir. |
| `sa` | Cabeçalho `Signature-Agent` opcional (até 256 caracteres, sem caracteres de controle; `signatureAgent` também é aceito) para auxiliar na classificação de agentes de IA. |

Uma requisição leva até 500 eventos e no máximo 256 KB. O A7s responde `202` com o que manteve, por exemplo `{"accepted": 3, "dropped": 0}`. Quando descarta algo, `reasons` informa o motivo (veja [Confira](#confira)). Mais de 600 requisições por minuto para um mesmo site recebem `429`, com um cabeçalho `Retry-After`, venham de onde vierem; por isso um servidor cujo endereço outros clientes compartilham (um Cloudflare Worker, uma função serverless) tem a sua própria cota. Sites de alto tráfego que se aproximam de 600 requisições automatizadas por minuto podem agrupar até 500 eventos por requisição em um servidor persistente ou usar a [integração com a Cloudflare](/pt/docs/integrations#cloudflare). Requisições com uma chave secreta errada recebem `401`, e `429` quando um mesmo endereço envia mais de 60 delas em um minuto.

O mesmo endpoint aceita pagamentos, renovações e reembolsos, na mesma requisição se você quiser; veja [Receita](/pt/docs/revenue).

O A7s decide o que é cada cliente: um rastreador de IA, um assistente de IA lendo uma página em tempo real, um agente de IA ou outro bot. Requisições que se revelam vindas de pessoas são descartadas, porque o script já conta as pessoas. O endereço IP ajuda a distinguir os clientes e não é armazenado.

## A chave secreta

O cabeçalho `Authorization` usa a chave secreta do site (`a7s_sk_…`). O painel a mostra uma vez ao adicionar o site. O MCP nunca devolve a chave. Verifique primeiro o ambiente de hospedagem. Gerar uma chave nas configurações do site invalida a anterior. Leia a chave apenas da variável de ambiente `A7S_SECRET_KEY` no servidor. Não a inclua no código do navegador nem no repositório.

## O que os exemplos enviam

Todos os exemplos abaixo usam as mesmas regras. `AUTOMATED` reconhece os user agents que vale a pena enviar e nenhum navegador comum; o A7s classifica o que chega com a sua própria lista, mais longa. `SIGNATURE_AGENT` também deixa passar requisições com uma URL entre aspas em `Signature-Agent` (limpa e encaminhada como `sa`), evitando perder agentes de IA que usam um `User-Agent` de navegador comum. Todos os exemplos reportam apenas requisições `GET` e `HEAD` e enviam por padrão `origin + pathname` sem parâmetros de consulta. `ASSET` ignora imagens, scripts e estilos, mas mantém `robots.txt`, sitemaps e `llms.txt`, que os rastreadores de IA leem. `SKIP_PATH` ignora endpoints `/api/` e sondas comuns de scanners de vulnerabilidades, e o exemplo de Next.js também ignora requisições prefetch do roteador.

Integre o exemplo adequado ao middleware existente e preserve o roteamento e as verificações de acesso. Use `waitUntil` apenas se o ambiente oferecer suporte. O Express usa `finish`. O envio ocorre em segundo plano, com limite de cinco segundos, e não atrasa nenhuma página. Quando o A7s recusa um envio, os exemplos gravam o status e a resposta no seu log.

Use apenas um IP de cliente de valor único definido pela plataforma de hospedagem ou por um proxy reverso confiável que impeça falsificações, e rejeite valores com vírgulas ou espaços em branco. Nunca recorra ao primeiro item de `X-Forwarded-For`. O exemplo de Next.js lê o cabeçalho de valor único `x-real-ip` da Vercel em implantações expostas diretamente à Internet; se o seu site estiver atrás da nuvem laranja da Cloudflare, use o exemplo de Cloudflare Worker; em implantações auto-hospedadas, leia o cabeçalho de valor único sobrescrito incondicionalmente pelo seu proxy reverso externo (por exemplo `A7S_TRUSTED_IP_HEADER` / `x-trusted-client-ip`) em vez de `request.ip` (veja os [modelos de proxy first-party](/pt/docs/script)). No Hono, passe uma função que leia o endereço único confiável do ambiente. Se o endereço estiver ausente ou não for um valor único, pule o envio.

## Next.js

Em `proxy.ts`, na raiz do projeto. Antes do Next.js 16, o arquivo é `middleware.ts` e a função se chama `middleware`.

```ts
import { NextResponse, type NextFetchEvent, type NextRequest } from 'next/server';

const AUTOMATED =
  /bot|crawl|spider|slurp|scrap|fetch|preview|headless|python|curl|wget|http-?client|okhttp|axios|undici|go-http|java\/|ChatGPT|OpenAI|Claude|Anthropic|Perplexity|GoogleOther|Bytespider|meta-external|Mistral|cohere|DeepSeek/i;
const ASSET = /\.(?:js|mjs|css|map|png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|mp4|webm)$/i;
const SIGNATURE_AGENT = /"https?:\/\/[^"]+"/i;
const SKIP_PATH =
  /^\/(?:api(?:\/|$)|\.env(?:\.|$)|\.git(?:\/|$)|wp-login\.php|wp-admin(?:\/|$)|xmlrpc\.php|phpmyadmin(?:\/|$))/i;

export function proxy(request: NextRequest, event: NextFetchEvent) {
  const key = process.env.A7S_SECRET_KEY;
  const method = request.method;
  const isPrefetch =
    Boolean(request.headers.get('next-router-prefetch')) ||
    Boolean(request.headers.get('next-router-segment-prefetch')) ||
    /prefetch/i.test(request.headers.get('purpose') ?? '') ||
    /prefetch/i.test(request.headers.get('sec-purpose') ?? '');
  const { pathname } = request.nextUrl;
  // O host que o visitante acessou: se você hospeda o Next.js por conta própria, nextUrl.origin pode ser localhost ou o nome de um contêiner.
  const host = (request.headers.get('x-forwarded-host') ?? request.headers.get('host') ?? '')
    .split(',')[0]
    .trim();
  const ua = request.headers.get('user-agent') ?? '';
  const sa = (request.headers.get('signature-agent') ?? '')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .trim()
    .slice(0, 256);
  // Vercel exposto diretamente à Internet (nunca recorra a x-forwarded-for.split(',')[0]).
  // Atrás da nuvem laranja da Cloudflare, use o exemplo de Cloudflare Worker; em auto-hospedagem, leia o cabeçalho único sobrescrito pelo proxy.
  const ip = request.headers.get('x-real-ip')?.trim();
  const singleIp = ip && !ip.includes(',') && !/\s/.test(ip) ? ip : '';

  if (
    key &&
    host &&
    singleIp &&
    (method === 'GET' || method === 'HEAD') &&
    !isPrefetch &&
    !ASSET.test(pathname) &&
    !SKIP_PATH.test(pathname) &&
    (AUTOMATED.test(ua) || SIGNATURE_AGENT.test(sa))
  ) {
    event.waitUntil(
      fetch('https://a7s.ai/api/collect', {
        method: 'POST',
        headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          events: [
            {
              t: Math.floor(Date.now() / 1000),
              u: `https://${host}${pathname}`,
              ua,
              ip: singleIp,
              r: request.headers.get('referer') ?? '',
              st: 0, // a página ainda não foi renderizada
              ...(sa ? { sa } : {}),
            },
          ],
        }),
        signal: AbortSignal.timeout(5000),
      })
        .then(async (res) => {
          if (!res.ok) console.warn('A7s', res.status, await res.text());
        })
        .catch(() => {})
    );
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
```

## Express

```js
// a7s.js
const AUTOMATED =
  /bot|crawl|spider|slurp|scrap|fetch|preview|headless|python|curl|wget|http-?client|okhttp|axios|undici|go-http|java\/|ChatGPT|OpenAI|Claude|Anthropic|Perplexity|GoogleOther|Bytespider|meta-external|Mistral|cohere|DeepSeek/i;
const ASSET = /\.(?:js|mjs|css|map|png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|mp4|webm)$/i;
const SIGNATURE_AGENT = /"https?:\/\/[^"]+"/i;
const SKIP_PATH =
  /^\/(?:api(?:\/|$)|\.env(?:\.|$)|\.git(?:\/|$)|wp-login\.php|wp-admin(?:\/|$)|xmlrpc\.php|phpmyadmin(?:\/|$))/i;

export function a7s(key = process.env.A7S_SECRET_KEY) {
  return (req, res, next) => {
    const method = req.method;
    const host = req.get('host');
    const pathname = req.originalUrl.split('?')[0] || req.path;
    const ua = req.get('user-agent') ?? '';
    const sa = (req.get('signature-agent') ?? '')
      .replace(/[\u0000-\u001f\u007f]/g, ' ')
      .trim()
      .slice(0, 256);
    const ip = req.ip?.trim();
    const singleIp = ip && !ip.includes(',') && !/\s/.test(ip) ? ip : '';

    if (
      key &&
      host &&
      singleIp &&
      (method === 'GET' || method === 'HEAD') &&
      !ASSET.test(pathname) &&
      !SKIP_PATH.test(pathname) &&
      (AUTOMATED.test(ua) || SIGNATURE_AGENT.test(sa))
    ) {
      const t = Math.floor(Date.now() / 1000);
      res.on('finish', () => {
        fetch('https://a7s.ai/api/collect', {
          method: 'POST',
          headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            events: [
              {
                t,
                u: `${req.protocol}://${host}${pathname}`,
                ua,
                ip: singleIp,
                r: req.get('referer') ?? '',
                st: res.statusCode,
                ...(sa ? { sa } : {}),
              },
            ],
          }),
          signal: AbortSignal.timeout(5000),
        })
          .then(async (res) => {
            if (!res.ok) console.warn('A7s', res.status, await res.text());
          })
          .catch(() => {});
      });
    }
    next();
  };
}
```

```js
// app.js
import express from 'express';
import { a7s } from './a7s.js';

const app = express();
// app.set('trust proxy', 1); // informe o número exato de proxies confiáveis (nunca `true`) para que req.ip seja o endereço do cliente
app.use(a7s());
```

## Hono

Funciona em Node.js, Bun, Deno e Cloudflare Workers.

```ts
import type { Context, MiddlewareHandler } from 'hono';
import { env } from 'hono/adapter';

const AUTOMATED =
  /bot|crawl|spider|slurp|scrap|fetch|preview|headless|python|curl|wget|http-?client|okhttp|axios|undici|go-http|java\/|ChatGPT|OpenAI|Claude|Anthropic|Perplexity|GoogleOther|Bytespider|meta-external|Mistral|cohere|DeepSeek/i;
const ASSET = /\.(?:js|mjs|css|map|png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|mp4|webm)$/i;
const SIGNATURE_AGENT = /"https?:\/\/[^"]+"/i;
const SKIP_PATH =
  /^\/(?:api(?:\/|$)|\.env(?:\.|$)|\.git(?:\/|$)|wp-login\.php|wp-admin(?:\/|$)|xmlrpc\.php|phpmyadmin(?:\/|$))/i;

export const a7s = (
  clientIp: (c: Context) => string | undefined,
): MiddlewareHandler => async (c, next) => {
  await next();
  const method = c.req.method;
  if (method !== 'GET' && method !== 'HEAD') return;
  const key = env<{ A7S_SECRET_KEY?: string }>(c).A7S_SECRET_KEY;
  if (!key) return;
  const url = new URL(c.req.url);
  if (ASSET.test(url.pathname) || SKIP_PATH.test(url.pathname)) return;
  const ua = c.req.header('user-agent') ?? '';
  const sa = (c.req.header('signature-agent') ?? '')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .trim()
    .slice(0, 256);
  if (!AUTOMATED.test(ua) && !SIGNATURE_AGENT.test(sa)) return;
  let ip: string | undefined;
  try {
    ip = clientIp(c)?.trim();
  } catch {
    return;
  }
  if (!ip || ip.includes(',') || /\s/.test(ip)) return;
  const sent = fetch('https://a7s.ai/api/collect', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      events: [
        {
          t: Math.floor(Date.now() / 1000),
          u: `${url.origin}${url.pathname}`,
          ua,
          ip,
          r: c.req.header('referer') ?? '',
          st: c.res.status,
          ...(sa ? { sa } : {}),
        },
      ],
    }),
    signal: AbortSignal.timeout(5000),
  })
    .then(async (res) => {
      if (!res.ok) console.warn('A7s', res.status, await res.text());
    })
    .catch(() => {});
  try {
    c.executionCtx.waitUntil(sent); // Cloudflare Workers
  } catch {
    // Node.js, Bun e Deno não têm contexto de execução; a requisição termina sozinha.
  }
};
```

```ts
// Cloudflare Workers
import { Hono } from 'hono';
import { a7s } from './a7s';

const app = new Hono();
app.use(a7s((c) => c.req.header('cf-connecting-ip')));
```

## Cloudflare Worker

Um Worker em uma rota à frente do seu site (por exemplo `example.com/*`) repassa cada requisição para o seu servidor de origem e informa as automatizadas. Se o seu site já é um Worker, adicione as mesmas linhas ao handler `fetch` dele.

```js
const AUTOMATED =
  /bot|crawl|spider|slurp|scrap|fetch|preview|headless|python|curl|wget|http-?client|okhttp|axios|undici|go-http|java\/|ChatGPT|OpenAI|Claude|Anthropic|Perplexity|GoogleOther|Bytespider|meta-external|Mistral|cohere|DeepSeek/i;
const ASSET = /\.(?:js|mjs|css|map|png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|mp4|webm)$/i;
const SIGNATURE_AGENT = /"https?:\/\/[^"]+"/i;
const SKIP_PATH =
  /^\/(?:api(?:\/|$)|\.env(?:\.|$)|\.git(?:\/|$)|wp-login\.php|wp-admin(?:\/|$)|xmlrpc\.php|phpmyadmin(?:\/|$))/i;

export default {
  async fetch(request, env, ctx) {
    const response = await fetch(request);
    if (request.method !== 'GET' && request.method !== 'HEAD') return response;
    const url = new URL(request.url);
    const ua = request.headers.get('user-agent') ?? '';
    const sa = (request.headers.get('signature-agent') ?? '')
      .replace(/[\u0000-\u001f\u007f]/g, ' ')
      .trim()
      .slice(0, 256);
    // Mantenha "Overwrite headers" do Cloudflare Pseudo IPv4 desativado para que cf-connecting-ip permaneça o IP real do cliente.
    const ip = request.headers.get('cf-connecting-ip')?.trim();
    const singleIp = ip && !ip.includes(',') && !/\s/.test(ip) ? ip : '';

    if (
      env.A7S_SECRET_KEY &&
      singleIp &&
      !ASSET.test(url.pathname) &&
      !SKIP_PATH.test(url.pathname) &&
      (AUTOMATED.test(ua) || SIGNATURE_AGENT.test(sa))
    ) {
      ctx.waitUntil(
        fetch('https://a7s.ai/api/collect', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${env.A7S_SECRET_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            events: [
              {
                t: Math.floor(Date.now() / 1000),
                u: `${url.origin}${url.pathname}`,
                ua,
                ip: singleIp,
                r: request.headers.get('referer') ?? '',
                st: response.status,
                ...(sa ? { sa } : {}),
              },
            ],
          }),
          signal: AbortSignal.timeout(5000),
        })
          .then(async (res) => {
            if (!res.ok) console.warn('A7s', res.status, await res.text());
          })
          .catch(() => {})
      );
    }
    return response;
  },
};
```

Guarde a chave como um segredo do Worker, por exemplo com `wrangler secret put A7S_SECRET_KEY`.

## Confira

Depois do deploy, solicite uma página com o user agent de um rastreador:

```sh
curl -A "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)" https://example.com/
```

Em seguida, abra o painel do site e selecione IA: a requisição está lá.

Não apareceu? Veja o log do seu servidor. Quando o A7s recusa um envio, os exemplos gravam uma linha que começa com `A7s`, com o status e o que mudar. Um `401` significa que `A7S_SECRET_KEY` está ausente, incompleta ou é outro tipo de chave.

Um `202` também pode descartar eventos. Para ver isso, grave a resposta no log uma vez durante os testes. `reasons` conta os descartes, por exemplo `{"accepted": 0, "dropped": 1, "reasons": {"wrong_host": 1}}`:

| Motivo | O que significa |
| --- | --- |
| `wrong_host` | O host em `u` não é o domínio do site, nem um subdomínio, nem um alias. Envie o host público ou adicione o domínio em **Domínios adicionais (aliases)**, nas configurações do site. |
| `human_on_collect` | A requisição parece ser de uma pessoa. O script já conta as pessoas, então isso é esperado. |
| `bad_timestamp` | `t` tem mais de 7 dias ou está mais de 5 minutos no futuro. |
| `invalid` | Falta um campo ou o formato está errado. |
| `paused`, `fair_use` | Seu workspace atingiu o limite deste mês. |
| `buffer_full` | O A7s não conseguiu aceitar o evento naquele momento. |

Em `/api/collect`, `localhost`, endereços privados e nomes sem ponto contam como o próprio domínio do site.
