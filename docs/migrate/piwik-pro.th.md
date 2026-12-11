---
title: Piwik PRO
description: คู่มือสองขั้นตอนสำหรับย้ายจาก Piwik PRO มาใช้ A7s โดยไม่สูญเสียข้อมูล พร้อมติดตามบอต AI และระบุแหล่งที่มาของรายได้ ทำตามได้ทั้งด้วยตนเองหรือให้เอเจนต์ AI ดำเนินการ
---

## 1. นำเข้าข้อมูลย้อนหลังจาก Piwik PRO

ส่งรายงาน CSV รายวันจาก Piwik PRO Analytics และอัปโหลดไปยัง **การตั้งค่าเว็บไซต์ → ประวัติการนำเข้า** `/dashboard/sites/<siteId>/settings#import-history` A7s รองรับทั้งตัวคั่น CSV แบบ `,` และแบบยุโรป `;` โดยอัตโนมัติ

## 2. เปรียบเทียบฟีเจอร์ของ Piwik PRO กับ A7s

Piwik PRO ดึงข้อมูลจาก Tag Manager + Consent Manager + Analytics containers `*.containers.piwik.pro` และติดตามเหตุการณ์ผ่าน `_paq.push(['trackEvent', ...])`

| Piwik PRO | A7s |
| --- | --- |
| กล่อง Piwik PRO + ผู้จัดการการให้ความยินยอม `18–35 KB+` | สคริปต์สำหรับ A7s`1.95 KB` gzip, ไม่ใช้คุกกี้ — ไม่จำเป็นต้องมีป้ายแจ้งความยินยอม |
| `_paq.push(['trackEvent', cat, action, name])` | `a7s(action, { category: cat, label: name })` |
| `_paq.push(['trackPageView'])` | เปิดใช้งานโดยอัตโนมัติเมื่อโหลดหน้า และการเปลี่ยนแปลงเส้นทาง API ประวัติ |
| ป้าย CMP ที่แสดงผลตามจำนวนการกระทำ | ถูกกำจัดอย่างสมบูรณ์ด้วยเทคโนโลยี A7s ที่ไม่มีคุกกี้ |

ต้องการพื้นที่จัดเก็บข้อมูลในเบราว์เซอร์เป็นศูนย์หรือไม่? โปรดดู [ตัวเลือกความเป็นส่วนตัว](/th/docs/privacy-options) นอกจากนี้ โปรดดูการเปรียบเทียบ [A7s vs Piwik PRO ที่ได้รับการทดสอบจริง](/th/vs/piwik-pro)

## 3. คำสั่งสำหรับให้เอเจนต์ AI ย้ายระบบ

```text
คีย์เว็บไซต์ A7s ของฉันคือ SITE_KEY และ URL สำหรับนำเข้าประวัติ A7s คือ https://a7s.ai/th/dashboard/sites/SITE_ID/settings#import-history
เอกสารอ้างอิง (Markdown): https://a7s.ai/th/docs/migrate/piwik-pro.md
ย้ายระบบวิเคราะห์ของโครงการนี้จาก Piwik PRO ไปยัง A7s เป็นสองขั้นตอน ให้ทำขั้นตอนที่ 1 และตรวจสอบผลก่อน แล้วหยุดโดยยังไม่ต้องลบ Piwik PRO

ขั้นตอนที่ 1 — ติดตั้งควบคู่และส่งเหตุการณ์ให้ทั้งสองระบบ ยังห้ามลบ Piwik PRO:
- เพิ่มสองบรรทัดต่อไปนี้ตามลำดับใน <head> ของทุกหน้า หน้าละหนึ่งครั้ง:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  สคริปต์นับการดูหน้าและการเปลี่ยนเส้นทางใน SPA ให้อัตโนมัติ ไม่ต้องเพิ่มคำสั่งนับการดูหน้าเอง
- เพิ่มส่วนประกอบของ A7s ไว้ข้างๆ กล่อง Piwik PRO โดยยังไม่ต้องถอด Piwik PRO ออก
- ทำซ้ำการโทร `_paq.push(['trackEvent', category, action, name])` ไปยัง `window.a7s?.(action, { category, label: name })`
- ข้าม `trackPageView` และ `setUserId` (ข้อมูลส่วนบุคคล)
- ห้ามส่งอีเมล ชื่อ หรือข้อมูลส่วนบุคคลอื่นไปยัง A7s
- ตรวจสอบชนิดข้อมูลและรันชุดทดสอบของโครงการ ระบุไฟล์ที่แก้ไขและเหตุการณ์ทุกรายการที่จับคู่หรือข้ามไป

ขั้นตอนที่ 2: เฉพาะเมื่อฉันยืนยันอย่างชัดเจนหลังจากตรวจสอบความถูกต้อง: ลบแท็ก `*.containers.piwik.pro`, สคริปต์ Piwik PRO Consent Manager และการเรียกใช้ทั้งหมด `_paq.push()`
```
