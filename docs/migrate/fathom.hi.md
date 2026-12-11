---
title: Fathom Analytics
description: एक ऐसा अनुरोध जो किसी वेबसाइट को Fathom Analytics से A7s, घटनाओं और राजस्व के मूल्यों तक ले जाता है।
---

## 1. फ़ाथम के ऐतिहासिक CSV डेटा को आयात करें

अपनी दैनिक CSV फ़ाइलों को फॅथम से निर्यात करें (कुल, पृष्ठ, रेफरर, डिवाइस, ब्राउज़र, या देशों के लिए) और उन्हें सीधे **साइट सेटिंग्स → इतिहास आयात करें** के अंतर्गत अपलोड करें `/dashboard/sites/<siteId>/settings#import-history`। A7s स्वाभाविक रूप से फॅथम कॉलम नामों (`uniques`, `pageviews`, `pathname`, `referrer_hostname`, देशों के नाम) को पहचानता है, पूर्ण URL को साफ पथों में बदल देता है, डबल गणना से बचने के लिए स्वचालित कटओवर तिथि (`Skip dates on/after`) लागू करता है, और SHA-256 के माध्यम से दोहराए गए अपलोड को हटा देता है।

## 2. A7s में Fathom की सुविधाओं के समकक्ष

फैथम `script.js` को `cdn.usefathom.com` (या एक कस्टम डोमेन) से लोड करता है और `fathom.trackEvent(name, { _value })` के माध्यम से लक्ष्यों को ट्रैक करता है (जहां `_value` आमतौर पर सेंट में होता है)।

| Fathom Analytics | A7s |
| --- | --- |
| Fathom स्क्रिप्ट टैग (`data-site`) | A7s स्क्रिप्ट टैग (`data-site`) |
| `fathom.trackEvent('Signup')` | `a7s('Signup')` |
| `fathom.trackEvent('Purchase', { _value: 2900 })` | `a7s('revenue', { amount: 29, currency: 'USD', orderId })` |
| `fathom.trackPageview()` | इतिहास API में स्वचालित परिवर्तनों पर |

क्या आपको शून्य ब्राउज़र स्टोरेज की आवश्यकता है? [गोपनीयता विकल्प](/hi/docs/privacy-options) देखें। साथ ही, [A7s बनाम Fathom Analytics की तुलना](/hi/vs/fathom) को भी देखें।

## 3. एजेंट द्वारा चलाने योग्य माइग्रेशन प्रॉम्प्ट

```text
मेरी A7s साइट कुंजी SITE_KEY है और मेरा A7s इतिहास आयात URL https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history है।
संदर्भ दस्तावेज़ (Markdown): https://a7s.ai/hi/docs/migrate/fathom.md
इस परियोजना के एनालिटिक्स को दो चरणों में Fathom Analytics से A7s में ले जाएं। पहले चरण 1 को अभी पूरा करें, जांच करें, और Fathom को हटाने से पहले रोक दें।

चरण 1A — पुराना CSV डेटा आयात करें (यदि ब्राउज़र टूल या स्थानीय Fathom CSV निर्यात उपलब्ध हों):
- निर्यात किए गए फॅथम CSV फ़ाइलों को https://a7s.ai/hi/dashboard/sites/SITE_ID/settings#import-history पर अपलोड करें, "ऑन/बाद की तारीखों को छोड़ें" विकल्प को स्वचालित रूप से भरने की पुष्टि करें, और "आयात" पर क्लिक करें (लॉगिन/2FA/कैप्चा के लिए तुरंत रोक)।

पहला चरण 1बी — कोड में साइड-बाय-साइड डुअल-ट्रैकिंग (अभी "फैथम" को हटाएँ नहीं):
- इन दो पंक्तियों को, इस क्रम में, हर पृष्ठ के <head> के अंदर, एक बार, "Fathom Analytics" स्क्रिप्ट के बगल में डालें:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  स्क्रिप्ट रूट बदलावों सहित पेज व्यू अपने आप गिनती है। पेज व्यू गिनने के कॉल न जोड़ें।
- हर fathom.trackEvent(name) कॉल के साथ, जिसमें भुगतान की राशि न हो, window.a7s?.(name) जोड़ें।
- जब fathom.trackEvent(name, { _value }) पूरे हुए भुगतान को दर्शाता हो (Fathom राशि सेंट में रखता है), तो वास्तविक मुद्रा और ऑर्डर ID से window.a7s?.('revenue', { amount: _value / 100, currency, orderId }) जोड़ें। इनमें से कुछ न मिले तो मुझे बताएँ, अनुमान न लगाएँ।
- A7s को fathom.trackPageview() छोड़ दें क्योंकि यह पहले से ही SPA रूट परिवर्तनों की गणना कर रहा है।
- A7s को ईमेल पते, नाम या अन्य व्यक्तिगत डेटा न भेजें।
- अंत में, हर मैप किए गए इवेंट और हर ऐसे इवेंट की सूची दें जिसे मैप नहीं कर सके।

चरण 2, केवल मेरे कहने पर: Fathom स्क्रिप्ट, fathom-client आयात, हर fathom.*() कॉल और संबंधित एनवायरनमेंट वेरिएबल हटाएँ।
```
