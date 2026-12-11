---
title: Vemetric
description: คู่มือสองขั้นตอนสำหรับย้ายจาก Vemetric มาใช้ A7s โดยไม่สูญเสียข้อมูล พร้อมติดตามบอต AI และระบุแหล่งที่มาของรายได้ ทำตามได้ทั้งด้วยตนเองหรือให้เอเจนต์ AI ดำเนินการ
---

## 1. นำเข้าข้อมูลย้อนหลังจาก Vemetric

ส่งออกข้อมูล CSV รายวันใดๆ ที่มีจาก Vemetric ก่อนที่ช่วงทดลองใช้งานฟรี 1 เดือนจะหมดอายุ และอัปโหลดไปยัง **การตั้งค่าเว็บไซต์ → ประวัติการนำเข้า** `/dashboard/sites/<siteId>/settings#import-history`

## 2. เปรียบเทียบฟีเจอร์ของ Vemetric กับ A7s

ปริมาณการรับน้ำหนัก `main.js` จาก `cdn.vemetric.com` (`2.57 KB` (วัดค่า gzip) และติดตามเหตุการณ์ผ่าน `vmtr.trackEvent(name, { eventData })` หรือ `data-vmtrc`.

| Vemetric | A7s |
| --- | --- |
| ตัวอักษรเวเมทริก (`cdn.vemetric.com/main.js`, `data-token`) | สคริปต์ A7s (แบบบีบอัด gzip, `1.95 KB`, `data-site`) |
| `vmtr.trackEvent('Signup', { eventData: { plan } })` | `a7s('Signup', { plan })` |
| `data-vmtrc="cta_click"` | `data-a7s-event="cta_click"` |
| `vmtr.identify(...)` | ข้ามข้อมูลส่วนบุคคล (PII) — ชำระเงินโดยตรงผ่าน Stripe/Creem/Waffo |

ต้องการพื้นที่เก็บข้อมูลในเบราว์เซอร์เป็นศูนย์หรือไม่? โปรดดู [ตัวเลือกความเป็นส่วนตัว](/th/docs/privacy-options) โปรดดูการเปรียบเทียบ [A7s vs Vemetric ที่ได้รับการทดสอบจริง](/th/vs/vemetric) ของเราเพิ่มเติม

## 3. คำสั่งสำหรับให้เอเจนต์ AI ย้ายระบบ

```text
คีย์เว็บไซต์ A7s ของฉันคือ SITE_KEY และ URL สำหรับนำเข้าประวัติ A7s คือ https://a7s.ai/th/dashboard/sites/SITE_ID/settings#import-history
เอกสารอ้างอิง (Markdown): https://a7s.ai/th/docs/migrate/vemetric.md
ย้ายระบบวิเคราะห์ของโครงการนี้จาก Vemetric ไปยัง A7s เป็นสองขั้นตอน ให้ทำขั้นตอนที่ 1 และตรวจสอบผลก่อน แล้วหยุดโดยยังไม่ต้องลบ Vemetric

ขั้นตอนที่ 1 — ติดตั้งควบคู่และส่งเหตุการณ์ให้ทั้งสองระบบ ยังห้ามลบ Vemetric:
- เพิ่มสองบรรทัดต่อไปนี้ตามลำดับใน <head> ของทุกหน้า หน้าละหนึ่งครั้ง:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  สคริปต์นับการดูหน้าและการเปลี่ยนเส้นทางใน SPA ให้อัตโนมัติ ไม่ต้องเพิ่มคำสั่งนับการดูหน้าเอง
- สะท้อนทุกอย่าง `vmtr.trackEvent(name, opts)` หรือ `window.vmtr?.('trackEvent', ...)` ขอร้อง `window.a7s?.(name, opts?.eventData)`.
- นอกจากคุณสมบัติ `data-vmtrc` แล้ว, เพิ่ม `data-a7s-event`
- ห้ามส่งต่ออีเมลหรือชื่อผู้ใช้ `vmtr.identify()`
- ห้ามส่งอีเมล ชื่อ หรือข้อมูลส่วนบุคคลอื่นไปยัง A7s
- ตรวจสอบชนิดข้อมูลและรันชุดทดสอบของโครงการ ระบุไฟล์ที่แก้ไขและเหตุการณ์ทุกรายการที่จับคู่หรือข้ามไป

ขั้นตอนที่ 2: เฉพาะเมื่อฉันยืนยันอย่างชัดเจนหลังจากตรวจสอบความถูกต้อง: ลบแพ็กเกจ SDK `cdn.vemetric.com/main.js`, `@vemetric/*`, การโทร `vmtr.*()` และคุณสมบัติ `data-vmtrc*`
```
