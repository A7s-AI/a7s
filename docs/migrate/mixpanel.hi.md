---
title: Mixpanel
description: Mixpanel से A7s पर बिना डेटा खोए जाने, AI क्रॉलर को ट्रैक करने और आय को उसके स्रोत से जोड़ने की दो चरणों की प्रक्रिया। इसे आप खुद या AI एजेंट की मदद से पूरा कर सकते हैं।
---

## 1. Mixpanel का पुराना डेटा आयात करें

माइकसेल इनसाइट्स से दैनिक वेब ट्रैफिक के CSV सारांश निर्यात करें और उन्हें **साइट सेटिंग्स → आयात इतिहास** में अपलोड करें। (`/dashboard/sites/<siteId>/settings#import-history`)

## 2. A7s में Mixpanel की सुविधाओं के समकक्ष

मिक्सेपल एक `40.92 KB` gzip`128.6 KB` (कच्चा) ब्राउज़र एसडीके — **A7s की तुलना में 21 गुना अधिक भारी** — उपयोग करना `mixpanel.track(name, props)` और `mixpanel.identify()`.

| Mixpanel | A7s |
| --- | --- |
| `mixpanel-browser` / `mixpanel-2-latest.min.js` (`40.92 KB` gzip) | A7s स्क्रिप्ट`1.95 KB` gzip — 21 गुना हल्का, कुकी-लेस) |
| `mixpanel.track('Signup', { plan })` | `a7s('Signup', { plan })` |
| `mixpanel.track_pageview()` | पेज लोड होने पर स्वचालित रूप से सक्रिय और हिस्ट्री एपीआई रूट परिवर्तनों |
| `mixpanel.identify()` / `mixpanel.people.set()` | PII को छोड़ें — A7s को GDPR बैनर से मुक्त रखें और Stripe/Creem/Waffo वेबहुक्स का उपयोग करें। |

क्या आपको शून्य ब्राउज़र स्टोरेज की आवश्यकता है? [गोपनीयता विकल्प](/hi/docs/privacy-options) देखें। हमारे पूर्ण, लाइव-परीक्षित [A7s बनाम Mixpanel तुलना](/hi/vs/mixpanel) को भी देखें।

## 3. माइग्रेशन के लिए AI एजेंट को देने वाला निर्देश

```text
मेरी A7s साइट की कुंजी SITE_KEY है। A7s में पुराना डेटा आयात करने का URL https://a7s.ai/hi/dashboard/sites/SITE_ID/settings#import-history है।
संदर्भ दस्तावेज़ (Markdown): https://a7s.ai/hi/docs/migrate/mixpanel.md
इस प्रोजेक्ट के एनालिटिक्स को दो चरणों में Mixpanel से A7s पर ले जाएँ। अभी चरण 1 पूरा करें, जाँच चलाएँ और Mixpanel हटाने से पहले रुक जाएँ।

चरण 1 — दोनों टूल साथ चलाएँ और इवेंट दोनों को भेजें। अभी Mixpanel न हटाएँ:
- हर पेज के <head> में नीचे दी गई दोनों पंक्तियाँ इसी क्रम में सिर्फ़ एक बार जोड़ें:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  स्क्रिप्ट पेज व्यू और SPA रूट में बदलाव अपने आप दर्ज करती है। पेज व्यू दर्ज करने के लिए अलग से कोई कॉल न जोड़ें।
- दर्पण की कुंजी: विपणन/रूपांतरण `mixpanel.track(name, props)` ये कॉल `window.a7s?.(name, cleanProps)`, सभी ईमेल/नाम/userId PII डेटा को हटाना।
- छोड़ें `mixpanel.track_pageview()`, `mixpanel.identify()`, और `mixpanel.people.*()`.
- कृपया ध्यान दें कि स्टेज 2 को हटाने से पहले, क्या Mixpanel अभी भी प्रमाणित उत्पाद स्क्रीन के अंदर आवश्यक है।
- ईमेल पते, नाम या अन्य व्यक्तिगत डेटा A7s को न भेजें।
- प्रोजेक्ट की टाइप जाँच और टेस्ट चलाएँ। बदली गई फ़ाइलें और मैप किए गए या छोड़े गए सभी इवेंट सूचीबद्ध करें।

चरण 2, केवल तभी जब मैं स्पष्ट रूप से पुष्टि करूँ, सत्यापन के बाद: CDN स्निपेट `mixpanel-browser`, `mixpanel.init()` और मार्केटिंग-साइट `mixpanel.*()` कॉल को हटा दें।
```
