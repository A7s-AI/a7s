---
title: Pirsch Analytics
description: Pirsch Analytics से A7s पर बिना डेटा खोए जाने, AI क्रॉलर को ट्रैक करने और आय को उसके स्रोत से जोड़ने की दो चरणों की प्रक्रिया। इसे आप खुद या AI एजेंट की मदद से पूरा कर सकते हैं।
---

## 1. Pirsch Analytics का पुराना डेटा आयात करें

अपनी दैनिक CSV फ़ाइलों को पाइर्श से निर्यात करें (**सेटिंग्स → निर्यात** या API CSV निर्यात) और उन्हें **साइट सेटिंग → आयात इतिहास** के अंतर्गत अपलोड करें `/dashboard/sites/<siteId>/settings#import-history`। A7s स्वचालित रूप से दिनांक, आगंतुकों, दृश्य, पथ और रेफरर का पता लगाता है, साथ ही स्वचालित कटओवर सुरक्षा (`Skip dates on/after`) और SHA-256 डुप्लिकेटिंग के साथ।

## 2. A7s में Pirsch Analytics की सुविधाओं के समकक्ष

पिरश `pa.js` को `api.pirsch.io` से लोड करता है (जो कि `3.37 KB` gzip द्वारा मापा गया है) और `pirsch(name, { meta })` या `data-pirsch-event` विशेषताओं के माध्यम से कस्टम घटनाओं को ट्रैक करता है।

| Pirsch Analytics | A7s |
| --- | --- |
| पिरश स्क्रिप्ट (`api.pirsch.io/pa.js`, `data-code`) | A7s स्क्रिप्ट`https://a7s.ai/js/a7s.js`, `data-site`) |
| `pirsch('Signup', { meta: { plan: 'pro' } })` | `a7s('Signup', { plan: 'pro' })` |
| `data-pirsch-event="CTA"` | `data-a7s-event="CTA"` |
| सर्वर-साइड `pirsch-sdk` मध्यवेयर हिट | वैकल्पिक A7s सर्वर-साइड API (`/docs/server-side`) + 1.95 KB फ्रंटएंड टैग |

क्या आपको शून्य ब्राउज़र स्टोरेज की आवश्यकता है? [गोपनीयता विकल्प](/hi/docs/privacy-options) देखें। हमारे द्वारा पूरी तरह से परीक्षण किए गए [A7s बनाम Pirsch Analytics की तुलना](/hi/vs/pirsch) को भी देखें।

## 3. माइग्रेशन के लिए AI एजेंट को देने वाला निर्देश

```text
मेरी A7s साइट की कुंजी SITE_KEY है। A7s में पुराना डेटा आयात करने का URL https://a7s.ai/hi/dashboard/sites/SITE_ID/settings#import-history है।
संदर्भ दस्तावेज़ (Markdown): https://a7s.ai/hi/docs/migrate/pirsch.md
इस प्रोजेक्ट के एनालिटिक्स को दो चरणों में Pirsch Analytics से A7s पर ले जाएँ। अभी चरण 1 पूरा करें, जाँच चलाएँ और Pirsch Analytics हटाने से पहले रुक जाएँ।

चरण 1 — दोनों टूल साथ चलाएँ और इवेंट दोनों को भेजें। अभी Pirsch Analytics न हटाएँ:
- हर पेज के <head> में नीचे दी गई दोनों पंक्तियाँ इसी क्रम में सिर्फ़ एक बार जोड़ें:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  स्क्रिप्ट पेज व्यू और SPA रूट में बदलाव अपने आप दर्ज करती है। पेज व्यू दर्ज करने के लिए अलग से कोई कॉल न जोड़ें।
- हर `pirsch(name, { meta })` कॉल को `window.a7s?.(name, meta)` के अंदर try/catch ब्लॉक में दोहराएं (केवल सार्थक होने पर ही अवधि/गैर-इंटरैक्टिव शोर को छोड़ दें)।
- किसी भी `data-pirsch-event` DOM विशेषता के अलावा, समान इवेंट नाम के साथ `data-a7s-event` जोड़ें।
- स्टेज 1 के दौरान, सर्वर-साइड पर Pirsch SDK कॉल को अपरिवर्तित रखें, और केवल सर्वर-साइड पर मौजूद सभी मार्गों की सूची बनाएं।
- ईमेल पते, नाम या अन्य व्यक्तिगत डेटा A7s को न भेजें।
- प्रोजेक्ट की टाइप जाँच और टेस्ट चलाएँ। बदली गई फ़ाइलें और मैप किए गए या छोड़े गए सभी इवेंट सूचीबद्ध करें।

चरण 2, केवल तभी जब मैं स्पष्ट रूप से पुष्टि करूँ: `api.pirsch.io/pa.js`, `pirsch-sdk` आयात, सभी `pirsch()` कॉल, `data-pirsch-*` विशेषताओं और पिरश एनवैरियों को हटा दें।
```
