---
title: GoatCounter
description: คู่มือสองขั้นตอนสำหรับย้ายจาก GoatCounter มาใช้ A7s โดยไม่สูญเสียข้อมูล พร้อมติดตามบอต AI และระบุแหล่งที่มาของรายได้ ทำตามได้ทั้งด้วยตนเองหรือให้เอเจนต์ AI ดำเนินการ
---

## 1. นำเข้าข้อมูลย้อนหลังจาก GoatCounter

ส่งออกไฟล์ CSV ของ GoatCounter ของคุณ (**การตั้งค่า → ส่งออก**) และอัปโหลดไปยัง **การตั้งค่าเว็บไซต์ → ประวัติการนำเข้า** `/dashboard/sites/<siteId>/settings#import-history` A7s จะทำการลบข้อมูลซ้ำและบันทึกวันที่เปลี่ยนระบบโดยอัตโนมัติ

## 2. เปรียบเทียบฟีเจอร์ของ GoatCounter กับ A7s

GoatCounter เริ่มโหลด `count.js` จาก `gc.zgo.at` (`3.25 KB` การวัดค่า gzip — มีขนาดใหญ่กว่า A7s ถึง 67% และสามารถติดตามเหตุการณ์ที่กำหนดเองได้ `window.goatcounter.count({ path, event: true })`.

| GoatCounter | A7s |
| --- | --- |
| `gc.zgo.at/count.js` (`data-goatcounter`) | สคริปต์สำหรับ A7s`1.95 KB` gzip — ลดขนาดไฟล์ลง 67% `data-site`) |
| `goatcounter.count({ path: 'click-cta', event: true })` | `a7s('click-cta')` |
| `goatcounter.count({ path })` (จำนวนการเข้าชมหน้า) | เปิดใช้งานโดยอัตโนมัติเมื่อโหลดหน้า และการเปลี่ยนแปลงเส้นทาง API ประวัติ |

ต้องการพื้นที่เก็บข้อมูลในเบราว์เซอร์เป็นศูนย์หรือไม่? โปรดดู [ตัวเลือกความเป็นส่วนตัว](/th/docs/privacy-options) โปรดดูการเปรียบเทียบ [A7s vs GoatCounter ที่ได้รับการทดสอบจริง](/th/vs/goatcounter) ของเราเพิ่มเติม

## 3. คำสั่งสำหรับให้เอเจนต์ AI ย้ายระบบ

```text
คีย์เว็บไซต์ A7s ของฉันคือ SITE_KEY และ URL สำหรับนำเข้าประวัติ A7s คือ https://a7s.ai/th/dashboard/sites/SITE_ID/settings#import-history
เอกสารอ้างอิง (Markdown): https://a7s.ai/th/docs/migrate/goatcounter.md
ย้ายระบบวิเคราะห์ของโครงการนี้จาก GoatCounter ไปยัง A7s เป็นสองขั้นตอน ให้ทำขั้นตอนที่ 1 และตรวจสอบผลก่อน แล้วหยุดโดยยังไม่ต้องลบ GoatCounter

ขั้นตอนที่ 1 — ติดตั้งควบคู่และส่งเหตุการณ์ให้ทั้งสองระบบ ยังห้ามลบ GoatCounter:
- เพิ่มสองบรรทัดต่อไปนี้ตามลำดับใน <head> ของทุกหน้า หน้าละหนึ่งครั้ง:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  สคริปต์นับการดูหน้าและการเปลี่ยนเส้นทางใน SPA ให้อัตโนมัติ ไม่ต้องเพิ่มคำสั่งนับการดูหน้าเอง
- ส่งสัญญาณตอบกลับสำหรับทุกเหตุการณ์ `goatcounter.count({ path, title, event: true })` ไปยัง `window.a7s?.(path || title)`
- ข้ามการเรียกใช้หน้าแบบธรรมดา `goatcounter.count()` — กล้อง A7s จะติดตามเส้นทางการเข้าถึง SPA โดยอัตโนมัติ
- ห้ามส่งอีเมล ชื่อ หรือข้อมูลส่วนบุคคลอื่นไปยัง A7s
- ตรวจสอบชนิดข้อมูลและรันชุดทดสอบของโครงการ ระบุไฟล์ที่แก้ไขและเหตุการณ์ทุกรายการที่จับคู่หรือข้ามไป

ขั้นตอนที่ 2: เฉพาะเมื่อฉันยืนยันอย่างชัดเจนหลังจากตรวจสอบความถูกต้อง: ลบการเรียกใช้ `gc.zgo.at/count.js`, `data-goatcounter` และการเรียกใช้ทั้งหมด `window.goatcounter.*`
```
