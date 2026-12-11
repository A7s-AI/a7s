---
title: Integrasi
description: Hubungkan Google Search Console, Cloudflare, Google Analytics 4, dan Waffo, Stripe, Creem atau Dodo Payments — secara manual atau dengan satu perintah untuk agen AI peramban.
---

Hubungkan sumber data eksternal sekali di **Pengaturan → Integrasi** (`/settings/integrations`) dan cocokkan dengan setiap situs di ruang kerja Anda. Setiap konektor menggunakan kredensial baca-saja atau webhook yang telah diverifikasi.

| Integrasi | Akses | Apa yang dapat dibuka | Sinkronisasi & riwayat |
| --- | --- | --- | --- |
| [Google Search Console](#google-search-console) | Google OAuth (`webmasters.readonly`) | Klik, tayangan, CTR, posisi, kueri & halaman teratas, peluang SEO | 30 hari dalam detik; pengisian ulang otomatis 16 bulan dalam waktu ~2–3 menit; pembaruan harian (keterlambatan Google 24–48 jam) |
| [Cloudflare](#cloudflare) | Token API baca-saja (`Zone:Read`, `Analytics:Read`) | Lalu lintas tepi, persentase hit cache, jalur 4xx/5xx, crawler & agen AI yang diverifikasi | Sinkronisasi setiap 6 jam; arsip gratis 24 jam crawler / 30 hari lalu lintas tepi secara permanen; pengisian ulang berbayar hingga 365 hari tepi + 7 hari crawler |
| [Google Analytics 4](#google-analytics-4) | Google OAuth (`analytics.readonly`) | Pengunjung sejarah, jumlah tampilan halaman, sumber, negara, perangkat, dan halaman utama | Impor satu klik dengan tanggal transisi otomatis, sehingga data A7s yang aktif tidak akan dihitung dua kali. |
| [Waffo, Stripe, Creem, Dodo Payments](#waffo-stripe-creem-dodo-payments) | Webhook yang terverifikasi + kunci API langsung (RSA tanpa rahasia untuk Waffo; webhook otomatis untuk Waffo & Dodo) | Pendapatan bersih, penjualan baru dibandingkan dengan penjualan perpanjangan, pengembalian dana, dan pendapatan yang dikaitkan dengan sumber | Webhook waktu nyata + Inspektur Pengiriman Langsung + Pengisian kembali 365 hari & rekonsiliasi 6 jam |

> **Untuk agen AI:** Halaman ini juga disajikan dalam format Markdown sederhana pada `https://a7s.ai/id/docs/integrations.md` dan diindeks pada `https://a7s.ai/llms.txt`. Di dalam aplikasi A7s, `/settings/integrations` juga memiliki kotak **Prompt Agen Salin** yang sudah diisi dengan domain situs dan URL pengaturan dari ruang kerja Anda.

## Terhubung secara otomatis dengan agen AI

Jika Anda menggunakan **Claude Code (dengan Chrome DevTools / browser MCP)**, **OpenClaw**, **Cursor**, **Codex**, atau agen AI lainnya yang dapat mengoperasikan browser, Anda dapat menyerahkan seluruh pengaturan hanya dengan satu perintah. Salin perintah di bawah ini, tempel ke dalam agen Anda, dan hanya lakukan jika browser Anda meminta Anda untuk masuk atau menyelesaikan verifikasi dua faktor (2FA).

```text
Bantu saya untuk mengintegrasikan aplikasi A7s saya di browser.

Dokumen referensi (Markdown hanya untuk membaca): https://a7s.ai/id/docs/integrations.md
Pusat Integrasi Ruang Kerja: https://a7s.ai/settings/integrations

Alur Kerja:
1. Buka https://a7s.ai/settings/integrations di browser. Jika saya belum masuk ke A7s, berhentikan dan minta saya untuk masuk terlebih dahulu. Periksa situs-situs di area kerja dan integrasi mana yang sudah terhubung.
2. Konsol Pencarian Google:
   - Klik "Hubungkan Google Search Console".
   - Jika Google meminta untuk memilih akun, masuk, atau menyelesaikan verifikasi dua faktor (2FA), mohon tunda dan biarkan saya yang melakukannya.
   - Otorisasi izin "Read-only" untuk Search Console. Ketika kembali ke A7s, secara otomatis akan mengaitkan situs-situs tempat kerja yang sesuai dan memulai proses pengisian data selama 16 bulan.
   - Periksa tabel "Situs Workspace": jika ada situs yang masih memerlukan pemilihan properti secara manual, pilih properti yang sesuai dan terapkan.
3. Cloudflare (Crawler Edge & AI):
   - Buka templat token API yang sudah diisi sebelumnya dari Cloudflare (Zona:Baca + Analitik:Baca, untuk semua zona):
     https://dash.cloudflare.com/profile/api-tokens?permissionGroupKeys=%5B%7B%22key%22%3A%22zone%22%2C%22type%22%3A%22read%22%7D%2C%7B%22key%22%3A%22analytics%22%2C%22type%22%3A%22read%22%7D%5D&name=A7s%20Analytics%20(Read-Only)&accountId=*&zoneId=all
   - Jika Cloudflare meminta Anda untuk masuk atau menyelesaikan verifikasi keamanan, mohon berhenti sejenak dan biarkan saya menyelesaikannya.
   - Klik "Lanjutkan ke ringkasan" -> "Buat Token", salin token yang dihasilkan, tempel ke kolom token Cloudflare di A7s pada /settings/integrations (atau langsung di /dashboard/sites/<siteId>/settings#cloudflare jika situs tersebut milik akun Cloudflare kedua), dan kirim.
   - Tutup tab token Cloudflare segera setelah Anda menyimpannya.
4. Google Analytics 4 (impor data historis opsional):
   - Klik "Hubungkan Google Analytics" pada /settings/integrations#ga4 dan selesaikan otorisasi baca-saja dari Google.
   - Untuk setiap situs yang memiliki riwayat GA4 yang ingin diimpor, buka /dashboard/sites/<siteId>/settings#ga4-import, konfirmasikan properti GA4 yang telah cocok secara otomatis, dan tanggal "Lewati tanggal mulai/sesudah" yang telah diisi secara otomatis (sehingga tanggal A7s yang aktif tidak dihitung dua kali), lalu klik "Impor riwayat GA4".
5. Pendapatan dari Pembayaran (Waffo Pancake / Stripe / Creem / Dodo Payments):
   - Untuk Waffo Pancake: pada /settings/integrations#payments, klik "Tambahkan akun Waffo" dan masukkan ID Penjual Anda + Kunci Privat Produksi sekali untuk mencocokkan semua toko Waffo di seluruh ruang kerja Anda secara otomatis, mendaftarkan webhook secara otomatis, dan mengisi kembali riwayat pendapatan selama 365 hari; atau untuk mode webhook hanya dengan kunci nol, buka tab /dashboard/sites/<siteId>/settings#payments -> Waffo di setiap situs, klik "Aktifkan webhook Waffo (tidak diperlukan kunci rahasia)" (A7s memverifikasi tanda tangan dengan kunci publik RSA bawaan Waffo), dan daftarkan URL tersebut di Waffo untuk `order.completed`, `subscription.payment_succeeded`, dan `refund.succeeded`.
   - Untuk Dodo Payments: buka tab /dashboard/sites/<siteId>/settings#payments -> Dodo Payments di setiap situs, tempelkan kunci API Live Anda dan simpan — A7s secara otomatis mendaftarkan webhook, menyimpan rahasia tanda tangan untuk Webhooks Standar `whsec_`, dan mengisi riwayat selama 365 hari (atau gunakan mode hanya webhook dengan `payment.succeeded` dan `refund.succeeded`).
   - Untuk Stripe / Creem: buka setiap situs /dashboard/sites/<siteId>/settings#payments, tempelkan kunci API Live Anda (template baca-saja yang sudah diisi oleh Stripe: https://dashboard.stripe.com/apikeys/create?name=A7s%20Analytics%20(Read-Only&izin[]=rak_charge_read&permissions[]=rak_refund_read&permissions[]=rak_invoice_read&permissions[]=rak_checkout_session_read) untuk pengisian data otomatis selama 365 hari dan sinkronisasi 6 jam, serta mendaftarkan URL webhook yang dihasilkan + rahasia tanda tangan untuk pembaruan secara *real-time*.
   - Jika kode aplikasi saya terbuka dalam sesi ini, juga berikan nilai `metadata: { a7s_visitor_id: window.a7s?.('visitor') ?? '' }` saat membuat transaksi (dan izinkan penggunaan daftar putih `a7s_visitor_id` dalam setiap pembersih metadata backend) sehingga pendapatan dapat dikaitkan dengan sumber setiap pengunjung.
6. Verifikasi data secara langsung:
   - Buka dasbor setiap situs yang terhubung. Ubah pilihan tanggal menjadi "7 hari terakhir" atau "30 hari terakhir" saat memeriksa Google Search Console (Google menunda data GSC selama 24–48 jam).
   - Berikan ringkasan singkat mengenai setiap situs dan integrasi yang terhubung, serta hal-hal yang perlu diselesaikan oleh saya.

Aturan keselamatan yang ketat:
- JANGAN pernah mencetak, menampilkan, mencatat, atau menyimpan token API Cloudflare, kunci Stripe, atau rahasia tanda tangan webhook dalam output obrolan atau file.
- JANGAN pernah melewati layar login, permintaan 2FA, atau CAPTCHA; segera berhenti dan minta saya untuk menyelesaikannya di browser.
```

## Google Search Console

Menghubungkan Google Search Console memungkinkan Anda melihat jumlah klik organik, tayangan, rata-rata CTR, posisi rata-rata, kueri teratas, halaman tujuan teratas, serta empat indikator peluang SEO (**Tayangan tinggi / CTR rendah**, **Keuntungan cepat**, **Kueri menurun**, dan **Persaingan**) secara langsung di dasbor setiap situs.

### Pengaturan manual

1. Buka `/settings/integrations` (atau halaman **Pengaturan → Google Search Console** di `/dashboard/sites/<siteId>/settings#gsc`).
2. Klik **Hubungkan Google Search Console**.
3. Pilih akun Google yang memiliki properti Search Console Anda yang telah diverifikasi, dan setujui akses baca-saja tunggal `https://www.googleapis.com/auth/webmasters.readonly`.
4. Ketika Anda kembali ke A7s, setiap situs yang sesuai di lingkungan kerja Anda (termasuk situs yang dikonfigurasi dengan domain **Alias**) akan terhubung secara otomatis dan mulai disinkronkan segera.
5. Jika sebuah situs beroperasi di bawah akun Google kedua, klik **Hubungkan akun Google lainnya**. Anda juga dapat mengklik **Impor situs yang belum ditambahkan** untuk membuat situs A7s secara langsung dari properti Search Console yang telah diverifikasi.

### Rentang waktu & pengisian kembali

- **Data pencarian Google yang tertunda 24–48 jam:** Google Search Console tidak mempublikasikan data pencarian harian. Memilih **Hari Ini** pada dasbor biasanya hanya akan menampilkan tidak ada baris dari Google Search Console; beralih ke **7 hari terakhir**, **30 hari terakhir**, atau periode yang lebih lama.
- **Pengisian otomatis selama 16 bulan:** Proses awal akan mengambil 30 hari terakhir dalam hitungan detik, kemudian secara otomatis mengisi riwayat yang tersisa (hingga jendela penyimpanan 16 bulan yang ditetapkan oleh Google) di latar belakang selama 2–3 menit berikutnya.
- **Sinkronisasi berkelanjutan:** Situs yang terhubung akan diperbarui secara otomatis sesuai jadwal harian, atau setiap kali Anda mengklik **Sinkronkan sekarang**.

## Cloudflare

Menghubungkan Cloudflare memberikan A7s visibilitas tingkat edge terhadap lalu lintas yang tidak pernah menjalankan JavaScript: crawler AI yang terverifikasi (`GPTBot`, `ClaudeBot`, `PerplexityBot`, `OAI-SearchBot`, `Google-Extended`, dll.), bot mesin pencari, rasio hit cache, bandwidth, dan jalur kesalahan `4xx`/`5xx`.

### Pengaturan manual

1. Buka `/settings/integrations` dan gulir ke **Cloudflare**, atau buka **Pengaturan → Cloudflare** di situs (`/dashboard/sites/<siteId>/settings#cloudflare`).
2. Klik **Buat token hanya untuk membaca** — ini membuka templat resmi Cloudflare yang sudah diisi sebelumnya dengan izin membaca saja di semua zona (zona `Zone:Read` dan `Zone Analytics:Read`):
   ```text
   https://dash.cloudflare.com/profile/api-tokens?permissionGroupKeys=%5B%7B%22key%22%3A%22zone%22%2C%22type%22%3A%22read%22%7D%2C%7B%22key%22%3A%22analytics%22%2C%22type%22%3A%22read%22%7D%5D&name=A7s%20Analytics%20(Read-Only)&accountId=*&zoneId=all
   ```
   A7s tidak dapat mengedit catatan DNS, aturan firewall, pengguna, atau pengaturan zona apa pun.
3. Di Cloudflare, klik **Lanjutkan ke ringkasan** → **Buat Token** → **Salin**.
4. Tempelkan token tersebut ke A7s dan klik **Hubungkan token**. Situs-situs tempat kerja yang sesuai akan terhubung secara otomatis dan mulai sinkronisasi pertama mereka segera.
5. **Beberapa akun Cloudflare:** Jika situs memiliki domain yang berada di akun Cloudflare yang berbeda, buka **Pengaturan → Cloudflare** untuk situs tersebut `#cloudflare`, dan tempelkan token baca-saja tambahan secara langsung. — A7s mendukung beberapa token Cloudflare per ruang kerja.

### Rentang waktu & batasan rencana Cloudflare

- **Zona gratis:** API GraphQL dari Cloudflare menyimpan log crawler/kesalahan adaptif selama **24 jam** dan ringkasan harian selama **30 hari** pada paket gratis. Snapshot A7s setiap 6 jam dan menyimpan semua data secara permanen di ClickHouse, sehingga rentang jangka panjang terisi secara berkelanjutan mulai dari hari Anda terhubung.
- **Zona Khusus / Zona Bisnis / Zona Perusahaan:** A7s secara otomatis mengisi kembali hingga **365 hari** terkait lalu lintas di tepi jalan dan hingga **7 hari** dari crawler AI adaptif & `4xx`/`5xx` penyelesaian jalur pada Connect, kemudian melanjutkan penyimpanan data setiap 6 jam.

## Google Analytics 4

Impor data lalu lintas historis dari Google Analytics 4 sehingga grafik jangka panjang Anda tetap menampilkan tren masa lalu selama bertahun-tahun, bersama dengan data A7s yang saat ini.

### Pengaturan manual

1. Buka `/settings/integrations#ga4` dan klik **Hubungkan Google Analytics** (cakupan baca saja `https://www.googleapis.com/auth/analytics.readonly`).
2. Buka situs yang ingin Anda impor ke dalam, pada `/dashboard/sites/<siteId>/settings#ga4-import`.
3. Konfirmasi properti GA4 yang telah secara otomatis dipasangkan (A7s memeriksa baik domain utama Anda maupun domain **Alias** yang telah dikonfigurasi).
4. Periksa rentang tanggal dan **Lewati tanggal mulai dari/sesudah**:
   - A7s secara otomatis mendeteksi tanggal terawal yang sudah memiliki data pelacakan untuk situs tersebut, dan secara otomatis mengisi kolom **Tanggal Mulai/Setelah** dengan tanggal tersebut. Ini juga mengatur rentang impor default ke 2 tahun yang langsung mendahului tanggal tersebut.
   - Setiap hari mulai dari tanggal perubahan, akan diabaikan, sehingga metrik A7s yang aktif tidak akan dihitung dua kali.
5. Klik **Impor riwayat GA4**. Proses impor bersifat idempotent — menjalankan kembali proses yang sama akan menggantikan baris-baris GA4 sebelumnya untuk hari-hari tersebut tanpa duplikasi.

Juga untuk menggantikan `gtag.js` dengan menyertakan kode A7s di kode situs Anda, ikuti [Migrasi dari Google Analytics 4](/id/docs/migrate/google-analytics). Apakah Anda ingin beralih dari Plausible? Ikuti [Migrasi dari Plausible](/id/docs/migrate/plausible) dengan 1 klik `.zip` impor riwayat dan perintah migrasi agen AI dari awal hingga akhir.

## Waffo, Stripe, Creem, Dodo Payments

Hubungkan penyedia pembayaran Anda secara langsung sehingga A7s mencatat pembayaran yang diverifikasi, perpanjangan langganan, dan pengembalian dana secara otomatis — tidak diperlukan kode webhook server khusus. Setiap konektor mendukung **pengisian data historis selama 365 hari**, **penyelesaian otomatis dalam 6 jam**, **perlindungan kunci dalam mode pengujian**, dan **Inspektur Pengiriman Webhook Langsung** dalam pengaturan situs.

### Pengaturan Waffo Pancake yang cepat (disarankan)

Waffo Pancake mendukung dua mode pengaturan:

- **Opsi 1 · Sinkronisasi multi-toko untuk ruang kerja (sinkronisasi otomatis + pengisian data selama 365 hari):**
  1. Buka `/settings/integrations#payments` dan klik **Tambahkan akun Waffo**.
  2. Masukkan **ID Penjual** (`MER_…`) dan **Kunci Privat API Produksi** (yang dienkripsi dengan AES-256-GCM saat tidak digunakan; digunakan untuk mengisi data GraphQL hanya untuk membaca dan pendaftaran webhook).
  3. A7s dapat menemukan setiap toko di bawah pedagang tersebut, secara otomatis mencocokkan situs di ruang kerja Anda, mendaftarkan webhook produksi secara otomatis, dan mengisi kembali hingga **365 hari** pembayaran yang berhasil (dibagi secara akurat antara pembayaran baru dan perpanjangan melalui `periodNumber`), serta pengembalian dana, serta sinkronisasi rekonsiliasi selama 6 jam.
- **Opsi 2 · Mode hanya menggunakan webhook tanpa rahasia (tanpa memerlukan kunci pribadi):**
  1. Buka situs `/dashboard/sites/<siteId>/settings#payments` dan pilih tab **Waffo**.
  2. Klik **Aktifkan webhook Waffo (tidak diperlukan kunci rahasia)** — A7s memverifikasi `X-Waffo-Signature: t=...,v1=...` secara otomatis menggunakan kunci publik RSA produksi resmi dari Waffo.
  3. Tempelkan URL yang dihasilkan ke dalam Webhooks Waffo Store, dan centang opsi `order.completed`, `subscription.payment_succeeded`, dan `refund.succeeded`.

### Pengaturan cepat Dodo Payments (termasuk webhook otomatis + pengisian data selama 365 hari)

1. Buka `/dashboard/sites/<siteId>/settings#payments` dan pilih **Pembayaran Dodo**.
2. Tempelkan **Kunci API Langsung** Anda (dari Dasbor Pembayaran Dodo → Pengembang → Kunci API) dan klik **Simpan & Terhubung**.
3. A7s secara otomatis mendaftarkan titik akhir webhook-nya di Dodo Payments untuk `payment.succeeded` dan `refund.succeeded`, mengambil dan mengenkripsi rahasia tanda tangan **Webhook Standar** (`whsec_…`), dan memulai **penyelesaian historis selama 365 hari** + rekonsiliasi selama 6 jam.
4. *(Mode khusus hanya menggunakan webhook)* Klik **Hasilkan URL webhook**, daftarkan di Dodo Payments untuk `payment.succeeded` dan `refund.succeeded`, dan tempel `whsec_…` menandatangani rahasia ke A7s.

### Pengaturan Stripe & Creem

1. Buka bagian **Pengaturan → Pendapatan Pembayaran** di `/dashboard/sites/<siteId>/settings#payments`.
2. Pilih **Stripe** atau **Creem**.
3. Tempel **Kunci API langsung** segera **Pengisian data historis selama 365 hari** & Rekonsiliasi selama 6 jam (untuk Stripe, gunakan tautan kunci yang telah diisi sebelumnya dan hanya untuk membaca, lihat di bawah; jika kunci Stripe Anda juga mencakup `webhook_write`, A7s secara otomatis mendaftarkan titik akhir webhook dan menyimpan rahasia tanda tangannya secara otomatis):
   ```text
   https://dashboard.stripe.com/apikeys/create?name=A7s%20Analytics%20(Read-Only)&permissions[]=rak_charge_read&permissions[]=rak_refund_read&permissions[]=rak_invoice_read&permissions[]=rak_checkout_session_read
   ```
4. Untuk webhook berbasis web secara *real-time* (ketika belum terdaftar secara otomatis), salin URL webhook situs Anda yang unik:
   ```text
   https://a7s.ai/api/integrations/payments/webhook/<token>
   ```
   Daftarkan acara-acara di bawah ini di dasbor penyedia, dan simpan rahasia tanda tangan di A7s.

| Penyedia | Acara yang dapat diikuti | Verifikasi tanda tangan | Pengisian Data API |
| --- | --- | --- | --- |
| **Pancake Waffo** | `order.completed`, `subscription.payment_succeeded`, `refund.succeeded` | **Tidak diperlukan** (kunci publik RSA resmi bawaan) | 365 hari + sinkronisasi otomatis (sinkronisasi otomatis melalui Workspace Hub) |
| **Stripe** | `invoice.paid`, `charge.succeeded`, `charge.refunded` | Rahasia tanda tangan webhook `whsec_…` | 365 hari + sinkronisasi otomatis 6 jam melalui Kunci Terbatas (Live Restricted Key) |
| **Creem** | `checkout.completed`, `subscription.paid`, `refund.created` | Rahasia tanda tangan webhook (`whsec_…`, `creem-signature`) | 365 hari + sinkronisasi otomatis 6 jam melalui Kunci API Langsung |
| **Pembayaran Dodo** | `payment.succeeded`, `refund.succeeded` | Webhook Standar`whsec_…`, otomatis disimpan dengan menggunakan kunci API | 365 hari + sinkronisasi otomatis (sinkronisasi otomatis melalui Live API Key) |

5. Periksa bagian **Pengiriman webhook terbaru** yang terletak tepat di bawah pengaturan konektor untuk memverifikasi pemeriksaan tanda tangan secara langsung, jumlah yang tercatat, dan pencatatan atribusi secara *real-time*.

### Alokasikan pendapatan berdasarkan sumber lalu lintas.

Untuk menghubungkan setiap pembayaran dengan kueri pencarian, asisten AI, atau pihak yang membawa pembeli, masukkan ID pengunjung A7s ke dalam metadata sesi pembayaran saat membuat pembayaran:

```js
metadata: { a7s_visitor_id: window.a7s?.('visitor') ?? '' }
```

Untuk kejadian pembayaran khusus sisi server atau panggilan pendapatan sisi browser, lihat [Pendapatan](/id/docs/revenue).

## Pemecahan masalah

- **Konsol Pencarian kosong untuk "Hari Ini":** Google merilis metrik Konsol Pencarian dengan penundaan 24–48 jam. Ubah rentang tampilan ke **7 hari terakhir** atau **30 hari terakhir** (status kosong juga menyediakan tombol rentang dengan 1 klik).
- **Cloudflare Free hanya menampilkan beberapa hari terakhir:** Tingkat gratis Cloudflare hanya menyimpan log crawler adaptif selama 24 jam di tepi jaringan. Pastikan integrasi tetap terhubung — A7s mencatat setiap 6 jam, sehingga riwayat Anda akan terus bertambah mulai dari tanggal koneksi.
- **Domain situs tidak cocok secara otomatis:** Tambahkan domain sebelumnya atau domain sekunder di bawah bagian **Pengaturan → Umum → Domain Alias**, atau pilih properti/zona secara manual dari menu dropdown.
- **Menghapus akses:** Anda dapat mencabut akses ke situs atau memutus koneksi akun kapan saja di `/settings/integrations` (yang secara otomatis menghapus kredensial yang tersimpan di A7s). Anda juga dapat mencabut akses Google OAuth di pengaturan keamanan Akun Google Anda, atau menghapus token API di Cloudflare dan Stripe.
