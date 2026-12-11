---
title: Mixpanel
description: Panduan dua tahap untuk memindahkan analitik dari Mixpanel ke A7s tanpa kehilangan data, melacak perayap AI, dan mengaitkan pendapatan dengan sumber kunjungan. Panduan ini dapat diikuti sendiri atau dijalankan oleh agen AI.
---

## 1. Impor data historis dari Mixpanel

Ekspor ringkasan lalu lintas web harian dalam format CSV dari Mixpanel Insights, dan unggah ke **Pengaturan Situs → Impor riwayat** (`/dashboard/sites/<siteId>/settings#import-history`).

## 2. Padanan fitur Mixpanel di A7s

Mixpanel menyediakan SDK browser yang berupa `40.92 KB` gzip (`128.6 KB` mentah) — **yang 21 kali lebih berat daripada A7s** — menggunakan `mixpanel.track(name, props)` dan `mixpanel.identify()`.

| Mixpanel | A7s |
| --- | --- |
| `mixpanel-browser` / `mixpanel-2-latest.min.js` (`40.92 KB` gzip) | Skrip A7s (`1.95 KB` gzip — 21 kali lebih ringan, tanpa cookie) |
| `mixpanel.track('Signup', { plan })` | `a7s('Signup', { plan })` |
| `mixpanel.track_pageview()` | Otomatis saat halaman dimuat dan perubahan rute melalui History API |
| `mixpanel.identify()` / `mixpanel.people.set()` | Jangan kirim PII; gunakan A7s tanpa banner persetujuan GDPR dan hubungkan webhook Stripe/Creem/Waffo |

Perlu tanpa penyimpanan apa pun di browser? Lihat [opsi privasi](/id/docs/privacy-options). Lihat juga perbandingan lengkap kami antara [A7s vs Mixpanel](/id/vs/mixpanel) yang telah diuji secara langsung.

## 3. Prompt migrasi yang dapat dijalankan agen

```text
Kunci situs A7s saya adalah SITE_KEY dan URL impor riwayat A7s saya adalah https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Dokumentasi rujukan (Markdown): https://a7s.ai/id/docs/migrate/mixpanel.md
Pindahkan analitik proyek ini dari Mixpanel ke A7s dalam dua tahap. Sekarang selesaikan Tahap 1 dan jalankan pemeriksaan. BERHENTI sebelum menghapus Mixpanel.

Tahap 1 — Pasang kedua alat berdampingan dan kirim peristiwa ke keduanya. JANGAN hapus Mixpanel dahulu:
- Tambahkan dua baris berikut sesuai urutannya ke dalam <head> setiap halaman, masing-masing satu kali:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Skrip menghitung tampilan halaman dan perpindahan rute SPA secara otomatis. Jangan tambahkan pemanggilan pageview manual.
- Di samping setiap `mixpanel.track(name, props)` untuk peristiwa pemasaran/konversi, tambahkan `window.a7s?.(name, cleanProps)`; hapus email, nama, userId, dan PII lainnya.
- Lewati `mixpanel.track_pageview()`, `mixpanel.identify()`, dan `mixpanel.people.*()`.
- Perhatikan apakah Mixpanel masih diperlukan di dalam layar produk yang sudah terautentikasi sebelum penghapusan tahap 2.
- Jangan kirim alamat email, nama, atau data pribadi lainnya ke A7s.
- Jalankan pemeriksaan tipe/pengujian proyek, lalu cantumkan file yang diubah serta setiap peristiwa yang dipetakan atau dilewati.

Tahap 2, HANYA setelah saya memeriksa kesesuaian data dan memberi konfirmasi tegas: menghapus bagian `mixpanel-browser` / cuplikan CDN, `mixpanel.init()`, dan panggilan ke situs pemasaran `mixpanel.*()`.
```
