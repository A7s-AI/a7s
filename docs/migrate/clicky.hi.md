---
title: Clicky Web Analytics
description: Clicky Web Analytics से A7s पर बिना डेटा खोए जाने, AI क्रॉलर को ट्रैक करने और आय को उसके स्रोत से जोड़ने की दो चरणों की प्रक्रिया। इसे आप खुद या AI एजेंट की मदद से पूरा कर सकते हैं।
---

## 1. Clicky Web Analytics का पुराना डेटा आयात करें

क्लिकी से दैनिक CSV रिपोर्ट निर्यात करें और उन्हें अपलोड करें **साइट सेटिंग्स → इतिहास आयात करें** (`/dashboard/sites/<siteId>/settings#import-history`).

## 2. A7s में Clicky Web Analytics की सुविधाओं के समकक्ष

क्लिकी `static.getclicky.com` से पुराने स्क्रिप्ट को लोड करता है और कस्टम लक्ष्यों को `clicky.goal(id, revenue)` और `clicky.log(href, title, type)` के माध्यम से लॉग करता है।

| Clicky Web Analytics | A7s |
| --- | --- |
| `static.getclicky.com` + `clicky_site_ids` | A7s स्क्रिप्ट (`1.95 KB` gzip, कुकी-लेस) |
| `clicky.log('/cta', 'Signup', 'click')` | `a7s('Signup')` |
| `clicky.goal('Purchase', 29)` | `a7s('revenue', { amount: 29, currency: 'USD', orderId })` |

क्या आपको शून्य ब्राउज़र स्टोरेज की आवश्यकता है? [गोपनीयता विकल्प](/hi/docs/privacy-options) देखें। हमारे पूर्ण, लाइव-परीक्षित [A7s बनाम क्लिकी वेब एनालिटिक्स तुलना](/hi/vs/clicky) को भी देखें।

## 3. एजेंट द्वारा चलाने योग्य माइग्रेशन प्रॉम्प्ट

```text
मेरी A7s साइट कुंजी SITE_KEY है और मेरा A7s इतिहास आयात URL https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history है।
संदर्भ दस्तावेज़ (Markdown): https://a7s.ai/hi/docs/migrate/clicky.md
इस प्रोजेक्ट के एनालिटिक्स को दो चरणों में Clicky Web Analytics से A7s पर ले जाएँ। अभी चरण 1 पूरा करें, जाँच चलाएँ और Clicky Web Analytics हटाने से पहले रुक जाएँ।

चरण 1 — दोनों टूल साथ चलाएँ और इवेंट दोनों को भेजें। अभी Clicky Web Analytics न हटाएँ:
- हर पेज के <head> में ये दो पंक्तियाँ इसी क्रम में केवल एक बार जोड़ें:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  स्क्रिप्ट पेज व्यू और SPA रूट बदलाव अपने आप गिनती है। मैन्युअल pageview कॉल न जोड़ें।
- `clicky.log(href, title, 'click'|'download'|'outbound')` के साथ `window.a7s?.(title || href)` कॉल जोड़ें।
- जब `clicky.goal(name, revenue)` वास्तविक भुगतान दर्शाता हो, तो उसके साथ `window.a7s?.('revenue', { amount: revenue, currency, orderId })` जोड़ें। orderId कभी न गढ़ें।
- A7s को ईमेल पते, नाम या अन्य व्यक्तिगत डेटा न भेजें।
- प्रोजेक्ट की टाइप जाँच/टेस्ट चलाएँ और बदली गई फ़ाइलों के साथ मैप किए गए या छोड़े गए हर इवेंट की सूची दें।

चरण 2, दोनों प्रणालियों के आँकड़े मिलाने के बाद केवल मेरी स्पष्ट पुष्टि पर: `static.getclicky.com` स्क्रिप्ट, `clicky_site_ids`, नो-स्क्रिप्ट ट्रैकिंग पिक्सेल और सभी `clicky.*()` कॉल हटा दें।
```
