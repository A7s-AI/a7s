---
title: Fathom Analytics
description: คำสั่งที่ใช้ในการย้ายเว็บไซต์จาก Fathom Analytics ไปยัง A7s พร้อมทั้งข้อมูลเกี่ยวกับกิจกรรมและรายได้
---

## 1. นำเข้าข้อมูล CSV ประวัติศาสตร์ของ Fathom

ส่งไฟล์ CSV รายวันของคุณจาก Fathom (รวมยอด, หน้า, แหล่งที่มา, อุปกรณ์, เบราว์เซอร์ หรือประเทศ) และอัปโหลดโดยตรงภายใต้ **การตั้งค่าเว็บไซต์ → นำเข้าข้อมูลย้อนหลัง** (`/dashboard/sites/<siteId>/settings#import-history`) A7s สามารถจดจำชื่อคอลัมน์ของ Fathom ได้โดยอัตโนมัติ (`uniques`, `pageviews`, `pathname`, `referrer_hostname`, ชื่อประเทศ), ตัด URL ที่สมบูรณ์เพื่อสร้างเส้นทางที่สะอาด, ใช้วันที่เปลี่ยนระบบโดยอัตโนมัติ (`Skip dates on/after`) เพื่อป้องกันการนับซ้ำ, และลบข้อมูลที่ซ้ำซ้อนโดยใช้ SHA-256

## 2. เปรียบเทียบฟีเจอร์ของ Fathom กับ A7s

Fathom โหลดข้อมูล `script.js` จาก `cdn.usefathom.com` (หรือโดเมนที่กำหนดเอง) และติดตามเป้าหมายผ่าน `fathom.trackEvent(name, { _value })` (โดยที่ `_value` มักเป็นหน่วยเป็นเซ็นต์)

| Fathom Analytics | A7s |
| --- | --- |
| แท็กสคริปต์ Fathom (`data-site`) | แท็กสคริปต์ A7s (`data-site`) |
| `fathom.trackEvent('Signup')` | `a7s('Signup')` |
| `fathom.trackEvent('Purchase', { _value: 2900 })` | `a7s('revenue', { amount: 29, currency: 'USD', orderId })` |
| `fathom.trackPageview()` | การทำงานอัตโนมัติเมื่อมีการเปลี่ยนแปลงใน API History |

ต้องการพื้นที่เก็บข้อมูลในเบราว์เซอร์เป็นศูนย์หรือไม่? โปรดดู [ตัวเลือกความเป็นส่วนตัว](/th/docs/privacy-options) นอกจากนี้ โปรดดูการเปรียบเทียบ [A7s vs Fathom Analytics](/th/vs/fathom) อย่างละเอียด

## 3. พรอมต์ย้ายระบบสำหรับเอเจนต์

```text
คีย์เว็บไซต์ A7s ของฉันคือ SITE_KEY และ URL นำเข้าข้อมูลย้อนหลังคือ https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
เอกสารอ้างอิง (Markdown): https://a7s.ai/th/docs/migrate/fathom.md
ดำเนินการวิเคราะห์ข้อมูลสำหรับโครงการนี้ โดยย้ายจาก Fathom Analytics ไปยัง A7s ในสองขั้นตอน ดำเนินการในขั้นตอนที่ 1 ให้เสร็จสิ้น, ตรวจสอบข้อมูล, และหยุดดำเนินการก่อนที่จะลบ Fathom

ขั้นตอนที่ 1A — นำเข้าข้อมูล CSV จากแหล่งข้อมูลทางประวัติศาสตร์ (หากมีเครื่องมือในเบราว์เซอร์หรือการส่งออก CSV จาก Fathom ในเครื่อง):
- อัปโหลด CSV ที่ส่งออกจาก Fathom ที่ https://a7s.ai/th/dashboard/sites/SITE_ID/settings#import-history ตรวจสอบวันที่ "Skip dates on/after" ที่กรอกอัตโนมัติ แล้วคลิกนำเข้า โดยหยุดทันทีหากพบการเข้าสู่ระบบ/2FA/CAPTCHA

ขั้นตอนที่ 1B — การติดตามแบบคู่แบบเรียงซ้อนในโค้ด (โปรดอย่าลบ Fathom ออก):
- เพิ่มบรรทัดเหล่านี้ โดยเรียงตามลำดับ ภายใน <head> ในทุกหน้า เพียงครั้งเดียว โดยอยู่ข้างๆ สคริปต์ Fathom Analytics:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  สคริปต์นับการดูหน้าเว็บโดยอัตโนมัติ รวมถึงการเปลี่ยนเส้นทาง อย่าเพิ่มการเรียกนับการดูหน้าเว็บเอง
- เพิ่ม window.a7s?.(name) ข้างการเรียก fathom.trackEvent(name) ทุกจุดที่ไม่มีมูลค่าการชำระเงิน
- เมื่อ fathom.trackEvent(name, { _value }) หมายถึงการชำระเงินที่สมบูรณ์ (เช่น Fathom เก็บเงินเป็นเซ็นต์) ให้เพิ่ม window.a7s?.('revenue', { amount: _value / 100, currency, orderId }) โดยใช้สกุลเงินจริงและหมายเลขคำสั่งซื้อ (โปรดแจ้งให้ทราบหากมีข้อมูลใดขาดหายไป แทนที่จะคาดเดา)
- ข้าม fathom.trackPageview() เนื่องจาก A7s ได้นับการเปลี่ยนแปลงเส้นทาง SPA อยู่แล้ว
- อย่าส่งอีเมล ชื่อ หรือข้อมูลส่วนบุคคลอื่น ๆ ไปยัง A7s
- เมื่อเสร็จแล้ว ให้ระบุทุกเหตุการณ์ที่จับคู่ได้และทุกเหตุการณ์ที่จับคู่ไม่ได้

ขั้นตอนที่ 2 เฉพาะเมื่อฉันสั่ง: ลบสคริปต์ Fathom การนำเข้า fathom-client การเรียก fathom.*() ทุกจุด และตัวแปรสภาพแวดล้อมที่เกี่ยวข้อง
```
