---
title: OpenPanel
description: OpenPanel से A7s पर बिना डेटा खोए जाने, AI क्रॉलर को ट्रैक करने और आय को उसके स्रोत से जोड़ने की दो चरणों की प्रक्रिया। इसे आप खुद या AI एजेंट की मदद से पूरा कर सकते हैं।
---

## 1. OpenPanel का पुराना डेटा आयात करें

OpenPanel से पुराने CSV सारांश निर्यात करें और **साइट सेटिंग्स → इतिहास आयात करें** (`/dashboard/sites/<siteId>/settings#import-history`) पर अपलोड करें। A7s कटओवर तारीख अपने आप सेट करता है और SHA-256 से डुप्लिकेट पंक्तियाँ हटाता है।

## 2. A7s में OpenPanel की सुविधाओं के समकक्ष

OpenPanel `openpanel.dev` से `op1.js` लोड करता है (मापा गया आकार `3.58 KB` gzip — A7s से 1.8 गुना बड़ा) या `@openpanel/web` उपयोग करता है, और `op.track(name, props)` से इवेंट ट्रैक करता है।

| OpenPanel | A7s |
| --- | --- |
| `openpanel.dev/op1.js` या `<OpenPanelComponent />` | A7s स्क्रिप्ट (`1.95 KB` gzip, शून्य रिएक्ट बंडल वजन) |
| `op.track('checkout_started', { plan })` | `a7s('checkout_started', { plan })` |
| `op.screenView()` | History API से रूट बदलने पर अपने आप दर्ज होता है |
| `op.identify({ email })` | PII को छोड़ दें — A7s को कुकी-मुक्त और GDPR-बैनर-मुक्त रखें |

क्या आपको शून्य ब्राउज़र स्टोरेज की आवश्यकता है? [गोपनीयता विकल्प](/hi/docs/privacy-options) देखें। हमारे पूर्ण, लाइव-परीक्षित [A7s बनाम OpenPanel तुलना](/hi/vs/openpanel) को भी देखें।

## 3. एजेंट द्वारा चलाने योग्य माइग्रेशन प्रॉम्प्ट

```text
मेरी A7s साइट कुंजी SITE_KEY है और मेरा A7s इतिहास आयात URL https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history है।
संदर्भ दस्तावेज़ (Markdown): https://a7s.ai/hi/docs/migrate/openpanel.md
इस प्रोजेक्ट के एनालिटिक्स को दो चरणों में OpenPanel से A7s पर ले जाएँ। अभी चरण 1 पूरा करें, जाँच चलाएँ और OpenPanel हटाने से पहले रुक जाएँ।

चरण 1 — दोनों टूल साथ चलाएँ और इवेंट दोनों को भेजें। अभी OpenPanel न हटाएँ:
- हर पेज के <head> में ये दो पंक्तियाँ इसी क्रम में केवल एक बार जोड़ें:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  स्क्रिप्ट पेज व्यू और SPA रूट बदलाव अपने आप गिनती है। मैन्युअल pageview कॉल न जोड़ें।
- प्रत्येक `op.track(name, props)` या `window.op('track', name, props)` कॉल को `window.a7s?.(name, props)` में प्रतिबिंबित करें (किसी भी PII फ़ील्ड को छोड़ दें)।
- छोड़ें `op.screenView()` (A7s ट्रैक्स एसपीए मार्गों को स्वचालित रूप से ट्रैक करते हैं) और स्किप करें `op.identify()` / `op.setGlobalProperties()` जिसमें व्यक्तिगत डेटा शामिल है।
- A7s को ईमेल पते, नाम या अन्य व्यक्तिगत डेटा न भेजें।
- प्रोजेक्ट की टाइप जाँच/टेस्ट चलाएँ और बदली गई फ़ाइलों के साथ मैप किए गए या छोड़े गए हर इवेंट की सूची दें।

चरण 2, दोनों प्रणालियों के आँकड़े मिलाने के बाद केवल मेरी स्पष्ट पुष्टि पर: `openpanel.dev/op1.js`, `@openpanel/web` / `@openpanel/nextjs` पैकेजों, सभी `op.*()` कॉलों और ओपनपैनेल क्लाइंट आईडी को हटा दें।
```
