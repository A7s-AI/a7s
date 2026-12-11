---
title: Baidu Tongji
description: คำสั่งที่ใช้ในการย้ายข้อมูลจาก Baidu Tongji (`hm.js`) ไปยัง A7s โดยมีการจับคู่เหตุการณ์ `_hmt.push`
---

Baidu Tongji โหลดข้อมูล `hm.baidu.com/hm.js` และส่งข้อมูลไปยัง `window._hmt` A7s สามารถติดตามเส้นทางการเดินทางของ SPA ได้โดยตรง, ใช้พื้นที่น้อยกว่า 2 KB ทั่วโลก, และสามารถตรวจจับผู้ช่วย AI ทั้งภาษาจีนและระดับโลก (DeepSeek, Doubao, Kimi, Qwen, Yuanbao, ChatGPT, Claude, Perplexity) ได้

| Baidu Tongji | A7s |
| --- | --- |
| `hm.baidu.com/hm.js` | แท็ก `<A7s>` |
| `_hmt.push(['_trackPageview', url])` | อัตโนมัติ (รวมถึงเส้นทาง SPA) |
| `_hmt.push(['_trackEvent', cat, act, lbl, val])` | `a7s(act || cat, { category: cat, label: lbl, value: val })` |

ต้องการพื้นที่เก็บข้อมูลในเบราว์เซอร์เป็นศูนย์หรือไม่? โปรดดู [ตัวเลือกความเป็นส่วนตัว](/th/docs/privacy-options) โปรดดู [การเปรียบเทียบ A7s กับ Baidu Tongji แบบเต็ม](/th/vs/baidu-tongji)

## คำสั่ง

```text
คีย์เว็บไซต์ของ A7s ของฉันคือ SITE_KEY โปรดย้ายข้อมูลวิเคราะห์ของโครงการนี้จาก Baidu Tongji ไปยัง A7s ในสองขั้นตอน โดยทำขั้นตอนที่ 1 ก่อน แล้วหยุด

ขั้นตอนที่ 1: วางเคียงข้าง
- เพิ่มบรรทัดเหล่านี้ โดยเรียงตามลำดับ ภายใน <head> ในทุกหน้า เพียงครั้งเดียว โดยอยู่ข้างๆ สคริปต์ Baidu Tongji:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  สคริปต์จะนับจำนวนการเข้าชมหน้าเว็บโดยอัตโนมัติ รวมถึงการเปลี่ยนแปลงเส้นทาง ไม่จำเป็นต้องมีการเรียกใช้ฟังก์ชันนับจำนวนการเข้าชมหน้าเว็บ
- ข้างๆ คำสั่ง `_hmt.push(['_trackEvent', category, action, optLabel, optValue])` ให้เพิ่ม window.a7s?.(action || category, { category, label: optLabel, value: optValue })
- ละเว้นการเรียกใช้ `_trackPageview` เนื่องจากกล้อง A7s สามารถนับการเปลี่ยนแปลงเส้นทาง SPA โดยอัตโนมัติ
- โปรดอย่าส่งที่อยู่อีเมล ชื่อ หรือข้อมูลส่วนบุคคลอื่น ๆ ไปยัง A7s
- ในตอนท้ายนี้ ให้ระบุรายการกิจกรรมทั้งหมดที่คุณได้บันทึกไว้ รวมถึงกิจกรรมที่คุณไม่สามารถบันทึกได้

ขั้นตอนที่ 2: เมื่อฉันถามให้ลบเฉพาะส่วนของ `hm.baidu.com/hm.js`, การตั้งค่า `_hmt` array, การเรียกใช้ `_hmt.push()` ทุกครั้ง, และตัวแปรสภาพแวดล้อมของ ID เว็บไซต์ของ Baidu ทั้งหมด
```
