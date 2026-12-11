---
title: Hotjar (Contentsquare)
description: Hotjar (Contentsquare) से A7s पर बिना डेटा खोए जाने, AI क्रॉलर को ट्रैक करने और आय को उसके स्रोत से जोड़ने की दो चरणों की प्रक्रिया। इसे आप खुद या AI एजेंट की मदद से पूरा कर सकते हैं।
---

## 1. Hotjar (Contentsquare) का पुराना डेटा आयात करें

Hotjar / Contentsquare पुराने पेज व्यू निर्यात के बजाय सेशन रिकॉर्डिंग पर केंद्रित हैं। A7s को तुरंत साथ इंस्टॉल करें, ताकि उसकी 1.95 KB स्क्रिप्ट पहले दिन से ट्रैफ़िक, AI क्रॉलर और कन्वर्ज़न दर्ज करे।

## 2. A7s में Hotjar (Contentsquare) की सुविधाओं के समकक्ष

हॉटजार / कंटेंटस्क्वेयर भारी `~35–55 KB+` कुकी-आधारित रीप्ले टैग (`static.hotjar.com` / `t.contentsquare.net`) और `hj('event', name)` के माध्यम से इवेंट को ट्रिगर करते हैं।

| Hotjar (Contentsquare) | A7s |
| --- | --- |
| Hotjar / Contentsquare टैग (`~38 KB+` gzip, कुकीज़) | A7s स्क्रिप्ट (`1.95 KB` gzip — लगभग 20 गुना छोटी, बिना कुकी बैनर) |
| `hj('event', 'pricing_cta')` | `a7s('pricing_cta')` |
| `hj('stateChange', path)` | History API से रूट बदलने पर अपने आप दर्ज होता है |
| `hj('identify', ...)` | व्यक्तिगत जानकारी (PII) को छोड़ें — A7s उपकरणों को कोई व्यक्तिगत डेटा नहीं भेजा जाएगा। |

क्या आपको ब्राउज़र में शून्य स्टोरेज की आवश्यकता है? [गोपनीयता विकल्प](/hi/docs/privacy-options) देखें। हमारे द्वारा पूरी तरह से परीक्षण किए गए [A7s बनाम हॉटजार (कंटेंटस्केयर) की तुलना](/hi/vs/hotjar) को भी देखें।

## 3. एजेंट द्वारा चलाने योग्य माइग्रेशन प्रॉम्प्ट

```text
मेरी A7s साइट कुंजी SITE_KEY है और मेरा A7s इतिहास आयात URL https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history है।
संदर्भ दस्तावेज़ (Markdown): https://a7s.ai/hi/docs/migrate/hotjar.md
इस प्रोजेक्ट के एनालिटिक्स को दो चरणों में Hotjar (Contentsquare) से A7s पर ले जाएँ। अभी चरण 1 पूरा करें, जाँच चलाएँ और Hotjar (Contentsquare) हटाने से पहले रुक जाएँ।

चरण 1 — दोनों टूल साथ चलाएँ और इवेंट दोनों को भेजें। अभी Hotjar (Contentsquare) न हटाएँ:
- हर पेज के <head> में ये दो पंक्तियाँ इसी क्रम में केवल एक बार जोड़ें:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  स्क्रिप्ट पेज व्यू और SPA रूट बदलाव अपने आप गिनती है। मैन्युअल pageview कॉल न जोड़ें।
- हॉटजार को अभी तक हटाने के बिना, मौजूदा हॉटजार / कंटेंटस्क्वेयर टैग के साथ A7s स्निपेट को जोड़ें।
- हर `hj('event', name)` कॉल के साथ `window.a7s?.(name)` कॉल जोड़ें।
- `hj('stateChange')` छोड़ दें क्योंकि A7s SPA रूट अपने आप ट्रैक करता है। `hj('identify')` डेटा कभी A7s को न भेजें।
- A7s को ईमेल पते, नाम या अन्य व्यक्तिगत डेटा न भेजें।
- प्रोजेक्ट की टाइप जाँच/टेस्ट चलाएँ और बदली गई फ़ाइलों के साथ मैप किए गए या छोड़े गए हर इवेंट की सूची दें।

चरण 2, दोनों प्रणालियों के आँकड़े मिलाने के बाद केवल मेरी स्पष्ट पुष्टि पर: `static.hotjar.com` / `t.contentsquare.net` स्निपेट, `@hotjar/browser` पैकेज और सभी `hj()` कॉल को हटा दें।
```
