---
title: Seline
description: คู่มือสองขั้นตอนสำหรับย้ายจาก Seline มาใช้ A7s โดยไม่สูญเสียข้อมูล พร้อมติดตามบอต AI และระบุแหล่งที่มาของรายได้ ทำตามได้ทั้งด้วยตนเองหรือให้เอเจนต์ AI ดำเนินการ
---

## 1. นำเข้าข้อมูลย้อนหลังจาก Seline

ส่งออกสถิติ CSV จากแดชบอร์ด Seline แล้วอัปโหลดที่ **การตั้งค่าเว็บไซต์ → นำเข้าข้อมูลย้อนหลัง** (`/dashboard/sites/<siteId>/settings#import-history`) A7s จับคู่วันที่ การดูหน้าเว็บ ผู้เข้าชม และเส้นทางโดยอัตโนมัติ พร้อมป้องกันข้อมูลทับซ้อนที่วันเปลี่ยนระบบ

## 2. เปรียบเทียบฟีเจอร์ของ Seline กับ A7s

Seline โหลด `seline.js` จาก `cdn.seline.com` (วัดได้ `1.88 KB` gzip) และติดตามเหตุการณ์ผ่าน `seline.track(name, data)` และ `data-sln-event`

| Seline | A7s |
| --- | --- |
| สคริปต์เซไลน์ (`cdn.seline.com/seline.js`, `data-token`) | สคริปต์ A7s (`https://a7s.ai/js/a7s.js`, `data-site`) |
| `seline.track('Signup', { tier: 'pro' })` | `a7s('Signup', { tier: 'pro' })` |
| `data-sln-event="upgrade"` | `data-a7s-event="upgrade"` |
| `seline.setUser(...)` (ข้อมูลส่วนบุคคล) | ข้ามข้อมูลส่วนบุคคล (PII) — เชื่อมต่อ Stripe/Creem/Waffo webhooks ได้โดยตรงใน A7s |

ต้องการพื้นที่เก็บข้อมูลในเบราว์เซอร์เป็นศูนย์หรือไม่? โปรดดู [ตัวเลือกความเป็นส่วนตัว](/th/docs/privacy-options) โปรดดูการเปรียบเทียบ [A7s vs Seline แบบทดสอบจริง](/th/vs/seline) ของเราเพิ่มเติม

## 3. พรอมต์ย้ายระบบสำหรับเอเจนต์

```text
คีย์เว็บไซต์ A7s ของฉันคือ SITE_KEY และ URL นำเข้าข้อมูลย้อนหลังคือ https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
เอกสารอ้างอิง (Markdown): https://a7s.ai/th/docs/migrate/seline.md
ย้ายระบบวิเคราะห์ของโครงการนี้จาก Seline ไปยัง A7s เป็นสองขั้นตอน ให้ทำขั้นตอนที่ 1 และตรวจสอบผลก่อน แล้วหยุดโดยยังไม่ต้องลบ Seline

ขั้นตอนที่ 1 — ติดตั้งควบคู่และส่งเหตุการณ์ให้ทั้งสองระบบ ยังห้ามลบ Seline:
- เพิ่มสองบรรทัดต่อไปนี้ตามลำดับใน <head> ของทุกหน้า หน้าละหนึ่งครั้ง:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  สคริปต์นับการดูหน้าเว็บและการเปลี่ยนเส้นทาง SPA โดยอัตโนมัติ อย่าเพิ่มการเรียก pageview เอง
- ทำซ้ำการเรียก `seline.track(name, props)` ไปยัง `window.a7s?.(name, props)` (ลบข้อมูลส่วนตัว เช่น อีเมล/ชื่อออกจากข้อมูล)
- นอกจากคุณสมบัติ `data-sln-event` แล้ว, เพิ่ม `data-a7s-event`
- โปรดอย่าทำซ้ำ `seline.setUser()` โดยใช้ข้อมูลทางอีเมลหรือข้อมูลส่วนบุคคล — A7s จะไม่ใช้คุกกี้ และสามารถระบุรายได้โดยตรงผ่าน Stripe/Creem/Waffo webhooks
- อย่าส่งอีเมล ชื่อ หรือข้อมูลส่วนบุคคลอื่น ๆ ไปยัง A7s
- รันการตรวจสอบชนิดข้อมูลและการทดสอบของโปรเจกต์ แล้วระบุไฟล์ที่แก้ไขและทุกเหตุการณ์ที่จับคู่หรือข้ามไป

ขั้นตอนที่ 2 เฉพาะหลังฉันตรวจสอบข้อมูลทั้งสองระบบว่าตรงกันและยืนยันอย่างชัดเจน: ลบการนำเข้า `cdn.seline.com/seline.js`, `@seline-analytics/web`, การเรียกใช้ `seline.*()` และคุณสมบัติ `data-sln-*`
```
