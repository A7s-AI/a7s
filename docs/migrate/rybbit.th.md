---
title: Rybbit
description: คู่มือสองขั้นตอนสำหรับย้ายจาก Rybbit มาใช้ A7s โดยไม่สูญเสียข้อมูล พร้อมติดตามบอต AI และระบุแหล่งที่มาของรายได้ ทำตามได้ทั้งด้วยตนเองหรือให้เอเจนต์ AI ดำเนินการ
---

## 1. นำเข้าข้อมูลย้อนหลังจาก Rybbit

ส่งรายงาน CSV รายวันจาก Rybbit (บนคลาวด์หรือบนเซิร์ฟเวอร์ของคุณเอง) และอัปโหลดไปยัง **การตั้งค่าเว็บไซต์ → ประวัติการนำเข้า** `/dashboard/sites/<siteId>/settings#import-history`

## 2. เปรียบเทียบฟีเจอร์ของ Rybbit กับ A7s

การโหลด Rybbit `script.js` จาก `app.rybbit.io/api/script.js` (`11.53 KB` การวัดค่า gzip — มีขนาดใหญ่กว่า A7s ถึง 5.9 เท่า และสามารถติดตามเหตุการณ์เฉพาะได้ `window.rybbit.event(name, props)`.

| Rybbit | A7s |
| --- | --- |
| `app.rybbit.io/api/script.js` (`data-site-id`) | สคริปต์สำหรับ A7s`1.95 KB` gzip — เบาขึ้นถึง 5.9 เท่า `data-site`) |
| `window.rybbit.event('Signup', { plan })` | `a7s('Signup', { plan })` |
| `window.rybbit.pageview()` | เปิดใช้งานโดยอัตโนมัติเมื่อมีการเปลี่ยนแปลงเส้นทางใน API ประวัติ |
| `window.rybbit.identify(userId)` | ละเว้นข้อมูลส่วนบุคคล (PII) — รักษาการทำงานของ A7s โดยไม่ใช้คุกกี้ และเชื่อมต่อ Stripe/Creem/Waffo webhooks |

ต้องการพื้นที่เก็บข้อมูลในเบราว์เซอร์เป็นศูนย์หรือไม่? โปรดดู [ตัวเลือกความเป็นส่วนตัว](/th/docs/privacy-options) โปรดดูการเปรียบเทียบ [A7s vs Rybbit ที่ได้รับการทดสอบจริง](/th/vs/rybbit) ของเราเพิ่มเติม

## 3. คำสั่งสำหรับให้เอเจนต์ AI ย้ายระบบ

```text
คีย์เว็บไซต์ A7s ของฉันคือ SITE_KEY และ URL สำหรับนำเข้าประวัติ A7s คือ https://a7s.ai/th/dashboard/sites/SITE_ID/settings#import-history
เอกสารอ้างอิง (Markdown): https://a7s.ai/th/docs/migrate/rybbit.md
ย้ายระบบวิเคราะห์ของโครงการนี้จาก Rybbit ไปยัง A7s เป็นสองขั้นตอน ให้ทำขั้นตอนที่ 1 และตรวจสอบผลก่อน แล้วหยุดโดยยังไม่ต้องลบ Rybbit

ขั้นตอนที่ 1 — ติดตั้งควบคู่และส่งเหตุการณ์ให้ทั้งสองระบบ ยังห้ามลบ Rybbit:
- เพิ่มสองบรรทัดต่อไปนี้ตามลำดับใน <head> ของทุกหน้า หน้าละหนึ่งครั้ง:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  สคริปต์นับการดูหน้าและการเปลี่ยนเส้นทางใน SPA ให้อัตโนมัติ ไม่ต้องเพิ่มคำสั่งนับการดูหน้าเอง
- ทำซ้ำการโทร `window.rybbit?.event(name, props)` ไปยัง `window.a7s?.(name, props)` (ลบข้อมูลส่วนบุคคล)
- ข้าม `rybbit.pageview()` (ระบบ SPA จะตรวจจับเส้นทางโดยอัตโนมัติ) และข้าม `rybbit.identify()`
- ห้ามส่งอีเมล ชื่อ หรือข้อมูลส่วนบุคคลอื่นไปยัง A7s
- ตรวจสอบชนิดข้อมูลและรันชุดทดสอบของโครงการ ระบุไฟล์ที่แก้ไขและเหตุการณ์ทุกรายการที่จับคู่หรือข้ามไป

ขั้นตอนที่ 2: เฉพาะเมื่อฉันยืนยันอย่างชัดเจนหลังจากตรวจสอบความถูกต้อง: ลบ `app.rybbit.io/api/script.js` (หรือสคริปต์ Rybbit ที่โฮสต์เอง), การเรียกใช้ `rybbit` ครั้ง และตัวแปรสภาพแวดล้อมของ Rybbit site-id
```
