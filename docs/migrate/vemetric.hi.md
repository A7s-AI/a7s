---
title: Vemetric
description: Vemetric से A7s पर बिना डेटा खोए जाने, AI क्रॉलर को ट्रैक करने और आय को उसके स्रोत से जोड़ने की दो चरणों की प्रक्रिया। इसे आप खुद या AI एजेंट की मदद से पूरा कर सकते हैं।
---

## 1. Vemetric का पुराना डेटा आयात करें

वेमेट्रिक से उपलब्ध दैनिक CSV डेटा को 1-महीने की मुफ्त उपयोग अवधि समाप्त होने से पहले निर्यात करें, और इसे अपलोड करें। **साइट सेटिंग्स → आयात इतिहास** (`/dashboard/sites/<siteId>/settings#import-history`).

## 2. A7s में Vemetric की सुविधाओं के समकक्ष

वेमेट्रिक लोड `main.js` को `cdn.vemetric.com` से प्राप्त किया जाता है (जो कि `2.57 KB` gzip द्वारा मापा गया है) और `vmtr.trackEvent(name, { eventData })` या `data-vmtrc` के माध्यम से घटनाओं को ट्रैक किया जाता है।

| Vemetric | A7s |
| --- | --- |
| वेमेट्रिक स्क्रिप्ट (`cdn.vemetric.com/main.js`, `data-token`) | A7s स्क्रिप्ट (`1.95 KB` gzip, `data-site`) |
| `vmtr.trackEvent('Signup', { eventData: { plan } })` | `a7s('Signup', { plan })` |
| `data-vmtrc="cta_click"` | `data-a7s-event="cta_click"` |
| `vmtr.identify(...)` | स्ट्राइप/क्रिम/वाफ्ो के माध्यम से PII को छोड़ें - सीधे विशेषताओं के लिए भुगतान करें। |

क्या आपको शून्य ब्राउज़र स्टोरेज की आवश्यकता है? [गोपनीयता विकल्प](/hi/docs/privacy-options) देखें। हमारे पूर्ण, लाइव-परीक्षित [A7s बनाम Vemetric तुलना](/hi/vs/vemetric) को भी देखें।

## 3. माइग्रेशन के लिए AI एजेंट को देने वाला निर्देश

```text
मेरी A7s साइट की कुंजी SITE_KEY है। A7s में पुराना डेटा आयात करने का URL https://a7s.ai/hi/dashboard/sites/SITE_ID/settings#import-history है।
संदर्भ दस्तावेज़ (Markdown): https://a7s.ai/hi/docs/migrate/vemetric.md
इस प्रोजेक्ट के एनालिटिक्स को दो चरणों में Vemetric से A7s पर ले जाएँ। अभी चरण 1 पूरा करें, जाँच चलाएँ और Vemetric हटाने से पहले रुक जाएँ।

चरण 1 — दोनों टूल साथ चलाएँ और इवेंट दोनों को भेजें। अभी Vemetric न हटाएँ:
- हर पेज के <head> में नीचे दी गई दोनों पंक्तियाँ इसी क्रम में सिर्फ़ एक बार जोड़ें:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  स्क्रिप्ट पेज व्यू और SPA रूट में बदलाव अपने आप दर्ज करती है। पेज व्यू दर्ज करने के लिए अलग से कोई कॉल न जोड़ें।
- प्रत्येक `vmtr.trackEvent(name, opts)` या `window.vmtr?.('trackEvent', ...)` कॉल को `window.a7s?.(name, opts?.eventData)` में प्रतिबिंबित करें।
- इसके बगल में `data-vmtrc` विशेषताएं, जोड़ें `data-a7s-event`.
- कृपया `vmtr.identify()` उपयोगकर्ता के ईमेल/नाम को आगे न भेजें।
- ईमेल पते, नाम या अन्य व्यक्तिगत डेटा A7s को न भेजें।
- प्रोजेक्ट की टाइप जाँच और टेस्ट चलाएँ। बदली गई फ़ाइलें और मैप किए गए या छोड़े गए सभी इवेंट सूचीबद्ध करें।

चरण 2, केवल तभी जब मैं स्पष्ट रूप से पुष्टि करूँ: `cdn.vemetric.com/main.js`, `@vemetric/*`, `vmtr.*()` और `data-vmtrc*` SDK पैकेजों, कॉल और विशेषताओं को हटा दें।
```
