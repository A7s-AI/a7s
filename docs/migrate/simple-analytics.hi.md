---
title: Simple Analytics
description: एक ऐसा निर्देश जो किसी वेबसाइट को सिंपल एनालिटिक्स से A7s में ले जाने के लिए, जिसमें `sa_event` और ऑटो-इवेंट शामिल हों, के लिए है।
---

## 1. Simple Analytics के ऐतिहासिक CSV डेटा को आयात करें

सिंपल एनालिटिक्स से दैनिक CSV फ़ाइलों का निर्यात करें और उन्हें सीधे **साइट सेटिंग्स → आयात इतिहास** के अंतर्गत अपलोड करें `/dashboard/sites/<siteId>/settings#import-history`। A7s स्वचालित रूप से `path`, `referrer`, `country_code`, `device_type`, `browser_name`, `os_name`, `visitors` और `pageviews` का पता लगाता है, स्वचालित कटओवर-तिथि सुरक्षा लागू करता है `Skip dates on/after`, और SHA-256 के माध्यम से दोहराए गए अपलोड को हटा देता है।

## 2. A7s में Simple Analytics की सुविधाओं के समकक्ष

सिंपल एनालिटिक्स `latest.js` (और वैकल्पिक रूप से `auto-events.js`) लोड करता है और `window.sa_event(name, metadata)` के माध्यम से कस्टम इवेंट भेजता है।

| Simple Analytics | A7s |
| --- | --- |
| `latest.js` स्क्रिप्ट टैग | A7s स्क्रिप्ट टैग |
| `auto-events.js` (बाहर जाने / डाउनलोड) | `data-outbound-links data-file-downloads` |
| `sa_event('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| `data-sa-link-event="name"` | `data-a7s-event="name"` |

क्या आपको ब्राउज़र में शून्य स्टोरेज की आवश्यकता है? [गोपनीयता विकल्प](/hi/docs/privacy-options) देखें। साथ ही, [A7s बनाम सिंपल एनालिटिक्स की तुलना](/hi/vs/simple-analytics) को भी देखें।

## 3. माइग्रेशन के लिए AI एजेंट को देने वाला निर्देश

```text
मेरी A7s साइट की कुंजी SITE_KEY है। A7s में पुराना डेटा आयात करने का URL https://a7s.ai/hi/dashboard/sites/SITE_ID/settings#import-history है।
संदर्भ दस्तावेज़ (Markdown): https://a7s.ai/hi/docs/migrate/simple-analytics.md
इस प्रोजेक्ट के एनालिटिक्स को दो चरणों में Simple Analytics से A7s पर ले जाएँ। अभी चरण 1 पूरा करें, जाँच चलाएँ और Simple Analytics हटाने से पहले रुक जाएँ।

पहला चरण: ऐतिहासिक CSV आयात (यदि ब्राउज़र टूल या स्थानीय सिंपल एनालिटिक्स CSV निर्यात उपलब्ध हैं):
- निर्यात किए गए सिंपल एनालिटिक्स CSV फ़ाइलों को https://a7s.ai/hi/dashboard/sites/SITE_ID/settings#import-history पर अपलोड करें, "ऑन/बाद की तारीखों को छोड़ें" विकल्प को ऑटो-फिल करके पुष्टि करें, और इम्पोर्ट पर क्लिक करें (लॉगिन/2FA/कैप्चए के लिए तुरंत रोक दें)।

पहला चरण 1बी — कोड में साइड-बाय-साइड डुअल-ट्रैकिंग (अभी "सिंपल एनालिटिक्स" को हटाएँ नहीं):
- इन दो पंक्तियों को, इस क्रम में, हर पृष्ठ पर, एक बार, "Simple Analytics" स्क्रिप्ट के बगल में, <head> में डालें:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-outbound-links data-file-downloads src="https://a7s.ai/js/a7s.js"></script>
  यह स्क्रिप्ट स्वयं ही पृष्ठों के दृश्यों की गणना करती है, जिसमें रूट परिवर्तनों को भी शामिल किया गया है। कोई भी पृष्ठ दृश्यों की गणना करने वाले कॉल न जोड़ें।
- हर खिड़की के बगल में, `sa_event?.(name, metadata)` कॉल के साथ, window.a7s?.(name, metadata) जोड़ें।
- उन लिंक/बटन में जो `data-sa-link-event="name"` को सपोर्ट करते हैं, `data-a7s-event="name"` को भी जोड़ें।
- A7s को ईमेल पते, नाम या अन्य व्यक्तिगत डेटा भेजने से बचें।
- अंत में, उन सभी घटनाओं की सूची बनाएं जिन्हें आपने चिह्नित किया है, और उन सभी घटनाओं की भी सूची बनाएं जिन्हें आपने चिह्नित नहीं किया।

चरण 2, केवल तभी जब मैं पूछूँ: नवीनतम Simple Analytics .js / auto-events.js स्क्रिप्ट, प्रत्येक sa_event() कॉल पर, data-sa-* विशेषताओं और noscript पिक्सेल टैग को हटा दें।
```
