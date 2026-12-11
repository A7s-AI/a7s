---
title: Amplitude
description: Amplitude से A7s पर बिना डेटा खोए जाने, AI क्रॉलर को ट्रैक करने और आय को उसके स्रोत से जोड़ने की दो चरणों की प्रक्रिया। इसे आप खुद या AI एजेंट की मदद से पूरा कर सकते हैं।
---

## 1. Amplitude का पुराना डेटा आयात करें

अम्प्लिट्यूड चार्ट से दैनिक वेब ट्रैफिक के CSV सारांश निर्यात करें और उन्हें **साइट सेटिंग्स → इतिहास आयात करें** में अपलोड करें। (`/dashboard/sites/<siteId>/settings#import-history`)

## 2. A7s में Amplitude की सुविधाओं के समकक्ष

एम्प्लिट्यूड, `34.69 KB` gzip (`129.2 KB` रॉ) ब्राउज़र एसडीके का उपयोग करता है — **जो A7s से 17.8 गुना अधिक भारी है** — जिसमें `amplitude.track(name, props)` और `amplitude.identify()` शामिल हैं।

| Amplitude | A7s |
| --- | --- |
| `@amplitude/analytics-browser` (`34.69 KB` gzip) | A7s स्क्रिप्ट (`1.95 KB` gzip — 17.8 गुना हल्का, शून्य सिंथेटिक MTUs) |
| `amplitude.track('CTA Click', { placement })` | `a7s('CTA Click', { placement })` |
| `amplitude.revenue(event)` | `a7s('revenue', { amount, currency, orderId })` या मूल Stripe/Creem/Waffo वेबहुक |
| `amplitude.setUserId()` / `amplitude.identify()` | PII को छोड़ दें — सार्वजनिक पृष्ठों पर कुकी का उपयोग न करें |

क्या आपको शून्य ब्राउज़र स्टोरेज की आवश्यकता है? [गोपनीयता विकल्प](/hi/docs/privacy-options) देखें। हमारे पूर्ण, लाइव-परीक्षित [A7s बनाम Amplitude तुलना](/hi/vs/amplitude) को भी देखें।

## 3. एजेंट द्वारा चलाने योग्य माइग्रेशन प्रॉम्प्ट

```text
मेरी A7s साइट कुंजी SITE_KEY है और मेरा A7s इतिहास आयात URL https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history है।
संदर्भ दस्तावेज़ (Markdown): https://a7s.ai/hi/docs/migrate/amplitude.md
इस प्रोजेक्ट के एनालिटिक्स को दो चरणों में Amplitude से A7s पर ले जाएँ। अभी चरण 1 पूरा करें, जाँच चलाएँ और Amplitude हटाने से पहले रुक जाएँ।

चरण 1 — दोनों टूल साथ चलाएँ और इवेंट दोनों को भेजें। अभी Amplitude न हटाएँ:
- हर पेज के <head> में ये दो पंक्तियाँ इसी क्रम में केवल एक बार जोड़ें:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  स्क्रिप्ट पेज व्यू और SPA रूट बदलाव अपने आप गिनती है। मैन्युअल pageview कॉल न जोड़ें।
- मार्केटिंग/कन्वर्ज़न इवेंट के हर `amplitude.track(name, props)` के साथ `window.a7s?.(name, cleanProps)` जोड़ें। ईमेल, नाम, userId और अन्य PII हटाएँ।
- छोड़ें `amplitude.setUserId()` और `amplitude.identify()`.
- पहला चरण (Stage 1) में एम्प्लीट्यूड को अपरिवर्तित रखें ताकि हम संख्याओं की तुलना आसानी से कर सकें।
- A7s को ईमेल पते, नाम या अन्य व्यक्तिगत डेटा न भेजें।
- प्रोजेक्ट की टाइप जाँच/टेस्ट चलाएँ और बदली गई फ़ाइलों के साथ मैप किए गए या छोड़े गए हर इवेंट की सूची दें।

चरण 2, दोनों प्रणालियों के आँकड़े मिलाने के बाद केवल मेरी स्पष्ट पुष्टि पर: `@amplitude/analytics-browser` / CDN टैग, `amplitude.init()`, और सार्वजनिक-साइट `amplitude.*()` कॉल हटा दें।
```
