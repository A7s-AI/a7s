---
title: Baidu Tongji
description: एक ऐसा कमांड जो किसी वेबसाइट को Baidu Tongji (`hm.js`) से A7s में ले जाता है, और `_hmt.push` घटनाओं को मैप करता है।
---

Baidu Tongji `hm.baidu.com/hm.js` लोड करता है और इवेंट `window._hmt` पर भेजता है। A7s में SPA रूट ट्रैकिंग अंतर्निहित है, इसकी स्क्रिप्ट दुनिया भर में 2 KB से कम डेटा लोड करती है और यह चीनी व वैश्विक AI सहायकों (DeepSeek, Doubao, Kimi, Qwen, Yuanbao, ChatGPT, Claude, Perplexity) को पहचानता है।

| Baidu Tongji | A7s |
| --- | --- |
| `hm.baidu.com/hm.js` | A7s स्क्रिप्ट टैग |
| `_hmt.push(['_trackPageview', url])` | स्वचालित (जिसमें एस.पी.ए. मार्ग भी शामिल हैं) |
| `_hmt.push(['_trackEvent', cat, act, lbl, val])` | `a7s(act || cat, { category: cat, label: lbl, value: val })` |

क्या आपको शून्य ब्राउज़र स्टोरेज की आवश्यकता है? [गोपनीयता विकल्प](/hi/docs/privacy-options) देखें। साथ ही, [A7s बनाम Baidu Tongji की तुलना](/hi/vs/baidu-tongji) को भी देखें।

## प्रॉम्प्ट

```text
मेरा A7s साइट की कुंजी SITE_KEY है। इस प्रोजेक्ट के एनालिटिक्स को बाइडू टोंगजी से A7s में दो चरणों में ले जाएं। अब चरण 1 पूरा करें, फिर रुक जाएं।

चरण 1, दोनों को साथ चलाएँ:
- इन दो पंक्तियों को, इस क्रम में, हर पृष्ठ पर, एक बार, बाइडू टोंगजी स्क्रिप्ट के बगल में <head> में डालें:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  स्क्रिप्ट रूट बदलावों सहित पेज व्यू अपने आप गिनती है। पेज व्यू गिनने के कॉल न जोड़ें।
- हर _hmt.push(['_trackEvent', category, action, optLabel, optValue]) के साथ window.a7s?.(action || category, { category, label: optLabel, value: optValue }) जोड़ें।
- `_trackPageview` कॉल को छोड़ दें क्योंकि A7s स्वचालित रूप से SPA रूट परिवर्तनों को ट्रैक करता है।
- A7s को ईमेल पते, नाम या अन्य व्यक्तिगत डेटा न भेजें।
- अंत में, हर मैप किए गए इवेंट और हर ऐसे इवेंट की सूची दें जिसे मैप नहीं कर सके।

चरण 2, केवल तभी जब मैं पूछूँ: hm.baidu.com/hm.js स्निपेट, _hmt एरे सेटअप, प्रत्येक _hmt.push() कॉल और किसी भी बाइडू साइट आईडी एनवायरनमेंट वेरिएबल को हटा दें।
```
