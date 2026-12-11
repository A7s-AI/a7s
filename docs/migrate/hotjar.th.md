---
title: Hotjar (Contentsquare)
description: คู่มือสองขั้นตอนสำหรับย้ายจาก Hotjar (Contentsquare) มาใช้ A7s โดยไม่สูญเสียข้อมูล พร้อมติดตามบอต AI และระบุแหล่งที่มาของรายได้ ทำตามได้ทั้งด้วยตนเองหรือให้เอเจนต์ AI ดำเนินการ
---

## 1. นำเข้าข้อมูลย้อนหลังจาก Hotjar (Contentsquare)

Hotjar / Contentsquare เน้นบันทึกเซสชันมากกว่าส่งออกประวัติการดูหน้าเว็บ ติดตั้ง A7s ควบคู่ทันทีเพื่อเริ่มเก็บทราฟฟิก บอต AI และคอนเวอร์ชันตั้งแต่วันแรกด้วยสคริปต์ขนาด 1.95 KB

## 2. เปรียบเทียบฟีเจอร์ของ Hotjar (Contentsquare) กับ A7s

Hotjar / Contentsquare ใช้แท็กการบันทึกวิดีโอที่ใช้คุกกี้จำนวนมาก (`~35–55 KB+` / `static.hotjar.com` / `t.contentsquare.net`) และกระตุ้นเหตุการณ์ผ่าน `hj('event', name)`

| Hotjar (Contentsquare) | A7s |
| --- | --- |
| แท็ก Hotjar / Contentsquare (`~38 KB+` gzip ใช้คุกกี้) | สคริปต์ A7s (`1.95 KB` gzip เล็กกว่าประมาณ 20 เท่า ไม่มีแบนเนอร์คุกกี้) |
| `hj('event', 'pricing_cta')` | `a7s('pricing_cta')` |
| `hj('stateChange', path)` | บันทึกอัตโนมัติเมื่อเปลี่ยนเส้นทางผ่าน History API |
| `hj('identify', ...)` | ละเว้นข้อมูลส่วนบุคคล — ไม่มีการส่งข้อมูลส่วนบุคคลใด ๆ ไปยัง A7s |

ต้องการพื้นที่เก็บข้อมูลในเบราว์เซอร์เป็นศูนย์หรือไม่? โปรดดู [ตัวเลือกความเป็นส่วนตัว](/th/docs/privacy-options) โปรดดูการเปรียบเทียบ [A7s vs Hotjar (Contentsquare) ที่ได้รับการทดสอบจริง](/th/vs/hotjar) ของเราเพิ่มเติม

## 3. พรอมต์ย้ายระบบสำหรับเอเจนต์

```text
คีย์เว็บไซต์ A7s ของฉันคือ SITE_KEY และ URL นำเข้าข้อมูลย้อนหลังคือ https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
เอกสารอ้างอิง (Markdown): https://a7s.ai/th/docs/migrate/hotjar.md
ย้ายระบบวิเคราะห์ของโครงการนี้จาก Hotjar (Contentsquare) ไปยัง A7s เป็นสองขั้นตอน ให้ทำขั้นตอนที่ 1 และตรวจสอบผลก่อน แล้วหยุดโดยยังไม่ต้องลบ Hotjar (Contentsquare)

ขั้นตอนที่ 1 — ติดตั้งควบคู่และส่งเหตุการณ์ให้ทั้งสองระบบ ยังห้ามลบ Hotjar (Contentsquare):
- เพิ่มสองบรรทัดต่อไปนี้ตามลำดับใน <head> ของทุกหน้า หน้าละหนึ่งครั้ง:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  สคริปต์นับการดูหน้าเว็บและการเปลี่ยนเส้นทาง SPA โดยอัตโนมัติ อย่าเพิ่มการเรียก pageview เอง
- เพิ่มส่วนประกอบของ A7s เคียงข้างกับแท็ก Hotjar / Contentsquare ที่มีอยู่ โดยไม่ต้องลบแท็ก Hotjar ออกก่อน
- เพิ่มการเรียก `window.a7s?.(name)` ควบคู่กับ `hj('event', name)` ทุกจุด
- ข้าม `hj('stateChange')` (ระบบ SPA จะตรวจจับเส้นทางโดยอัตโนมัติ) และอย่าทำซ้ำ `hj('identify')`
- อย่าส่งอีเมล ชื่อ หรือข้อมูลส่วนบุคคลอื่น ๆ ไปยัง A7s
- รันการตรวจสอบชนิดข้อมูลและการทดสอบของโปรเจกต์ แล้วระบุไฟล์ที่แก้ไขและทุกเหตุการณ์ที่จับคู่หรือข้ามไป

ขั้นตอนที่ 2 เฉพาะหลังฉันตรวจสอบข้อมูลทั้งสองระบบว่าตรงกันและยืนยันอย่างชัดเจน: ลบส่วนประกอบ `static.hotjar.com` / `t.contentsquare.net`, ชุด `@hotjar/browser` และการเรียกใช้ทั้งหมด `hj()`
```
