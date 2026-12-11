---
title: GoatCounter
description: GoatCounter से A7s पर बिना डेटा खोए जाने, AI क्रॉलर को ट्रैक करने और आय को उसके स्रोत से जोड़ने की दो चरणों की प्रक्रिया। इसे आप खुद या AI एजेंट की मदद से पूरा कर सकते हैं।
---

## 1. GoatCounter का पुराना डेटा आयात करें

अपना GoatCounter CSV (**सेटिंग्स → निर्यात**) निर्यात करें और उसे **साइट सेटिंग्स → इतिहास आयात करें** (`/dashboard/sites/<siteId>/settings#import-history`) पर अपलोड करें। A7s डुप्लिकेट हटाता है और कटओवर तारीख की सीमा अपने आप सुरक्षित रखता है।

## 2. A7s में GoatCounter की सुविधाओं के समकक्ष

गोएटकाउंटर `gc.zgo.at` से `count.js` लोड करता है (जो कि `3.25 KB` gzip द्वारा मापा गया है - A7s की तुलना में 67% अधिक) और `window.goatcounter.count({ path, event: true })` के माध्यम से कस्टम इवेंट को ट्रैक करता है।

| GoatCounter | A7s |
| --- | --- |
| `gc.zgo.at/count.js` (`data-goatcounter`) | A7s स्क्रिप्ट (`1.95 KB` gzip, छोटा आकार, `data-site`) |
| `goatcounter.count({ path: 'click-cta', event: true })` | `a7s('click-cta')` |
| `goatcounter.count({ path })` (पेज व्यू) | पेज लोड होने पर स्वचालित रूप से सक्रिय और हिस्ट्री एपीआई रूट परिवर्तनों |

क्या आपको शून्य ब्राउज़र स्टोरेज की आवश्यकता है? [गोपनीयता विकल्प](/hi/docs/privacy-options) देखें। हमारे द्वारा पूरी तरह से परीक्षण किए गए [A7s बनाम GoatCounter की तुलना](/hi/vs/goatcounter) को भी देखें।

## 3. एजेंट द्वारा चलाने योग्य माइग्रेशन प्रॉम्प्ट

```text
मेरी A7s साइट कुंजी SITE_KEY है और मेरा A7s इतिहास आयात URL https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history है।
संदर्भ दस्तावेज़ (Markdown): https://a7s.ai/hi/docs/migrate/goatcounter.md
इस प्रोजेक्ट के एनालिटिक्स को दो चरणों में GoatCounter से A7s पर ले जाएँ। अभी चरण 1 पूरा करें, जाँच चलाएँ और GoatCounter हटाने से पहले रुक जाएँ।

चरण 1 — दोनों टूल साथ चलाएँ और इवेंट दोनों को भेजें। अभी GoatCounter न हटाएँ:
- हर पेज के <head> में ये दो पंक्तियाँ इसी क्रम में केवल एक बार जोड़ें:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  स्क्रिप्ट पेज व्यू और SPA रूट बदलाव अपने आप गिनती है। मैन्युअल pageview कॉल न जोड़ें।
- प्रत्येक `goatcounter.count({ path, title, event: true })` घटना को `window.a7s?.(path || title)` तक दोहराएं।
- सरल पेज व्यू `goatcounter.count()` कॉल को छोड़ दें — A7s स्वचालित रूप से SPA मार्गों को ट्रैक करता है।
- A7s को ईमेल पते, नाम या अन्य व्यक्तिगत डेटा न भेजें।
- प्रोजेक्ट की टाइप जाँच/टेस्ट चलाएँ और बदली गई फ़ाइलों के साथ मैप किए गए या छोड़े गए हर इवेंट की सूची दें।

चरण 2, दोनों प्रणालियों के आँकड़े मिलाने के बाद केवल मेरी स्पष्ट पुष्टि पर: `gc.zgo.at/count.js`, `data-goatcounter` और सभी `window.goatcounter.*` कॉल को हटा दें।
```
