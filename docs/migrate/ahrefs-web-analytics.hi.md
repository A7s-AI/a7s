---
title: Ahrefs Web Analytics
description: Ahrefs Web Analytics से A7s पर बिना डेटा खोए जाने, AI क्रॉलर को ट्रैक करने और आय को उसके स्रोत से जोड़ने की दो चरणों की प्रक्रिया। इसे आप खुद या AI एजेंट की मदद से पूरा कर सकते हैं।
---

## 1. Ahrefs Web Analytics का पुराना डेटा आयात करें

एहर्फ़्स वेब एनालिटिक्स से CSV आँकड़े निर्यात करें और उन्हें निम्नलिखित में अपलोड करें **साइट सेटिंग्स → इतिहास आयात करें** (`/dashboard/sites/<siteId>/settings#import-history`).

## 2. A7s में Ahrefs Web Analytics की सुविधाओं के समकक्ष

Ahrefs Web Analytics `analytics.ahrefs.com` से `analytics.js` लोड करता है (मापा गया आकार `2.81 KB` gzip — A7s से 44% बड़ा), जिसमें `data-key` एट्रिब्यूट और `window.AhrefsAnalytics.sendEvent(name, props)` का उपयोग होता है।

| Ahrefs Web Analytics | A7s |
| --- | --- |
| `analytics.ahrefs.com/analytics.js` (`data-key`) | A7s स्क्रिप्ट (`1.95 KB` gzip; 10 लाख से ऊपर जाने पर $129/माह का SEO पैकेज खरीदने की ज़रूरत नहीं) |
| `AhrefsAnalytics.sendEvent('Signup', props)` | `a7s('Signup', props)` |
| भुगतान के स्रोत का एट्रिब्यूशन नहीं | A7s में अंतर्निहित Stripe / Creem / Waffo राजस्व वेबहुक और 41 MCP टूल |

क्या आपको ब्राउज़र में शून्य स्टोरेज की आवश्यकता है? [गोपनीयता विकल्प](/hi/docs/privacy-options) देखें। हमारे द्वारा पूरी तरह से परीक्षण किए गए [A7s बनाम Ahrefs वेब एनालिटिक्स की तुलना](/hi/vs/ahrefs-web-analytics) को भी देखें।

## 3. एजेंट द्वारा चलाने योग्य माइग्रेशन प्रॉम्प्ट

```text
मेरी A7s साइट कुंजी SITE_KEY है और मेरा A7s इतिहास आयात URL https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history है।
संदर्भ दस्तावेज़ (Markdown): https://a7s.ai/hi/docs/migrate/ahrefs-web-analytics.md
इस प्रोजेक्ट के एनालिटिक्स को दो चरणों में Ahrefs Web Analytics से A7s पर ले जाएँ। अभी चरण 1 पूरा करें, जाँच चलाएँ और Ahrefs Web Analytics हटाने से पहले रुक जाएँ।

चरण 1 — दोनों टूल साथ चलाएँ और इवेंट दोनों को भेजें। अभी Ahrefs Web Analytics न हटाएँ:
- हर पेज के <head> में ये दो पंक्तियाँ इसी क्रम में केवल एक बार जोड़ें:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  स्क्रिप्ट पेज व्यू और SPA रूट बदलाव अपने आप गिनती है। मैन्युअल pageview कॉल न जोड़ें।
- अभी एhrefs को डिलीट किए बिना, A7s का स्निपेट `analytics.ahrefs.com/analytics.js` के साथ जोड़ें।
- हर `AhrefsAnalytics.sendEvent(name, props)` कॉल के साथ `window.a7s?.(name, props)` कॉल जोड़ें।
- A7s को ईमेल पते, नाम या अन्य व्यक्तिगत डेटा न भेजें।
- प्रोजेक्ट की टाइप जाँच/टेस्ट चलाएँ और बदली गई फ़ाइलों के साथ मैप किए गए या छोड़े गए हर इवेंट की सूची दें।

चरण 2, दोनों प्रणालियों के आँकड़े मिलाने के बाद केवल मेरी स्पष्ट पुष्टि पर: `analytics.ahrefs.com/analytics.js`, `data-key` और किसी भी `AhrefsAnalytics.*` कॉल को हटा दें।
```
