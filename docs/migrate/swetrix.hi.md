---
title: Swetrix
description: Swetrix से A7s पर बिना डेटा खोए जाने, AI क्रॉलर को ट्रैक करने और आय को उसके स्रोत से जोड़ने की दो चरणों की प्रक्रिया। इसे आप खुद या AI एजेंट की मदद से पूरा कर सकते हैं।
---

## 1. Swetrix का पुराना डेटा आयात करें

स्वेट्रिक्स से ऐतिहासिक CSV आँकड़े निर्यात करें और उन्हें **साइट सेटिंग्स → इतिहास आयात करें** में स्वचालित कटओवर सुरक्षा के साथ अपलोड करें। (`/dashboard/sites/<siteId>/settings#import-history`)

## 2. A7s में Swetrix की सुविधाओं के समकक्ष

Swetrix `swetrix.org` से `swetrix.js` लोड करता है (मापा गया आकार `6.54 KB` gzip — A7s से 3.4 गुना बड़ा) और `swetrix.track({ ev, meta })` से इवेंट ट्रैक करता है।

| Swetrix | A7s |
| --- | --- |
| `swetrix.org/swetrix.js` + `swetrix.init(PID)` | A7s सिंगल टैग (`1.95 KB` gzip, शून्य इनिशियलाइज़ेशन सेटअप) |
| `swetrix.track({ ev: 'Signup', meta })` | `a7s('Signup', meta)` |
| `swetrix.trackViews()` | पेज लोड होने पर स्वचालित रूप से सक्रिय और SPA रूट |
| `swetrix.trackErrors()` | यदि आवश्यक हो, तो एक अलग और समर्पित त्रुटि ट्रैकर का उपयोग करें (उदाहरण के लिए, सेंटरी)। |

क्या आपको ब्राउज़र में शून्य स्टोरेज की आवश्यकता है? [गोपनीयता विकल्प](/hi/docs/privacy-options) देखें। हमारे द्वारा पूरी तरह से परीक्षण किए गए [A7s बनाम Swetrix की तुलना](/hi/vs/swetrix) को भी देखें।

## 3. एजेंट द्वारा चलाने योग्य माइग्रेशन प्रॉम्प्ट

```text
मेरी A7s साइट कुंजी SITE_KEY है और मेरा A7s इतिहास आयात URL https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history है।
संदर्भ दस्तावेज़ (Markdown): https://a7s.ai/hi/docs/migrate/swetrix.md
इस प्रोजेक्ट के एनालिटिक्स को दो चरणों में Swetrix से A7s पर ले जाएँ। अभी चरण 1 पूरा करें, जाँच चलाएँ और Swetrix हटाने से पहले रुक जाएँ।

चरण 1 — दोनों टूल साथ चलाएँ और इवेंट दोनों को भेजें। अभी Swetrix न हटाएँ:
- हर पेज के <head> में ये दो पंक्तियाँ इसी क्रम में केवल एक बार जोड़ें:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  स्क्रिप्ट पेज व्यू और SPA रूट बदलाव अपने आप गिनती है। मैन्युअल pageview कॉल न जोड़ें।
- प्रत्येक `swetrix.track({ ev, meta })` कॉल को `window.a7s?.(ev, meta)` में दोहराएं (PII को छोड़कर)।
- छोड़ें `swetrix.trackViews()` (A7s ट्रैक्स पेज व्यूज और SPA ट्रांजिशन को स्वचालित रूप से ट्रैक करता है)।
- किसी भी `swetrix.trackErrors()` के उपयोग पर ध्यान दें ताकि मुझे पता चल सके कि स्टेज 2 से पहले एक अलग त्रुटि लॉगिंग सिस्टम रखना है या नहीं।
- A7s को ईमेल पते, नाम या अन्य व्यक्तिगत डेटा न भेजें।
- प्रोजेक्ट की टाइप जाँच/टेस्ट चलाएँ और बदली गई फ़ाइलों के साथ मैप किए गए या छोड़े गए हर इवेंट की सूची दें।

चरण 2, दोनों प्रणालियों के आँकड़े मिलाने के बाद केवल मेरी स्पष्ट पुष्टि पर: `swetrix.org/swetrix.js`, `swetrix` npm पैकेज, `swetrix.init()`, और सभी `swetrix.track*()` कॉल को हटा दें।
```
