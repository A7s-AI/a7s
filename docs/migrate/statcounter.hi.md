---
title: Statcounter
description: Statcounter से A7s पर बिना डेटा खोए जाने, AI क्रॉलर को ट्रैक करने और आय को उसके स्रोत से जोड़ने की दो चरणों की प्रक्रिया। इसे आप खुद या AI एजेंट की मदद से पूरा कर सकते हैं।
---

## 1. Statcounter का पुराना डेटा आयात करें

स्टैटकाउंटर से CSV फ़ाइलें निर्यात करें और उन्हें **साइट सेटिंग्स → इतिहास आयात करें** में अपलोड करें। (`/dashboard/sites/<siteId>/settings#import-history`)

## 2. A7s में Statcounter की सुविधाओं के समकक्ष

स्टेटकाउंटर `counter.js` (`18.65 KB` gzip / `55 KB` रॉ, A7s की तुलना में 9.6 गुना अधिक) के साथ-साथ `sc_project` और `sc_security` ग्लोबल वेरिएबल्स लोड करता है।

| Statcounter | A7s |
| --- | --- |
| `statcounter.com/counter/counter.js` (`18.65 KB` gzip) | A7s स्क्रिप्ट (`1.95 KB` gzip — 9.6 गुना हल्का, बिना विज्ञापन) |
| 500-पृष्ठ दृश्य के लिए मुफ्त लॉग कैप | A7s 100K मानव पीवी/माह, हमेशा के लिए मुफ्त |
| विरासत में मिले नोस्क्रिप्ट इमेज पिक्सेल | चरण 2 में हटा दें; A7s एक आधुनिक, कुकी-लेस टेलीमेट्री है। |

क्या आपको ब्राउज़र में शून्य स्टोरेज की आवश्यकता है? [गोपनीयता विकल्प](/hi/docs/privacy-options) देखें। हमारे द्वारा पूरी तरह से परीक्षण किए गए [A7s बनाम स्टेटकाउंटर की तुलना](/hi/vs/statcounter) को भी देखें।

## 3. एजेंट द्वारा चलाने योग्य माइग्रेशन प्रॉम्प्ट

```text
मेरी A7s साइट कुंजी SITE_KEY है और मेरा A7s इतिहास आयात URL https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history है।
संदर्भ दस्तावेज़ (Markdown): https://a7s.ai/hi/docs/migrate/statcounter.md
इस प्रोजेक्ट के एनालिटिक्स को दो चरणों में Statcounter से A7s पर ले जाएँ। अभी चरण 1 पूरा करें, जाँच चलाएँ और Statcounter हटाने से पहले रुक जाएँ।

चरण 1 — दोनों टूल साथ चलाएँ और इवेंट दोनों को भेजें। अभी Statcounter न हटाएँ:
- हर पेज के <head> में ये दो पंक्तियाँ इसी क्रम में केवल एक बार जोड़ें:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  स्क्रिप्ट पेज व्यू और SPA रूट बदलाव अपने आप गिनती है। मैन्युअल pageview कॉल न जोड़ें।
- मौजूदा Statcounter `sc_project` / `counter.js` ब्लॉक के बगल में A7s स्निपेट जोड़ें, लेकिन अभी तक Statcounter को हटाएँ नहीं।
- किसी भी कस्टम Statcounter क्लिक हैंडलर की जांच करें और उन्हें `window.a7s?.(name)` में दोहराएं।
- A7s को ईमेल पते, नाम या अन्य व्यक्तिगत डेटा न भेजें।
- प्रोजेक्ट की टाइप जाँच/टेस्ट चलाएँ और बदली गई फ़ाइलों के साथ मैप किए गए या छोड़े गए हर इवेंट की सूची दें।

चरण 2, दोनों प्रणालियों के आँकड़े मिलाने के बाद केवल मेरी स्पष्ट पुष्टि पर: `statcounter.com/counter/counter.js` स्क्रिप्ट, `sc_project`/`sc_security`/`sc_invisible` ग्लोबल वेरिएबल और `<noscript>` Statcounter पिक्सेल हटाएँ।
```
