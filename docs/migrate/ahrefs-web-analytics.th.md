---
title: Ahrefs Web Analytics
description: คู่มือสองขั้นตอนสำหรับย้ายจาก Ahrefs Web Analytics มาใช้ A7s โดยไม่สูญเสียข้อมูล พร้อมติดตามบอต AI และระบุแหล่งที่มาของรายได้ ทำตามได้ทั้งด้วยตนเองหรือให้เอเจนต์ AI ดำเนินการ
---

## 1. นำเข้าข้อมูลย้อนหลังจาก Ahrefs Web Analytics

นำข้อมูลสถิติ CSV จาก Ahrefs Web Analytics และอัปโหลดไปยัง **การตั้งค่าเว็บไซต์ → นำเข้าข้อมูลย้อนหลัง** `/dashboard/sites/<siteId>/settings#import-history`

## 2. เปรียบเทียบฟีเจอร์ของ Ahrefs Web Analytics กับ A7s

Ahrefs Web Analytics โหลด `analytics.js` จาก `analytics.ahrefs.com` (วัดได้ `2.81 KB` gzip ใหญ่กว่า A7s 44%) โดยใช้แอตทริบิวต์ `data-key` และ `window.AhrefsAnalytics.sendEvent(name, props)`

| Ahrefs Web Analytics | A7s |
| --- | --- |
| `analytics.ahrefs.com/analytics.js` (`data-key`) | สคริปต์ A7s (`1.95 KB` gzip ไม่ต้องอัปเกรดแพ็กเกจ SEO ราคา $129/เดือนเมื่อเกิน 1 ล้าน) |
| `AhrefsAnalytics.sendEvent('Signup', props)` | `a7s('Signup', props)` |
| ไม่มีการระบุที่มาของรายได้ | webhook รายได้ในตัวของ A7s สำหรับ Stripe / Creem / Waffo และเครื่องมือ MCP 41 รายการ |

ต้องการพื้นที่เก็บข้อมูลในเบราว์เซอร์เป็นศูนย์หรือไม่? โปรดดู [ตัวเลือกความเป็นส่วนตัว](/th/docs/privacy-options) นอกจากนี้ โปรดดูการเปรียบเทียบ [A7s vs Ahrefs Web Analytics ที่มีการทดสอบจริง](/th/vs/ahrefs-web-analytics) ของเรา

## 3. พรอมต์ย้ายระบบสำหรับเอเจนต์

```text
คีย์เว็บไซต์ A7s ของฉันคือ SITE_KEY และ URL นำเข้าข้อมูลย้อนหลังคือ https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
เอกสารอ้างอิง (Markdown): https://a7s.ai/th/docs/migrate/ahrefs-web-analytics.md
ย้ายระบบวิเคราะห์ของโครงการนี้จาก Ahrefs Web Analytics ไปยัง A7s เป็นสองขั้นตอน ให้ทำขั้นตอนที่ 1 และตรวจสอบผลก่อน แล้วหยุดโดยยังไม่ต้องลบ Ahrefs Web Analytics

ขั้นตอนที่ 1 — ติดตั้งควบคู่และส่งเหตุการณ์ให้ทั้งสองระบบ ยังห้ามลบ Ahrefs Web Analytics:
- เพิ่มสองบรรทัดต่อไปนี้ตามลำดับใน <head> ของทุกหน้า หน้าละหนึ่งครั้ง:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  สคริปต์นับการดูหน้าเว็บและการเปลี่ยนเส้นทาง SPA โดยอัตโนมัติ อย่าเพิ่มการเรียก pageview เอง
- เพิ่มส่วนของ A7s ไปพร้อมกับ `analytics.ahrefs.com/analytics.js` โดยยังไม่ได้ลบ Ahrefs
- เพิ่มการเรียก `window.a7s?.(name, props)` ควบคู่กับ `AhrefsAnalytics.sendEvent(name, props)` ทุกจุด
- อย่าส่งอีเมล ชื่อ หรือข้อมูลส่วนบุคคลอื่น ๆ ไปยัง A7s
- รันการตรวจสอบชนิดข้อมูลและการทดสอบของโปรเจกต์ แล้วระบุไฟล์ที่แก้ไขและทุกเหตุการณ์ที่จับคู่หรือข้ามไป

ขั้นตอนที่ 2 เฉพาะหลังฉันตรวจสอบข้อมูลทั้งสองระบบว่าตรงกันและยืนยันอย่างชัดเจน: ลบการเรียกใช้ `analytics.ahrefs.com/analytics.js`, `data-key` และการเรียกใช้ `AhrefsAnalytics.*` ทั้งหมด
```
