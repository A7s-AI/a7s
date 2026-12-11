---
title: Amplitude
description: คู่มือสองขั้นตอนสำหรับย้ายจาก Amplitude มาใช้ A7s โดยไม่สูญเสียข้อมูล พร้อมติดตามบอต AI และระบุแหล่งที่มาของรายได้ ทำตามได้ทั้งด้วยตนเองหรือให้เอเจนต์ AI ดำเนินการ
---

## 1. นำเข้าข้อมูลย้อนหลังจาก Amplitude

นำข้อมูลสรุปการเข้าชมเว็บไซต์รายวันในรูปแบบ CSV จาก Amplitude Charts และอัปโหลดไปยัง **การตั้งค่าเว็บไซต์ → ประวัติการนำเข้า** `/dashboard/sites/<siteId>/settings#import-history`

## 2. เปรียบเทียบฟีเจอร์ของ Amplitude กับ A7s

Amplitude โหลด `34.69 KB` gzip`129.2 KB` ไลบรารี SDK สำหรับเบราว์เซอร์ (เวอร์ชันต้นฉบับ) **17.8 กรัม หนักกว่า A7s** — โดยใช้ `amplitude.track(name, props)` และ `amplitude.identify()`.

| Amplitude | A7s |
| --- | --- |
| `@amplitude/analytics-browser` (`34.69 KB` (gzip) | สคริปต์สำหรับ A7s`1.95 KB` gzip — น้ำหนักเบาขึ้น 17.8 เท่า, ไม่มี MTU ที่สร้างขึ้น |
| `amplitude.track('CTA Click', { placement })` | `a7s('CTA Click', { placement })` |
| `amplitude.revenue(event)` | `a7s('revenue', { amount, currency, orderId })` หรือ webhook จาก Stripe/Creem/Waffo โดยตรง |
| `amplitude.setUserId()` / `amplitude.identify()` | ละเว้นข้อมูลส่วนบุคคล — รักษาหน้าเว็บสาธารณะให้ปราศจากคุกกี้ |

ต้องการพื้นที่เก็บข้อมูลในเบราว์เซอร์เป็นศูนย์หรือไม่? โปรดดู [ตัวเลือกความเป็นส่วนตัว](/th/docs/privacy-options) โปรดดูการเปรียบเทียบ [A7s vs Amplitude ที่ได้รับการทดสอบจริง](/th/vs/amplitude) ของเราเพิ่มเติม

## 3. คำสั่งสำหรับให้เอเจนต์ AI ย้ายระบบ

```text
คีย์เว็บไซต์ A7s ของฉันคือ SITE_KEY และ URL สำหรับนำเข้าประวัติ A7s คือ https://a7s.ai/th/dashboard/sites/SITE_ID/settings#import-history
เอกสารอ้างอิง (Markdown): https://a7s.ai/th/docs/migrate/amplitude.md
ย้ายระบบวิเคราะห์ของโครงการนี้จาก Amplitude ไปยัง A7s เป็นสองขั้นตอน ให้ทำขั้นตอนที่ 1 และตรวจสอบผลก่อน แล้วหยุดโดยยังไม่ต้องลบ Amplitude

ขั้นตอนที่ 1 — ติดตั้งควบคู่และส่งเหตุการณ์ให้ทั้งสองระบบ ยังห้ามลบ Amplitude:
- เพิ่มสองบรรทัดต่อไปนี้ตามลำดับใน <head> ของทุกหน้า หน้าละหนึ่งครั้ง:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  สคริปต์นับการดูหน้าและการเปลี่ยนเส้นทางใน SPA ให้อัตโนมัติ ไม่ต้องเพิ่มคำสั่งนับการดูหน้าเอง
- การแปลงข้อมูล/การตลาด `amplitude.track(name, props)` ที่ส่งไปยัง `window.a7s?.(name, cleanProps)` (โปรดลบข้อมูลส่วนบุคคลใดๆ)
- ข้าม `amplitude.setUserId()` และ `amplitude.identify()`
- โปรดอย่าเปลี่ยนแปลงค่า Amplitude ในขั้นตอนที่ 1 เพื่อให้เราสามารถเปรียบเทียบตัวเลขได้อย่างแม่นยำ
- ห้ามส่งอีเมล ชื่อ หรือข้อมูลส่วนบุคคลอื่นไปยัง A7s
- ตรวจสอบชนิดข้อมูลและรันชุดทดสอบของโครงการ ระบุไฟล์ที่แก้ไขและเหตุการณ์ทุกรายการที่จับคู่หรือข้ามไป

ขั้นตอนที่ 2: เฉพาะเมื่อฉันยืนยันอย่างชัดเจนหลังจากตรวจสอบความถูกต้อง: ลบแท็ก `@amplitude/analytics-browser` / CDN, `amplitude.init()` และการเรียกใช้บนเว็บไซต์สาธารณะ `amplitude.*()`
```
