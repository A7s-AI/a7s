---
title: Seline
description: Seline से A7s पर बिना डेटा खोए जाने, AI क्रॉलर को ट्रैक करने और आय को उसके स्रोत से जोड़ने की दो चरणों की प्रक्रिया। इसे आप खुद या AI एजेंट की मदद से पूरा कर सकते हैं।
---

## 1. Seline का पुराना डेटा आयात करें

Seline प्रोजेक्ट डैशबोर्ड से CSV आँकड़े निर्यात करें और **साइट सेटिंग्स → इतिहास आयात करें** (`/dashboard/sites/<siteId>/settings#import-history`) पर अपलोड करें। A7s तारीख, पेज व्यू, विज़िटर और पाथ को अपने आप मैप करता है तथा कटओवर की सीमा सुरक्षित रखता है।

## 2. A7s में Seline की सुविधाओं के समकक्ष

सेलाइन `cdn.seline.com` से `seline.js` लोड करता है (जो कि `1.88 KB` gzip द्वारा मापा गया है) और `seline.track(name, data)` और `data-sln-event` के माध्यम से घटनाओं को ट्रैक करता है।

| Seline | A7s |
| --- | --- |
| सेलाइन स्क्रिप्ट (`cdn.seline.com/seline.js`, `data-token`) | A7s स्क्रिप्ट (`https://a7s.ai/js/a7s.js`, `data-site`) |
| `seline.track('Signup', { tier: 'pro' })` | `a7s('Signup', { tier: 'pro' })` |
| `data-sln-event="upgrade"` | `data-a7s-event="upgrade"` |
| `seline.setUser(...)` (व्यक्तिगत रूप से पहचान योग्य जानकारी) | A7s में Stripe/Creem/Waffo वेबहुक्स को सीधे कनेक्ट करें - PII को छोड़ दें। |

क्या आपको शून्य ब्राउज़र स्टोरेज की आवश्यकता है? [गोपनीयता विकल्प](/hi/docs/privacy-options) देखें। हमारे पूर्ण, लाइव-परीक्षित [A7s बनाम Seline की तुलना](/hi/vs/seline) को भी देखें।

## 3. एजेंट द्वारा चलाने योग्य माइग्रेशन प्रॉम्प्ट

```text
मेरी A7s साइट कुंजी SITE_KEY है और मेरा A7s इतिहास आयात URL https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history है।
संदर्भ दस्तावेज़ (Markdown): https://a7s.ai/hi/docs/migrate/seline.md
इस प्रोजेक्ट के एनालिटिक्स को दो चरणों में Seline से A7s पर ले जाएँ। अभी चरण 1 पूरा करें, जाँच चलाएँ और Seline हटाने से पहले रुक जाएँ।

चरण 1 — दोनों टूल साथ चलाएँ और इवेंट दोनों को भेजें। अभी Seline न हटाएँ:
- हर पेज के <head> में ये दो पंक्तियाँ इसी क्रम में केवल एक बार जोड़ें:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  स्क्रिप्ट पेज व्यू और SPA रूट बदलाव अपने आप गिनती है। मैन्युअल pageview कॉल न जोड़ें।
- प्रत्येक `seline.track(name, props)` कॉल को `window.a7s?.(name, props)` में प्रतिबिंबित करें (प्रॉप्स से किसी भी ईमेल/नाम की व्यक्तिगत जानकारी निकालें)।
- इसके बगल में `data-sln-event` विशेषताएं, जोड़ें `data-a7s-event`.
- कृपया ईमेल या व्यक्तिगत डेटा के साथ `seline.setUser()` को प्रतिबिंबित न करें — A7s बिना कुकी के काम करता है और Stripe/Creem/Waffo वेबहुक्स के माध्यम से राजस्व को मूल रूप से ट्रैक करता है।
- A7s को ईमेल पते, नाम या अन्य व्यक्तिगत डेटा न भेजें।
- प्रोजेक्ट की टाइप जाँच/टेस्ट चलाएँ और बदली गई फ़ाइलों के साथ मैप किए गए या छोड़े गए हर इवेंट की सूची दें।

चरण 2, दोनों प्रणालियों के आँकड़े मिलाने के बाद केवल मेरी स्पष्ट पुष्टि पर: `cdn.seline.com/seline.js`, `@seline-analytics/web` आयात, `seline.*()` कॉल और `data-sln-*` विशेषताओं को हटा दें।
```
