---
title: Vemetric
description: คู่มือสองขั้นตอนสำหรับย้ายจาก Vemetric มาใช้ A7s โดยไม่สูญเสียข้อมูล พร้อมติดตามบอต AI และระบุแหล่งที่มาของรายได้ ทำตามได้ทั้งด้วยตนเองหรือให้เอเจนต์ AI ดำเนินการ
---

## 1. นำเข้าข้อมูลย้อนหลังจาก Vemetric

ส่งออก CSV รายวันที่มีอยู่จาก Vemetric ก่อนข้อมูลจะพ้นระยะเก็บรักษา 1 เดือนของแพ็กเกจฟรี แล้วอัปโหลดที่ **การตั้งค่าเว็บไซต์ → นำเข้าข้อมูลย้อนหลัง** (`/dashboard/sites/<siteId>/settings#import-history`)

## 2. เปรียบเทียบฟีเจอร์ของ Vemetric กับ A7s

Vemetric โหลด `main.js` จาก `cdn.vemetric.com` (วัดได้ `2.57 KB` gzip) และติดตามเหตุการณ์ผ่าน `vmtr.trackEvent(name, { eventData })` หรือ `data-vmtrc`

| Vemetric | A7s |
| --- | --- |
| สคริปต์ Vemetric (`cdn.vemetric.com/main.js`, `data-token`) | สคริปต์ A7s (`1.95 KB` gzip, `data-site`) |
| `vmtr.trackEvent('Signup', { eventData: { plan } })` | `a7s('Signup', { plan })` |
| `data-vmtrc="cta_click"` | `data-a7s-event="cta_click"` |
| `vmtr.identify(...)` | ไม่ส่ง PII; ระบุที่มาของการชำระเงินผ่านการเชื่อมต่อ Stripe/Creem/Waffo ในตัว |

ต้องการพื้นที่เก็บข้อมูลในเบราว์เซอร์เป็นศูนย์หรือไม่? โปรดดู [ตัวเลือกความเป็นส่วนตัว](/th/docs/privacy-options) โปรดดูการเปรียบเทียบ [A7s vs Vemetric ที่ได้รับการทดสอบจริง](/th/vs/vemetric) ของเราเพิ่มเติม

## 3. พรอมต์ย้ายระบบสำหรับเอเจนต์

```text
คีย์เว็บไซต์ A7s ของฉันคือ SITE_KEY และ URL นำเข้าข้อมูลย้อนหลังคือ https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
เอกสารอ้างอิง (Markdown): https://a7s.ai/th/docs/migrate/vemetric.md
ย้ายระบบวิเคราะห์ของโครงการนี้จาก Vemetric ไปยัง A7s เป็นสองขั้นตอน ให้ทำขั้นตอนที่ 1 และตรวจสอบผลก่อน แล้วหยุดโดยยังไม่ต้องลบ Vemetric

ขั้นตอนที่ 1 — ติดตั้งควบคู่และส่งเหตุการณ์ให้ทั้งสองระบบ ยังห้ามลบ Vemetric:
- เพิ่มสองบรรทัดต่อไปนี้ตามลำดับใน <head> ของทุกหน้า หน้าละหนึ่งครั้ง:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  สคริปต์นับการดูหน้าเว็บและการเปลี่ยนเส้นทาง SPA โดยอัตโนมัติ อย่าเพิ่มการเรียก pageview เอง
- เพิ่มการเรียก `window.a7s?.(name, opts?.eventData)` ควบคู่กับ `vmtr.trackEvent(name, opts)` หรือ `window.vmtr?.('trackEvent', ...)` ทุกจุด
- นอกจากคุณสมบัติ `data-vmtrc` แล้ว, เพิ่ม `data-a7s-event`
- ห้ามส่งต่ออีเมลหรือชื่อผู้ใช้ `vmtr.identify()`
- อย่าส่งอีเมล ชื่อ หรือข้อมูลส่วนบุคคลอื่น ๆ ไปยัง A7s
- รันการตรวจสอบชนิดข้อมูลและการทดสอบของโปรเจกต์ แล้วระบุไฟล์ที่แก้ไขและทุกเหตุการณ์ที่จับคู่หรือข้ามไป

ขั้นตอนที่ 2 เฉพาะหลังฉันตรวจสอบข้อมูลทั้งสองระบบว่าตรงกันและยืนยันอย่างชัดเจน: ลบแพ็กเกจ SDK `cdn.vemetric.com/main.js`, `@vemetric/*`, การโทร `vmtr.*()` และคุณสมบัติ `data-vmtrc*`
```
