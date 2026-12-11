---
title: Umami
description: Impor data historis Umami (file CSV data mentah yang secara otomatis dibagi menjadi 8 tabel atau file CSV ringkasan), dan biarkan agen pemrograman Anda memigrasikan kode Anda dari Umami ke A7s.
---

Proses berpindah dari Umami (Cloud atau self-hosted) ke A7s melibatkan dua langkah: **mengimpor data historis Umami Anda hanya dengan satu klik**, dan **menambahkan bagian `< 2 KB` A7s di samping Umami** untuk mencerminkan peristiwa dan pendapatan khusus dengan bersih sebelum melakukan transisi.

## 1. Impor data historis Umami hanya dengan sekali klik

Buka **Pengaturan Situs → Riwayat Impor** (`/dashboard/sites/<siteId>/settings#import-history`) dan unggah file CSV Umami Anda secara langsung — A7s mendukung kedua format ekspor Umami secara bawaan:

### Opsi A: Data Umami mentah `website_event` dalam format CSV (disarankan – secara otomatis dibagi menjadi hingga 8 tabel)

Jika Anda mengekspor data peristiwa mentah dari Umami Cloud atau database Postgres/MySQL yang Anda host sendiri (`website_event` bergabung dengan `session`), unggah **satu file CSV** secara langsung. Ketika A7s melihat stempel waktu + kolom-kolom dimensi tanpa total yang telah diagregasi sebelumnya, maka secara otomatis ia mengagregasi berdasarkan hari + `session_id` di peramban Anda dan memperluasnya hingga **8 meja lipat untuk penggunaan sehari-hari**:

- **Kolom untuk waktu yang diperlukan**: `created_at` (atau `timestamp` / `date`, format ISO-8601 atau `YYYY-MM-DD`)
- **Kolom deduplikasi yang direkomendasikan**: `session_id` (menghitung jumlah pengunjung unik setiap hari)
- **Dimensi yang terdeteksi secara otomatis**: `url_path` → halaman, `referrer_domain` → sumber, `country` → negara, `device` → perangkat, `browser` → peramban, `os` → sistem operasi, `event_name` + `event_type` (`2` atau tidak kosong `event_name`) → acara khusus.

Contoh ekspor cepat Postgres yang di-host sendiri:

```sql
\copy (
  SELECT e.created_at, e.session_id, e.url_path, e.referrer_domain,
         s.country, s.device, s.browser, s.os, e.event_type, e.event_name
  FROM website_event e
  JOIN session s ON s.session_id = e.session_id
  WHERE e.website_id = '<YOUR_UMAMI_WEBSITE_ID>'
) TO 'umami-export.csv' WITH CSV HEADER;
```

### Opsi B: Ringkasan harian dalam format CSV

Anda juga dapat mengunggah file CSV ringkasan harian yang berisi `date` + `visitors` / `pageviews` (dan kolom dimensi opsional seperti `url_path`, `referrer_domain`, `country`, `device`, `browser`, `os`, atau `event_name`).

**Keamanan saat transisi**: Konfirmasikan tanggal yang diisi secara otomatis **"Tanggal mulai/setelah"** (tanggal pertama tanggal lokal yang menerima acara langsung) sebelum mengklik **"Impor".** Mengunggah ulang file yang sama secara otomatis akan diduplikasi melalui SHA-256.

## 2. Padanan fitur Umami di A7s

| Umami | A7s |
| --- | --- |
| Skrip Umami (`data-website-id`) | Tag skrip A7s (`data-site`) |
| `umami.track('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| `data-umami-event="signup"` dengan `data-umami-event-plan="pro"` | sebuah penanganan klik yang memanggil `a7s('signup', { plan: 'pro' })` |
| `umami.track('checkout', { revenue: 19.99, currency: 'USD' })` | asli [Stripe / Creem / Waffo / Dodo (konektor)](/id/docs/revenue) atau `a7s('revenue', { amount: 19.99, currency: 'USD', orderId: '…' })` |
| `umami.identify(…)` | dihilangkan — A7s tidak pernah mengidentifikasi individu tertentu |

Umami tidak menyimpan data apa pun di browser. A7s secara default menyimpan ID acak dari pihak pertama; jika Anda menginginkan penyimpanan browser tanpa cookie, aktifkan mode [tanpa cookie](/id/docs/privacy-options).

## 3. Instruksi migrasi untuk agen AI

Tempelkan kode ini ke dalam Claude Code, Codex, Cursor, atau OpenClaw (ganti `SITE_KEY` dan `SITE_ID`):

```text
Kunci situs A7s saya adalah SITE_KEY dan URL impor riwayat A7s saya adalah https://a7s.ai/id/dashboard/sites/SITE_ID/settings#import-history.
Dokumentasi rujukan (Markdown): https://a7s.ai/id/docs/migrate/umami.md
Pindahkan analitik proyek ini dari Umami ke A7s dalam dua tahap. Sekarang selesaikan Tahap 1 dan jalankan pemeriksaan. BERHENTI sebelum menghapus Umami.

Tahap 1A — Impor data historis (jika alat browser atau ekspor CSV Umami lokal tersedia):
- Ekspor file CSV "Umami" dari situs web saya (file CSV "website_event" mentah dengan kolom `created_at`, `session_id`, `url_path`, `referrer_domain`, `country`, `device`, `browser`, `os`, `event_type`, dan `event_name` — atau file CSV ringkasan harian). Hentikan proses segera jika diperlukan login, 2FA, atau CAPTCHA.
- Buka https://a7s.ai/id/dashboard/sites/SITE_ID/settings#import-history, verifikasi tanggal "lewati tanggal mulai/setelah" yang otomatis terisi, unggah file CSV secara langsung (A7s secara otomatis membagi file CSV acara mentah menjadi hingga 8 tabel ringkasan), klik "Impor", dan tunggu hingga setiap tabel menunjukkan "OK".

Tahap 1B — Pelacakan ganda secara berdampingan dalam kode (JANGAN menghapus "Umami" terlebih dahulu):
- Tambahkan dua baris ini, dalam urutan ini, di dalam <head> di setiap halaman, sekali, di sebelah tulisan "Umami":
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Skrip ini secara otomatis menghitung jumlah tampilan halaman dan transisi rute SPA. Jangan menambahkan panggilan manual untuk menghitung tampilan halaman.
- Di samping setiap panggilan umami.track(name, data), tambahkan window.a7s?.(name, data) di dalam blok try/catch dengan hingga 16 nilai skalar (string, angka, boolean). Pertahankan panggilan "Umami" seperti semula.
- Untuk elemen dengan atribut `data-umami-event`, tambahkan penanganan klik yang memanggil window.a7s?.(name, props) menggunakan atribut `data-umami-event-*`.
- Di mana Umami menerima pendapatan dan mata uang, tambahkan window.a7s?.('revenue', { amount, currency, orderId }) menggunakan ID pesanan yang sebenarnya. (Berikan saya ID pesanan yang sebenarnya, bukan membuat sendiri).
- Jangan pernah mengabaikan rasa umami.identify() data, email, atau nama-nama, serta rahasia lainnya, ke A7s. Jangan pernah mencetak atau membagikan informasi rahasia.
- Jalankan pemeriksaan dan pengujian, serta laporkan file yang telah dimodifikasi, peristiwa yang telah dipetakan/tidak dipetakan, serta jumlah baris historis yang telah diimpor.

Tahap 2 — Pembersihan total (HANYA ketika saya secara eksplisit meminta setelah pemeriksaan kesesuaian selama 24–72 jam):
Hapus skrip "Umami", setiap panggilan dan atribut `data-umami-*`, serta semua variabel lingkungan Umami.
```
