---
title: Pirsch Analytics
description: Pirsch Analytics से A7s पर बिना डेटा खोए जाने, AI क्रॉलर को ट्रैक करने और आय को उसके स्रोत से जोड़ने की दो चरणों की प्रक्रिया। इसे आप खुद या AI एजेंट की मदद से पूरा कर सकते हैं।
---

## 1. Pirsch Analytics का पुराना डेटा आयात करें

Pirsch से दैनिक CSV (**सेटिंग्स → निर्यात** या API CSV निर्यात) निकालें और **साइट सेटिंग्स → इतिहास आयात करें** (`/dashboard/sites/<siteId>/settings#import-history`) पर अपलोड करें। A7s तारीख, विज़िटर, व्यू, पाथ और रेफ़रर अपने आप पहचानता है, कटओवर सुरक्षा (`Skip dates on/after`) लागू करता है और SHA-256 से डुप्लिकेट हटाता है।

## 2. A7s में Pirsch Analytics की सुविधाओं के समकक्ष

पिरश `pa.js` को `api.pirsch.io` से लोड करता है (जो कि `3.37 KB` gzip द्वारा मापा गया है) और `pirsch(name, { meta })` या `data-pirsch-event` विशेषताओं के माध्यम से कस्टम घटनाओं को ट्रैक करता है।

| Pirsch Analytics | A7s |
| --- | --- |
| पिरश स्क्रिप्ट (`api.pirsch.io/pa.js`, `data-code`) | A7s स्क्रिप्ट (`https://a7s.ai/js/a7s.js`, `data-site`) |
| `pirsch('Signup', { meta: { plan: 'pro' } })` | `a7s('Signup', { plan: 'pro' })` |
| `data-pirsch-event="CTA"` | `data-a7s-event="CTA"` |
| सर्वर-साइड `pirsch-sdk` मध्यवेयर हिट | वैकल्पिक A7s सर्वर-साइड API (`/docs/server-side`) + 1.95 KB फ्रंटएंड टैग |

क्या आपको शून्य ब्राउज़र स्टोरेज की आवश्यकता है? [गोपनीयता विकल्प](/hi/docs/privacy-options) देखें। हमारे द्वारा पूरी तरह से परीक्षण किए गए [A7s बनाम Pirsch Analytics की तुलना](/hi/vs/pirsch) को भी देखें।

## 3. एजेंट द्वारा चलाने योग्य माइग्रेशन प्रॉम्प्ट

```text
मेरी A7s साइट कुंजी SITE_KEY है और मेरा A7s इतिहास आयात URL https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history है।
संदर्भ दस्तावेज़ (Markdown): https://a7s.ai/hi/docs/migrate/pirsch.md
इस प्रोजेक्ट के एनालिटिक्स को दो चरणों में Pirsch Analytics से A7s पर ले जाएँ। अभी चरण 1 पूरा करें, जाँच चलाएँ और Pirsch Analytics हटाने से पहले रुक जाएँ।

चरण 1 — दोनों टूल साथ चलाएँ और इवेंट दोनों को भेजें। अभी Pirsch Analytics न हटाएँ:
- हर पेज के <head> में ये दो पंक्तियाँ इसी क्रम में केवल एक बार जोड़ें:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  स्क्रिप्ट पेज व्यू और SPA रूट बदलाव अपने आप गिनती है। मैन्युअल pageview कॉल न जोड़ें।
- try/catch के भीतर हर `pirsch(name, { meta })` के साथ `window.a7s?.(name, meta)` कॉल जोड़ें। duration/non_interactive डेटा तभी रखें जब वह उपयोगी हो, अन्यथा छोड़ दें।
- किसी भी `data-pirsch-event` DOM विशेषता के अलावा, समान इवेंट नाम के साथ `data-a7s-event` जोड़ें।
- स्टेज 1 के दौरान, सर्वर-साइड पर Pirsch SDK कॉल को अपरिवर्तित रखें, और केवल सर्वर-साइड पर मौजूद सभी मार्गों की सूची बनाएं।
- A7s को ईमेल पते, नाम या अन्य व्यक्तिगत डेटा न भेजें।
- प्रोजेक्ट की टाइप जाँच/टेस्ट चलाएँ और बदली गई फ़ाइलों के साथ मैप किए गए या छोड़े गए हर इवेंट की सूची दें।

चरण 2, दोनों प्रणालियों के आँकड़े मिलाने के बाद केवल मेरी स्पष्ट पुष्टि पर: `api.pirsch.io/pa.js`, `pirsch-sdk` आयात, सभी `pirsch()` कॉल, `data-pirsch-*` विशेषताओं और पिरश एनवैरियों को हटा दें।
```
