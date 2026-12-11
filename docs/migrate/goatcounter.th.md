---
title: GoatCounter
description: คู่มือสองขั้นตอนสำหรับย้ายจาก GoatCounter มาใช้ A7s โดยไม่สูญเสียข้อมูล พร้อมติดตามบอต AI และระบุแหล่งที่มาของรายได้ ทำตามได้ทั้งด้วยตนเองหรือให้เอเจนต์ AI ดำเนินการ
---

## 1. นำเข้าข้อมูลย้อนหลังจาก GoatCounter

ส่งออกไฟล์ CSV ของ GoatCounter ของคุณ (**การตั้งค่า → ส่งออก**) และอัปโหลดไปยัง **การตั้งค่าเว็บไซต์ → นำเข้าข้อมูลย้อนหลัง** `/dashboard/sites/<siteId>/settings#import-history` A7s จะทำการลบข้อมูลซ้ำและบันทึกวันที่เปลี่ยนระบบโดยอัตโนมัติ

## 2. เปรียบเทียบฟีเจอร์ของ GoatCounter กับ A7s

GoatCounter โหลด `count.js` จาก `gc.zgo.at` (วัดได้ `3.25 KB` gzip ใหญ่กว่า A7s 67%) และติดตามเหตุการณ์ที่กำหนดเองผ่าน `window.goatcounter.count({ path, event: true })`

| GoatCounter | A7s |
| --- | --- |
| `gc.zgo.at/count.js` (`data-goatcounter`) | สคริปต์ A7s (`1.95 KB` gzip ขนาดเล็กกว่า ใช้ `data-site`) |
| `goatcounter.count({ path: 'click-cta', event: true })` | `a7s('click-cta')` |
| `goatcounter.count({ path })` (จำนวนการเข้าชมหน้า) | เปิดใช้งานโดยอัตโนมัติเมื่อโหลดหน้า และการเปลี่ยนแปลงเส้นทาง API ประวัติ |

ต้องการพื้นที่เก็บข้อมูลในเบราว์เซอร์เป็นศูนย์หรือไม่? โปรดดู [ตัวเลือกความเป็นส่วนตัว](/th/docs/privacy-options) โปรดดูการเปรียบเทียบ [A7s vs GoatCounter ที่ได้รับการทดสอบจริง](/th/vs/goatcounter) ของเราเพิ่มเติม

## 3. พรอมต์ย้ายระบบสำหรับเอเจนต์

```text
คีย์เว็บไซต์ A7s ของฉันคือ SITE_KEY และ URL นำเข้าข้อมูลย้อนหลังคือ https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
เอกสารอ้างอิง (Markdown): https://a7s.ai/th/docs/migrate/goatcounter.md
ย้ายระบบวิเคราะห์ของโครงการนี้จาก GoatCounter ไปยัง A7s เป็นสองขั้นตอน ให้ทำขั้นตอนที่ 1 และตรวจสอบผลก่อน แล้วหยุดโดยยังไม่ต้องลบ GoatCounter

ขั้นตอนที่ 1 — ติดตั้งควบคู่และส่งเหตุการณ์ให้ทั้งสองระบบ ยังห้ามลบ GoatCounter:
- เพิ่มสองบรรทัดต่อไปนี้ตามลำดับใน <head> ของทุกหน้า หน้าละหนึ่งครั้ง:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  สคริปต์นับการดูหน้าเว็บและการเปลี่ยนเส้นทาง SPA โดยอัตโนมัติ อย่าเพิ่มการเรียก pageview เอง
- เพิ่มการเรียก `window.a7s?.(path || title)` ควบคู่กับ `goatcounter.count({ path, title, event: true })` ทุกจุด
- ข้ามการเรียกนับการดูหน้าเว็บทั่วไป `goatcounter.count()` เพราะ A7s ติดตามเส้นทาง SPA โดยอัตโนมัติ
- อย่าส่งอีเมล ชื่อ หรือข้อมูลส่วนบุคคลอื่น ๆ ไปยัง A7s
- รันการตรวจสอบชนิดข้อมูลและการทดสอบของโปรเจกต์ แล้วระบุไฟล์ที่แก้ไขและทุกเหตุการณ์ที่จับคู่หรือข้ามไป

ขั้นตอนที่ 2 เฉพาะหลังฉันตรวจสอบข้อมูลทั้งสองระบบว่าตรงกันและยืนยันอย่างชัดเจน: ลบการเรียกใช้ `gc.zgo.at/count.js`, `data-goatcounter` และการเรียกใช้ทั้งหมด `window.goatcounter.*`
```
