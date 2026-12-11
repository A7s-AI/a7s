---
title: Pirsch Analytics
description: คู่มือสองขั้นตอนสำหรับย้ายจาก Pirsch Analytics มาใช้ A7s โดยไม่สูญเสียข้อมูล พร้อมติดตามบอต AI และระบุแหล่งที่มาของรายได้ ทำตามได้ทั้งด้วยตนเองหรือให้เอเจนต์ AI ดำเนินการ
---

## 1. นำเข้าข้อมูลย้อนหลังจาก Pirsch Analytics

ส่งออก CSV รายวันจาก Pirsch ผ่าน **Settings → Export** หรือ API แล้วอัปโหลดที่ **Site Settings → Import history** (`/dashboard/sites/<siteId>/settings#import-history`) A7s จะตรวจพบวันที่ ผู้เข้าชม การดูหน้า เส้นทาง และแหล่งอ้างอิงให้อัตโนมัติ พร้อมป้องกันข้อมูลซ้ำในวันเปลี่ยนระบบด้วย `Skip dates on/after` และตรวจไฟล์ซ้ำด้วย SHA-256

## 2. เปรียบเทียบฟีเจอร์ของ Pirsch Analytics กับ A7s

พิร์ช เตรียมพร้อม `pa.js` จาก `api.pirsch.io` (`3.37 KB` (วัดค่า gzip) และติดตามเหตุการณ์เฉพาะ `pirsch(name, { meta })` หรือ `data-pirsch-event` คุณสมบัติ

| Pirsch Analytics | A7s |
| --- | --- |
| บทละครของ Pirsch`api.pirsch.io/pa.js`, `data-code`) | สคริปต์สำหรับ A7s`https://a7s.ai/js/a7s.js`, `data-site`) |
| `pirsch('Signup', { meta: { plan: 'pro' } })` | `a7s('Signup', { plan: 'pro' })` |
| `data-pirsch-event="CTA"` | `data-a7s-event="CTA"` |
| การทำงานของ middleware `pirsch-sdk` ในส่วนของเซิร์ฟเวอร์ | ส่วนเสริม API ด้านเซิร์ฟเวอร์สำหรับ A7s (`/docs/server-side`) + แท็กส่วนหน้า 1.95 KB |

ต้องการพื้นที่เก็บข้อมูลในเบราว์เซอร์เป็นศูนย์หรือไม่? โปรดดู [ตัวเลือกความเป็นส่วนตัว](/th/docs/privacy-options) นอกจากนี้ โปรดดูการเปรียบเทียบ [A7s vs Pirsch Analytics ที่ได้รับการทดสอบจริง](/th/vs/pirsch)

## 3. คำสั่งสำหรับให้เอเจนต์ AI ย้ายระบบ

```text
คีย์เว็บไซต์ A7s ของฉันคือ SITE_KEY และ URL สำหรับนำเข้าประวัติ A7s คือ https://a7s.ai/th/dashboard/sites/SITE_ID/settings#import-history
เอกสารอ้างอิง (Markdown): https://a7s.ai/th/docs/migrate/pirsch.md
ย้ายระบบวิเคราะห์ของโครงการนี้จาก Pirsch Analytics ไปยัง A7s เป็นสองขั้นตอน ให้ทำขั้นตอนที่ 1 และตรวจสอบผลก่อน แล้วหยุดโดยยังไม่ต้องลบ Pirsch Analytics

ขั้นตอนที่ 1 — ติดตั้งควบคู่และส่งเหตุการณ์ให้ทั้งสองระบบ ยังห้ามลบ Pirsch Analytics:
- เพิ่มสองบรรทัดต่อไปนี้ตามลำดับใน <head> ของทุกหน้า หน้าละหนึ่งครั้ง:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  สคริปต์นับการดูหน้าและการเปลี่ยนเส้นทางใน SPA ให้อัตโนมัติ ไม่ต้องเพิ่มคำสั่งนับการดูหน้าเอง
- สะท้อนทุกอย่าง `pirsch(name, { meta })` ขอร้อง `window.a7s?.(name, meta)` ภายในบล็อก try/catch (ข้ามช่วงเวลา/เสียงที่ไม่เกี่ยวข้อง ยกเว้นในกรณีที่มีความหมาย)
- นอกจากคุณสมบัติ `data-pirsch-event` ของ DOM แล้ว ให้เพิ่ม `data-a7s-event` ที่มีชื่อเหตุการณ์เดียวกัน
- ในขั้นตอนที่ 1 ให้ปล่อยให้การเรียกใช้ SDK ของ Pirsch ในส่วนของเซิร์ฟเวอร์ไว้ดังเดิม และระบุเส้นทางทั้งหมดที่ใช้เฉพาะในเซิร์ฟเวอร์
- ห้ามส่งอีเมล ชื่อ หรือข้อมูลส่วนบุคคลอื่นไปยัง A7s
- ตรวจสอบชนิดข้อมูลและรันชุดทดสอบของโครงการ ระบุไฟล์ที่แก้ไขและเหตุการณ์ทุกรายการที่จับคู่หรือข้ามไป

ขั้นตอนที่ 2: เฉพาะเมื่อฉันยืนยันอย่างชัดเจนหลังจากตรวจสอบความถูกต้อง: ลบการนำเข้า `api.pirsch.io/pa.js`, `pirsch-sdk`, การเรียกใช้ทั้งหมด `pirsch()`, คุณสมบัติ `data-pirsch-*` และตัวแปรสภาพแวดล้อมของ Pirsch
```
