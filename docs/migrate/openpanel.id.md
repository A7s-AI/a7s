---
title: OpenPanel
description: Panduan dua tahap untuk memindahkan analitik dari OpenPanel ke A7s tanpa kehilangan data, melacak perayap AI, dan mengaitkan pendapatan dengan sumber kunjungan. Panduan ini dapat diikuti sendiri atau dijalankan oleh agen AI.
---

## 1. Impor data historis dari OpenPanel

Ekspor ringkasan CSV historis dari OpenPanel dan unggah ke **Pengaturan Situs → Impor riwayat** (`/dashboard/sites/<siteId>/settings#import-history`). A7s secara otomatis mengatur tanggal perubahan dan menghilangkan duplikasi baris melalui SHA-256.

## 2. Padanan fitur OpenPanel di A7s

OpenPanel sedang dimuat `op1.js` dari `openpanel.dev` (`3.58 KB` gzip diukur — 1,8 kali lebih berat daripada A7s) atau `@openpanel/web` dan melacak acara melalui `op.track(name, props)`.

| OpenPanel | A7s |
| --- | --- |
| `openpanel.dev/op1.js` atau `<OpenPanelComponent />` | Skrip A7s (`1.95 KB` gzip, tanpa menambah ukuran bundel React) |
| `op.track('checkout_started', { plan })` | `a7s('checkout_started', { plan })` |
| `op.screenView()` | Otomatis saat rute berubah melalui History API |
| `op.identify({ email })` | Lewati data pribadi (PII) — tetap gunakan A7s tanpa cookie dan tanpa banner GDPR |

Perlu tanpa penyimpanan apa pun di browser? Lihat [opsi privasi](/id/docs/privacy-options). Lihat juga perbandingan lengkap kami antara [A7s vs OpenPanel](/id/vs/openpanel) yang telah diuji secara langsung.

## 3. Prompt migrasi yang dapat dijalankan agen

```text
Kunci situs A7s saya adalah SITE_KEY dan URL impor riwayat A7s saya adalah https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Dokumentasi rujukan (Markdown): https://a7s.ai/id/docs/migrate/openpanel.md
Pindahkan analitik proyek ini dari OpenPanel ke A7s dalam dua tahap. Sekarang selesaikan Tahap 1 dan jalankan pemeriksaan. BERHENTI sebelum menghapus OpenPanel.

Tahap 1 — Pasang kedua alat berdampingan dan kirim peristiwa ke keduanya. JANGAN hapus OpenPanel dahulu:
- Tambahkan dua baris berikut sesuai urutannya ke dalam <head> setiap halaman, masing-masing satu kali:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Skrip menghitung tampilan halaman dan perpindahan rute SPA secara otomatis. Jangan tambahkan pemanggilan pageview manual.
- Salin setiap panggilan `op.track(name, props)` atau `window.op('track', name, props)` ke `window.a7s?.(name, props)` (hilangkan semua bidang PII).
- Lewati `op.screenView()` (aplikasi secara otomatis melacak rute SPA) dan lewati `op.identify()` / `op.setGlobalProperties()` yang berisi data pribadi.
- Jangan kirim alamat email, nama, atau data pribadi lainnya ke A7s.
- Jalankan pemeriksaan tipe/pengujian proyek, lalu cantumkan file yang diubah serta setiap peristiwa yang dipetakan atau dilewati.

Tahap 2, HANYA setelah saya memeriksa kesesuaian data dan memberi konfirmasi tegas: menghapus paket `openpanel.dev/op1.js`, `@openpanel/web` / `@openpanel/nextjs`, semua panggilan `op.*()`, dan ID klien OpenPanel.
```
