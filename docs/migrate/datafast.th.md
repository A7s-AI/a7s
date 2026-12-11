---
title: DataFast
description: คำสั่งที่ใช้ในการย้ายเว็บไซต์จาก DataFast ไปยัง A7s โดยยังคงการติดตามเหตุการณ์เป้าหมายและการระบุรายได้จากเซิร์ฟเวอร์
---

DataFast ดึงข้อมูล `script.js` จาก `datafa.st`, ติดตามเป้าหมายผ่านคุณสมบัติ `window.datafast(name, params)` หรือ `data-fast-goal`, และเชื่อมโยงการชำระเงินผ่านคุกกี้ `datafast_visitor_id`

| DataFast | A7s |
| --- | --- |
| แท็กสคริปต์ DataFast | แท็กสคริปต์ A7s |
| `window.datafast('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| `data-fast-goal="signup"` | `data-a7s-event="signup"` |
| `datafast_visitor_id` ข้อมูลสำหรับตรวจสอบการชำระเงิน | รายได้ `a7s('visitor')` + `POST /api/collect` |

ต้องการพื้นที่เก็บข้อมูลในเบราว์เซอร์เป็นศูนย์หรือไม่? โปรดดู [ตัวเลือกความเป็นส่วนตัว](/th/docs/privacy-options) นอกจากนี้ โปรดดู [การเปรียบเทียบ A7s กับ DataFast](/th/vs/datafast)

## พรอมต์

```text
คีย์เว็บไซต์ของ A7s ของฉันคือ SITE_KEY โปรดย้ายข้อมูลวิเคราะห์ของโครงการนี้จาก DataFast ไปยัง A7s ในสองขั้นตอน โดยทำขั้นตอนที่ 1 ก่อน แล้วจึงหยุด

ขั้นตอนที่ 1: ใช้งานทั้งสองระบบคู่กัน
- เพิ่มบรรทัดเหล่านี้ โดยเรียงตามลำดับ ภายใน <head> ในทุกหน้า เพียงครั้งเดียว โดยอยู่ข้างๆ สคริปต์ DataFast
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  สคริปต์นับการดูหน้าเว็บโดยอัตโนมัติ รวมถึงการเปลี่ยนเส้นทาง อย่าเพิ่มการเรียกนับการดูหน้าเว็บเอง
- เพิ่ม window.a7s?.(name, params) ข้างการเรียก window.datafast?.(name, params) ทุกจุด โดยคงการเรียก DataFast เดิมไว้
- สำหรับองค์ประกอบ HTML ที่มี `data-fast-goal="name"`, ให้เพิ่ม `data-a7s-event="name"` ด้วย
- ในจุดที่ metadata ของการชำระเงินแนบ datafast_visitor_id ให้ส่ง window.a7s?.('visitor') เพิ่มด้วย เพื่อให้ webhook การชำระเงินส่งรายได้ (amount, currency, orderId) ไปยัง https://a7s.ai/api/collect โดยใช้ A7S_SECRET_KEY จากตัวแปรสภาพแวดล้อม
- อย่าส่งอีเมล ชื่อ หรือข้อมูลส่วนบุคคลอื่น ๆ ไปยัง A7s
- เมื่อเสร็จแล้ว ให้ระบุทุกเหตุการณ์ที่จับคู่ได้และทุกเหตุการณ์ที่จับคู่ไม่ได้

ขั้นตอนที่ 2 เฉพาะเมื่อฉันสั่ง: ลบแท็กสคริปต์ DataFast การเรียก window.datafast() ทุกจุด แอตทริบิวต์ data-fast-goal-* และ metadata ของ datafast_visitor_id
```
