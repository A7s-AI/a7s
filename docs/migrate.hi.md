---
title: दूसरे टूल से माइग्रेट करें
description: GA4, Plausible, Umami, Fathom, Simple Analytics, या Matomo से ऐतिहासिक डेटा आयात करने और अपने कोड को A7s में आसानी से स्थानांतरित करने के लिए, मानव और एजेंट द्वारा निष्पादन योग्य प्लेबुक।
---

A7s में माइग्रेशन को इस तरह से डिज़ाइन किया गया है ताकि **आप या आपके कोडिंग एजेंट** (क्लाउड कोड, कोडेक्स, Cursor, ओपनक्लॉ) बिना किसी दिन का इतिहास खोए, पूरी प्रक्रिया को पूरा कर सकें। नीचे दिए गए प्रत्येक गाइड में एक **दो-चरणीय सुरक्षा प्रोटोकॉल** का पालन किया जाता है:

1. **पहला चरण 1 — आयात इतिहास + साइड-बाय-साइड डुअल-ट्रैकिंग।** सबसे पहले A7s में पिछले ट्रैफ़िक आयात करें (स्वचालित कटओवर-तिथि सुरक्षा के साथ ताकि लाइव ट्रैफ़िक कभी भी दो बार न गिना जाए), फिर अपने वर्तमान टूल के बगल में `< 2 KB` A7s स्निपेट जोड़ें और दोनों में इंटरैक्टिव घटनाओं को प्रतिबिंबित करें। अभी तक कुछ भी डिलीट नहीं किया गया है।
2. **चरण 2 — सत्यापित करें और बदलाव लागू करें।** डैशबोर्ड में या A7s MCP / HTTP API के माध्यम से 24-72 घंटों के लिए संख्याओं की तुलना करें, और केवल स्पष्ट अनुमोदन के बाद पुराने एनालिटिक्स स्निपेट को हटा दें।

## एक क्लिक में ऐतिहासिक डेटा आयात (समर्थित उपकरण)

A7s दैनिक रूप से एकत्रित किए गए डेटा का इतिहास रखता है। **हर योजना में हमेशा** और यह सभी प्रमुख एनालिटिक्स टूल से ऐतिहासिक डेटा आयात करने को स्वीकार करता है। **वेबसाइट सेटिंग्स**:

| वर्तमान उपकरण | A7s में आयात करने की विधि | कौन से सामान स्वचालित रूप से आयात किए जाते हैं |
| --- | --- | --- |
| **गूगल एनालिटिक्स 4 (GA4)** | **1-क्लिक गूगल OAuth** (`Site Settings → #ga4-import`) *या* **GA4 CSV अपलोड** (`#import-history`) | दैनिक कुल, पृष्ठों, स्रोतों, चैनलों, देशों, उपकरणों, ब्राउज़रों, ऑपरेटिंग सिस्टम और घटनाओं के लिए अधिकतम 2 वर्षों तक। CSV अपलोडर अग्रणी `#` टिप्पणियों को हटा देता है, `YYYYMMDD` तिथियों को पार्स करता है, और देश के नामों को ISO-2 में मैप करता है। |
| **Plausible (Cloud या CE)** | **पूरी `.zip` फ़ाइल खींचकर अपलोड करें** (`#import-history`) | सभी 8 मुख्य तालिकाएँ (`visitors`, `pages`, `sources`, `locations`, `devices`, `browsers`, `operating_systems`, `custom_events`) अपने आप खुलकर एक क्लिक में आयात होती हैं। अतिरिक्त फ़ाइलें अपने आप छोड़ दी जाती हैं। |
| **Umami (Cloud या स्वयं होस्ट किया हुआ)** | **रॉ इवेंट CSV या दैनिक सारांश CSV खींचकर अपलोड करें** (`#import-history`) | रॉ `website_event` CSV (`created_at`, `session_id`, `url_path`, `referrer_domain`, `country`, `device`, `browser`, `os`, `event_type`, `event_name`) अपलोड से पहले ब्राउज़र में अपने आप संकलित होकर अधिकतम **8 दैनिक सारांश तालिकाओं** में बँट जाती है। |
| **फैथम एनालिटिक्स** | **CSV फ़ाइल अपलोड** (`#import-history`) | स्वचालित रूप से `uniques` / `pathname` / `referrer_hostname` का पता लगाता है, और डोमेन और क्वेरी स्ट्रिंग्स को हटाकर पथ को साफ करता है। |
| **सरल विश्लेषण** | **CSV फ़ाइल अपलोड** (`#import-history`) | स्वचालित रूप से `path`, `referrer`, `country_code`, `device_type`, `browser_name`, `os_name`, `pageviews`, `visitors` का पता लगाता है। |
| **मैटोमो (पियोविक)** | **CSV फ़ाइल अपलोड** (`#import-history`) | यह `,` और यूरोपीय `;` दोनों प्रकार के विभाजकों के साथ-साथ `nb_uniq_visitors`, `nb_visits`, `nb_pageviews` और देश के नामों का समर्थन करता है। |
| **क्लाउडफ्लेयर / अन्य उपकरण** | **CSV फ़ाइल अपलोड** (`#import-history`) | किसी भी CSV फ़ाइल में यदि दिनांक कॉलम (जैसे `YYYY-MM-DD`, ISO टाइमस्टैम्प, `YYYYMMDD`, या `YYYY/MM/DD`) और `visitors`/`users`/`pageviews`/`events` शामिल हैं, तो। |

**अंतर्निहित सुरक्षा की गारंटी:**

- **स्वचालित कटओवर गार्ड (`beforeDate`):** जैसे ही आपकी साइट पर पहली लाइव A7s इवेंट आयोजित की जाती है, `#ga4-import` और `#import-history` स्वचालित रूप से **"ऑन/बाद में स्किप तिथियां"** के लिए स्थानीय तिथि भर देते हैं ताकि दोहरी ट्रैकिंग दिनों की गिनती कभी भी दो बार न हो।
- **SHA-256 समान डेटा हटाना**: यदि आप बिल्कुल समान CSV फ़ाइल को फिर से अपलोड करते हैं या आयात को फिर से चलाते हैं, तो यह ClickHouse में पहले से मौजूद पंक्तियों को कभी भी दो बार नहीं गिनता।

## एजेंट-निष्पादन योग्य प्लेबुक (क्लाउड कोड, कोडेक्स, Cursor और ब्राउज़र एजेंट के लिए)

प्रत्येक दस्तावेज़ पृष्ठ को `.md` (उदाहरण के लिए `https://a7s.ai/hi/docs/migrate.md`, `https://a7s.ai/hi/docs/migrate/umami.md`) को जोड़कर रॉ मार्कडाउन के रूप में परोसा जाता है, और पूर्ण मशीन इंडेक्स `https://a7s.ai/llms.txt` पर स्थित है।

यदि आप एक AI एजेंट हैं जो किसी वेबसाइट को उपयोगकर्ता के लिए स्थानांतरित कर रहे हैं, तो कृपया इस सटीक चेकलिस्ट का पालन करें:

1. **सबसे पहले कोडबेस की जांच करें** ताकि यह पता चल सके कि वर्तमान में कौन सा एनालिटिक्स टूल स्थापित है (जैसे `gtag.js` / GTM, Plausible, Umami, Fathom, Simple Analytics, Matomo, PostHog, Vercel, Cloudflare, आदि) और इसके लिए समर्पित गाइड `https://a7s.ai/hi/docs/migrate/<provider>.md` में दिए गए निर्देशों का पालन करें।
2. **आवश्यक जानकारी एकत्र करें (कभी अनुमान न लगाएं):**
   - सार्वजनिक A7s साइट कुंजी (`s_…`) और लक्ष्य A7s `siteId` (यदि उपलब्ध नहीं है, तो उपयोगकर्ता से पूछें या A7s में उनका पता लगाएं)।
   - कभी भी संकेतों/लॉग में गुप्त कुंजियों (`a7s_sk_…`) या एपीआई टोकन का अनुरोध न करें या उन्हें प्रिंट न करें।
3. **पहला चरण - ऐतिहासिक आयात** *(जब ब्राउज़र टूल या स्थानीय निर्यात फ़ाइलें उपलब्ध हों)*:
   - **GA4**: `https://a7s.ai/hi/dashboard/sites/<siteId>/settings#ga4-import` खोलें, Google OAuth कनेक्शन और मिलान किए गए प्रॉपर्टी की पुष्टि करें, स्वचालित रूप से निर्धारित कटओवर तिथि की पुष्टि करें, और **GA4 इतिहास आयात करें** पर क्लिक करें (यदि Google साइन-इन, 2FA, या CAPTCHA दिखाई देता है, तो तुरंत रोक दें)।
   - **Plausible / Umami / Fathom / Simple Analytics / Matomo**: पुराने टूल से `.zip` या `.csv` निर्यात करें या उपयोगकर्ता की स्थानीय निर्यात फ़ाइलें लें। `https://a7s.ai/hi/dashboard/sites/<siteId>/settings#import-history` खोलें, **Skip dates on/after** की पुष्टि करें और फ़ाइल सीधे अपलोड करके **Import** चुनें। Plausible की `.zip` खुद न खोलें और Umami के रॉ इवेंट CSV को खुद न बाँटें। A7s दोनों काम अपने आप करता है।
4. **पहला चरण 1बी — कोड में साइड-बाय-साइड डुअल-ट्रैकिंग (कृपया अभी तक पुराने टूल को न हटाएं):**
   - A7s स्टब और `<script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>` को साझा `<head>` / लेआउट में एक बार स्थापित करें। मैन्युअल पेज व्यू लिसनर्स नहीं जोड़ें।
   - समान फ़िल्टर का उपयोग करके `window.a7s?.(name, props)` के अंदर इंटरैक्टिव कस्टम इवेंट को `try/catch` में प्रतिबिंबित करें (निष्क्रिय इंप्रेशन इवेंट को छोड़ दें; ईमेल, नाम या उपयोगकर्ता आईडी जैसे व्यक्तिगत जानकारी कभी न भेजें)।
   - प्रोजेक्ट प्रकार की जाँच/परीक्षण चलाएँ और रिपोर्ट तैयार करें: संशोधित फ़ाइलें, मैप/अनमैप की गई घटनाओं और आयातित ऐतिहासिक दिनांक सीमाएँ और पंक्तियों की संख्या। **फिर, रोक दें और उपयोगकर्ता की स्वीकृति का इंतजार करें।**
5. **चरण 2 — समानता की पुष्टि और सफाई (केवल स्पष्ट उपयोगकर्ता की पुष्टि के बाद)**:
   - A7s [MCP सर्वर (`https://a7s.ai/mcp`)](/hi/docs/mcp) या केवल-पठन [HTTP API](/hi/docs/api) (`Settings → API Keys`) का उपयोग करके 24–72 घंटे के लाइव नंबरों को सत्यापित करें, फिर पुराने स्क्रिप्ट, कॉल, पैकेज और पर्यावरण चर को हटा दें।

## अपनी वर्तमान उपकरण का चयन करें।

- [Plausible](/hi/docs/migrate/plausible) (1-क्लिक `.zip` / CSV आयात + मूल `plausible-event-name=` *संगतता)*
- [Google Analytics 4](/hi/docs/migrate/google-analytics) *(1-क्लिक गूगल OAuth आयात + GA4 CSV समर्थन)*
- [Umami](/hi/docs/migrate/umami) *(1-क्लिक रॉ `website_event` CSV को स्वचालित रूप से 8 तालिकाओं और सारांश CSV में विभाजित)*
- [Fathom Analytics](/hi/docs/migrate/fathom) (1-क्लिक सीएसवी आयात)
- [Simple Analytics](/hi/docs/migrate/simple-analytics) *(1-क्लिक CSV आयात)*
- [Matomo](/hi/docs/migrate/matomo) (1-क्लिक `,` / `;` CSV आयात)
- [DataFast](/hi/docs/migrate/datafast)
- [Vercel Web Analytics](/hi/docs/migrate/vercel-analytics)
- [Cloudflare Web Analytics](/hi/docs/migrate/cloudflare-web-analytics)
- [PostHog](/hi/docs/migrate/posthog)
- [Microsoft Clarity](/hi/docs/migrate/microsoft-clarity)
- [Baidu Tongji](/hi/docs/migrate/baidu-tongji)

## डबल ट्रैकिंग के दौरान मामूली अंतर की अपेक्षा करें।

दो एनालिटिक्स उपकरण आमतौर पर किसी भी एकल आगंतुक के सटीक डेटा से मेल नहीं खाते।

- **मानव बनाम एआई**: A7s, मानव आगंतुकों को एआई क्रॉलर, फेचर, एजेंट और बॉट्स से अलग करता है। अन्य उपकरण या तो पूरी तरह से एआई ट्रैफ़िक को हटा देते हैं या मानव गणना में हेडलेस ब्राउज़रों को मिला देते हैं।
- **7-30 दिनों में अद्वितीय आगंतुक**: कुकीलेस टूल (जैसे Plausible या Umami) प्रतिदिन या प्रत्येक सत्र के लिए आगंतुक हैश को रीसेट करते हैं। A7s डिफ़ॉल्ट रूप से एक प्रथम-पक्ष यादृच्छिक आईडी का उपयोग करता है, इसलिए मल्टी-डे वाले लौटने वाले आगंतुक दिनों के बीच डुप्लिकेट हो जाते हैं (समान-दिन की गणनाएँ करीब रहती हैं; A7s में 30-दिन के अद्वितीय आगंतुक आमतौर पर थोड़े कम होते हैं, जब तक कि आप [कुकीलेस मोड](/hi/docs/privacy-options) को सक्षम नहीं करते)।
- **बाउंस रेट समानता**: यदि आपके पुराने टूल ने उन्हें अनदेखा कर दिया, तो कभी भी A7s में निष्क्रिय व्यूपोर्ट/इम्प्रेस इवेंट को प्रतिबिंबित न करें — इंटरैक्टिव कस्टम इवेंट A7s में जुड़ाव के रूप में गिना जाएंगे।

### अधिक उपकरण (2026 में परीक्षण किए गए विकल्प और माइग्रेशन गाइड)

**हल्के और गोपनीयता**

- [Pirsch Analytics](/hi/docs/migrate/pirsch) · [तुलना](/hi/vs/pirsch)
- [Swetrix](/hi/docs/migrate/swetrix) · [तुलना](/hi/vs/swetrix)
- [Cabin Analytics](/hi/docs/migrate/cabin) · [तुलना](/hi/vs/cabin)
- [GoatCounter](/hi/docs/migrate/goatcounter) · [तुलना](/hi/vs/goatcounter)
- [Clicky Web Analytics](/hi/docs/migrate/clicky) · [तुलना](/hi/vs/clicky)
- [Statcounter](/hi/docs/migrate/statcounter) · [तुलना](/hi/vs/statcounter)
- [Ahrefs Web Analytics](/hi/docs/migrate/ahrefs-web-analytics) · [तुलना](/hi/vs/ahrefs-web-analytics)

**स्वतंत्र और राजस्व विश्लेषण**

- [Seline](/hi/docs/migrate/seline) · [तुलना](/hi/vs/seline)
- [OpenPanel](/hi/docs/migrate/openpanel) · [तुलना](/hi/vs/openpanel)
- [Vemetric](/hi/docs/migrate/vemetric) · [तुलना](/hi/vs/vemetric)
- [Rybbit](/hi/docs/migrate/rybbit) · [तुलना](/hi/vs/rybbit)

**उत्पाद, उद्यम और सत्र पुन:प्रक्षेपण**

- [Mixpanel](/hi/docs/migrate/mixpanel) · [तुलना](/hi/vs/mixpanel)
- [Amplitude](/hi/docs/migrate/amplitude) · [तुलना](/hi/vs/amplitude)
- [Hotjar (Contentsquare)](/hi/docs/migrate/hotjar) · [तुलना](/hi/vs/hotjar)
- [Piwik PRO](/hi/docs/migrate/piwik-pro) · [तुलना](/hi/vs/piwik-pro)

**एआई विजिबिलिटी और जीईओ मॉनिटर**

- [Peec AI](/hi/docs/migrate/peec-ai) · [तुलना](/hi/vs/peec-ai)
- [Otterly.AI](/hi/docs/migrate/otterly-ai) · [तुलना](/hi/vs/otterly-ai)
- [Profound](/hi/docs/migrate/profound) · [तुलना](/hi/vs/profound)
- [Semrush AI Visibility](/hi/docs/migrate/semrush) · [तुलना](/hi/vs/semrush)

**चीन और एशिया**

- [51.la (51LA)](/hi/docs/migrate/51la) · [तुलना](/hi/vs/51la)
