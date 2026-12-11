---
title: DataFast
description: คำสั่งที่ใช้ในการย้ายเว็บไซต์จาก DataFast ไปยัง A7s โดยยังคงการติดตามเหตุการณ์เป้าหมายและการระบุรายได้จากเซิร์ฟเวอร์
---

DataFast ดึงข้อมูล `script.js` จาก `datafa.st`, ติดตามเป้าหมายผ่านคุณสมบัติ `window.datafast(name, params)` หรือ `data-fast-goal`, และเชื่อมโยงการชำระเงินผ่านคุกกี้ `datafast_visitor_id`

| DataFast | A7s |
| --- | --- |
| แท็ก DataFast | แท็ก `<A7s>` |
| `window.datafast('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| `data-fast-goal="signup"` | `data-a7s-event="signup"` |
| `datafast_visitor_id` ข้อมูลสำหรับตรวจสอบการชำระเงิน | รายได้ `a7s('visitor')` + `POST /api/collect` |

ต้องการพื้นที่เก็บข้อมูลในเบราว์เซอร์เป็นศูนย์หรือไม่? โปรดดู [ตัวเลือกความเป็นส่วนตัว](/th/docs/privacy-options) นอกจากนี้ โปรดดู [การเปรียบเทียบ A7s กับ DataFast](/th/vs/datafast)

## คำสั่ง

```text
คีย์เว็บไซต์ของ A7s ของฉันคือ SITE_KEY โปรดย้ายข้อมูลวิเคราะห์ของโครงการนี้จาก DataFast ไปยัง A7s ในสองขั้นตอน โดยทำขั้นตอนที่ 1 ก่อน แล้วจึงหยุด

ขั้นตอนที่ 1: วางเคียงข้าง
- เพิ่มบรรทัดเหล่านี้ โดยเรียงตามลำดับ ภายใน <head> ในทุกหน้า เพียงครั้งเดียว โดยอยู่ข้างๆ สคริปต์ DataFast
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  สคริปต์จะนับจำนวนการเข้าชมหน้าเว็บโดยอัตโนมัติ รวมถึงการเปลี่ยนแปลงเส้นทาง ไม่จำเป็นต้องมีการเรียกใช้ฟังก์ชันนับจำนวนการเข้าชมหน้าเว็บ
- ข้างๆ การเรียกใช้ `window.datafast?.(name, params)` ทุกครั้ง ให้เพิ่ม window.a7s?.(name, params). คงไว้ซึ่งการโทร DataFast
- สำหรับองค์ประกอบ HTML ที่มี `data-fast-goal="name"`, ให้เพิ่ม `data-a7s-event="name"` ด้วย
- เมื่อข้อมูลเมตาสำหรับการชำระเงินส่งค่า window.a7s?.('visitor') ไปพร้อมกัน เพื่อให้เว็บบุคสามารถส่งข้อมูลรายได้ (จำนวน, สกุลเงิน, orderId) ไปยัง https://a7s.ai/api/collect โดยใช้ A7S_SECRET_KEY จากสภาพแวดล้อม
- โปรดอย่าส่งที่อยู่อีเมล ชื่อ หรือข้อมูลส่วนบุคคลอื่น ๆ ไปยัง A7s
- ในตอนท้ายนี้ ให้ระบุรายการกิจกรรมทั้งหมดที่คุณได้บันทึกไว้ รวมถึงกิจกรรมที่คุณไม่สามารถบันทึกได้

ขั้นตอนที่ 2: เมื่อฉันถามให้ลบแท็ก `DataFast` ในทุกหน้าต่าง, ทุกการเรียกใช้ `window.datafast()`, และคุณสมบัติ `data-fast-goal-*` รวมถึงข้อมูล `datafast_visitor_id`
```
