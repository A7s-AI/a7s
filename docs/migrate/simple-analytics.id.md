---
title: Simple Analytics
description: Sebuah perintah yang memindahkan situs dari Simple Analytics ke A7s, termasuk pengaturan `sa_event` dan peristiwa otomatis.
---

## 1. Impor data CSV historis dari Simple Analytics

Ekspor file CSV harian dari Simple Analytics dan unggah langsung di bawah **Pengaturan Situs → Riwayat Impor** (`/dashboard/sites/<siteId>/settings#import-history`). A7s secara otomatis mendeteksi `path`, `referrer`, `country_code`, `device_type`, `browser_name`, `os_name`, `visitors`, dan `pageviews`, menerapkan perlindungan tanggal transisi otomatis (`Skip dates on/after`), dan menghilangkan duplikasi unggahan melalui SHA-256.

## 2. Padanan fitur Simple Analytics di A7s

Simple Analytics memuat `latest.js` (dan opsional `auto-events.js`) serta mengirimkan peristiwa khusus melalui `window.sa_event(name, metadata)`.

| Simple Analytics | A7s |
| --- | --- |
| `latest.js` tag `<script>` | Tag `<script>` dalam kode A7s |
| `auto-events.js` (ke arah keluar / unduhan) | `data-outbound-links data-file-downloads` |
| `sa_event('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| `data-sa-link-event="name"` | `data-a7s-event="name"` |

Apakah Anda membutuhkan penyimpanan browser yang minimal? Lihat [opsi privasi](/id/docs/privacy-options). Lihat juga perbandingan lengkap [perbandingan A7s vs Simple Analytics](/id/vs/simple-analytics).

## 3. Instruksi migrasi untuk agen AI

```text
Kunci situs A7s saya adalah SITE_KEY dan URL impor riwayat A7s saya adalah https://a7s.ai/id/dashboard/sites/SITE_ID/settings#import-history.
Dokumentasi rujukan (Markdown): https://a7s.ai/id/docs/migrate/simple-analytics.md
Pindahkan analitik proyek ini dari Simple Analytics ke A7s dalam dua tahap. Sekarang selesaikan Tahap 1 dan jalankan pemeriksaan. BERHENTI sebelum menghapus Simple Analytics.

Tahap 1A — Impor CSV historis (jika alat browser atau ekspor CSV Simple Analytics lokal tersedia):
- Unggah file CSV Simple Analytics yang telah diekspor di https://a7s.ai/id/dashboard/sites/SITE_ID/settings#import-history, konfirmasikan tanggal "Lewati tanggal mulai/sesudah" yang terisi otomatis, dan klik Impor (berhenti segera untuk login/2FA/CAPTCHA).

Tahap 1B — Pelacakan ganda secara berdampingan dalam kode (JANGAN menghapus Simple Analytics terlebih dahulu):
- Tambahkan dua baris ini, dalam urutan ini, di dalam <head> di setiap halaman, sekali, di samping skrip Simple Analytics:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-outbound-links data-file-downloads src="https://a7s.ai/js/a7s.js"></script>
  Skrip ini menghitung jumlah tampilan halaman secara otomatis, termasuk perubahan rute. Jangan menambahkan panggilan untuk menghitung tampilan halaman.
- Di samping setiap panggilan `window.sa_event?.(name, metadata)`, tambahkan window.a7s?.(name, metadata).
- Untuk tautan/tombol yang membawa data-sa-link-event="nama", juga tambahkan data-a7s-event="nama".
- Jangan mengirimkan alamat email, nama, atau data pribadi lainnya ke A7s.
- Pada akhirnya, buat daftar semua acara yang telah Anda catat, serta acara-acara yang tidak dapat Anda catat.

Langkah 2, hanya ketika saya meminta: hapus skrip terbaru Simple Analytics yaitu .js / auto-events.js, setiap sa_event() panggilan, atribut data-sa-*, dan tag piksel noscript.
```
