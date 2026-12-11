---
title: Simple Analytics
description: คำสั่งที่ใช้ในการย้ายเว็บไซต์จาก Simple Analytics ไปยัง A7s รวมถึงการตั้งค่า `sa_event` และการสร้างเหตุการณ์อัตโนมัติ
---

## 1. นำเข้าข้อมูล CSV ประวัติSimple Analytics

นำไฟล์ CSV รายวันจาก Simple Analytics และอัปโหลดโดยตรงภายใต้ **การตั้งค่าเว็บไซต์ → ประวัติการนำเข้า** (`/dashboard/sites/<siteId>/settings#import-history`) A7s จะตรวจจับ `path`, `referrer`, `country_code`, `device_type`, `browser_name`, `os_name`, `visitors` และ `pageviews` โดยอัตโนมัติ, ใช้การป้องกันวันที่เปลี่ยนระบบโดยอัตโนมัติ (`Skip dates on/after`) และลบไฟล์ที่ซ้ำซ้อนโดยใช้ SHA-256

## 2. เปรียบเทียบฟีเจอร์ของ Simple Analytics กับ A7s

Simple Analytics จะโหลด `latest.js` (และตัวเลือก `auto-events.js`) และส่งเหตุการณ์ที่กำหนดเองผ่าน `window.sa_event(name, metadata)`

| Simple Analytics | A7s |
| --- | --- |
| `latest.js` แท็ก `<script>` | แท็ก `<A7s>` |
| `auto-events.js` (การส่งออก / การดาวน์โหลด) | `data-outbound-links data-file-downloads` |
| `sa_event('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| `data-sa-link-event="name"` | `data-a7s-event="name"` |

ต้องการพื้นที่เก็บข้อมูลในเบราว์เซอร์เป็นศูนย์หรือไม่? โปรดดู [ตัวเลือกความเป็นส่วนตัว](/th/docs/privacy-options) นอกจากนี้ โปรดดูการเปรียบเทียบ [A7s กับ Simple Analytics](/th/vs/simple-analytics) อย่างละเอียด

## 3. คำสั่งสำหรับให้เอเจนต์ AI ย้ายระบบ

```text
คีย์เว็บไซต์ A7s ของฉันคือ SITE_KEY และ URL สำหรับนำเข้าประวัติ A7s คือ https://a7s.ai/th/dashboard/sites/SITE_ID/settings#import-history
เอกสารอ้างอิง (Markdown): https://a7s.ai/th/docs/migrate/simple-analytics.md
ย้ายระบบวิเคราะห์ของโครงการนี้จาก Simple Analytics ไปยัง A7s เป็นสองขั้นตอน ให้ทำขั้นตอนที่ 1 และตรวจสอบผลก่อน แล้วหยุดโดยยังไม่ต้องลบ Simple Analytics

ขั้นตอนที่ 1A — นำเข้าข้อมูล CSV จากแหล่งข้อมูลทางประวัติศาสตร์ (หากมีเครื่องมือในเบราว์เซอร์หรือการส่งออก CSV จาก Simple Analytics ในเครื่อง):
- อัปโหลดไฟล์ CSV ของ Simple Analytics ที่ส่งออกมาที่ https://a7s.ai/th/dashboard/sites/SITE_ID/settings#import-history, ยืนยันการกรอกข้อมูลอัตโนมัติสำหรับ "วันที่เริ่มต้น/หลังจาก" และคลิก "นำเข้า" (รอสักครู่เพื่อเข้าสู่ระบบ/ใช้ 2FA/CAPTCHA)

ขั้นตอนที่ 1B — การติดตามแบบคู่ (side-by-side) ในโค้ด (โปรดอย่าลบ Simple Analytics ออกก่อน):
- เพิ่มบรรทัดเหล่านี้ โดยเรียงตามลำดับ ภายใน <head> ในทุกหน้า เพียงครั้งเดียว โดยอยู่ข้างๆ สคริปต์ Simple Analytics
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-outbound-links data-file-downloads src="https://a7s.ai/js/a7s.js"></script>
  สคริปต์จะนับจำนวนการเข้าชมหน้าเว็บโดยอัตโนมัติ รวมถึงการเปลี่ยนแปลงเส้นทาง ไม่จำเป็นต้องมีการเรียกใช้ฟังก์ชันนับจำนวนการเข้าชมหน้าเว็บ
- ข้างๆ ทุกหน้าต่าง ให้เรียกฟังก์ชัน `sa_event?.(name, metadata)` พร้อมกับเพิ่มค่า window.a7s?.(name, metadata)
- สำหรับลิงก์หรือปุ่มที่ส่งข้อมูล `data-sa-link-event="name"`, ให้เพิ่ม `data-a7s-event="name"` ด้วย
- โปรดอย่าส่งที่อยู่อีเมล ชื่อ หรือข้อมูลส่วนบุคคลอื่น ๆ ไปยัง A7s
- ในตอนท้ายนี้ ให้ระบุรายการกิจกรรมทั้งหมดที่คุณได้บันทึกไว้ รวมถึงกิจกรรมที่คุณไม่สามารถบันทึกได้

ขั้นตอนที่ 2: เมื่อฉันขอให้ลบสคริปต์ "Simple Analytics latest.js" และ "auto-events.js" ออก sa_event() คำสั่ง, คุณสมบัติ `data-sa-*`, และแท็ก `noscript pixel tags`
```
