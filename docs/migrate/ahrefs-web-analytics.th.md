---
title: Ahrefs Web Analytics
description: คู่มือสองขั้นตอนสำหรับย้ายจาก Ahrefs Web Analytics มาใช้ A7s โดยไม่สูญเสียข้อมูล พร้อมติดตามบอต AI และระบุแหล่งที่มาของรายได้ ทำตามได้ทั้งด้วยตนเองหรือให้เอเจนต์ AI ดำเนินการ
---

## 1. นำเข้าข้อมูลย้อนหลังจาก Ahrefs Web Analytics

นำข้อมูลสถิติ CSV จาก Ahrefs Web Analytics และอัปโหลดไปยัง **การตั้งค่าเว็บไซต์ → ประวัติการนำเข้า** `/dashboard/sites/<siteId>/settings#import-history`

## 2. เปรียบเทียบฟีเจอร์ของ Ahrefs Web Analytics กับ A7s

Ahrefs Web Analytics เริ่มทำงาน `analytics.js` จาก `analytics.ahrefs.com` (`2.81 KB` การวัดค่า gzip — หนักกว่า A7s ถึง 44% `data-key` คุณสมบัติ และ `window.AhrefsAnalytics.sendEvent(name, props)`.

| Ahrefs Web Analytics | A7s |
| --- | --- |
| `analytics.ahrefs.com/analytics.js` (`data-key`) | สคริปต์สำหรับ A7s`1.95 KB` gzip, พร้อมบริการ SEO เพิ่มเติม (ราคา 129 ดอลลาร์ต่อเดือน, สำหรับลูกค้าที่ใช้บริการมากกว่า 1 ล้าน) |
| `AhrefsAnalytics.sendEvent('Signup', props)` | `a7s('Signup', props)` |
| ไม่มีการระบุแหล่งที่มาของค่าใช้จ่าย | ฟังก์ชัน Stripe / Creem / Waffo แบบ native สำหรับ A7s + เครื่องมือ 41 ชิ้น |

ต้องการพื้นที่เก็บข้อมูลในเบราว์เซอร์เป็นศูนย์หรือไม่? โปรดดู [ตัวเลือกความเป็นส่วนตัว](/th/docs/privacy-options) นอกจากนี้ โปรดดูการเปรียบเทียบ [A7s vs Ahrefs Web Analytics ที่มีการทดสอบจริง](/th/vs/ahrefs-web-analytics)] ของเรา

## 3. คำสั่งสำหรับให้เอเจนต์ AI ย้ายระบบ

```text
คีย์เว็บไซต์ A7s ของฉันคือ SITE_KEY และ URL สำหรับนำเข้าประวัติ A7s คือ https://a7s.ai/th/dashboard/sites/SITE_ID/settings#import-history
เอกสารอ้างอิง (Markdown): https://a7s.ai/th/docs/migrate/ahrefs-web-analytics.md
ย้ายระบบวิเคราะห์ของโครงการนี้จาก Ahrefs Web Analytics ไปยัง A7s เป็นสองขั้นตอน ให้ทำขั้นตอนที่ 1 และตรวจสอบผลก่อน แล้วหยุดโดยยังไม่ต้องลบ Ahrefs Web Analytics

ขั้นตอนที่ 1 — ติดตั้งควบคู่และส่งเหตุการณ์ให้ทั้งสองระบบ ยังห้ามลบ Ahrefs Web Analytics:
- เพิ่มสองบรรทัดต่อไปนี้ตามลำดับใน <head> ของทุกหน้า หน้าละหนึ่งครั้ง:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  สคริปต์นับการดูหน้าและการเปลี่ยนเส้นทางใน SPA ให้อัตโนมัติ ไม่ต้องเพิ่มคำสั่งนับการดูหน้าเอง
- เพิ่มส่วนของ A7s ไปพร้อมกับ `analytics.ahrefs.com/analytics.js` โดยยังไม่ได้ลบ Ahrefs
- ทำซ้ำการโทร `AhrefsAnalytics.sendEvent(name, props)` ไปยัง `window.a7s?.(name, props)`
- ห้ามส่งอีเมล ชื่อ หรือข้อมูลส่วนบุคคลอื่นไปยัง A7s
- ตรวจสอบชนิดข้อมูลและรันชุดทดสอบของโครงการ ระบุไฟล์ที่แก้ไขและเหตุการณ์ทุกรายการที่จับคู่หรือข้ามไป

ขั้นตอนที่ 2: เฉพาะเมื่อฉันยืนยันอย่างชัดเจนหลังจากตรวจสอบความถูกต้อง: ลบการเรียกใช้ `analytics.ahrefs.com/analytics.js`, `data-key` และการเรียกใช้ `AhrefsAnalytics.*` ทั้งหมด
```
