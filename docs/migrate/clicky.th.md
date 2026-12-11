---
title: Clicky Web Analytics
description: คู่มือสองขั้นตอนสำหรับย้ายจาก Clicky Web Analytics มาใช้ A7s โดยไม่สูญเสียข้อมูล พร้อมติดตามบอต AI และระบุแหล่งที่มาของรายได้ ทำตามได้ทั้งด้วยตนเองหรือให้เอเจนต์ AI ดำเนินการ
---

## 1. นำเข้าข้อมูลย้อนหลังจาก Clicky Web Analytics

ส่งรายงาน CSV รายวันจาก Clicky และอัปโหลดภายใต้ **การตั้งค่าเว็บไซต์ → นำเข้าข้อมูลย้อนหลัง** `/dashboard/sites/<siteId>/settings#import-history`

## 2. เปรียบเทียบฟีเจอร์ของ Clicky Web Analytics กับ A7s

Clicky ดึงสคริปต์เก่าจาก `static.getclicky.com` และบันทึกเป้าหมายที่กำหนดเองผ่าน `clicky.goal(id, revenue)` และ `clicky.log(href, title, type)`

| Clicky Web Analytics | A7s |
| --- | --- |
| `static.getclicky.com` + `clicky_site_ids` | สคริปต์ A7s (`1.95 KB` gzip, ไม่มีคุกกี้) |
| `clicky.log('/cta', 'Signup', 'click')` | `a7s('Signup')` |
| `clicky.goal('Purchase', 29)` | `a7s('revenue', { amount: 29, currency: 'USD', orderId })` |

ต้องการพื้นที่จัดเก็บข้อมูลในเบราว์เซอร์เป็นศูนย์หรือไม่? โปรดดู [ตัวเลือกความเป็นส่วนตัว](/th/docs/privacy-options) นอกจากนี้ โปรดดูการเปรียบเทียบ [A7s vs Clicky Web Analytics ที่ทดสอบจริง](/th/vs/clicky) ของเรา

## 3. พรอมต์ย้ายระบบสำหรับเอเจนต์

```text
คีย์เว็บไซต์ A7s ของฉันคือ SITE_KEY และ URL นำเข้าข้อมูลย้อนหลังคือ https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
เอกสารอ้างอิง (Markdown): https://a7s.ai/th/docs/migrate/clicky.md
ย้ายระบบวิเคราะห์ของโครงการนี้จาก Clicky Web Analytics ไปยัง A7s เป็นสองขั้นตอน ให้ทำขั้นตอนที่ 1 และตรวจสอบผลก่อน แล้วหยุดโดยยังไม่ต้องลบ Clicky Web Analytics

ขั้นตอนที่ 1 — ติดตั้งควบคู่และส่งเหตุการณ์ให้ทั้งสองระบบ ยังห้ามลบ Clicky Web Analytics:
- เพิ่มสองบรรทัดต่อไปนี้ตามลำดับใน <head> ของทุกหน้า หน้าละหนึ่งครั้ง:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  สคริปต์นับการดูหน้าเว็บและการเปลี่ยนเส้นทาง SPA โดยอัตโนมัติ อย่าเพิ่มการเรียก pageview เอง
- เพิ่มการเรียก `window.a7s?.(title || href)` ควบคู่กับ `clicky.log(href, title, 'click'|'download'|'outbound')`
- สำหรับ `clicky.goal(name, revenue)` ให้สะท้อนไปยัง `window.a7s?.('revenue', { amount: revenue, currency, orderId })` เมื่อเป็นรายการชำระเงินที่แท้จริง (ห้ามสร้างรหัสคำสั่งซื้อขึ้นเอง)
- อย่าส่งอีเมล ชื่อ หรือข้อมูลส่วนบุคคลอื่น ๆ ไปยัง A7s
- รันการตรวจสอบชนิดข้อมูลและการทดสอบของโปรเจกต์ แล้วระบุไฟล์ที่แก้ไขและทุกเหตุการณ์ที่จับคู่หรือข้ามไป

ขั้นตอนที่ 2 เฉพาะหลังฉันตรวจสอบข้อมูลทั้งสองระบบว่าตรงกันและยืนยันอย่างชัดเจน: ลบสคริปต์ `static.getclicky.com`, `clicky_site_ids`, และพิกเซลติดตามที่ไม่ใช้สคริปต์ รวมถึงการเรียกใช้ `clicky.*()` ทั้งหมด
```
