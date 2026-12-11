---
title: सर्वर से डेटा संग्रह
description: उन एआई क्रॉलर और सहायकों की संख्या गिनें जो कभी भी जावास्क्रिप्ट नहीं चलाते, चाहे वे आपके सर्वर से हों या एज पर।
---

एआई कंपनियों के क्रॉलर और वे असिस्टेंट जो किसी व्यक्ति के प्रश्न का उत्तर देने के लिए किसी पेज को डाउनलोड करते हैं, आपके HTML को डाउनलोड करते हैं और चले जाते हैं। वे कभी भी A7s स्क्रिप्ट नहीं चलाते। आपका सर्वर, या इसके सामने का एज, उन सभी अनुरोधों को अभी भी देखता है, और कुछ पंक्तियों के कोड के माध्यम से उन्हें A7s को रिपोर्ट किया जा सकता है।

## यह कैसे काम करता है

आपका कोड हर अनुरोध की जांच करता है। जब उपयोगकर्ता एजेंट स्वचालित होता है, तो यह A7s को एक संक्षिप्त संदेश भेजता है:

```http
POST https://a7s.ai/api/collect
Authorization: Bearer A7S_SECRET_KEY
Content-Type: application/json

{ "events": [ { "t": 1796720000, "u": "https://example.com/docs/api", "ua": "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)", "ip": "20.171.207.1", "r": "", "st": 200 } ] }
```

| क्षेत्र | अर्थ |
| --- | --- |
| `t` | जब अनुरोध प्राप्त हुआ, तो यह 1970 के बाद से सेकंड में था (यूनिक्स समय)। अब, जब यह अनुपस्थित है, तो यह अधिकतम 7 दिनों पुराना है। |
| `u` | पूरा पता जो मांगा गया था। |
| `ua` | शीर्षक `User-Agent`। |
| `ip` | क्लाइंट का आईपी पता। |
| `r` | यह `Referer` हेडर, या एक खाली स्ट्रिंग। |
| `st` | प्रतिक्रिया की स्थिति। जब आपका कोड प्रतिक्रिया प्राप्त होने से पहले चलता है, तो `0` भेजें, या इसे छोड़ दें। |
| `sa` | वैकल्पिक `Signature-Agent` अनुरोध हेडर (अधिकतम 256 वर्ण, कोई नियंत्रण वर्ण नहीं; `signatureAgent` भी स्वीकार्य), जो एआई एजेंट के वर्गीकरण में मदद करता है। |

एक अनुरोध में अधिकतम 500 घटनाएं और 256 KB तक की जानकारी हो सकती है। A7s के जवाब `202` जिस चीज़ उन्होंने बरकरार रखी, उदाहरण के लिए `{"accepted": 3, "dropped": 0}`एक वेबसाइट के लिए प्रति मिनट 600 से अधिक अनुरोधों का जवाब दिया जाता है। `429`, जिसमें एक `Retry-After` हेडर, चाहे वे कहीं से भी आएं, इसलिए एक सर्वर, जिसका पता अन्य ग्राहकों के साथ साझा किया गया है (जैसे क्लाउडफ्लेयर वर्कर, सर्वरलेस फंक्शन), के पास अपनी अलग अनुमति होती है। गलत गुप्त कुंजी वाले अनुरोधों का जवाब दिया जाता है। `401`, और `429` एक बार, यदि कोई एक पता प्रति मिनट 60 से अधिक पतों को भेजता है।

एक ही एंडपॉइंट का उपयोग करके आप भुगतान, नवीनीकरण और रिफंड सब कुछ एक ही अनुरोध में कर सकते हैं, यदि आप चाहें। अधिक जानकारी के लिए, [राजस्व](/hi/docs/revenue)] देखें।

A7s यह तय करता है कि प्रत्येक क्लाइंट क्या है: एक AI क्रॉलर, एक AI असिस्टेंट जो लाइव पेज प्राप्त कर रहा है, एक AI एजेंट, या कोई अन्य बॉट। ऐसे अनुरोध जो लोगों से आते हैं, अस्वीकार कर दिए जाते हैं, क्योंकि स्क्रिप्ट पहले से ही लोगों की गिनती कर रही है। IP पता क्लाइंट्स को अलग करने में मदद करता है और इसे संग्रहीत नहीं किया जाता है।

## गुप्त कुंजी

यह `Authorization` हेडर में साइट की गुप्त कुंजी होती है, जो "से" से शुरू होती है। `a7s_sk_`. A7s इसे एक बार दिखाता है, जब आप साइट जोड़ते हैं। आप साइट की सेटिंग्स में एक नया बना सकते हैं, जो पुराने को निष्क्रिय कर देगा। इसे एक एनवायरमेंट वेरिएबल में रखें (उदाहरण के लिए, इसे पढ़ें)। `A7S_SECRET_KEY`), लेकिन यह कोड ब्राउज़र में चलने वाले कोड में या आपके रिपॉजिटरी में कभी नहीं होना चाहिए।

## उदाहरण क्या संदेश भेजते हैं

नीचे दिए गए सभी उदाहरण समान दो पैटर्न का उपयोग करते हैं। `AUTOMATED` उन उपयोगकर्ता एजेंटों से मेल खाता है जिन्हें भेजना उचित है, और किसी सामान्य ब्राउज़र से नहीं; A7s अपने स्वयं के, लंबे सूची के साथ आने वाले तत्वों को वर्गीकृत करता है। `ASSET` छवियों, स्क्रिप्ट और शैलियों को छोड़ देता है, लेकिन `robots.txt`, साइटमैप या `llms.txt` को नहीं, जिन्हें AI क्रॉलर पढ़ते हैं।

प्रत्येक उदाहरण अनुरोध के संसाधित होने के बाद भेजा जाता है, 5 सेकंड के बाद बंद हो जाता है और त्रुटियों को अनदेखा करता है। इसलिए, यदि कोई धीमी या अनुपलब्ध A7s है, तो यह आपके साइट को धीमा या बाधित नहीं करेगा।

## नेक्स्ट.जेएस

प्रोजेक्ट के मूल में `proxy.ts` पर, Next.js 16 से पहले फ़ाइल `middleware.ts` है और फ़ंक्शन को `middleware` के रूप में कॉल किया जाता है।

```ts
import { NextResponse, type NextFetchEvent, type NextRequest } from 'next/server';

const AUTOMATED =
  /bot|crawl|spider|slurp|scrap|fetch|preview|headless|python|curl|wget|http-?client|okhttp|axios|undici|go-http|java\/|ChatGPT|OpenAI|Claude|Anthropic|Perplexity|GoogleOther|Bytespider|meta-external|Mistral|cohere|DeepSeek/i;
const ASSET = /\.(?:js|mjs|css|map|png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|mp4|webm)$/i;

export function proxy(request: NextRequest, event: NextFetchEvent) {
  const key = process.env.A7S_SECRET_KEY;
  const ua = request.headers.get('user-agent') ?? '';
  if (key && AUTOMATED.test(ua) && !ASSET.test(request.nextUrl.pathname)) {
    event.waitUntil(
      fetch('https://a7s.ai/api/collect', {
        method: 'POST',
        headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          events: [
            {
              t: Math.floor(Date.now() / 1000),
              u: request.url,
              ua,
              // On Vercel the first address is the client's. Behind another
              // proxy, use the header that proxy sets.
              ip: request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? '',
              r: request.headers.get('referer') ?? '',
              st: 0, // the page has not been rendered yet
            },
          ],
        }),
        signal: AbortSignal.timeout(5000),
      }).catch(() => {})
    );
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
```

## अभिव्यक्त

```js
// a7s.js
const AUTOMATED =
  /bot|crawl|spider|slurp|scrap|fetch|preview|headless|python|curl|wget|http-?client|okhttp|axios|undici|go-http|java\/|ChatGPT|OpenAI|Claude|Anthropic|Perplexity|GoogleOther|Bytespider|meta-external|Mistral|cohere|DeepSeek/i;
const ASSET = /\.(?:js|mjs|css|map|png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|mp4|webm)$/i;

export function a7s(key = process.env.A7S_SECRET_KEY) {
  return (req, res, next) => {
    const ua = req.get('user-agent') ?? '';
    if (key && AUTOMATED.test(ua) && !ASSET.test(req.path)) {
      const t = Math.floor(Date.now() / 1000);
      res.on('finish', () => {
        fetch('https://a7s.ai/api/collect', {
          method: 'POST',
          headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            events: [
              {
                t,
                u: `${req.protocol}://${req.get('host')}${req.originalUrl}`,
                ua,
                ip: req.ip ?? '',
                r: req.get('referer') ?? '',
                st: res.statusCode,
              },
            ],
          }),
          signal: AbortSignal.timeout(5000),
        }).catch(() => {});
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
app.set('trust proxy', 1); // behind one proxy, so that req.ip is the client's address
app.use(a7s());
```

## होनो

Node.js, Bun, Deno और Cloudflare वर्कर्स पर काम करता है।

```ts
import type { MiddlewareHandler } from 'hono';
import { env } from 'hono/adapter';

const AUTOMATED =
  /bot|crawl|spider|slurp|scrap|fetch|preview|headless|python|curl|wget|http-?client|okhttp|axios|undici|go-http|java\/|ChatGPT|OpenAI|Claude|Anthropic|Perplexity|GoogleOther|Bytespider|meta-external|Mistral|cohere|DeepSeek/i;
const ASSET = /\.(?:js|mjs|css|map|png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|mp4|webm)$/i;

export const a7s = (): MiddlewareHandler => async (c, next) => {
  await next();
  const key = env<{ A7S_SECRET_KEY?: string }>(c).A7S_SECRET_KEY;
  const ua = c.req.header('user-agent') ?? '';
  if (!key || !AUTOMATED.test(ua) || ASSET.test(c.req.path)) return;
  const sent = fetch('https://a7s.ai/api/collect', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      events: [
        {
          t: Math.floor(Date.now() / 1000),
          u: c.req.url,
          ua,
          ip:
            c.req.header('cf-connecting-ip') ??
            c.req.header('x-forwarded-for')?.split(',')[0]?.trim() ??
            '',
          r: c.req.header('referer') ?? '',
          st: c.res.status,
        },
      ],
    }),
    signal: AbortSignal.timeout(5000),
  }).catch(() => {});
  try {
    c.executionCtx.waitUntil(sent); // Cloudflare Workers
  } catch {
    // Node.js, Bun and Deno have no execution context; the request finishes on its own.
  }
};
```

```ts
const app = new Hono();
app.use(a7s());
```

## क्लाउडफ्लेयर वर्कर

आपके साइट के सामने एक मार्ग पर काम करने वाला व्यक्ति (उदाहरण के लिए `example.com/*`) सभी अनुरोधों को आपके मूल सर्वर पर भेजता है और स्वचालित रूप से उत्पन्न अनुरोधों की रिपोर्ट करता है। यदि आपकी साइट स्वयं एक "कार्यकर्ता" है, तो उसी निर्देशों को उसके `fetch` हैंडलर में जोड़ें।

```js
const AUTOMATED =
  /bot|crawl|spider|slurp|scrap|fetch|preview|headless|python|curl|wget|http-?client|okhttp|axios|undici|go-http|java\/|ChatGPT|OpenAI|Claude|Anthropic|Perplexity|GoogleOther|Bytespider|meta-external|Mistral|cohere|DeepSeek/i;
const ASSET = /\.(?:js|mjs|css|map|png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|mp4|webm)$/i;

export default {
  async fetch(request, env, ctx) {
    const response = await fetch(request);
    const ua = request.headers.get('user-agent') ?? '';
    const { pathname } = new URL(request.url);
    if (env.A7S_SECRET_KEY && AUTOMATED.test(ua) && !ASSET.test(pathname)) {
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
                u: request.url,
                ua,
                ip: request.headers.get('cf-connecting-ip') ?? '',
                r: request.headers.get('referer') ?? '',
                st: response.status,
              },
            ],
          }),
          signal: AbortSignal.timeout(5000),
        }).catch(() => {})
      );
    }
    return response;
  },
};
```

कुंजी को कार्यकर्ता के गुप्त रूप से संग्रहित करें, उदाहरण के लिए `wrangler secret put A7S_SECRET_KEY` के साथ।

## जांच करें

एक बार जब आप इसे तैनात कर लेते हैं, तो एक ऐसे पेज का अनुरोध करें जिसमें क्रॉलर का यूजर एजेंट हो:

```sh
curl -A "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)" https://example.com/
```

फिर वेबसाइट के डैशबोर्ड को खोलें और "AI" पर स्विच करें: अनुरोध यहां मौजूद है।
