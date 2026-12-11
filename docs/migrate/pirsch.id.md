---
title: Pirsch Analytics
description: Panduan dua tahap untuk memindahkan analitik dari Pirsch Analytics ke A7s tanpa kehilangan data, melacak perayap AI, dan mengaitkan pendapatan dengan sumber kunjungan. Panduan ini dapat diikuti sendiri atau dijalankan oleh agen AI.
---

## 1. Impor data historis dari Pirsch Analytics

Ekspor file CSV harian Anda dari Pirsch (**Pengaturan → Ekspor** atau ekspor CSV melalui API) dan unggah ke **Pengaturan Situs → Impor riwayat** `/dashboard/sites/<siteId>/settings#import-history`. A7s secara otomatis mendeteksi tanggal, pengunjung, tampilan, jalur, dan sumber lalu lintas dengan perlindungan otomatis dan deduplikasi SHA-256 `Skip dates on/after`.

## 2. Padanan fitur Pirsch Analytics di A7s

Pirsch memuat `pa.js` dari `api.pirsch.io` (ukuran terukur `3.37 KB` gzip) dan melacak peristiwa khusus melalui `pirsch(name, { meta })` atau atribut `data-pirsch-event`.

| Pirsch Analytics | A7s |
| --- | --- |
| Skrip Pirsch (`api.pirsch.io/pa.js`, `data-code`) | Skrip A7s (`https://a7s.ai/js/a7s.js`, `data-site`) |
| `pirsch('Signup', { meta: { plan: 'pro' } })` | `a7s('Signup', { plan: 'pro' })` |
| `data-pirsch-event="CTA"` | `data-a7s-event="CTA"` |
| Fitur middleware di sisi server `pirsch-sdk` | Opsional: API sisi server A7s (`/docs/server-side`) + tag antarmuka pengguna 1.95 KB |

Perlu tanpa penyimpanan apa pun di browser? Lihat [opsi privasi](/id/docs/privacy-options). Lihat juga perbandingan lengkap kami antara [A7s vs Pirsch Analytics](/id/vs/pirsch) yang telah diuji secara langsung.

## 3. Prompt migrasi yang dapat dijalankan agen

```text
Kunci situs A7s saya adalah SITE_KEY dan URL impor riwayat A7s saya adalah https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Dokumentasi rujukan (Markdown): https://a7s.ai/id/docs/migrate/pirsch.md
Pindahkan analitik proyek ini dari Pirsch Analytics ke A7s dalam dua tahap. Sekarang selesaikan Tahap 1 dan jalankan pemeriksaan. BERHENTI sebelum menghapus Pirsch Analytics.

Tahap 1 — Pasang kedua alat berdampingan dan kirim peristiwa ke keduanya. JANGAN hapus Pirsch Analytics dahulu:
- Tambahkan dua baris berikut sesuai urutannya ke dalam <head> setiap halaman, masing-masing satu kali:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Skrip menghitung tampilan halaman dan perpindahan rute SPA secara otomatis. Jangan tambahkan pemanggilan pageview manual.
- Di dalam try/catch, tambahkan `window.a7s?.(name, meta)` di samping setiap `pirsch(name, { meta })`. Lewati data duration/non_interactive kecuali memang bermakna.
- Selain setiap atribut `data-pirsch-event` DOM, tambahkan `data-a7s-event` dengan nama acara yang sama.
- Biarkan panggilan SDK Pirsch di sisi server tetap tidak berubah selama Tahap 1, dan daftarkan semua rute yang hanya ada di sisi server.
- Jangan kirim alamat email, nama, atau data pribadi lainnya ke A7s.
- Jalankan pemeriksaan tipe/pengujian proyek, lalu cantumkan file yang diubah serta setiap peristiwa yang dipetakan atau dilewati.

Tahap 2, HANYA setelah saya memeriksa kesesuaian data dan memberi konfirmasi tegas: hapus impor `api.pirsch.io/pa.js`, `pirsch-sdk`, semua panggilan `pirsch()`, atribut `data-pirsch-*`, dan variabel lingkungan Pirsch.
```
