---
title: DataFast
description: एक ऐसा कमांड जो किसी वेबसाइट को DataFast से A7s में स्थानांतरित करता है, जबकि लक्ष्य-आधारित घटनाओं और सर्वर-साइड राजस्व के जुड़ाव को बनाए रखता है।
---

डेटाफास्ट `script.js` को `datafa.st` से लोड करता है, `window.datafast(name, params)` या `data-fast-goal` विशेषताओं के माध्यम से लक्ष्यों को ट्रैक करता है, और `datafast_visitor_id` कुकी के माध्यम से भुगतान को लिंक करता है।

| DataFast | A7s |
| --- | --- |
| डेटाफास्ट स्क्रिप्ट टैग | A7s स्क्रिप्ट टैग |
| `window.datafast('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| `data-fast-goal="signup"` | `data-a7s-event="signup"` |
| `datafast_visitor_id` चेकआउट मेटाडेटा | `a7s('visitor')` + `POST /api/collect` राजस्व |

क्या आपको ब्राउज़र में शून्य स्टोरेज की आवश्यकता है? [गोपनीयता विकल्प](/hi/docs/privacy-options) देखें। साथ ही, [A7s बनाम DataFast की तुलना](/hi/vs/datafast) का पूरा विवरण भी देखें।

## प्रॉम्प्ट

```text
मेरा A7s साइट की कुंजी SITE_KEY है। इस प्रोजेक्ट के एनालिटिक्स को दो चरणों में डेटाफास्ट से A7s में ले जाएं। अब चरण 1 पूरा करें, फिर रुक जाएं।

चरण 1, दोनों को साथ चलाएँ:
- इन दो पंक्तियों को, इस क्रम में, हर पृष्ठ पर, एक बार, डेटाफास्ट स्क्रिप्ट के बगल में <head> में डालें:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  स्क्रिप्ट रूट बदलावों सहित पेज व्यू अपने आप गिनती है। पेज व्यू गिनने के कॉल न जोड़ें।
- हर window.datafast?.(name, params) कॉल के साथ window.a7s?.(name, params) जोड़ें। DataFast कॉल बनाए रखें।
- HTML तत्वों में जो `data-fast-goal="name"` का उपयोग करते हैं, उसमें `data-a7s-event="name"` भी जोड़ें।
- जहां चेकआउट मेटाडेटा `datafast_visitor_id` जोड़ता है, वहीं `window.a7s?.('visitor')` भी पास करें ताकि भुगतान वेबहुक पर्यावरण से `A7S_SECRET_KEY` का उपयोग करके राजस्व (राशि, मुद्रा, ऑर्डर आईडी) को `https://a7s.ai/api/collect` तक भेज सके।
- A7s को ईमेल पते, नाम या अन्य व्यक्तिगत डेटा न भेजें।
- अंत में, हर मैप किए गए इवेंट और हर ऐसे इवेंट की सूची दें जिसे मैप नहीं कर सके।

चरण 2, केवल मेरे कहने पर: DataFast स्क्रिप्ट टैग, हर window.datafast() कॉल, data-fast-goal-* एट्रिब्यूट और datafast_visitor_id मेटाडेटा हटाएँ।
```
