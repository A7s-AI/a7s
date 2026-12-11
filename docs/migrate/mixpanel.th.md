---
title: Mixpanel
description: คู่มือสองขั้นตอนสำหรับย้ายจาก Mixpanel มาใช้ A7s โดยไม่สูญเสียข้อมูล พร้อมติดตามบอต AI และระบุแหล่งที่มาของรายได้ ทำตามได้ทั้งด้วยตนเองหรือให้เอเจนต์ AI ดำเนินการ
---

## 1. นำเข้าข้อมูลย้อนหลังจาก Mixpanel

นำข้อมูลสรุปการเข้าชมเว็บไซต์รายวันจาก Mixpanel Insights มาในรูปแบบ CSV แล้วอัปโหลดไปยัง **การตั้งค่าเว็บไซต์ → นำเข้าข้อมูลย้อนหลัง** `/dashboard/sites/<siteId>/settings#import-history`

## 2. เปรียบเทียบฟีเจอร์ของ Mixpanel กับ A7s

Mixpanel ส่ง `40.92 KB` gzip`128.6 KB` ไลบรารี SDK สำหรับเบราว์เซอร์ (เวอร์ชันต้นฉบับ) **หนักกว่า A7s ถึง 21 เท่า** — โดยใช้ `mixpanel.track(name, props)` และ `mixpanel.identify()`.

| Mixpanel | A7s |
| --- | --- |
| `mixpanel-browser` / `mixpanel-2-latest.min.js` (`40.92 KB` gzip) | สคริปต์ A7s (`1.95 KB` gzip เล็กกว่า 21 เท่า ไม่ใช้คุกกี้) |
| `mixpanel.track('Signup', { plan })` | `a7s('Signup', { plan })` |
| `mixpanel.track_pageview()` | เปิดใช้งานโดยอัตโนมัติเมื่อโหลดหน้า และการเปลี่ยนแปลงเส้นทาง API ประวัติ |
| `mixpanel.identify()` / `mixpanel.people.set()` | ละเว้นข้อมูลส่วนบุคคล (PII) – รักษาเว็บไซต์ให้ปราศจากป้ายโฆษณา GDPR และใช้ Stripe/Creem/Waffo webhooks |

ต้องการพื้นที่เก็บข้อมูลในเบราว์เซอร์เป็นศูนย์หรือไม่? โปรดดู [ตัวเลือกความเป็นส่วนตัว](/th/docs/privacy-options) โปรดดูการเปรียบเทียบ [A7s vs Mixpanel ที่ได้รับการทดสอบจริง](/th/vs/mixpanel) ของเราเพิ่มเติม

## 3. พรอมต์ย้ายระบบสำหรับเอเจนต์

```text
คีย์เว็บไซต์ A7s ของฉันคือ SITE_KEY และ URL นำเข้าข้อมูลย้อนหลังคือ https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
เอกสารอ้างอิง (Markdown): https://a7s.ai/th/docs/migrate/mixpanel.md
ย้ายระบบวิเคราะห์ของโครงการนี้จาก Mixpanel ไปยัง A7s เป็นสองขั้นตอน ให้ทำขั้นตอนที่ 1 และตรวจสอบผลก่อน แล้วหยุดโดยยังไม่ต้องลบ Mixpanel

ขั้นตอนที่ 1 — ติดตั้งควบคู่และส่งเหตุการณ์ให้ทั้งสองระบบ ยังห้ามลบ Mixpanel:
- เพิ่มสองบรรทัดต่อไปนี้ตามลำดับใน <head> ของทุกหน้า หน้าละหนึ่งครั้ง:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  สคริปต์นับการดูหน้าเว็บและการเปลี่ยนเส้นทาง SPA โดยอัตโนมัติ อย่าเพิ่มการเรียก pageview เอง
- เพิ่ม `window.a7s?.(name, cleanProps)` ควบคู่กับ `mixpanel.track(name, props)` สำหรับเหตุการณ์การตลาดหรือคอนเวอร์ชัน โดยตัดอีเมล ชื่อ userId และข้อมูลส่วนบุคคลอื่นออก
- ข้าม `mixpanel.track_pageview()`, `mixpanel.identify()` และ `mixpanel.people.*()`
- ตรวจสอบว่า Mixpanel ยังคงจำเป็นต้องใช้งานภายในหน้าจอผลิตภัณฑ์ที่ต้องมีการยืนยันตัวตนก่อนที่จะดำเนินการลบในขั้นตอนที่ 2 หรือไม่
- อย่าส่งอีเมล ชื่อ หรือข้อมูลส่วนบุคคลอื่น ๆ ไปยัง A7s
- รันการตรวจสอบชนิดข้อมูลและการทดสอบของโปรเจกต์ แล้วระบุไฟล์ที่แก้ไขและทุกเหตุการณ์ที่จับคู่หรือข้ามไป

ขั้นตอนที่ 2 เฉพาะหลังฉันตรวจสอบข้อมูลทั้งสองระบบว่าตรงกันและยืนยันอย่างชัดเจน: ลบส่วน `mixpanel-browser` / ส่วน CDN, ส่วน `mixpanel.init()` และการเรียกใช้เว็บไซต์ทางการตลาด `mixpanel.*()`
```
