---
title: Baidu Tongji
description: คำสั่งที่ใช้ในการย้ายข้อมูลจาก Baidu Tongji (`hm.js`) ไปยัง A7s โดยมีการจับคู่เหตุการณ์ `_hmt.push`
---

Baidu Tongji โหลดข้อมูล `hm.baidu.com/hm.js` และส่งข้อมูลไปยัง `window._hmt` A7s สามารถติดตามเส้นทางการเดินทางของ SPA ได้โดยตรง, ใช้พื้นที่น้อยกว่า 2 KB ทั่วโลก, และสามารถตรวจจับผู้ช่วย AI ทั้งภาษาจีนและระดับโลก (DeepSeek, Doubao, Kimi, Qwen, Yuanbao, ChatGPT, Claude, Perplexity) ได้

| Baidu Tongji | A7s |
| --- | --- |
| `hm.baidu.com/hm.js` | แท็กสคริปต์ A7s |
| `_hmt.push(['_trackPageview', url])` | อัตโนมัติ (รวมถึงเส้นทาง SPA) |
| `_hmt.push(['_trackEvent', cat, act, lbl, val])` | `a7s(act || cat, { category: cat, label: lbl, value: val })` |

ต้องการพื้นที่เก็บข้อมูลในเบราว์เซอร์เป็นศูนย์หรือไม่? โปรดดู [ตัวเลือกความเป็นส่วนตัว](/th/docs/privacy-options) โปรดดู [การเปรียบเทียบ A7s กับ Baidu Tongji แบบเต็ม](/th/vs/baidu-tongji)

## พรอมต์

```text
คีย์เว็บไซต์ของ A7s ของฉันคือ SITE_KEY โปรดย้ายข้อมูลวิเคราะห์ของโครงการนี้จาก Baidu Tongji ไปยัง A7s ในสองขั้นตอน โดยทำขั้นตอนที่ 1 ก่อน แล้วหยุด

ขั้นตอนที่ 1: ใช้งานทั้งสองระบบคู่กัน
- เพิ่มบรรทัดเหล่านี้ โดยเรียงตามลำดับ ภายใน <head> ในทุกหน้า เพียงครั้งเดียว โดยอยู่ข้างๆ สคริปต์ Baidu Tongji:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  สคริปต์นับการดูหน้าเว็บโดยอัตโนมัติ รวมถึงการเปลี่ยนเส้นทาง อย่าเพิ่มการเรียกนับการดูหน้าเว็บเอง
- ข้างๆ คำสั่ง `_hmt.push(['_trackEvent', category, action, optLabel, optValue])` ให้เพิ่ม window.a7s?.(action || category, { category, label: optLabel, value: optValue })
- ข้ามการเรียก _trackPageview เพราะ A7s นับการเปลี่ยนเส้นทาง SPA โดยอัตโนมัติ
- อย่าส่งอีเมล ชื่อ หรือข้อมูลส่วนบุคคลอื่น ๆ ไปยัง A7s
- เมื่อเสร็จแล้ว ให้ระบุทุกเหตุการณ์ที่จับคู่ได้และทุกเหตุการณ์ที่จับคู่ไม่ได้

ขั้นตอนที่ 2: เมื่อฉันถามให้ลบเฉพาะส่วนของ `hm.baidu.com/hm.js`, การตั้งค่า `_hmt` array, การเรียกใช้ `_hmt.push()` ทุกครั้ง, และตัวแปรสภาพแวดล้อมของ ID เว็บไซต์ของ Baidu ทั้งหมด
```
