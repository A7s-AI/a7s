---
title: सिंगल-पेज ऐप
description: रूट बदलने पर पेज व्यू अपने आप गिने जाते हैं। जानें कि आम फ्रेमवर्क में टैग कहाँ जोड़ें।
---

यह स्क्रिप्ट पहली बार पेज लोड की गिनती करती है और हिस्ट्री एपीआई के माध्यम से किए गए किसी भी बाद के पाथ में बदलाव की गिनती करती है: एक राउटर का नेविगेशन (`history.pushState`), और ब्राउज़र के "बैक" और "फॉरवर्ड" बटन। जब रूट बदलता है, तो आपको कुछ भी कॉल करने की आवश्यकता नहीं है, और आपको यह भी नहीं करना चाहिए: यदि कोई पेज मैन्युअल रूप से भेजा जाता है, तो उसे दो बार गिना जाएगा।

केवल क्वेरी स्ट्रिंग या `#` के बाद के हिस्से में बदलाव, एक ही पथ पर, एक नया पृष्ठ नहीं है। एक ऐसा ऐप जो `/#/settings` जैसे पतों के साथ रूट करता है, को इसलिए एक ही पृष्ठ के रूप में रिपोर्ट किया जाता है। वह नेविगेशन जो वर्तमान इतिहास प्रविष्टि `history.replaceState` को बदल देता है, उसे भी एक नया पृष्ठ नहीं माना जाता।

## टैग कहाँ जाता है

एक बार टैग जोड़ें, ऐप के उस हिस्से में जहाँ हर पृष्ठ के लिए `<head>` प्रदर्शित होता है।

**Next.js, App Router**, `app/layout.tsx` में:

```tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js" />
      </head>
      <body>{children}</body>
    </html>
  );
}
```

**Next.js, Pages Router** में, `pages/_document.tsx` फ़ाइल के अंदर `next/document` से लिए गए `<Head>` में टैग जोड़ें।

**Vite और दूसरे सिंगल-पेज सेटअप** में, `index.html` में टैग जोड़ें।

```html
<head>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
</head>
```

**नुक्स्ट**, `nuxt.config.ts` में:

```ts
export default defineNuxtConfig({
  app: {
    head: {
      script: [
        { src: 'https://a7s.ai/js/a7s.js', defer: true, 'data-site': 'SITE_KEY' },
      ],
    },
  },
});
```

**SvelteKit**, `src/app.html` के अंदर, `<head>` में।

**रिमिक्स और रिएक्ट राउटर**, रूट मार्ग में, `<head>` के अंदर।

**Astro** में, उस लेआउट में टैग जोड़ें जो `<head>` बनाता है। `is:inline` Astro को टैग बिना बदले रखने के लिए कहता है।

```astro
<script is:inline defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
```

## जांच करें

ऐप खोलें, कुछ पृष्ठों के बीच नेविगेट करें, फिर वेबसाइट के डैशबोर्ड पर ध्यान दें: आपने जो भी पृष्ठ खोले हैं, उन्हें एक बार गिना जाएगा।
