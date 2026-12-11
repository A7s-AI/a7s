---
title: OpenPanel
description: OpenPanel से A7s पर बिना डेटा खोए जाने, AI क्रॉलर को ट्रैक करने और आय को उसके स्रोत से जोड़ने की दो चरणों की प्रक्रिया। इसे आप खुद या AI एजेंट की मदद से पूरा कर सकते हैं।
---

## 1. OpenPanel का पुराना डेटा आयात करें

ओपनपैनल से ऐतिहासिक CSV सारांश निर्यात करें और उन्हें **साइट सेटिंग्स → आयात इतिहास** में अपलोड करें `/dashboard/sites/<siteId>/settings#import-history`। A7s स्वचालित रूप से कटओवर की तारीख निर्धारित करता है और SHA-256 के माध्यम से पंक्तियों को डुप्लिकेट करता है।

## 2. A7s में OpenPanel की सुविधाओं के समकक्ष

ओपन पैनल लोड हो रहा है `op1.js` "from" `openpanel.dev` (`3.58 KB` gzip का माप — A7s की तुलना में 1.8 गुना अधिक `@openpanel/web` और घटनाओं को ट्रैक करने के लिए `op.track(name, props)`.

| OpenPanel | A7s |
| --- | --- |
| `openpanel.dev/op1.js` या `<OpenPanelComponent />` | A7s स्क्रिप्ट`1.95 KB` gzip, शून्य रिएक्ट बंडल वजन |
| `op.track('checkout_started', { plan })` | `a7s('checkout_started', { plan })` |
| `op.screenView()` | इतिहास API के माध्यम से स्वचालित परिवर्तनों पर |
| `op.identify({ email })` | PII को छोड़ दें — A7s को कुकी-मुक्त और GDPR-बैनर-मुक्त रखें |

क्या आपको शून्य ब्राउज़र स्टोरेज की आवश्यकता है? [गोपनीयता विकल्प](/hi/docs/privacy-options) देखें। हमारे पूर्ण, लाइव-परीक्षित [A7s बनाम OpenPanel तुलना](/hi/vs/openpanel) को भी देखें।

## 3. माइग्रेशन के लिए AI एजेंट को देने वाला निर्देश

```text
मेरी A7s साइट की कुंजी SITE_KEY है। A7s में पुराना डेटा आयात करने का URL https://a7s.ai/hi/dashboard/sites/SITE_ID/settings#import-history है।
संदर्भ दस्तावेज़ (Markdown): https://a7s.ai/hi/docs/migrate/openpanel.md
इस प्रोजेक्ट के एनालिटिक्स को दो चरणों में OpenPanel से A7s पर ले जाएँ। अभी चरण 1 पूरा करें, जाँच चलाएँ और OpenPanel हटाने से पहले रुक जाएँ।

चरण 1 — दोनों टूल साथ चलाएँ और इवेंट दोनों को भेजें। अभी OpenPanel न हटाएँ:
- हर पेज के <head> में नीचे दी गई दोनों पंक्तियाँ इसी क्रम में सिर्फ़ एक बार जोड़ें:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  स्क्रिप्ट पेज व्यू और SPA रूट में बदलाव अपने आप दर्ज करती है। पेज व्यू दर्ज करने के लिए अलग से कोई कॉल न जोड़ें।
- प्रत्येक `op.track(name, props)` या `window.op('track', name, props)` कॉल को `window.a7s?.(name, props)` में प्रतिबिंबित करें (किसी भी PII फ़ील्ड को छोड़ दें)।
- छोड़ें `op.screenView()` (A7s ट्रैक्स एसपीए मार्गों को स्वचालित रूप से ट्रैक करते हैं) और स्किप करें `op.identify()` / `op.setGlobalProperties()` जिसमें व्यक्तिगत डेटा शामिल है।
- ईमेल पते, नाम या अन्य व्यक्तिगत डेटा A7s को न भेजें।
- प्रोजेक्ट की टाइप जाँच और टेस्ट चलाएँ। बदली गई फ़ाइलें और मैप किए गए या छोड़े गए सभी इवेंट सूचीबद्ध करें।

चरण 2, केवल तभी जब मैं स्पष्ट रूप से पुष्टि करूँ: `openpanel.dev/op1.js`, `@openpanel/web` / `@openpanel/nextjs` पैकेजों, सभी `op.*()` कॉलों और ओपनपैनेल क्लाइंट आईडी को हटा दें।
```
