---
title: Matomo
description: एक ऐसा कमांड जो किसी वेबसाइट को Matomo से A7s में ले जाता है, साथ ही `_paq.push` घटनाओं और ई-कॉमर्स ऑर्डर को मैप करता है।
---

## 1. ऐतिहासिक Matomo CSV डेटा आयात करें

मैटोमो से दैनिक CSV रिपोर्ट निर्यात करें और उन्हें सीधे अपलोड करें। **साइट सेटिंग्स → इतिहास आयात करें** (`/dashboard/sites/<siteId>/settings#import-history`). A7s दोनों को मूल रूप से पार्स करता है `,` और यूरोपीय `;` डेलिमिटर, मैटामो हेडर को पहचान करता है`nb_uniq_visitors`, `nb_visits`, `nb_pageviews`, देशों के नाम), स्वचालित कटओवर-तिथि सुरक्षा लागू करता है`Skip dates on/after`), और SHA-256 के माध्यम से डुप्लिकेट अपलोडों को हटा देता है।

## 2. A7s में Matomo की सुविधाओं के समकक्ष

Matomo पेज व्यू, लिंक ट्रैकिंग, कस्टम इवेंट (`trackEvent`) और ऑर्डर (`trackEcommerceOrder`) के कॉल `window._paq.push([...])` से कतार में रखता है।

| Matomo | A7s |
| --- | --- |
| `matomo.js` / `piwik.js` | A7s स्क्रिप्ट टैग |
| `_paq.push(['trackPageView'])` | स्वचालित (जिसमें एस.पी.ए. मार्ग भी शामिल हैं) |
| `_paq.push(['enableLinkTracking'])` | `data-outbound-links data-file-downloads` |
| `_paq.push(['trackEvent', cat, act, name, val])` | `a7s(act || cat, { category: cat, name, value: val })` |
| `_paq.push(['trackEcommerceOrder', id, total])` | `a7s('revenue', { amount: total, currency, orderId: id })` |

क्या आपको शून्य ब्राउज़र स्टोरेज की आवश्यकता है? [गोपनीयता विकल्प](/hi/docs/privacy-options) देखें। साथ ही, [A7s बनाम Matomo की तुलना](/hi/vs/matomo) का पूरा विवरण भी देखें।

## 3. एजेंट द्वारा चलाने योग्य माइग्रेशन प्रॉम्प्ट

```text
मेरी A7s साइट कुंजी SITE_KEY है और मेरा A7s इतिहास आयात URL https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history है।
संदर्भ दस्तावेज़ (Markdown): https://a7s.ai/hi/docs/migrate/matomo.md
इस प्रोजेक्ट के एनालिटिक्स को दो चरणों में Matomo से A7s पर ले जाएँ। अभी चरण 1 पूरा करें, जाँच चलाएँ और Matomo हटाने से पहले रुक जाएँ।

चरण 1A — पुराना CSV डेटा आयात करें (यदि ब्राउज़र टूल या स्थानीय Matomo CSV निर्यात उपलब्ध हों):
- निर्यात किए गए Matomo CSV फ़ाइलों को https://a7s.ai/hi/dashboard/sites/SITE_ID/settings#import-history पर अपलोड करें (जहां अल्पविराम या सेमीकोलन से अलग किया गया हो), "ऑन/बाद की तारीखों को छोड़ें" विकल्प को स्वचालित रूप से भरने की पुष्टि करें, और "आयात" पर क्लिक करें (लॉगिन/2FA/कैप्चा के लिए तुरंत रोक दें)।

पहला चरण 1बी — कोड में साइड-बाय-साइड डुअल-ट्रैकिंग (अभी Matomo को हटाएँ नहीं):
- इन दो पंक्तियों को, इस क्रम में, हर पृष्ठ पर, एक बार, Matomo स्क्रिप्ट के बगल में <head> में डालें:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-outbound-links data-file-downloads src="https://a7s.ai/js/a7s.js"></script>
  स्क्रिप्ट रूट बदलावों सहित पेज व्यू अपने आप गिनती है। पेज व्यू गिनने के कॉल न जोड़ें।
- प्रत्येक _paq.push(['trackEvent', category, action, name, value]) के बगल में window.a7s?.(action || category, { category, name, value }) जोड़ें। trackPageView को छोड़ दें।
- इसके बगल में _paq.push(['trackEcommerceOrder', orderId, grandTotal, ...]), जोड़ें window.a7s?.('revenue', { amount: grandTotal, currency, orderId }) परियोजना के वास्तविक तीन-अक्षर वाले मुद्रा कोड का उपयोग करना।
- A7s को ईमेल पते, नाम या अन्य व्यक्तिगत डेटा न भेजें।
- अंत में, हर मैप किए गए इवेंट और हर ऐसे इवेंट की सूची दें जिसे मैप नहीं कर सके।

चरण 2, केवल तभी जब मैं पूछूँ: Matomo/Piwik स्क्रिप्ट, _paq इनिशियलाइज़ेशन, प्रत्येक _paq.push() कॉल और किसी भी Matomo पर्यावरण चर को हटा दें।
```
