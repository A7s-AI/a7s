---
title: Simple Analytics
description: คำสั่งที่ใช้ในการย้ายเว็บไซต์จาก Simple Analytics ไปยัง A7s รวมถึงการตั้งค่า `sa_event` และการสร้างเหตุการณ์อัตโนมัติ
---

## 1. นำเข้าข้อมูล CSV ประวัติSimple Analytics

นำไฟล์ CSV รายวันจาก Simple Analytics และอัปโหลดโดยตรงภายใต้ **การตั้งค่าเว็บไซต์ → นำเข้าข้อมูลย้อนหลัง** (`/dashboard/sites/<siteId>/settings#import-history`) A7s จะตรวจจับ `path`, `referrer`, `country_code`, `device_type`, `browser_name`, `os_name`, `visitors` และ `pageviews` โดยอัตโนมัติ, ใช้การป้องกันวันที่เปลี่ยนระบบโดยอัตโนมัติ (`Skip dates on/after`) และลบไฟล์ที่ซ้ำซ้อนโดยใช้ SHA-256

## 2. เปรียบเทียบฟีเจอร์ของ Simple Analytics กับ A7s

Simple Analytics จะโหลด `latest.js` (และตัวเลือก `auto-events.js`) และส่งเหตุการณ์ที่กำหนดเองผ่าน `window.sa_event(name, metadata)`

| Simple Analytics | A7s |
| --- | --- |
| แท็กสคริปต์ `latest.js` | แท็กสคริปต์ A7s |
| `auto-events.js` (ลิงก์ออกนอกเว็บไซต์ / ดาวน์โหลด) | `data-outbound-links data-file-downloads` |
| `sa_event('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| `data-sa-link-event="name"` | `data-a7s-event="name"` |

ต้องการพื้นที่เก็บข้อมูลในเบราว์เซอร์เป็นศูนย์หรือไม่? โปรดดู [ตัวเลือกความเป็นส่วนตัว](/th/docs/privacy-options) นอกจากนี้ โปรดดูการเปรียบเทียบ [A7s กับ Simple Analytics](/th/vs/simple-analytics) อย่างละเอียด

## 3. พรอมต์ย้ายระบบสำหรับเอเจนต์

```text
คีย์เว็บไซต์ A7s ของฉันคือ SITE_KEY และ URL นำเข้าข้อมูลย้อนหลังคือ https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
เอกสารอ้างอิง (Markdown): https://a7s.ai/th/docs/migrate/simple-analytics.md
ย้ายระบบวิเคราะห์ของโครงการนี้จาก Simple Analytics ไปยัง A7s เป็นสองขั้นตอน ให้ทำขั้นตอนที่ 1 และตรวจสอบผลก่อน แล้วหยุดโดยยังไม่ต้องลบ Simple Analytics

ขั้นตอนที่ 1A — นำเข้าข้อมูล CSV จากแหล่งข้อมูลทางประวัติศาสตร์ (หากมีเครื่องมือในเบราว์เซอร์หรือการส่งออก CSV จาก Simple Analytics ในเครื่อง):
- อัปโหลด CSV ที่ส่งออกจาก Simple Analytics ที่ https://a7s.ai/th/dashboard/sites/SITE_ID/settings#import-history ตรวจสอบวันที่ "Skip dates on/after" ที่กรอกอัตโนมัติ แล้วคลิกนำเข้า โดยหยุดทันทีหากพบการเข้าสู่ระบบ/2FA/CAPTCHA

ขั้นตอนที่ 1B — การติดตามแบบคู่ (side-by-side) ในโค้ด (โปรดอย่าลบ Simple Analytics ออกก่อน):
- เพิ่มบรรทัดเหล่านี้ โดยเรียงตามลำดับ ภายใน <head> ในทุกหน้า เพียงครั้งเดียว โดยอยู่ข้างๆ สคริปต์ Simple Analytics
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-outbound-links data-file-downloads src="https://a7s.ai/js/a7s.js"></script>
  สคริปต์นับการดูหน้าเว็บโดยอัตโนมัติ รวมถึงการเปลี่ยนเส้นทาง อย่าเพิ่มการเรียกนับการดูหน้าเว็บเอง
- เพิ่ม window.a7s?.(name, metadata) ข้างการเรียก window.sa_event?.(name, metadata) ทุกจุด
- สำหรับลิงก์หรือปุ่มที่ส่งข้อมูล `data-sa-link-event="name"`, ให้เพิ่ม `data-a7s-event="name"` ด้วย
- อย่าส่งอีเมล ชื่อ หรือข้อมูลส่วนบุคคลอื่น ๆ ไปยัง A7s
- เมื่อเสร็จแล้ว ให้ระบุทุกเหตุการณ์ที่จับคู่ได้และทุกเหตุการณ์ที่จับคู่ไม่ได้

ขั้นตอนที่ 2 เฉพาะเมื่อฉันสั่ง: ลบสคริปต์ latest.js / auto-events.js ของ Simple Analytics การเรียก sa_event() ทุกจุด แอตทริบิวต์ data-sa-* และแท็กพิกเซล noscript
```
