---
title: OpenPanel
description: คู่มือสองขั้นตอนสำหรับย้ายจาก OpenPanel มาใช้ A7s โดยไม่สูญเสียข้อมูล พร้อมติดตามบอต AI และระบุแหล่งที่มาของรายได้ ทำตามได้ทั้งด้วยตนเองหรือให้เอเจนต์ AI ดำเนินการ
---

## 1. นำเข้าข้อมูลย้อนหลังจาก OpenPanel

นำข้อมูลสรุป CSV ประวัติศาสตร์จาก OpenPanel และอัปโหลดไปยัง **การตั้งค่าเว็บไซต์ → นำเข้าประวัติ** (`/dashboard/sites/<siteId>/settings#import-history`) A7s จะกำหนดวันที่เปลี่ยนระบบโดยอัตโนมัติ และทำการลบข้อมูลซ้ำซ้อนโดยใช้ SHA-256

## 2. เปรียบเทียบฟีเจอร์ของ OpenPanel กับ A7s

OpenPanel เริ่มทำงาน `op1.js` จาก `openpanel.dev` (`3.58 KB` การวัดค่า gzip — มีน้ำหนักมากกว่า A7s ถึง 1.8 เท่า `@openpanel/web` และติดตามกิจกรรมต่างๆ ผ่าน `op.track(name, props)`.

| OpenPanel | A7s |
| --- | --- |
| `openpanel.dev/op1.js` หรือ `<OpenPanelComponent />` | สคริปต์สำหรับ A7s`1.95 KB` gzip, น้ำหนักของ React bundle ที่เป็นศูนย์ |
| `op.track('checkout_started', { plan })` | `a7s('checkout_started', { plan })` |
| `op.screenView()` | เปิดใช้งานโดยอัตโนมัติเมื่อมีการเปลี่ยนแปลงเส้นทางใน API ประวัติ |
| `op.identify({ email })` | ละเว้นข้อมูลส่วนบุคคล (PII) – รักษาการทำงานของ A7s โดยปราศจากคุกกี้และป้ายโฆษณาที่เกี่ยวข้องกับ GDPR |

ต้องการพื้นที่เก็บข้อมูลในเบราว์เซอร์เป็นศูนย์หรือไม่? โปรดดู [ตัวเลือกความเป็นส่วนตัว](/th/docs/privacy-options) โปรดดูการเปรียบเทียบ [A7s vs OpenPanel ที่ได้รับการทดสอบจริง](/th/vs/openpanel) ของเราเพิ่มเติม

## 3. คำสั่งสำหรับให้เอเจนต์ AI ย้ายระบบ

```text
คีย์เว็บไซต์ A7s ของฉันคือ SITE_KEY และ URL สำหรับนำเข้าประวัติ A7s คือ https://a7s.ai/th/dashboard/sites/SITE_ID/settings#import-history
เอกสารอ้างอิง (Markdown): https://a7s.ai/th/docs/migrate/openpanel.md
ย้ายระบบวิเคราะห์ของโครงการนี้จาก OpenPanel ไปยัง A7s เป็นสองขั้นตอน ให้ทำขั้นตอนที่ 1 และตรวจสอบผลก่อน แล้วหยุดโดยยังไม่ต้องลบ OpenPanel

ขั้นตอนที่ 1 — ติดตั้งควบคู่และส่งเหตุการณ์ให้ทั้งสองระบบ ยังห้ามลบ OpenPanel:
- เพิ่มสองบรรทัดต่อไปนี้ตามลำดับใน <head> ของทุกหน้า หน้าละหนึ่งครั้ง:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  สคริปต์นับการดูหน้าและการเปลี่ยนเส้นทางใน SPA ให้อัตโนมัติ ไม่ต้องเพิ่มคำสั่งนับการดูหน้าเอง
- ทำซ้ำการเรียก `op.track(name, props)` หรือ `window.op('track', name, props)` ไปยัง `window.a7s?.(name, props)` (และละเว้นข้อมูลส่วนบุคคล)
- ข้าม `op.screenView()` (ระบบจะตรวจจับเส้นทาง SPA โดยอัตโนมัติ) และข้าม `op.identify()` / `op.setGlobalProperties()` ที่มีข้อมูลส่วนตัว
- ห้ามส่งอีเมล ชื่อ หรือข้อมูลส่วนบุคคลอื่นไปยัง A7s
- ตรวจสอบชนิดข้อมูลและรันชุดทดสอบของโครงการ ระบุไฟล์ที่แก้ไขและเหตุการณ์ทุกรายการที่จับคู่หรือข้ามไป

ขั้นตอนที่ 2: เฉพาะเมื่อฉันยืนยันอย่างชัดเจนหลังจากตรวจสอบความถูกต้อง: ลบแพ็กเกจ `openpanel.dev/op1.js`, `@openpanel/web` / `@openpanel/nextjs`, การเรียกใช้ทั้งหมด `op.*()` และ ID ของ OpenPanel client
```
