---
title: Pirsch Analytics
description: คู่มือสองขั้นตอนสำหรับย้ายจาก Pirsch Analytics มาใช้ A7s โดยไม่สูญเสียข้อมูล พร้อมติดตามบอต AI และระบุแหล่งที่มาของรายได้ ทำตามได้ทั้งด้วยตนเองหรือให้เอเจนต์ AI ดำเนินการ
---

## 1. นำเข้าข้อมูลย้อนหลังจาก Pirsch Analytics

ส่งออก CSV รายวันจาก Pirsch ผ่าน **Settings → Export** หรือ API แล้วอัปโหลดที่ **Site Settings → Import history** (`/dashboard/sites/<siteId>/settings#import-history`) A7s จะตรวจพบวันที่ ผู้เข้าชม การดูหน้า เส้นทาง และแหล่งอ้างอิงให้อัตโนมัติ พร้อมป้องกันข้อมูลซ้ำในวันเปลี่ยนระบบด้วย `Skip dates on/after` และตรวจไฟล์ซ้ำด้วย SHA-256

## 2. เปรียบเทียบฟีเจอร์ของ Pirsch Analytics กับ A7s

Pirsch โหลด `pa.js` จาก `api.pirsch.io` (วัดได้ `3.37 KB` gzip) และติดตามเหตุการณ์ผ่าน `pirsch(name, { meta })` หรือแอตทริบิวต์ `data-pirsch-event`

| Pirsch Analytics | A7s |
| --- | --- |
| สคริปต์ Pirsch (`api.pirsch.io/pa.js`, `data-code`) | สคริปต์ A7s (`https://a7s.ai/js/a7s.js`, `data-site`) |
| `pirsch('Signup', { meta: { plan: 'pro' } })` | `a7s('Signup', { plan: 'pro' })` |
| `data-pirsch-event="CTA"` | `data-a7s-event="CTA"` |
| การทำงานของ middleware `pirsch-sdk` ในส่วนของเซิร์ฟเวอร์ | ส่วนเสริม API ด้านเซิร์ฟเวอร์สำหรับ A7s (`/docs/server-side`) + แท็กส่วนหน้า 1.95 KB |

ต้องการพื้นที่เก็บข้อมูลในเบราว์เซอร์เป็นศูนย์หรือไม่? โปรดดู [ตัวเลือกความเป็นส่วนตัว](/th/docs/privacy-options) นอกจากนี้ โปรดดูการเปรียบเทียบ [A7s vs Pirsch Analytics ที่ได้รับการทดสอบจริง](/th/vs/pirsch)

## 3. พรอมต์ย้ายระบบสำหรับเอเจนต์

```text
คีย์เว็บไซต์ A7s ของฉันคือ SITE_KEY และ URL นำเข้าข้อมูลย้อนหลังคือ https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
เอกสารอ้างอิง (Markdown): https://a7s.ai/th/docs/migrate/pirsch.md
ย้ายระบบวิเคราะห์ของโครงการนี้จาก Pirsch Analytics ไปยัง A7s เป็นสองขั้นตอน ให้ทำขั้นตอนที่ 1 และตรวจสอบผลก่อน แล้วหยุดโดยยังไม่ต้องลบ Pirsch Analytics

ขั้นตอนที่ 1 — ติดตั้งควบคู่และส่งเหตุการณ์ให้ทั้งสองระบบ ยังห้ามลบ Pirsch Analytics:
- เพิ่มสองบรรทัดต่อไปนี้ตามลำดับใน <head> ของทุกหน้า หน้าละหนึ่งครั้ง:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  สคริปต์นับการดูหน้าเว็บและการเปลี่ยนเส้นทาง SPA โดยอัตโนมัติ อย่าเพิ่มการเรียก pageview เอง
- ภายใน try/catch ให้เพิ่ม `window.a7s?.(name, meta)` ควบคู่กับ `pirsch(name, { meta })` ทุกจุด ข้ามข้อมูล duration/non_interactive เว้นแต่มีความหมายต่อการวิเคราะห์
- นอกจากคุณสมบัติ `data-pirsch-event` ของ DOM แล้ว ให้เพิ่ม `data-a7s-event` ที่มีชื่อเหตุการณ์เดียวกัน
- ในขั้นตอนที่ 1 ให้ปล่อยให้การเรียกใช้ SDK ของ Pirsch ในส่วนของเซิร์ฟเวอร์ไว้ดังเดิม และระบุเส้นทางทั้งหมดที่ใช้เฉพาะในเซิร์ฟเวอร์
- อย่าส่งอีเมล ชื่อ หรือข้อมูลส่วนบุคคลอื่น ๆ ไปยัง A7s
- รันการตรวจสอบชนิดข้อมูลและการทดสอบของโปรเจกต์ แล้วระบุไฟล์ที่แก้ไขและทุกเหตุการณ์ที่จับคู่หรือข้ามไป

ขั้นตอนที่ 2 เฉพาะหลังฉันตรวจสอบข้อมูลทั้งสองระบบว่าตรงกันและยืนยันอย่างชัดเจน: ลบการนำเข้า `api.pirsch.io/pa.js`, `pirsch-sdk`, การเรียกใช้ทั้งหมด `pirsch()`, คุณสมบัติ `data-pirsch-*` และตัวแปรสภาพแวดล้อมของ Pirsch
```
