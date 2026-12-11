---
title: Ahrefs Web Analytics
description: Ahrefs Web Analytics से A7s पर बिना डेटा खोए जाने, AI क्रॉलर को ट्रैक करने और आय को उसके स्रोत से जोड़ने की दो चरणों की प्रक्रिया। इसे आप खुद या AI एजेंट की मदद से पूरा कर सकते हैं।
---

## 1. Ahrefs Web Analytics का पुराना डेटा आयात करें

एहर्फ़्स वेब एनालिटिक्स से CSV आँकड़े निर्यात करें और उन्हें निम्नलिखित में अपलोड करें **साइट सेटिंग्स → आयात इतिहास** (`/dashboard/sites/<siteId>/settings#import-history`).

## 2. A7s में Ahrefs Web Analytics की सुविधाओं के समकक्ष

एहर्फ़ वेब एनालिटिक्स लोड हो रहा है `analytics.js` "from" `analytics.ahrefs.com` (`2.81 KB` gzip का वजन — A7s की तुलना में 44% अधिक (एक `data-key` विशेषता और `window.AhrefsAnalytics.sendEvent(name, props)`.

| Ahrefs Web Analytics | A7s |
| --- | --- |
| `analytics.ahrefs.com/analytics.js` (`data-key`) | A7s स्क्रिप्ट`1.95 KB` gzip, बिना $129/मासिक, 1 मिलियन से अधिक उपयोगकर्ताओं के लिए एसईओ अपसेल |
| `AhrefsAnalytics.sendEvent('Signup', props)` | `a7s('Signup', props)` |
| कोई भुगतान विवरण नहीं | A7s का मूल स्ट्राइप / क्रीम / वाफ्ो राजस्व वेबहुक्स + 41 एमसीपी उपकरण |

क्या आपको ब्राउज़र में शून्य स्टोरेज की आवश्यकता है? [गोपनीयता विकल्प](/hi/docs/privacy-options) देखें। हमारे द्वारा पूरी तरह से परीक्षण किए गए [A7s बनाम Ahrefs वेब एनालिटिक्स की तुलना](/hi/vs/ahrefs-web-analytics) को भी देखें।

## 3. माइग्रेशन के लिए AI एजेंट को देने वाला निर्देश

```text
मेरी A7s साइट की कुंजी SITE_KEY है। A7s में पुराना डेटा आयात करने का URL https://a7s.ai/hi/dashboard/sites/SITE_ID/settings#import-history है।
संदर्भ दस्तावेज़ (Markdown): https://a7s.ai/hi/docs/migrate/ahrefs-web-analytics.md
इस प्रोजेक्ट के एनालिटिक्स को दो चरणों में Ahrefs Web Analytics से A7s पर ले जाएँ। अभी चरण 1 पूरा करें, जाँच चलाएँ और Ahrefs Web Analytics हटाने से पहले रुक जाएँ।

चरण 1 — दोनों टूल साथ चलाएँ और इवेंट दोनों को भेजें। अभी Ahrefs Web Analytics न हटाएँ:
- हर पेज के <head> में नीचे दी गई दोनों पंक्तियाँ इसी क्रम में सिर्फ़ एक बार जोड़ें:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  स्क्रिप्ट पेज व्यू और SPA रूट में बदलाव अपने आप दर्ज करती है। पेज व्यू दर्ज करने के लिए अलग से कोई कॉल न जोड़ें।
- अभी एhrefs को डिलीट किए बिना, A7s का स्निपेट `analytics.ahrefs.com/analytics.js` के साथ जोड़ें।
- प्रत्येक `AhrefsAnalytics.sendEvent(name, props)` कॉल को `window.a7s?.(name, props)` में प्रतिबिंबित करें।
- ईमेल पते, नाम या अन्य व्यक्तिगत डेटा A7s को न भेजें।
- प्रोजेक्ट की टाइप जाँच और टेस्ट चलाएँ। बदली गई फ़ाइलें और मैप किए गए या छोड़े गए सभी इवेंट सूचीबद्ध करें।

चरण 2, केवल तभी जब मैं स्पष्ट रूप से पुष्टि करूँ, सत्यापन के बाद: `analytics.ahrefs.com/analytics.js`, `data-key` और किसी भी `AhrefsAnalytics.*` कॉल को हटा दें।
```
