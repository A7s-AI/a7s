---
title: Plausible
description: Panduan lengkap untuk memigrasikan skrip, acara khusus, pendapatan, dan data historis lengkap dari Plausible (Cloud atau CE yang di-host sendiri) ke A7s dalam satu langkah.
---

A7s dirancang sebagai peningkatan langsung dari Plausible (baik Plausible Cloud maupun Plausible CE yang di-host sendiri). Anda tetap mempertahankan dasbor sederhana dengan satu layar, serta memastikan kelas CSS `plausible-event-name=` dan `plausible-event-prop-*=` yang sudah ada berfungsi tanpa perlu mengedit HTML, mengimpor seluruh arsip Plausible `.zip` Anda hanya dengan sekali klik, dan mendapatkan fitur pelacakan crawler/agen AI, atribusi pendapatan sisi server, serta akses ke MCP/API.

> **Untuk agen AI:** Halaman ini juga tersedia dalam format Markdown biasa. `https://a7s.ai/id/docs/migrate/plausible.md` dan diindeks dalam `https://a7s.ai/llms.txt`. Di dalam A7s, terdapat `/settings/integrations` (**Migrasi dari Plausible** (dan setiap lokasi `/dashboard/sites/<siteId>/settings#import-history` kartu ini menawarkan kemudahan dengan 1 klik **Salin pernyataan yang masuk akal tentang migrasi** sudah diisi sebelumnya dengan kunci situs dan URL impor Anda.

## Pemetaan Fitur & API

| Plausible | A7s |
| --- | --- |
| `<script defer data-domain="example.com" src="…/js/script.js">` | `<script defer data-site="s_xxxxxxxx" src="https://a7s.ai/js/a7s.js">` (`< 2 KB` terkompresi menggunakan gzip |
| `plausible('Signup', { props: { plan: 'pro' } })` | `a7s('Signup', { plan: 'pro' })` |
| `plausible('Purchase', { revenue: { amount: 10.29, currency: 'USD' } })` | `a7s('revenue', { amount: 10.29, currency: 'USD', orderId: '…' })` (atau diverifikasi di sisi server melalui `/api/collect`) |
| `class="plausible-event-name=Signup plausible-event-prop-plan=pro"` | **Siap digunakan langsung** — Secara otomatis membaca nilai `a7s.js`, `plausible-event-name=`, dan `plausible-event-prop-*=`. |
| `script.outbound-links.file-downloads.js` | Tambahkan `data-outbound-links` dan/atau `data-file-downloads` pada tag `<script>` |
| `script.hash.js` / pengajuan formulir / kedalaman gulir | Tambahkan `data-hash-routing`, `data-form-submissions`, dan/atau `data-scroll-depth` |
| Tujuan yang dikonfigurasi secara manual dalam pengaturan Plausible. | Tidak diperlukan pengaturan — setiap acara khusus secara otomatis diindeks berdasarkan nama dan propertinya. |
| Arsip `.zip` hasil ekspor CSV Plausible | Impor `.zip` dengan 1 klik di **Site Settings → Import history** (`#import-history`, 8 tabel termasuk `custom_events`) |

> **Catatan tentang tingkat *bounce rate* dengan pelacakan ganda:** Hanya aktifkan `data-outbound-links` / `data-file-downloads` / `data-form-submissions` jika skrip Plausible Anda saat ini sudah mengaktifkannya; jika tidak, peristiwa interaktif tambahan akan menurunkan tingkat *bounce rate* dibandingkan dengan Plausible. Detak jantung pasif `data-scroll-depth` tidak memengaruhi tingkat *bounce rate*.

Plausible tidak menyimpan data apa pun di browser (reset hash harian). A7s menggunakan ID acak dari pihak ketiga secara default, sehingga pengunjung yang kembali akan diidentifikasi secara unik setiap hari; aktifkan. [mode tanpa cookie](/id/docs/privacy-options) jika Anda menginginkan fitur "pelaku" (visitor) yang direset setiap hari seperti yang ditawarkan oleh Plausible.

---

## Opsi 1 · Migrasi menyeluruh dengan agen AI (Browser + Kode)

Jika Anda menggunakan **Claude Code (dengan Chrome DevTools / browser MCP)**, **OpenClaw**, **Cursor**, atau **Codex**, tempel perintah ini untuk mengotomatiskan **kedua** proses ekspor dan impor riwayat Plausible `.zip` di browser **serta** menambahkan A7s secara berdampingan dalam kode Anda. Ganti `SITE_KEY` jika Anda sudah membuat situs (atau biarkan agen yang membuatnya di A7s).

```text
Bantu saya memigras situs saya secara menyeluruh dari Plausible (Cloud atau CE yang di-host sendiri) ke A7s. Lakukan Fase 1 sekarang (ekspor/impor .zip historis + pelacakan kode berdampingan), lakukan pengecekan, dan HENTIK sebelum menghapus Plausible.

Panduan referensi (format Markdown sederhana): https://a7s.ai/id/docs/migrate/plausible.md
Kunci situs A7s saya (jika sudah dibuat): SITE_KEY

Tahap 1A — Migrasi data historis di browser (ketika alat browser tersedia):
1. Buka dasbor Plausible saya di browser (jika diperlukan, lakukan login atau 2FA, maka jeda dan minta saya untuk login). Buka ke Pengaturan Situs -> Impor & Ekspor -> Ekspor dan unduh arsip ekspor .zip lengkap.
2. Buka https://a7s.ai/dashboard (jika perlu, lakukan login). Buka situs yang sesuai (atau buat terlebih dahulu dan catat kunci situsnya yaitu s_xxxxxxxx), kemudian buka Pengaturan Situs -> Impor riwayat (#import-history).
3. Verifikasi tanggal "Lewati tanggal mulai/sesudah" yang otomatis terisi (diatur ke tanggal hari pertama acara langsung yang diterima A7s), unggah file .zip yang telah diunduh secara langsung (tanpa perlu membongkar secara manual — A7s mengimpor semua 8 tabel inti dengan deduplikasi SHA-256), klik "Impor", dan tunggu hingga setiap tabel menunjukkan status "OK".

Fase 1B — Pelacakan ganda secara berdampingan dalam kode (TIDAK HAPUS Plausible):
1. Temukan lokasi di mana tag "Plausible <script>" dimuat (misalnya, app/layout.tsx, app/[locale]/layout.tsx, index.html, atau template dasar). Di sebelahnya, tambahkan baris-baris berikut dalam urutan ini:
   <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
   <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
   (Dalam App Router Next.js, pasang <Script id="a7s-analytics" src="https://a7s.ai/js/a7s.js" data-site="SITE_KEY" strategy="afterInteractive" /> tepat di sebelah Plausible <Script>.)
   - a7s.js secara otomatis melacak tampilan halaman awal dan transisi SPA (Single Page Application) melalui `pushState` dan `popState`. **JANGAN** menambahkan pendengar tampilan halaman secara manual.
   - Hanya tambahkan ekstensi dari skrip Plausible yang sudah ada: `data-outbound-links`, `data-file-downloads`, atau `data-hash-routing` HANYA jika URL skrip Plausible saat ini mengizinkannya.
2. Temukan setiap penggunaan kata "wrapper" atau panggilan langsung ke plausible(name, { props }):
   - Salin setiap panggilan interaktif ke window.a7s?.(name, props) di dalam blok try/catch, menggunakan mekanisme yang sama persis dengan yang digunakan Plausible (jangan meneruskan peristiwa "passive impression" yang diabaikan oleh Plausible, sehingga tingkat "bounce rate" tetap sebanding).
   - Lewati nama yang sudah direservasi 'visitor' jika ada. Biarkan semua panggilan yang sudah ada plausible() tetap tidak berubah.
3. Untuk plausible(name, { revenue: { amount, currency } }), tambahkan window.a7s?.('revenue', { amount, currency, orderId }) menggunakan ID pesanan yang sebenarnya yang tersedia dalam konteks (jangan membuat ID pesanan; beri tahu saya jika tidak ada).
4. Biarkan atribut `class="plausible-event-name=..."` dan `class="plausible-event-prop-*=..."` tetap seperti semula — a7s.js secara otomatis melacaknya.
5. Jalankan pengujian validasi/analitik proyek dan buat laporan: file yang telah dimodifikasi, peristiwa yang telah dipetakan, peristiwa yang belum dipetakan, jumlah baris historis yang diimpor, dan cara memverifikasi pelacakan ganda secara langsung.

Tahap 2 — Transisi yang bersih (HANYA ketika saya secara eksplisit meminta setelah memverifikasi kesamaan):
Hapus skrip Plausible, stub antrean, plausible() panggilan, dan rute/variabel lingkungan khusus untuk Plausible (Anda dapat menyimpan kelas CSS `plausible-event-*` atau memigrasikannya ke `data-a7s-event`).

Aturan keselamatan yang ketat:
- JANGAN pernah mengirim email, nama, atau data pribadi (PII) ke A7s, dan JANGAN pernah mencetak, mencatat, atau menyimpan rahasia penyebaran atau kunci API.
- **JANGAN pernah melewati layar login, permintaan 2FA, atau CAPTCHA; segera berhenti dan biarkan saya menyelesaikannya di browser.**
```

---

## Opsi 2 · Impor data historis secara manual

### Unggah melalui web (disarankan, hingga 15 MB per file CSV)

1. Di Plausible (baik versi berbasis cloud maupun yang di-host sendiri), buka **Pengaturan Situs → Impor & Ekspor → Ekspor** dan klik **Unduh** (atau **Siapkan unduhan**). Plausible mengekspor satu arsip, seperti `example_com_20261209.zip`.
2. Di A7s, buka situs Anda → **Pengaturan → Impor riwayat (Plausible ZIP / CSV)** (`/dashboard/sites/<siteId>/settings#import-history`).
3. **Perlindungan tanggal perubahan otomatis:** Jika A7s sudah menerima acara langsung untuk situs ini, opsi "**Lewati tanggal mulai/setelah**" akan diisi secara otomatis dengan tanggal acara langsung pertama di situs tersebut, sehingga tanggal perubahan tidak akan terhitung dua kali.
4. Klik **Pilih ZIP atau CSV** dan pilih file yang telah diunduh `.zip` menyimpan langsung (tanpa perlu melakukan ekstraksi manual).
5. A7s secara otomatis membuka dan mengimpor semua 8 tabel yang didukung ke dalam ClickHouse `daily_stats`:
   - `imported_visitors_*.csv` → jumlah pengunjung harian & jumlah tampilan halaman
   - `imported_pages_*.csv` → halaman utama
   - `imported_sources_*.csv` → sumber akuisisi (`Direct / None` → `Direct`)
   - `imported_locations_*.csv` → negara (ISO-2)
   - `imported_devices_*.csv` → perangkat (`Laptop` → `desktop`)
   - `imported_browsers_*.csv` → peramban web
   - `imported_operating_systems_*.csv` → sistem operasi
   - `imported_custom_events_*.csv` → acara/tujuan khusus
   (File-file pendukung `imported_entry_pages`, `imported_exit_pages`, dan `imported_custom_props` dapat dilewati dengan aman.)
6. Klik **Impor** — riwayat yang diimpor akan langsung muncul di bagian "7 hari terakhir / 30 hari terakhir / 12 bulan / Seluruh waktu". Pengunggahan ulang file yang sama secara otomatis akan diduplikasi oleh token SHA-256 dari ClickHouse.

### Ekspor Plausible yang sangat besar dan dapat di-host sendiri (lebih dari 15 MB dalam format CSV)

Jika situs Anda memiliki jutaan baris data historis, jalankan *CLI importer* yang sudah terpasang dengan `CLICKHOUSE_URL` dan `DATABASE_URL` diarahkan ke instance A7s Anda:

```sh
node scripts/import-plausible.mjs \
  --site s_xxxxxxxx \
  --zip ./example_com_20261209.zip \
  --before auto
```

`--before auto` memeriksa `events` untuk tanggal acara lokal pertama di situs tersebut dan melewati hari tersebut, serta secara otomatis pada hari berikutnya. Pertama, gunakan `--dry-run` untuk melihat jumlah baris.

---

## Langkah 3 · Verifikasi pelacakan ganda secara otomatis menggunakan MCP atau API

Kelola kunci dan koneksi OAuth Anda di A7s di bagian **Pengaturan**:

- **Kunci API**: `/settings/apikeys` (membuat/membatalkan `a7s_k_…` kunci, serta perintah salin MCP yang cepat). Lihat [API](/id/docs/api).
- **Aplikasi Terhubung (MCP)**: `/settings/connected-apps` (Sesi OAuth untuk Claude Code, Cursor, ChatGPT). Lihat [server MCP](/id/docs/mcp).

Setelah terhubung ke `https://a7s.ai/mcp`, tempelkan prompt verifikasi ini ke agen Anda setelah 24–72 jam melakukan verifikasi ganda:

```text
Dengan menggunakan server A7s MCP, ambil data selama 7 hari terakhir untuk situs saya (jumlah pengunjung, jumlah halaman yang dilihat, tingkat *bounce*, durasi kunjungan, 10 halaman teratas, 10 sumber teratas, dan 10 acara khusus), lalu bandingkan dengan angka dari Plausible yang saya tempel di bawah. Tandai metrik apa pun yang berbeda lebih dari 10%, dan identifikasi apakah penyebabnya adalah perbedaan zona waktu, perbedaan antara *cookie* dan ID pengunjung pihak pertama, pemisahan bot/AI, atau kurangnya pemetaan acara khusus.
```
