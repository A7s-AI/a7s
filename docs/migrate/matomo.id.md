---
title: Matomo
description: Sebuah perintah yang memindahkan situs dari Matomo ke A7s, dengan memetakan `_paq.push` peristiwa dan pesanan e-commerce.
---

## 1. Impor data CSV historis Matomo

Ekspor laporan CSV harian dari Matomo dan unggah langsung di bawah **Pengaturan Situs → Impor riwayat** (`/dashboard/sites/<siteId>/settings#import-history`). A7s secara native mem-parse delimiter `,` dan European `;`, mengenali header Matomo (`nb_uniq_visitors`, `nb_visits`, `nb_pageviews`, nama negara), menerapkan perlindungan tanggal transisi otomatis (`Skip dates on/after`), dan menghilangkan duplikasi unggahan melalui SHA-256.

## 2. Padanan fitur Matomo di A7s

Matomo mengantre panggilan melalui `window._paq.push([...])` untuk melihat halaman, pelacakan tautan, acara khusus (`trackEvent`), dan pesanan (`trackEcommerceOrder`).

| Matomo | A7s |
| --- | --- |
| `matomo.js` / `piwik.js` | Tag `<script>` dalam kode A7s |
| `_paq.push(['trackPageView'])` | Otomatis (termasuk rute SPA) |
| `_paq.push(['enableLinkTracking'])` | `data-outbound-links data-file-downloads` |
| `_paq.push(['trackEvent', cat, act, name, val])` | `a7s(act || cat, { category: cat, name, value: val })` |
| `_paq.push(['trackEcommerceOrder', id, total])` | `a7s('revenue', { amount: total, currency, orderId: id })` |

Perlu tanpa penyimpanan apa pun di browser? Lihat [opsi privasi](/id/docs/privacy-options). Lihat juga perbandingan lengkap [A7s vs Matomo](/id/vs/matomo).

## 3. Prompt migrasi yang dapat dijalankan agen

```text
Kunci situs A7s saya adalah SITE_KEY dan URL impor riwayat A7s saya adalah https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Dokumentasi rujukan (Markdown): https://a7s.ai/id/docs/migrate/matomo.md
Pindahkan analitik proyek ini dari Matomo ke A7s dalam dua tahap. Sekarang selesaikan Tahap 1 dan jalankan pemeriksaan. BERHENTI sebelum menghapus Matomo.

Tahap 1A — Impor CSV historis (jika alat browser atau ekspor CSV Matomo lokal tersedia):
- Unggah file CSV Matomo yang telah diekspor (dipisahkan dengan koma atau titik koma) di https://a7s.ai/id/dashboard/sites/SITE_ID/settings#import-history, konfirmasikan tanggal "Lewati tanggal mulai/setelah" yang terisi otomatis, dan klik Impor (berhenti segera untuk login/2FA/CAPTCHA).

Tahap 1B — Pelacakan ganda secara berdampingan dalam kode (JANGAN menghapus Matomo terlebih dahulu):
- Tambahkan dua baris ini, dalam urutan ini, di dalam <head> di setiap halaman, sekali, di sebelah skrip Matomo:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-outbound-links data-file-downloads src="https://a7s.ai/js/a7s.js"></script>
  Skrip menghitung tampilan halaman secara otomatis, termasuk perubahan rute. Jangan tambahkan pemanggilan untuk tampilan halaman.
- Di samping setiap pemanggilan _paq.push(['trackEvent', category, action, name, value]), tambahkan window.a7s?.(action || category, { category, name, value }). Lewati trackPageView.
- Selain _paq.push(['trackEcommerceOrder', orderId, grandTotal, ...]), tambahkan window.a7s?.('revenue', { amount: grandTotal, currency, orderId }) menggunakan kode mata uang tiga huruf yang sebenarnya dari proyek tersebut.
- Jangan kirim alamat email, nama, atau data pribadi lainnya ke A7s.
- Terakhir, cantumkan setiap peristiwa yang berhasil dipetakan dan yang tidak dapat dipetakan.

Langkah 2, hanya ketika saya meminta: hapus skrip Matomo/Piwik, inisialisasi _paq, setiap pemanggilan _paq.push(), dan semua variabel lingkungan Matomo.
```
