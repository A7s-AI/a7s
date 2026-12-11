---
title: OpenPanel
description: คู่มือสองขั้นตอนสำหรับย้ายจาก OpenPanel มาใช้ A7s โดยไม่สูญเสียข้อมูล พร้อมติดตามบอต AI และระบุแหล่งที่มาของรายได้ ทำตามได้ทั้งด้วยตนเองหรือให้เอเจนต์ AI ดำเนินการ
---

## 1. นำเข้าข้อมูลย้อนหลังจาก OpenPanel

นำข้อมูลสรุป CSV ประวัติศาสตร์จาก OpenPanel และอัปโหลดไปยัง **การตั้งค่าเว็บไซต์ → นำเข้าประวัติ** (`/dashboard/sites/<siteId>/settings#import-history`) A7s จะกำหนดวันที่เปลี่ยนระบบโดยอัตโนมัติ และทำการลบข้อมูลซ้ำซ้อนโดยใช้ SHA-256

## 2. เปรียบเทียบฟีเจอร์ของ OpenPanel กับ A7s

OpenPanel โหลด `op1.js` จาก `openpanel.dev` (วัดได้ `3.58 KB` gzip ใหญ่กว่า A7s 1.8 เท่า) หรือใช้ `@openpanel/web` และติดตามเหตุการณ์ผ่าน `op.track(name, props)`

| OpenPanel | A7s |
| --- | --- |
| `openpanel.dev/op1.js` หรือ `<OpenPanelComponent />` | สคริปต์ A7s (`1.95 KB` gzip, น้ำหนักของ React bundle ที่เป็นศูนย์) |
| `op.track('checkout_started', { plan })` | `a7s('checkout_started', { plan })` |
| `op.screenView()` | บันทึกอัตโนมัติเมื่อเปลี่ยนเส้นทางผ่าน History API |
| `op.identify({ email })` | ไม่ส่ง PII เพื่อให้ A7s ไม่ใช้คุกกี้และไม่ต้องมีแบนเนอร์ขอความยินยอม GDPR |

ต้องการพื้นที่เก็บข้อมูลในเบราว์เซอร์เป็นศูนย์หรือไม่? โปรดดู [ตัวเลือกความเป็นส่วนตัว](/th/docs/privacy-options) โปรดดูการเปรียบเทียบ [A7s vs OpenPanel ที่ได้รับการทดสอบจริง](/th/vs/openpanel) ของเราเพิ่มเติม

## 3. พรอมต์ย้ายระบบสำหรับเอเจนต์

```text
คีย์เว็บไซต์ A7s ของฉันคือ SITE_KEY และ URL นำเข้าข้อมูลย้อนหลังคือ https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
เอกสารอ้างอิง (Markdown): https://a7s.ai/th/docs/migrate/openpanel.md
ย้ายระบบวิเคราะห์ของโครงการนี้จาก OpenPanel ไปยัง A7s เป็นสองขั้นตอน ให้ทำขั้นตอนที่ 1 และตรวจสอบผลก่อน แล้วหยุดโดยยังไม่ต้องลบ OpenPanel

ขั้นตอนที่ 1 — ติดตั้งควบคู่และส่งเหตุการณ์ให้ทั้งสองระบบ ยังห้ามลบ OpenPanel:
- เพิ่มสองบรรทัดต่อไปนี้ตามลำดับใน <head> ของทุกหน้า หน้าละหนึ่งครั้ง:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  สคริปต์นับการดูหน้าเว็บและการเปลี่ยนเส้นทาง SPA โดยอัตโนมัติ อย่าเพิ่มการเรียก pageview เอง
- ทำซ้ำการเรียก `op.track(name, props)` หรือ `window.op('track', name, props)` ไปยัง `window.a7s?.(name, props)` (และละเว้นข้อมูลส่วนบุคคล)
- ข้าม `op.screenView()` (ระบบจะตรวจจับเส้นทาง SPA โดยอัตโนมัติ) และข้าม `op.identify()` / `op.setGlobalProperties()` ที่มีข้อมูลส่วนตัว
- อย่าส่งอีเมล ชื่อ หรือข้อมูลส่วนบุคคลอื่น ๆ ไปยัง A7s
- รันการตรวจสอบชนิดข้อมูลและการทดสอบของโปรเจกต์ แล้วระบุไฟล์ที่แก้ไขและทุกเหตุการณ์ที่จับคู่หรือข้ามไป

ขั้นตอนที่ 2 เฉพาะหลังฉันตรวจสอบข้อมูลทั้งสองระบบว่าตรงกันและยืนยันอย่างชัดเจน: ลบแพ็กเกจ `openpanel.dev/op1.js`, `@openpanel/web` / `@openpanel/nextjs`, การเรียกใช้ทั้งหมด `op.*()` และ ID ของ OpenPanel client
```
