---
title: Profound
description: Panduan dua tahap untuk memindahkan analitik dari Profound ke A7s tanpa kehilangan data, melacak perayap AI, dan mengaitkan pendapatan dengan sumber kunjungan. Panduan ini dapat diikuti sendiri atau dijalankan oleh agen AI.
---

## 1. Beralih dari Profound ke telemetri AI langsung dari situs Anda

Beralih dari rangkaian perangkat lunak Profound yang memerlukan demonstrasi perusahaan ke layanan mandiri A7s hanya membutuhkan waktu kurang dari 2 menit: instal tag kami (1,95 KB) (ditambah middleware opsional untuk bot AI tanpa antarmuka) dan dapatkan log crawler AI pihak pertama secara instan, atribusi referensi AI, serta pendapatan dari Stripe/Creem/Waffo sebesar $0–$19/bulan.

## 2. Padanan fitur Profound di A7s

Profound membutuhkan integrasi log CDN untuk perusahaan dan kontrak penjualan. A7s memberikan solusi lengkap. `1.95 KB` web + AI + analisis pendapatan ditambah middleware ringan di tepi jaringan.

| Profound | A7s |
| --- | --- |
| Demo enterprise dan kontrak mulai $399/workspace | Layanan mandiri: Free $0 / Starter $9 / Pro $19 (2 juta PV) |
| Analisis web terpisah masih diperlukan. | Data lalu lintas manusia, lebih dari 25 *AI crawler*, dan pendapatan terpadu dalam satu dasbor. |
| Tidak ada MCP gratis untuk pengembang | 41 alat MCP bawaan untuk Claude Code, Cursor, dan Codex |

Perlu tanpa penyimpanan apa pun di browser? Lihat [opsi privasi](/id/docs/privacy-options). Lihat juga perbandingan lengkap kami antara [A7s vs Profound](/id/vs/profound) yang telah diuji secara langsung.

## 3. Prompt migrasi yang dapat dijalankan agen

```text
Kunci situs A7s saya adalah SITE_KEY dan URL impor riwayat A7s saya adalah https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Dokumentasi rujukan (Markdown): https://a7s.ai/id/docs/migrate/profound.md
Pindahkan analitik proyek ini dari Profound ke A7s dalam dua tahap. Sekarang selesaikan Tahap 1 dan jalankan pemeriksaan. BERHENTI sebelum menghapus Profound.

Tahap 1 — Pasang kedua alat berdampingan dan kirim peristiwa ke keduanya. JANGAN hapus Profound dahulu:
- Tambahkan dua baris berikut sesuai urutannya ke dalam <head> setiap halaman, masing-masing satu kali:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Skrip menghitung tampilan halaman dan perpindahan rute SPA secara otomatis. Jangan tambahkan pemanggilan pageview manual.
- Tambahkan dua baris kode A7s di dalam `<head>` di setiap halaman untuk mendapatkan analisis referensi web dan AI langsung dari sumber.
- Periksa apakah repo ini memiliki worker atau webhook penerus log CDN Profound. Pertahankan pada Tahap 1 dan usulkan penerus data crawler AI sisi server A7s yang ringan (https://a7s.ai/id/docs/server-side.md).
- Jangan kirim alamat email, nama, atau data pribadi lainnya ke A7s.
- Jalankan pemeriksaan tipe/pengujian proyek, lalu cantumkan file yang diubah serta setiap peristiwa yang dipetakan atau dilewati.

Tahap 2, HANYA setelah saya memeriksa kesesuaian data dan memberi konfirmasi tegas: hapus worker/endpoint penerus log Profound dan batalkan kontrak enterprise setelah verifikasi.
```
