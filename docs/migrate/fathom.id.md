---
title: Fathom Analytics
description: Sebuah perintah yang memindahkan situs dari Fathom Analytics ke A7s, termasuk nilai acara dan pendapatan.
---

## 1. Impor data CSV historis Fathom

Ekspor file CSV harian Anda dari Fathom (total, halaman, sumber, perangkat, peramban, atau negara) dan unggah langsung di bawah **Pengaturan Situs → Riwayat Impor** (`/dashboard/sites/<siteId>/settings#import-history`). A7s secara otomatis mengenali nama kolom Fathom (`uniques`, `pageviews`, `pathname`, `referrer_hostname`, nama negara), menghilangkan URL lengkap untuk jalur yang bersih, menerapkan tanggal transisi otomatis (`Skip dates on/after`) untuk mencegah penghitungan ganda, dan menghilangkan duplikasi unggahan melalui SHA-256.

## 2. Bagaimana peta Fathom berhubungan dengan A7s

Fathom memuat `script.js` dari `cdn.usefathom.com` (atau domain khusus) dan melacak tujuan melalui `fathom.trackEvent(name, { _value })` (di mana `_value` biasanya dalam sen).

| Fathom Analytics | A7s |
| --- | --- |
| Tag `<script>` Fathom (`data-site`) | Tag `<script>` A7s (`data-site`) |
| `fathom.trackEvent('Signup')` | `a7s('Signup')` |
| `fathom.trackEvent('Purchase', { _value: 2900 })` | `a7s('revenue', { amount: 29, currency: 'USD', orderId })` |
| `fathom.trackPageview()` | Otomatis saat terjadi perubahan pada History API |

Apakah Anda membutuhkan penyimpanan browser yang minimal? Lihat [opsi privasi](/id/docs/privacy-options). Lihat juga perbandingan lengkap [A7s vs Fathom Analytics](/id/vs/fathom).

## 3. Instruksi migrasi untuk agen AI

```text
Kunci situs A7s saya adalah SITE_KEY dan URL impor riwayat A7s saya adalah https://a7s.ai/id/dashboard/sites/SITE_ID/settings#import-history.
Dokumentasi rujukan (Markdown): https://a7s.ai/id/docs/migrate/fathom.md
Pindahkan analisis proyek ini dari Fathom Analytics ke A7s dalam dua tahap. Selesaikan Tahap 1 sekarang, lakukan pengecekan, dan HENTIK sebelum menghapus Fathom.

Tahap 1A — Impor CSV historis (jika alat browser atau ekspor CSV Fathom lokal tersedia):
- Unggah file CSV Fathom yang telah diekspor di https://a7s.ai/id/dashboard/sites/SITE_ID/settings#import-history, konfirmasikan tanggal "Lewati tanggal mulai/sesudah" yang terisi otomatis, dan klik Impor (berhenti segera untuk login/2FA/CAPTCHA).

Tahap 1B — Pelacakan ganda secara berdampingan dalam kode (JANGAN menghapus Fathom terlebih dahulu):
- Tambahkan dua baris ini, dalam urutan ini, di dalam <head> di setiap halaman, sekali, di sebelah skrip Fathom Analytics:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Skrip ini menghitung jumlah tampilan halaman secara otomatis, termasuk perubahan rute. Jangan menambahkan panggilan untuk menghitung tampilan halaman.
- Di samping setiap panggilan fathom.trackEvent(name) tanpa biaya, tambahkan window.a7s?.(name).
- Ketika fathom.trackEvent(name, { _value }) mewakili pembayaran yang telah selesai (Fathom menyimpan dalam sen), tambahkan window.a7s?.('revenue', { amount: _value / 100, currency, orderId }) menggunakan mata uang yang sebenarnya dan ID pesanan (beri tahu saya jika salah satunya tidak tersedia, daripada menebak).
- Lewati fathom.trackPageview() karena kamera A7s sudah mencatat transisi rute SPA.
- Jangan mengirimkan alamat email, nama, atau data pribadi lainnya ke A7s.
- Pada akhirnya, buat daftar semua acara yang telah Anda catat, serta acara-acara yang tidak dapat Anda catat.

Langkah 2, hanya ketika saya bertanya: hapus skrip Fathom, impor fathom-client, setiap panggilan *(), dan variabel lingkungan terkait.
```
