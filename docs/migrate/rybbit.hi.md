---
title: Rybbit
description: Rybbit से A7s पर बिना डेटा खोए जाने, AI क्रॉलर को ट्रैक करने और आय को उसके स्रोत से जोड़ने की दो चरणों की प्रक्रिया। इसे आप खुद या AI एजेंट की मदद से पूरा कर सकते हैं।
---

## 1. Rybbit का पुराना डेटा आयात करें

"रिबिट (क्लाउड या स्वयं-होस्टेड) से दैनिक CSV रिपोर्ट निर्यात करें और उन्हें निम्नलिखित में अपलोड करें:" **साइट सेटिंग्स → आयात इतिहास** (`/dashboard/sites/<siteId>/settings#import-history`).

## 2. A7s में Rybbit की सुविधाओं के समकक्ष

रीबबिट `script.js` को `app.rybbit.io/api/script.js` से लोड करता है (जो कि `11.53 KB` gzip द्वारा मापा गया है - A7s से 5.9 गुना अधिक), और `window.rybbit.event(name, props)` के माध्यम से कस्टम इवेंट को ट्रैक करता है।

| Rybbit | A7s |
| --- | --- |
| `app.rybbit.io/api/script.js` (`data-site-id`) | A7s स्क्रिप्ट`1.95 KB` gzip — 5.9 गुना हल्का `data-site`) |
| `window.rybbit.event('Signup', { plan })` | `a7s('Signup', { plan })` |
| `window.rybbit.pageview()` | इतिहास API के माध्यम से स्वचालित परिवर्तनों पर |
| `window.rybbit.identify(userId)` | PII को छोड़ दें — A7s को कुकी-लेस रखें और Stripe/Creem/Waffo वेबहुक्स जोड़ें। |

क्या आपको शून्य ब्राउज़र स्टोरेज की आवश्यकता है? [गोपनीयता विकल्प](/hi/docs/privacy-options) देखें। हमारे द्वारा पूरी तरह से परीक्षण किए गए [A7s बनाम Rybbit की तुलना](/hi/vs/rybbit) को भी देखें।

## 3. माइग्रेशन के लिए AI एजेंट को देने वाला निर्देश

```text
मेरी A7s साइट की कुंजी SITE_KEY है। A7s में पुराना डेटा आयात करने का URL https://a7s.ai/hi/dashboard/sites/SITE_ID/settings#import-history है।
संदर्भ दस्तावेज़ (Markdown): https://a7s.ai/hi/docs/migrate/rybbit.md
इस प्रोजेक्ट के एनालिटिक्स को दो चरणों में Rybbit से A7s पर ले जाएँ। अभी चरण 1 पूरा करें, जाँच चलाएँ और Rybbit हटाने से पहले रुक जाएँ।

चरण 1 — दोनों टूल साथ चलाएँ और इवेंट दोनों को भेजें। अभी Rybbit न हटाएँ:
- हर पेज के <head> में नीचे दी गई दोनों पंक्तियाँ इसी क्रम में सिर्फ़ एक बार जोड़ें:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  स्क्रिप्ट पेज व्यू और SPA रूट में बदलाव अपने आप दर्ज करती है। पेज व्यू दर्ज करने के लिए अलग से कोई कॉल न जोड़ें।
- प्रत्येक `window.rybbit?.event(name, props)` कॉल को `window.a7s?.(name, props)` तक दोहराएं (व्यक्तिगत पहचान योग्य जानकारी हटाएं)।
- छोड़ें `rybbit.pageview()` (A7s ट्रैक्स एसपीए मार्गों को स्वचालित रूप से ट्रैक करते हैं) और स्किप करें `rybbit.identify()`.
- ईमेल पते, नाम या अन्य व्यक्तिगत डेटा A7s को न भेजें।
- प्रोजेक्ट की टाइप जाँच और टेस्ट चलाएँ। बदली गई फ़ाइलें और मैप किए गए या छोड़े गए सभी इवेंट सूचीबद्ध करें।

चरण 2, केवल तभी जब मैं स्पष्ट रूप से पुष्टि करूँ: `app.rybbit.io/api/script.js` (या स्वयं-होस्टेड Rybbit स्क्रिप्ट), `rybbit` कॉल्स, और Rybbit साइट-आईडी एनवायरमेंट वेरिएबल को हटा दें।
```
