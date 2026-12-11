---
title: Google Analytics 4
description: Impor riwayat GA4 Anda hanya dengan satu klik melalui Google OAuth (atau CSV GA4) dan biarkan agen pemrograman Anda memigrasikan gtag.js ke A7s dengan lancar.
---

Proses berpindah dari Google Analytics 4 ke A7s melibatkan dua langkah: **mengimpor data harian GA4 Anda sebelumnya hanya dengan satu klik**, dan **mengganti `gtag.js` snippet Anda dengan `< 2 KB` skrip A7s** (pertama dengan menempatkannya berdampingan, sehingga Anda dapat memverifikasi angka sebelum menghapus GA4).

## 1. Impor riwayat GA4 hanya dengan sekali klik (tanpa kehilangan data)

Sebelum mengubah kode, impor riwayat GA4 ke A7s agar grafik 30 hari, 12 bulan, dan seluruh periode sudah lengkap sejak hari pertama:

### Opsi A: Impor langsung melalui Google OAuth dengan 1 klik (disarankan)

1. Buka **Pengaturan → Integrasi** (atau **Pengaturan Situs → `#ga4-import`** di situs Anda) dan klik **Hubungkan Google Analytics 4** untuk masuk menggunakan Google OAuth dengan akses baca-saja saja (`analytics.readonly`).
2. Pilih properti GA4 Anda yang sudah terhubung secara otomatis, lalu klik **Impor riwayat GA4**.
3. A7s secara otomatis mencatat tanggal akhir impor sebelum acara A7s pertama Anda (mencegah penghitungan ganda pada tanggal perubahan), dan menyinkronkan hingga **2 tahun** data harian, halaman, sumber, saluran, negara, perangkat, peramban, sistem operasi, dan acara ke ClickHouse secara idempoten.

### Opsi B: Unggah file CSV hasil ekspor GA4 secara langsung

Jika Anda tidak dapat memberikan akses OAuth (atau hanya memiliki spreadsheet yang telah diekspor), buka **Pengaturan Situs → `#import-history`** dan unggah file CSV GA4 Anda secara langsung. A7s secara otomatis melewati baris komentar metadata pertama dari GA4, mengonversi `#` tanggal, memetakan nama negara (seperti `YYYYMMDD`, `United States`, `Germany`) ke kode ISO-2, dan mengenali `Taiwan`, `Active users`, `Views`, `Page path`, `Session source`, `Device category`, dan `Event name`.

Lihat [Integrasi](/id/docs/integrations#google-analytics-4) untuk detail lengkap dan pemecahan masalah.

## 2. Bagaimana GA4 berhubungan dengan A7s

GA4 dimuat melalui `gtag.js` (`googletagmanager.com/gtag/js?id=G-…`) atau Google Tag Manager.

| GA4 | A7s |
| --- | --- |
| Cuplikan `gtag.js` (~50 KB) | Tag skrip A7s (`< 2 KB` setelah kompresi gzip) |
| jumlah tampilan halaman secara otomatis & perubahan riwayat SPA | tampilan halaman otomatis & perubahan rute SPA |
| pengukuran yang ditingkatkan (klik ke luar, unduhan file, kedalaman gulir, pengiriman formulir) | Atribut HTML untuk pendaftaran: `data-outbound-links`, `data-file-downloads`, `data-scroll-depth`, `data-form-submissions` |
| `gtag('event', 'sign_up', { method: 'email' })` | `a7s('sign_up', { method: 'email' })` |
| `gtag('event', 'purchase', { value, currency, transaction_id })` | asli [Stripe / Creem / Waffo / Dodo Payments connector](/id/docs/revenue) (disarankan), atau `a7s('revenue', { amount: value, currency, orderId: transaction_id })` |
| ID pengguna dan properti pengguna | dihilangkan secara sengaja — Kamera A7s tidak pernah mencatat informasi identitas pribadi. |

## 3. Instruksi migrasi untuk agen AI

Tempelkan kode ini ke dalam Claude Code, Codex, Cursor, atau OpenClaw (ganti `SITE_KEY` dan `SITE_ID`):

```text
Kunci situs A7s saya adalah SITE_KEY, dan URL impor GA4 untuk A7s saya adalah https://a7s.ai/id/dashboard/sites/SITE_ID/settings#ga4-import.
Dokumentasi rujukan (Markdown): https://a7s.ai/id/docs/migrate/google-analytics.md
Pindahkan analisis proyek ini dari Google Analytics 4 ke A7s dalam dua tahap. Selesaikan Tahap 1 sekarang, lakukan pengecekan, dan HENTIK sebelum menghapus GA4.

Tahap 1A — Impor GA4 historis (jika alat browser atau ekspor CSV GA4 lokal tersedia):
- Pilihan (OAuth): Buka https://a7s.ai/id/dashboard/sites/SITE_ID/settings#ga4-import, hubungkan Google Analytics 4 (hentikan segera jika muncul tanda masuk Google, 2FA, atau CAPTCHA), konfirmasi properti yang sesuai dan otomatis mengisi tanggal "Lewati tanggal mulai/sesudah" pada tanggal perubahan, lalu klik "Impor riwayat GA4".
- Opsi Cadangan (CSV): Unggah ekspor CSV GA4 langsung di https://a7s.ai/id/dashboard/sites/SITE_ID/settings#import-history (A7s secara otomatis melewati komentar "# di awal dan memproses tanggal dalam format YYYYMMDD).

Tahap 1B — Pelacakan ganda secara berdampingan dalam kode (JANGAN dihapus GA4 saat ini):
- Tambahkan dua baris ini, dalam urutan ini, di dalam <head> di setiap halaman, sekali, di sebelah kode GA4 yang sudah ada:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-outbound-links data-file-downloads data-scroll-depth src="https://a7s.ai/js/a7s.js"></script>
  Skrip ini secara otomatis menghitung jumlah tampilan halaman dan perubahan rute SPA. Jangan menambahkan panggilan manual untuk menghitung tampilan halaman.
- Di samping setiap panggilan gtag('event', name, params), tambahkan window.a7s?.(name, props) di dalam blok try/catch, dengan tetap mempertahankan hingga 16 parameter skalar (string, angka, atau boolean). Biarkan panggilan gtag tetap seperti semula.
- Selain gtag('event', 'purchase', ...), tambahkan window.a7s?.('revenue', { amount: value, currency, orderId: transaction_id }) — atau catat jika pembayaran akan disinkronkan langsung melalui konektor Stripe/Creem/Waffo/Dodo milik A7s.
- Jangan pernah memberikan informasi seperti `user_id`, alamat email, nama, atau data pribadi lainnya kepada A7s, dan jangan pernah mencetak atau menyimpan informasi rahasia.
- Jika GA4 berjalan melalui Google Tag Manager, jangan mengedit wadah GTM; sebaliknya, berikan daftar tag dan pemicu mana yang sebaiknya saya tinjau.
- Jalankan pemeriksaan tipe dan pengujian, serta laporkan file yang telah dimodifikasi, peristiwa yang dipetakan/tidak dipetakan, serta rentang tanggal dan jumlah baris yang diimpor dari GA4.

Tahap 2 — Pembersihan total (HANYA ketika saya secara eksplisit meminta setelah pemeriksaan kesesuaian selama 24–72 jam):
Hapus gtag.js, ID pengukuran GA4, setiap gtag() panggilan, serta semua paket dan variabel lingkungan GA4.
```

## Setelah peralihan

Bandingkan A7s dengan GA4 selama beberapa hari (atau minta bantuan AI Anda melalui [MCP / Minta AI](/id/docs/mcp) untuk memeriksa kedua sisi). Pengaturan yang hanya ada di antarmuka pengguna Google, seperti tautan Google Ads atau audiens iklan, tidak memiliki padanan dalam kode; setelah Anda menyelesaikan Tahap 2, hapus juga GTM jika hanya berfungsi untuk GA4.
