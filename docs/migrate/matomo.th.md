---
title: Matomo
description: คำสั่งที่ใช้ในการย้ายเว็บไซต์จาก Matomo ไปยัง A7s พร้อมกับการจับคู่เหตุการณ์ `_paq.push` และคำสั่งซื้อทางอีคอมเมิร์ซ
---

## 1. นำเข้าข้อมูล CSV ประวัติการใช้งาน Matomo

นำส่งรายงาน CSV รายวันจาก Matomo และอัปโหลดโดยตรงภายใต้ **การตั้งค่าเว็บไซต์ → ประวัติการนำเข้า** (`/dashboard/sites/<siteId>/settings#import-history`) A7s สามารถอ่านและประมวลผลทั้ง `,` และตัวคั่นแบบยุโรป `;`, ตรวจจับส่วนหัวของ Matomo (`nb_uniq_visitors`, `nb_visits`, `nb_pageviews`, ชื่อประเทศ), ใช้การป้องกันวันที่การเปลี่ยนแปลงอัตโนมัติ (`Skip dates on/after`), และลบการอัปโหลดซ้ำโดยใช้ SHA-256

## 2. เปรียบเทียบฟีเจอร์ของ Matomo กับ A7s

Matomo จัดคิวการโทรผ่าน `window._paq.push([...])` สำหรับการติดตามการเข้าชมหน้าเว็บ, การติดตามลิงก์, เหตุการณ์เฉพาะ (`trackEvent`), และคำสั่งซื้อ (`trackEcommerceOrder`)

| Matomo | A7s |
| --- | --- |
| `matomo.js` / `piwik.js` | แท็ก `<A7s>` |
| `_paq.push(['trackPageView'])` | อัตโนมัติ (รวมถึงเส้นทาง SPA) |
| `_paq.push(['enableLinkTracking'])` | `data-outbound-links data-file-downloads` |
| `_paq.push(['trackEvent', cat, act, name, val])` | `a7s(act || cat, { category: cat, name, value: val })` |
| `_paq.push(['trackEcommerceOrder', id, total])` | `a7s('revenue', { amount: total, currency, orderId: id })` |

ต้องการพื้นที่เก็บข้อมูลในเบราว์เซอร์เป็นศูนย์หรือไม่? โปรดดู [ตัวเลือกความเป็นส่วนตัว](/th/docs/privacy-options) โปรดดู [การเปรียบเทียบ A7s กับ Matomo แบบเต็ม](/th/vs/matomo)

## 3. คำสั่งสำหรับให้เอเจนต์ AI ย้ายระบบ

```text
คีย์เว็บไซต์ A7s ของฉันคือ SITE_KEY และ URL สำหรับนำเข้าประวัติ A7s คือ https://a7s.ai/th/dashboard/sites/SITE_ID/settings#import-history
เอกสารอ้างอิง (Markdown): https://a7s.ai/th/docs/migrate/matomo.md
ย้ายระบบวิเคราะห์ของโครงการนี้จาก Matomo ไปยัง A7s เป็นสองขั้นตอน ให้ทำขั้นตอนที่ 1 และตรวจสอบผลก่อน แล้วหยุดโดยยังไม่ต้องลบ Matomo

ขั้นตอนที่ 1A — นำเข้าข้อมูล CSV จากแหล่งข้อมูลทางประวัติศาสตร์ (หากมีเครื่องมือในเบราว์เซอร์หรือการส่งออก CSV จาก Matomo ในเครื่อง):
- อัปโหลดไฟล์ CSV ของ Matomo ที่ส่งออก (ซึ่งใช้เครื่องหมายจุลภาคหรือเครื่องหมายセミโคโลนเป็นตัวคั่น) ที่ https://a7s.ai/th/dashboard/sites/SITE_ID/settings#import-history, ยืนยันการกรอกข้อมูลอัตโนมัติสำหรับ "วันที่เริ่มต้น/หลังจาก" และคลิก "นำเข้า" (รอสักครู่เพื่อเข้าสู่ระบบ/ใช้ 2FA/CAPTCHA)

ขั้นตอนที่ 1B — การติดตามแบบคู่ (side-by-side) ในโค้ด (โปรดอย่าลบ Matomo ออกก่อน):
- เพิ่มบรรทัดเหล่านี้ โดยเรียงตามลำดับ ภายใน <head> ในทุกหน้า เพียงครั้งเดียว โดยอยู่ข้างๆ สคริปต์ Matomo:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-outbound-links data-file-downloads src="https://a7s.ai/js/a7s.js"></script>
  สคริปต์จะนับจำนวนการเข้าชมหน้าเว็บโดยอัตโนมัติ รวมถึงการเปลี่ยนแปลงเส้นทาง ไม่จำเป็นต้องมีการเรียกใช้ฟังก์ชันนับจำนวนการเข้าชมหน้าเว็บ
- อยู่ข้างๆ ทุก _paq.push(['trackEvent', category, action, name, value]), เพิ่ม window.a7s?.(action || category, { category, name, value }). ข้ามการบันทึกข้อมูลการเข้าชม
- ข้างๆ _paq.push(['trackEcommerceOrder', orderId, grandTotal, ...]), เพิ่ม window.a7s?.('revenue', { amount: grandTotal, currency, orderId }) โดยใช้รหัสสกุลเงินจริง 3 ตัวของโครงการ
- โปรดอย่าส่งที่อยู่อีเมล ชื่อ หรือข้อมูลส่วนบุคคลอื่น ๆ ไปยัง A7s
- ในตอนท้ายนี้ ให้ระบุรายการกิจกรรมทั้งหมดที่คุณได้บันทึกไว้ รวมถึงกิจกรรมที่คุณไม่สามารถบันทึกได้

ขั้นตอนที่ 2: เมื่อฉันถามให้ลบสคริปต์ Matomo/Piwik และ _paq initialization _paq.push() โทรหา และตัวแปรสภาพแวดล้อมของ Matomo ทั้งหมด
```
