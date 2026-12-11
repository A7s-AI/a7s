---
title: Migrasi dari alat lain
description: Playbook yang dapat dijalankan oleh manusia dan agen untuk mengimpor data historis dari GA4, Plausible, Umami, Fathom, Simple Analytics, atau Matomo, serta memigrasikan kode Anda ke A7s dengan bersih.
---

Migrasi ke A7s dirancang sehingga **baik Anda atau agen pengkodean Anda** (Claude Code, Codex, Cursor, OpenClaw) dapat menyelesaikan migrasi secara menyeluruh tanpa kehilangan satu hari pun data. Setiap panduan di bawah ini mengikuti **protokol keamanan dua tahap**:

1. **Tahap 1 — Impor riwayat + pelacakan ganda secara berdampingan.** Impor lalu lintas sebelumnya ke A7s terlebih dahulu (dengan perlindungan tanggal transisi otomatis sehingga lalu lintas langsung tidak dihitung dua kali), kemudian tambahkan `< 2 KB` Cuplikan A7s di samping alat yang Anda gunakan saat ini, dan pantulkan acara interaktif ke kedua alat tersebut. Belum ada data yang dihapus.
2. **Tahap 2 — Verifikasi dan migrasi.** Bandingkan angka selama 24–72 jam (di dasbor atau secara otomatis melalui A7s MCP / HTTP API), lalu hapus bagian analitik lama hanya setelah persetujuan eksplisit.

## Impor data historis dengan satu klik (alat yang didukung)

A7s menyimpan riwayat harian yang digabungkan **selamanya** untuk setiap paket, dan menerima impor data historis dari semua alat analisis utama melalui **Pengaturan Situs**:

| Alat saat ini | Metode impor dalam A7s | Apa saja yang diimpor secara otomatis |
| --- | --- | --- |
| **Google Analytics 4 (GA4)** | **Unggah CSV ke GA4 dengan 1 klik** (`Site Settings → #ga4-import`) *atau* **Unggah menggunakan Google OAuth** (`#import-history`) | Sampai dengan total harian selama 2 tahun, halaman, sumber, saluran, negara, perangkat, peramban, sistem operasi, dan acara. Fitur unggah CSV juga menghapus komentar di awal `#`, mem-parse tanggal `YYYYMMDD`, dan memetakan nama negara ke ISO-2. |
| **Kemungkinan (Cloud atau CE)** | **Hapus seluruh arsip `.zip`** (`#import-history`) | Membuka dan mengimpor semua 8 tabel inti (`visitors`, `pages`, `sources`, `locations`, `devices`, `browsers`, `operating_systems`, `custom_events`) hanya dengan satu klik; file-file pendukung akan diabaikan secara otomatis. |
| **Umami (berbasis cloud atau di-host sendiri)** | **Hapus file CSV data acara mentah atau file CSV ringkasan harian** (`#import-history`) | Saat Anda mengunggah file CSV mentah `website_event` (`created_at`, `session_id`, `url_path`, `referrer_domain`, `country`, `device`, `browser`, `os`, `event_type`, `event_name`), secara otomatis file tersebut akan digabungkan dan dibagi menjadi hingga **8 tabel ringkasan harian** di browser sebelum diunggah. |
| **Fathom Analytics** | **Unggah file CSV** (`#import-history`) | Otomatis mendeteksi `uniques` / `pathname` / `referrer_hostname`, serta menghapus domain dan string kueri untuk menghasilkan jalur yang bersih. |
| **Analitik Sederhana** | **Unggah file CSV** (`#import-history`) | Mendeteksi secara otomatis `path`, `referrer`, `country_code`, `device_type`, `browser_name`, `os_name`, `pageviews`, `visitors`. |
| **Matomo (Piwik)** | **Unggah file CSV** (`#import-history`) | Mendukung delimiter `,` dan European `;`, serta `nb_uniq_visitors`, `nb_visits`, `nb_pageviews`, dan nama negara. |
| **Cloudflare / Alat lainnya** | **Unggah file CSV** (`#import-history`) | File CSV apa pun yang memiliki kolom tanggal (tanggal `YYYY-MM-DD`, stempel waktu ISO `YYYYMMDD`, atau `YYYY/MM/DD`) dan `visitors`/`users`/`pageviews`/`events`. |

**Fitur keamanan bawaan:**

- **Pengawas otomatis untuk transisi (`beforeDate`)**: Setelah situs Anda menerima acara A7s pertama, `#ga4-import` dan `#import-history` secara otomatis akan mengisi kolom **Tanggal untuk melewati/setelah** dengan tanggal lokal tersebut, sehingga tanggal untuk pelacakan ganda tidak akan terhitung dua kali.
- **Duplikasi data yang identik (SHA-256):** Mengunggah ulang file CSV yang sama persis atau menjalankan ulang impor tidak akan menghitung ulang baris yang sudah ada di ClickHouse.

## Skrip yang dapat dijalankan oleh agen (untuk Claude Code, Codex, Cursor & agen peramban)

Setiap halaman dokumentasi disajikan dalam format Markdown mentah dengan menambahkan `.md` (misalnya `https://a7s.ai/id/docs/migrate.md`, `https://a7s.ai/id/docs/migrate/umami.md`), dan indeks lengkap mesin tersedia di `https://a7s.ai/llms.txt`.

Jika Anda adalah agen AI yang memindahkan sebuah situs untuk pengguna, ikuti daftar periksa ini dengan tepat:

1. **Periksa kode sumber terlebih dahulu.** untuk mendeteksi alat analisis mana yang saat ini terpasang`gtag.js` (GTM, Plausible, Umami, Fathom, Simple Analytics, Matomo, PostHog, Vercel, Cloudflare, dll.) dan baca panduan khusus yang disediakan di `https://a7s.ai/id/docs/migrate/<provider>.md`.
2. **Kumpulkan informasi yang diperlukan (jangan menebak)**:
   - Kunci situs publik A7s (`s_…`) dan target A7s `siteId` (jika belum ada, tanyakan kepada pengguna atau cari di A7s).
   - Jangan pernah meminta atau mencetak kunci rahasia (`a7s_sk_…`) atau token API dalam perintah/log.
3. **Tahap 1A — Impor berdasarkan data historis** *(ketika alat browser atau file ekspor lokal tersedia)*:
   - **GA4**: Buka `https://a7s.ai/id/dashboard/sites/<siteId>/settings#ga4-import`, verifikasi koneksi Google OAuth dan properti yang sesuai, konfirmasikan tanggal transisi otomatis, dan klik **Impor riwayat GA4** (hentikan segera jika muncul permintaan login Google, 2FA, atau CAPTCHA).
   - **Mungkin / Umami / Mudah dipahami / Analitik Sederhana / Matomo**: Ekspor `.zip` atau `.csv` dari alat lama (atau gunakan file ekspor lokal yang dibuat oleh pengguna), buka `https://a7s.ai/id/dashboard/sites/<siteId>/settings#import-history`, konfirmasi **Lewati tanggal mulai/setelah**, unggah arsip/file CSV secara langsung (harus **tidak** membuka arsip Plausible secara manual `.zip` atau bagi secara manual file CSV data peristiwa mentah "Umami" — A7s dapat menangani keduanya secara otomatis), lalu klik **Impor**.
4. **Fase 1B — Pelacakan ganda secara berdampingan dalam kode (JANGAN menghapus alat lama terlebih dahulu)**:
   - Pasang stub A7s dan `<script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>` sekali di dalam folder `<head>` / tata letak. Jangan menambahkan pendengar halaman secara manual.
   - Cerminkan peristiwa khusus interaktif ke `window.a7s?.(name, props)` di dalam `try/catch` dengan filter yang sama (lewati peristiwa tampilan pasif; jangan pernah mengirimkan data pribadi seperti alamat email, nama, atau ID pengguna).
   - Jalankan pemeriksaan/pengujian proyek dan buat laporan: file yang telah dimodifikasi, peristiwa yang dipetakan/tidak dipetakan, serta rentang tanggal dan jumlah baris historis yang telah diimpor. **Kemudian, HENTIK dan tunggu persetujuan pengguna.**
5. **Fase 2 — Verifikasi kesamaan dan penghapusan yang aman (hanya setelah konfirmasi eksplisit dari pengguna)**:
   - Verifikasi angka yang diperoleh dalam 24-72 jam menggunakan A7s [Server MCP (`https://a7s.ai/mcp`)](/id/docs/mcp) atau hanya untuk membaca [HTTP API](/id/docs/api) (`Settings → API Keys`), kemudian hapus skrip, panggilan fungsi, paket, dan variabel lingkungan yang sudah ada.

## Pilih alat yang Anda gunakan saat ini

- [Plausible](/id/docs/migrate/plausible) *(1 klik `.zip` / Impor CSV + fitur bawaan `plausible-event-name=` *kompatibilitas)*
- [Google Analytics 4](/id/docs/migrate/google-analytics) *(Impor melalui Google OAuth dengan 1 klik + Dukungan file CSV GA4)*
- [Umami](/id/docs/migrate/umami) *(otomatis membagi file CSV mentah `website_event` menjadi 8 tabel + file CSV ringkasan dengan 1 klik)*
- [Fathom Analytics](/id/docs/migrate/fathom) *(Impor CSV dengan 1 klik)*
- [Analitik Sederhana](/id/docs/migrate/simple-analytics) *(Impor CSV dengan 1 klik)*
- [Matomo](/id/docs/migrate/matomo) *(1 klik `,` / `;` *Impor dari file CSV
- [DataFast](/id/docs/migrate/datafast)
- [Analitik Web Vercel](/id/docs/migrate/vercel-analytics)
- [Analitik Web Cloudflare](/id/docs/migrate/cloudflare-web-analytics)
- [PostHog](/id/docs/migrate/posthog)
- [Microsoft Clarity](/id/docs/migrate/microsoft-clarity)
- [Baidu Tongji](/id/docs/migrate/baidu-tongji)

## Harapkan adanya perbedaan kecil saat melakukan perekaman ganda.

Dua alat analisis jarang sekali sesuai dengan satu pengunjung secara persis:

- **Manusia vs. AI**: A7s memisahkan pengunjung manusia dari crawler, pengumpul data, agen, dan bot AI. Alat lain, baik secara total menghilangkan lalu lintas AI atau mencampurkan browser tanpa antarmuka ke dalam jumlah pengunjung manusia.
- **Pengunjung unik selama 7–30 hari**: Alat tanpa cookie (seperti Plausible atau Umami) mereset hash pengunjung setiap hari atau per sesi. A7s menggunakan ID acak pihak pertama secara default, sehingga pengunjung yang kembali selama beberapa hari diduplikasi setiap hari (jumlah pengunjung yang sama tetap mendekati; jumlah pengunjung unik selama 30 hari di A7s biasanya sedikit lebih rendah, kecuali jika Anda mengaktifkan [mode tanpa cookie](/id/docs/privacy-options)).
- **Kesamaan tingkat *bounce rate*:** Jangan mencerminkan peristiwa *viewport* atau *impression* yang tidak aktif ke A7s jika alat Anda sebelumnya tidak mencatatnya — peristiwa khusus yang interaktif dianggap sebagai interaksi dalam A7s.

### Alat tambahan (alternatif yang telah diuji coba pada tahun 2026 dan panduan migrasi)

**Ringan dan Privasi**

- [Analisis Pirsch](/id/docs/migrate/pirsch) · [perbandingan](/id/vs/pirsch)
- [Swetrix](/id/docs/migrate/swetrix) · [perbandingan](/id/vs/swetrix)
- [Analitik Kabin](/id/docs/migrate/cabin) · [perbandingan](/id/vs/cabin)
- [Penghitung Kambing](/id/docs/migrate/goatcounter) · [perbandingan](/id/vs/goatcounter)
- [Analitik Web Clicky](/id/docs/migrate/clicky) · [perbandingan](/id/vs/clicky)
- [Statcounter](/id/docs/migrate/statcounter) · [perbandingan](/id/vs/statcounter)
- [Analitik Web Ahrefs](/id/docs/migrate/ahrefs-web-analytics) · [perbandingan](/id/vs/ahrefs-web-analytics)

**Analisis Independen dan Analisis Pendapatan**

- [Seline](/id/docs/migrate/seline) · [perbandingan](/id/vs/seline)
- [OpenPanel](/id/docs/migrate/openpanel) · [perbandingan](/id/vs/openpanel)
- [Vemetric](/id/docs/migrate/vemetric) · [perbandingan](/id/vs/vemetric)
- [Rybbit](/id/docs/migrate/rybbit) · [perbandingan](/id/vs/rybbit)

**Rekaman Produk, Bisnis, dan Sesi**

- [Mixpanel](/id/docs/migrate/mixpanel) · [perbandingan](/id/vs/mixpanel)
- [Amplitudo](/id/docs/migrate/amplitude) · [perbandingan](/id/vs/amplitude)
- [Hotjar (Contentsquare)](/id/docs/migrate/hotjar) · [perbandingan](/id/vs/hotjar)
- [Piwik PRO](/id/docs/migrate/piwik-pro) · [perbandingan](/id/vs/piwik-pro)

**Pemantauan AI dan GEO**

- [Peec AI](/id/docs/migrate/peec-ai) · [perbandingan](/id/vs/peec-ai)
- [Otterly.AI](/id/docs/migrate/otterly-ai) · [perbandingan](/id/vs/otterly-ai)
- [Pendalaman](/id/docs/migrate/profound) · [perbandingan](/id/vs/profound)
- [Visibilitas AI Semrush](/id/docs/migrate/semrush) · [perbandingan](/id/vs/semrush)

**Tiongkok & Asia**

- [51.la (51LA)](/id/docs/migrate/51la) · [perbandingan](/id/vs/51la)
