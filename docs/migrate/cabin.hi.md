---
title: Cabin Analytics
description: Cabin Analytics से A7s पर बिना डेटा खोए जाने, AI क्रॉलर को ट्रैक करने और आय को उसके स्रोत से जोड़ने की दो चरणों की प्रक्रिया। इसे आप खुद या AI एजेंट की मदद से पूरा कर सकते हैं।
---

## 1. Cabin Analytics का पुराना डेटा आयात करें

कैबिन से 30-दिन की मुफ्त अवधि समाप्त होने से पहले CSV रिपोर्ट निर्यात करें, और उन्हें अपलोड करें। **साइट सेटिंग्स → आयात इतिहास** (`/dashboard/sites/<siteId>/settings#import-history`).

## 2. A7s में Cabin Analytics की सुविधाओं के समकक्ष

Cabin, `scripts.withcabin.com` से `hello.js` लोड करता है (gzip के बाद मापा गया आकार `1.93 KB`) और `cabin.event(name)` से इवेंट ट्रैक करता है।

| Cabin Analytics | A7s |
| --- | --- |
| `scripts.withcabin.com/hello.js` | A7s स्क्रिप्ट`1.95 KB` gzip, 10 गुना बड़ा मुफ्त संस्करण |
| `cabin.event('Newsletter Signup')` | `a7s('Newsletter Signup')` |
| केवल बुनियादी हिट की गिनती | A7s में 25 से अधिक AI क्रॉलर, Stripe/Creem/Waffo से होने वाली आय और 41 MCP टूल भी शामिल हैं |

क्या आपको शून्य ब्राउज़र स्टोरेज की आवश्यकता है? [गोपनीयता विकल्प](/hi/docs/privacy-options) देखें। हमारे पूर्ण, लाइव-परीक्षित [A7s बनाम Cabin Analytics तुलना](/hi/vs/cabin) को भी देखें।

## 3. माइग्रेशन के लिए AI एजेंट को देने वाला निर्देश

```text
मेरी A7s साइट की कुंजी SITE_KEY है। A7s में पुराना डेटा आयात करने का URL https://a7s.ai/hi/dashboard/sites/SITE_ID/settings#import-history है।
संदर्भ दस्तावेज़ (Markdown): https://a7s.ai/hi/docs/migrate/cabin.md
इस प्रोजेक्ट के एनालिटिक्स को दो चरणों में Cabin Analytics से A7s पर ले जाएँ। अभी चरण 1 पूरा करें, जाँच चलाएँ और Cabin Analytics हटाने से पहले रुक जाएँ।

चरण 1 — दोनों टूल साथ चलाएँ और इवेंट दोनों को भेजें। अभी Cabin Analytics न हटाएँ:
- हर पेज के <head> में नीचे दी गई दोनों पंक्तियाँ इसी क्रम में सिर्फ़ एक बार जोड़ें:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  स्क्रिप्ट पेज व्यू और SPA रूट में बदलाव अपने आप दर्ज करती है। पेज व्यू दर्ज करने के लिए अलग से कोई कॉल न जोड़ें।
- प्रत्येक `window.cabin?.event(name)` कॉल को `window.a7s?.(name)` में प्रतिबिंबित करें।
- कोई मैन्युअल पेज व्यू कॉल की आवश्यकता नहीं है — A7s स्वचालित रूप से SPA परिवर्तनों को ट्रैक करता है।
- ईमेल पते, नाम या अन्य व्यक्तिगत डेटा A7s को न भेजें।
- प्रोजेक्ट की टाइप जाँच और टेस्ट चलाएँ। बदली गई फ़ाइलें और मैप किए गए या छोड़े गए सभी इवेंट सूचीबद्ध करें।

चरण 2, केवल तभी जब मैं स्पष्ट रूप से पुष्टि करूँ, सत्यापन के बाद: `scripts.withcabin.com/hello.js` और सभी `cabin.event()` कॉल हटा दें।
```
