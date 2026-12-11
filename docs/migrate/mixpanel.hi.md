---
title: Mixpanel
description: Mixpanel से A7s पर बिना डेटा खोए जाने, AI क्रॉलर को ट्रैक करने और आय को उसके स्रोत से जोड़ने की दो चरणों की प्रक्रिया। इसे आप खुद या AI एजेंट की मदद से पूरा कर सकते हैं।
---

## 1. Mixpanel का पुराना डेटा आयात करें

Mixpanel Insights से दैनिक वेब ट्रैफ़िक CSV सारांश निर्यात करें और **साइट सेटिंग्स → इतिहास आयात करें** (`/dashboard/sites/<siteId>/settings#import-history`) पर अपलोड करें।

## 2. A7s में Mixpanel की सुविधाओं के समकक्ष

Mixpanel का ब्राउज़र SDK `40.92 KB` gzip (`128.6 KB` मूल आकार) है — **A7s से 21 गुना बड़ा** — और `mixpanel.track(name, props)` तथा `mixpanel.identify()` उपयोग करता है।

| Mixpanel | A7s |
| --- | --- |
| `mixpanel-browser` / `mixpanel-2-latest.min.js` (`40.92 KB` gzip) | A7s स्क्रिप्ट (`1.95 KB` gzip — 21 गुना हल्का, कुकी-लेस) |
| `mixpanel.track('Signup', { plan })` | `a7s('Signup', { plan })` |
| `mixpanel.track_pageview()` | पेज लोड होने पर स्वचालित रूप से सक्रिय और हिस्ट्री एपीआई रूट परिवर्तनों |
| `mixpanel.identify()` / `mixpanel.people.set()` | PII को छोड़ें — A7s को GDPR बैनर से मुक्त रखें और Stripe/Creem/Waffo वेबहुक्स का उपयोग करें। |

क्या आपको शून्य ब्राउज़र स्टोरेज की आवश्यकता है? [गोपनीयता विकल्प](/hi/docs/privacy-options) देखें। हमारे पूर्ण, लाइव-परीक्षित [A7s बनाम Mixpanel तुलना](/hi/vs/mixpanel) को भी देखें।

## 3. एजेंट द्वारा चलाने योग्य माइग्रेशन प्रॉम्प्ट

```text
मेरी A7s साइट कुंजी SITE_KEY है और मेरा A7s इतिहास आयात URL https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history है।
संदर्भ दस्तावेज़ (Markdown): https://a7s.ai/hi/docs/migrate/mixpanel.md
इस प्रोजेक्ट के एनालिटिक्स को दो चरणों में Mixpanel से A7s पर ले जाएँ। अभी चरण 1 पूरा करें, जाँच चलाएँ और Mixpanel हटाने से पहले रुक जाएँ।

चरण 1 — दोनों टूल साथ चलाएँ और इवेंट दोनों को भेजें। अभी Mixpanel न हटाएँ:
- हर पेज के <head> में ये दो पंक्तियाँ इसी क्रम में केवल एक बार जोड़ें:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  स्क्रिप्ट पेज व्यू और SPA रूट बदलाव अपने आप गिनती है। मैन्युअल pageview कॉल न जोड़ें।
- मार्केटिंग/कन्वर्ज़न इवेंट के हर `mixpanel.track(name, props)` के साथ `window.a7s?.(name, cleanProps)` जोड़ें। ईमेल, नाम, userId और अन्य PII हटाएँ।
- छोड़ें `mixpanel.track_pageview()`, `mixpanel.identify()`, और `mixpanel.people.*()`.
- कृपया ध्यान दें कि स्टेज 2 को हटाने से पहले, क्या Mixpanel अभी भी प्रमाणित उत्पाद स्क्रीन के अंदर आवश्यक है।
- A7s को ईमेल पते, नाम या अन्य व्यक्तिगत डेटा न भेजें।
- प्रोजेक्ट की टाइप जाँच/टेस्ट चलाएँ और बदली गई फ़ाइलों के साथ मैप किए गए या छोड़े गए हर इवेंट की सूची दें।

चरण 2, दोनों प्रणालियों के आँकड़े मिलाने के बाद केवल मेरी स्पष्ट पुष्टि पर: CDN स्निपेट `mixpanel-browser`, `mixpanel.init()` और मार्केटिंग-साइट `mixpanel.*()` कॉल को हटा दें।
```
