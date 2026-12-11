---
title: ย้ายจากเครื่องมืออื่น
description: แพลนการทำงานที่สามารถใช้ได้ทั้งสำหรับมนุษย์และระบบอัตโนมัติ เพื่อนำเข้าข้อมูลในอดีตจาก GA4, Plausible, Umami, Fathom, Simple Analytics หรือ Matomo และย้ายโค้ดของคุณไปยัง A7s ได้อย่างราบรื่น
---

การเปลี่ยนไปใช้ A7s ได้รับการออกแบบมาเพื่อให้ **ไม่ว่าจะเป็นคุณ หรือผู้ที่รับผิดชอบในการเขียนโค้ด** (Claude Code, Codex, Cursor, OpenClaw) สามารถดำเนินการย้ายข้อมูลแบบครบวงจร โดยไม่สูญเสียข้อมูลใดๆ เลย คู่มือต่อไปนี้เป็นไปตาม **ขั้นตอนการรักษาความปลอดภัยแบบสองขั้นตอน**:

1. **ขั้นตอนที่ 1 — นำเข้าประวัติ + การติดตามแบบคู่ขนาน** นำเข้าข้อมูลการจราจรในอดีตไปยัง A7s เป็นอันดับแรก (พร้อมการป้องกันวันที่การเปลี่ยนแปลงอัตโนมัติ เพื่อให้แน่ใจว่าข้อมูลการจราจรแบบเรียลไทม์จะไม่ถูกนับซ้ำ) จากนั้นเพิ่มส่วนข้อมูล A7s `< 2 KB` ข้างๆ เครื่องมือปัจจุบันของคุณ และสะท้อนเหตุการณ์แบบโต้ตอบไปยังทั้งสองเครื่อง ไม่มีการลบข้อมูลใดๆ ในขณะนี้
2. **ขั้นตอนที่ 2 — ตรวจสอบและเปลี่ยนระบบ** เปรียบเทียบตัวเลขเป็นเวลา 24–72 ชั่วโมง (ในแดชบอร์ด หรือโดยอัตโนมัติผ่าน A7s MCP / HTTP API) จากนั้นจึงลบส่วนประกอบการวิเคราะห์เก่าออกเฉพาะเมื่อได้รับอนุมัติอย่างชัดเจน

## การนำเข้าข้อมูลทางประวัติศาสตร์ด้วยการคลิกเดียว (เครื่องมือที่รองรับ)

A7s จะเก็บประวัติการรวบรวมข้อมูลรายวัน **ตลอดไป** สำหรับทุกแผน และสามารถนำเข้าข้อมูลประวัติจากเครื่องมือวิเคราะห์ที่สำคัญทั้งหมด ผ่าน **การตั้งค่าเว็บไซต์**:

| เครื่องมือปัจจุบัน | วิธีการนำเข้าใน A7s | อะไรที่นำเข้าโดยอัตโนมัติ |
| --- | --- | --- |
| **Google Analytics 4 (GA4)** | **เชื่อมต่อด้วยการคลิกเดียวกับ Google OAuth** (`Site Settings → #ga4-import`) *หรือ* **อัปโหลดไฟล์ CSV ของ GA4** (`#import-history`) | รวมถึงข้อมูลรายวันสูงสุด 2 ปี, หน้า, แหล่ง, ช่องทาง, ประเทศ, อุปกรณ์, โปรแกรม, ระบบปฏิบัติการ และเหตุการณ์ต่างๆ โดยฟังก์ชันอัปโหลดไฟล์ CSV จะทำการลบข้อมูลนำหน้า `#` ความคิดเห็น, การวิเคราะห์ `YYYYMMDD` วันที่, และเชื่อมโยงชื่อประเทศกับมาตรฐาน ISO-2 |
| **Plausible (Cloud หรือ CE)** | **ลากไฟล์ `.zip` ทั้งชุดมาวางเพื่ออัปโหลด** (`#import-history`) | A7s แตกไฟล์และนำเข้าตารางหลักทั้ง 8 ตาราง (`visitors`, `pages`, `sources`, `locations`, `devices`, `browsers`, `operating_systems`, `custom_events`) ในคลิกเดียว และข้ามไฟล์เสริมให้อัตโนมัติ |
| **Umami (Cloud หรือโฮสต์เอง)** | **ลาก CSV เหตุการณ์ดิบหรือ CSV สรุปรายวันมาวางเพื่ออัปโหลด** (`#import-history`) | CSV ดิบ `website_event` (`created_at`, `session_id`, `url_path`, `referrer_domain`, `country`, `device`, `browser`, `os`, `event_type`, `event_name`) จะถูกสรุปและแยกเป็น **ตารางรายวันสูงสุด 8 ตาราง** ในเบราว์เซอร์ก่อนอัปโหลด |
| **Fathom Analytics** | **อัปโหลดไฟล์ CSV** (`#import-history`) | ตรวจจับอัตโนมัติ `uniques` / `pathname` / `referrer_hostname`, ลบโดเมนและสตริงคำถาม เพื่อทำความสะอาดเส้นทาง |
| **Simple Analytics** | **อัปโหลดไฟล์ CSV** (`#import-history`) | ตรวจจับอัตโนมัติ `path`, `referrer`, `country_code`, `device_type`, `browser_name`, `os_name`, `pageviews`, `visitors` |
| **Matomo (Piwik)** | **อัปโหลดไฟล์ CSV** (`#import-history`) | รองรับทั้ง `,` และตัวคั่นแบบยุโรป `;` รวมถึง `nb_uniq_visitors`, `nb_visits`, `nb_pageviews` และชื่อประเทศ |
| **Cloudflare / เครื่องมืออื่นๆ** | **อัปโหลดไฟล์ CSV** (`#import-history`) | ไฟล์ CSV ที่มีคอลัมน์วันที่ (เช่น `YYYY-MM-DD`, วันที่ในรูปแบบ ISO, `YYYYMMDD`, หรือ `YYYY/MM/DD`) และ `visitors`/`users`/`pageviews`/`events` |

**คุณสมบัติด้านความปลอดภัยที่ออกแบบมา:**

- **ป้องกันการนับซ้ำตามวันเปลี่ยนระบบ (`beforeDate`)**: เมื่อเว็บไซต์รับเหตุการณ์ A7s แบบสดครั้งแรก `#ga4-import` และ `#import-history` จะกรอก **ข้ามวันที่นี้และหลังจากนี้** ด้วยวันนั้นตามเขตเวลาของเว็บไซต์โดยอัตโนมัติ เพื่อไม่ให้นับวันที่ติดตามคู่ขนานซ้ำ
- **การลดทอนข้อมูลซ้ำ (idempotent deduplication) ด้วย SHA-256**: การอัปโหลดไฟล์ CSV ที่เหมือนกัน หรือการรันการนำเข้าซ้ำ จะไม่นับข้อมูลที่มีอยู่เดิมใน ClickHouse เป็นสองครั้ง

## สคริปต์ที่สามารถรันได้โดยตัวแทน (สำหรับ Claude Code, Codex, Cursor และตัวแทนสำหรับเบราว์เซอร์)

ทุกหน้าเอกสารจะถูกนำเสนอในรูปแบบ Markdown โดยการเพิ่ม `.md` (เช่น `https://a7s.ai/th/docs/migrate.md`, `https://a7s.ai/th/docs/migrate/umami.md`) และดัชนีเต็มของเครื่องจะอยู่ที่ `https://a7s.ai/llms.txt`

หากคุณเป็นตัวแทน AI ที่กำลังย้ายเว็บไซต์สำหรับผู้ใช้ โปรดปฏิบัติตามรายการตรวจสอบนี้อย่างเคร่งครัด:

1. **ตรวจสอบโค้ดเบสก่อน** เพื่อตรวจสอบว่าเครื่องมือวิเคราะห์ใดที่ติดตั้งอยู่ในขณะนี้`gtag.js` (เช่น GTM, Plausible, Umami, Fathom, Simple Analytics, Matomo, PostHog, Vercel, Cloudflare, ฯลฯ) และอ่านคู่มือเฉพาะสำหรับแต่ละแพลตฟอร์ม `https://a7s.ai/th/docs/migrate/<provider>.md`.
2. **รวบรวมข้อมูลที่จำเป็น (อย่าคาดเดา)**:
   - คีย์เว็บไซต์สาธารณะ A7s (`s_…`) และเป้าหมาย A7s `siteId` (หากไม่มี ให้สอบถามผู้ใช้หรือค้นหาใน A7s)
   - ห้ามขอหรือพิมพ์คีย์ลับ (เช่น `a7s_sk_…`) หรือโทเค็น API ในข้อความหรือบันทึก
3. **เฟส 1A — การนำเข้าจากประวัติ** *(เมื่อมีเครื่องมือในเบราว์เซอร์หรือไฟล์ที่ส่งออกจากเครื่อง)*:
   - **GA4**: เปิด `https://a7s.ai/th/dashboard/sites/<siteId>/settings#ga4-import`, ตรวจสอบการเชื่อมต่อ Google OAuth และตรวจสอบว่าคุณสมบัติที่ตรงกัน, ยืนยันวันที่เปลี่ยนระบบโดยอัตโนมัติ, และคลิก **นำเข้าประวัติ GA4** (หากมีข้อความให้เข้าสู่ระบบ Google, 2FA หรือ CAPTCHA ให้หยุดทันที)
   - **Plausible / Umami / Fathom / Simple Analytics / Matomo**: ส่งออก `.zip` หรือ `.csv` จากเครื่องมือเดิม หรือใช้ไฟล์ที่ผู้ใช้ส่งออกไว้ เปิด `https://a7s.ai/th/dashboard/sites/<siteId>/settings#import-history` ตรวจสอบ **Skip dates on/after** แล้วอัปโหลดไฟล์ได้โดยตรง **ห้าม** แตก `.zip` ของ Plausible หรือแยก CSV เหตุการณ์ดิบของ Umami เอง เพราะ A7s จัดการให้อัตโนมัติ จากนั้นคลิก **Import**
4. **เฟส 1B — การติดตามแบบคู่ (side-by-side) ในโค้ด (โปรดอย่าลบเครื่องมือเดิมออกก่อน)**:
   - ติดตั้งส่วน A7s และ `<script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>` เพียงครั้งเดียวในส่วนที่กำหนด `<head>` / โครงสร้าง ไม่จำเป็นต้องเพิ่มผู้รับเหตุการณ์การแสดงผลด้วยตนเอง
   - สร้างเหตุการณ์แบบกำหนดเองที่สอดคล้องกับเหตุการณ์ภายใน `window.a7s?.(name, props)` ภายใน `try/catch` โดยใช้ตัวกรองเดียวกัน (เช่น ข้ามเหตุการณ์การแสดงผลที่ไม่ใช่เชิงรุก; และไม่ส่งข้อมูลส่วนบุคคล เช่น อีเมล ชื่อ หรือ ID ผู้ใช้)
   - ดำเนินการตรวจสอบและทดสอบโครงการ รวมถึงรายงาน: ไฟล์ที่แก้ไข, เหตุการณ์ที่จับคู่/ไม่จับคู่, และช่วงวันที่และจำนวนแถวที่นำเข้าจากข้อมูลในอดีต **จากนั้นหยุดรอการอนุมัติจากผู้ใช้**
5. **ขั้นตอน 2 — ตรวจสอบความตรงกันและลบเครื่องมือเก่า (หลังผู้ใช้ยืนยันอย่างชัดเจนเท่านั้น)**:
   - ตรวจสอบตัวเลขจริงในช่วง 24–72 ชั่วโมงผ่าน A7s [เซิร์ฟเวอร์ MCP (`https://a7s.ai/mcp`)](/th/docs/mcp) หรือ [HTTP API](/th/docs/api) แบบอ่านอย่างเดียว (`Settings → API Keys`) แล้วจึงลบสคริปต์ การเรียก แพ็กเกจ และตัวแปรสภาพแวดล้อมของเครื่องมือเดิม

## เลือกเครื่องมือที่คุณใช้งานอยู่

- [Plausible](/th/docs/migrate/plausible) *(นำเข้า `.zip` / CSV ในคลิกเดียว + รองรับ `plausible-event-name=` ในตัว)*
- [Google Analytics 4](/th/docs/migrate/google-analytics) *(การนำเข้าข้อมูลผ่าน Google OAuth ในคลิกเดียว + รองรับไฟล์ CSV ของ GA4)*
- [Umami](/th/docs/migrate/umami) *(นำเข้า CSV เหตุการณ์ดิบ `website_event` ในคลิกเดียว โดยแยกเป็น 8 ตารางให้อัตโนมัติ หรือใช้ CSV สรุป)*
- [Fathom Analytics](/th/docs/migrate/fathom) (การนำเข้าไฟล์ CSV ด้วยการคลิกเพียงครั้งเดียว)
- [Simple Analytics](/th/docs/migrate/simple-analytics) *(นำเข้า CSV ด้วยการคลิกเดียว)*
- [Matomo](/th/docs/migrate/matomo) *(นำเข้า CSV ที่ใช้ตัวคั่น `,` หรือ `;` ในคลิกเดียว)*
- [DataFast](/th/docs/migrate/datafast)
- [Vercel Web Analytics](/th/docs/migrate/vercel-analytics)
- [Cloudflare Web Analytics](/th/docs/migrate/cloudflare-web-analytics)
- [PostHog](/th/docs/migrate/posthog)
- [Microsoft Clarity](/th/docs/migrate/microsoft-clarity)
- [Baidu Tongji](/th/docs/migrate/baidu-tongji)

## ตัวเลขอาจต่างกันเล็กน้อยระหว่างติดตามคู่ขนาน

เครื่องมือวิเคราะห์สองเครื่องมักจะไม่สามารถจับคู่กับผู้เยี่ยมชมแต่ละรายได้อย่างแม่นยำ

- **มนุษย์ vs. AI**: A7s สามารถแยกผู้ใช้งานที่เป็นมนุษย์ออกจากโปรแกรม AI เช่น โปรแกรมสแกน, โปรแกรมดึงข้อมูล, ตัวแทน และบอทอื่นๆ เครื่องมืออื่นๆ จะทำการตัด AI ออกทั้งหมด หรือรวมจำนวนผู้ใช้งานที่เป็นมนุษย์กับจำนวนผู้ใช้งานจากโปรแกรม AI
- **ผู้เข้าชมไม่ซ้ำในช่วง 7–30 วัน**: เครื่องมือไม่ใช้คุกกี้ เช่น Plausible หรือ Umami รีเซ็ตแฮชผู้เข้าชมทุกวันหรือทุกเซสชัน A7s ใช้ ID สุ่มแบบ first-party เป็นค่าเริ่มต้น จึงนับผู้เข้าชมที่กลับมาข้ามวันเป็นคนเดิม ตัวเลขรายวันใกล้เคียงกัน แต่ผู้เข้าชมไม่ซ้ำใน 30 วันของ A7s มักต่ำกว่าเล็กน้อย เว้นแต่เปิด[โหมดไม่ใช้คุกกี้](/th/docs/privacy-options)
- **ความสอดคล้องของอัตราตีกลับ:** ห้ามสะท้อนเหตุการณ์ "viewport/impression" ที่เป็นแบบไม่ตอบสนองลงใน A7s หากเครื่องมือเดิมของคุณไม่บันทึกเหตุการณ์เหล่านั้น – เหตุการณ์แบบกำหนดเองที่ใช้งานได้ จะถือว่าเป็นส่วนร่วม (engagement) ใน A7s

### เครื่องมือเพิ่มเติม (ตัวเลือกและคู่มือการย้ายระบบที่ได้รับการทดสอบจริงในปี 2026)

**น้ำหนักเบา และความเป็นส่วนตัว**

- [Pirsch Analytics](/th/docs/migrate/pirsch) · [การเปรียบเทียบ](/th/vs/pirsch)
- [Swetrix](/th/docs/migrate/swetrix) · [การเปรียบเทียบ](/th/vs/swetrix)
- [Cabin Analytics](/th/docs/migrate/cabin) · [การเปรียบเทียบ](/th/vs/cabin)
- [GoatCounter](/th/docs/migrate/goatcounter) · [การเปรียบเทียบ](/th/vs/goatcounter)
- [Clicky Web Analytics](/th/docs/migrate/clicky) · [การเปรียบเทียบ](/th/vs/clicky)
- [Statcounter](/th/docs/migrate/statcounter) · [การเปรียบเทียบ](/th/vs/statcounter)
- [Ahrefs Web Analytics](/th/docs/migrate/ahrefs-web-analytics) · [การเปรียบเทียบ](/th/vs/ahrefs-web-analytics)

**การวิเคราะห์รายได้และข้อมูลสำหรับสตูดิโออิสระ**

- [Seline](/th/docs/migrate/seline) · [การเปรียบเทียบ](/th/vs/seline)
- [OpenPanel](/th/docs/migrate/openpanel) · [การเปรียบเทียบ](/th/vs/openpanel)
- [Vemetric](/th/docs/migrate/vemetric) · [การเปรียบเทียบ](/th/vs/vemetric)
- [Rybbit](/th/docs/migrate/rybbit) · [การเปรียบเทียบ](/th/vs/rybbit)

**การวิเคราะห์ผลิตภัณฑ์ ระดับองค์กร และการเล่นซ้ำเซสชัน**

- [Mixpanel](/th/docs/migrate/mixpanel) · [การเปรียบเทียบ](/th/vs/mixpanel)
- [Amplitude](/th/docs/migrate/amplitude) · [การเปรียบเทียบ](/th/vs/amplitude)
- [Hotjar (Contentsquare)](/th/docs/migrate/hotjar) · [การเปรียบเทียบ](/th/vs/hotjar)
- [Piwik PRO](/th/docs/migrate/piwik-pro) · [การเปรียบเทียบ](/th/vs/piwik-pro)

**เครื่องมือติดตามการมองเห็นใน AI และ GEO**

- [Peec AI](/th/docs/migrate/peec-ai) · [การเปรียบเทียบ](/th/vs/peec-ai)
- [Otterly.AI](/th/docs/migrate/otterly-ai) · [การเปรียบเทียบ](/th/vs/otterly-ai)
- [Profound](/th/docs/migrate/profound) · [เปรียบเทียบ](/th/vs/profound)
- [Semrush AI Visibility](/th/docs/migrate/semrush) · [การเปรียบเทียบ](/th/vs/semrush)

**จีนและเอเชีย**

- [51.la (51LA)](/th/docs/migrate/51la) · [การเปรียบเทียบ](/th/vs/51la)
