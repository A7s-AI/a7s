---
title: API
description: Baca statistik Anda dalam format JSON, dengan menggunakan kunci API atau dari dasbor publik.
---

API A7s mengembalikan angka-angka dasbor Anda dalam format JSON: angka-angka utama, deret waktu, halaman dan sumber teratas, sistem AI yang membaca situs Anda, apa yang sedang terjadi saat ini, dan pendapatan. Setiap titik akhir hanya untuk membaca. Untuk meminta bantuan AI daripada menulis permintaan, hubungkan ke [server MCP](/id/docs/mcp), yang memberikan jawaban dengan angka yang sama.

## Dapatkan kunci

Di **Pengaturan → Kunci API**, pilih **Buat Kunci API**, berikan nama, dan salin kunci tersebut. Kunci ini hanya ditampilkan sekali: hanya hash dari kunci tersebut yang disimpan, sehingga kunci yang hilang tidak dapat ditampilkan lagi; batalkan dan buat kunci baru. Pemilik, administrator, dan anggota ruang kerja dapat membuat dan membatalkan kunci; penampil dapat melihat kunci mana yang ada.

Kunci tersebut terkait dengan ruang kerja, bukan dengan orang yang membuatnya. Kunci ini membaca semua situs dalam ruang kerja dan tidak ada yang lain, tidak dapat mengubah apa pun, menunjukkan kapan terakhir kali digunakan, dan berhenti berfungsi segera setelah dibatalkan.

## Otentikasi

Kirim kunci sebagai token pembawa:

```sh
curl https://a7s.ai/api/sites \
  -H "Authorization: Bearer a7s_…"
```

```json
{
  "data": [
    {
      "id": "st_4f9k2m",
      "domain": "example.com",
      "name": "Example",
      "timezone": "Asia/Shanghai",
      "workspaceId": "ws_7Hq2Lr0m"
    }
  ]
}
```

Nilai `id` dari sebuah situs adalah apa yang diambil oleh setiap titik akhir statistik. Ada dua cara lain untuk mengaksesnya, yang dijelaskan [di bawah](#dasbor-publik-dan-tautan-berbagi): situs dengan dasbor publik dapat diakses tanpa kredensial apa pun, dan tautan berbagi membuka situs-situs yang dicakup.

## Statistik

Setiap titik akhir statistik memiliki format berikut:

```
GET https://a7s.ai/api/sites/{site_id}/stats/{name}
```

dan memberikan jawaban `{ "data": …, "meta": … }`. `meta` menyatakan tanggal-tanggal yang dibaca dan bagaimana (lihat [Jawaban](#jawaban)).

### Angka-angka utama

`top`: jumlah pengunjung, jumlah tampilan halaman, kunjungan AI, proporsi lalu lintas yang dihasilkan oleh AI, pengunjung yang dirujuk oleh asisten AI, dan pendapatan, dengan angka yang sama untuk periode sebelumnya.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/top?period=7d" \
  -H "Authorization: Bearer a7s_…"
```

```json
{
  "data": {
    "visitors": 25445,
    "pageviews": 36579,
    "aiVisits": 18127,
    "aiShare": 0.3314,
    "aiReferredVisitors": 10023,
    "revenueUsd": 4779,
    "previous": { "visitors": 25578, "pageviews": 37067, "aiVisits": 18706, "aiShare": 0.3354, "aiReferredVisitors": 10172, "revenueUsd": 5844 }
  },
  "meta": {
    "siteId": "st_4f9k2m",
    "timezone": "Asia/Shanghai",
    "range": { "from": "2026-12-02", "to": "2026-12-08" },
    "previousRange": { "from": "2026-11-25", "to": "2026-12-01", "until": "2026-12-01T19:52:06+08:00" },
    "dailyOnly": false,
    "source": "events",
    "rawFrom": null,
    "hasRevenue": true
  }
}
```

| Bidang | Makna |
| --- | --- |
| `visitors` | Jumlah pengunjung manusia unik (tanpa duplikasi). |
| `pageviews` | Jumlah tampilan halaman oleh orang-orang. |
| `aiVisits` | Permintaan dari crawler AI, asisten AI yang membaca sebuah halaman untuk seseorang, dan agen AI. |
| `aiShare` | `aiVisits / (pageviews + aiVisits)`, dari 0 hingga 1. |
| `aiReferredVisitors` | Jumlah pengunjung manusia unik yang datang dari asisten AI. |
| `revenueUsd` | Pembayaran dan perpanjangan dikurangi dengan pengembalian dana, dalam dolar AS. |

Mesin pencari, alat SEO, dan bot lainnya tidak termasuk dalam angka ini.

### Deret waktu

`timeseries`: satu titik per jam, hari, atau bulan, dengan kunjungan orang dan AI ditampilkan berdampingan.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/timeseries?period=30d&metric=pageviews" \
  -H "Authorization: Bearer a7s_…"
```

`metric` adalah nilai yang dihitung oleh seri orang: `visitors` (default), `pageviews`, `events`, `aiReferredVisitors` atau `revenueUsd`. `interval` adalah `hour` (hingga 31 hari), `day` (hingga 1100 hari), `week`, atau `month`; secara default, jam untuk satu atau dua hari, hari hingga 92 hari, bulan di luar. Setiap nilai adalah `{ "t": …, "human": …, "ai": … }`.

### Nilai tertinggi

`breakdown`: nilai dari satu dimensi, yang terbesar pertama: halaman, sumber, negara, kampanye, agen AI, dan lain-lain.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/breakdown?period=7d&dim=page&lens=ai&limit=5" \
  -H "Authorization: Bearer a7s_…"
```

`dim` adalah salah satu [dimensi](#filter--dimensi). `limit` mengambil 1 hingga 1000 baris (100 secara default), `offset` melewati baris untuk halaman berikutnya, `search` menyimpan nilai yang mengandung teks, dan `orderBy` mengurutkan berdasarkan `visitors`, `pageviews`, atau `aiVisits`. Setiap baris memiliki `key`, `visitors`, `pageviews`, `aiVisits`, dan `revenueUsd`; pendapatan diatribusikan berdasarkan kunjungan pertama pengunjung yang membayar dan hanya berlaku untuk sumber, saluran, halaman arahan, dan negara.

### Pembaca AI

`ai-readers`: klien otomatis yang membaca situs, satu baris per agen dengan penyedia, kelasnya (`ai_crawler`, `ai_fetch`, `ai_agent`, atau `bot` untuk bot lainnya, terdaftar terakhir), jumlah kunjungan, halaman yang dibaca, dan kapan terakhir kali dikunjungi.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/ai-readers?period=30d" \
  -H "Authorization: Bearer a7s_…"
```

### Saat ini

`realtime`: orang dan klien AI yang aktif dalam lima menit terakhir, dan dalam tiga puluh menit terakhir, menit demi menit.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/realtime" \
  -H "Authorization: Bearer a7s_…"
```

Untuk mengetahui dari mana pengunjung selama 30 menit terakhir berasal atau apa yang mereka baca, tanyakan kepada `breakdown` atau `ai-readers` dengan `period=realtime`.

### Pendapatan

`revenue`: Pendapatan berdasarkan asal pengunjung yang membayar, termasuk pesanan dan pengembalian dana.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/revenue?period=month&by=channel" \
  -H "Authorization: Bearer a7s_…"
```

`by` adalah `source` (default), `channel`, `page` (halaman arahan), atau `country`. Lihat [Pendapatan](/id/docs/revenue) untuk mengetahui bagaimana pembayaran dilaporkan dan dicatat.

### Sesi

`sessions`: Metrik kualitas sesi manusia selama periode (jumlah kunjungan, jumlah tampilan per kunjungan, tingkat bouncing, durasi kunjungan rata-rata dalam detik, serta kedalaman gulir dan waktu aktif di halaman), dengan `previous` untuk periode perbandingan. Mengembalikan `null` untuk rentang yang berada di luar retensi peristiwa mentah.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/sessions?period=30d&compare=dow" \
  -H "Authorization: Bearer a7s_…"
```

Pings pasif `engagement` yang dipancarkan oleh `data-scroll-depth` dikecualikan dari perhitungan sesi dan perhitungan bouncing.

### Google Search Console

`gsc`: Metrik pencarian organik, kueri teratas, halaman arahan yang bergabung dengan pengunjung A7s/pembaca AI/pendapatan, dan semua 4 radar peluang SEO otomatis (membutuhkan Google Search Console yang terhubung di [Integrasi](/id/docs/integrations)).

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/gsc?period=30d&view=opportunities" \
  -H "Authorization: Bearer a7s_…"
```

`view` adalah `summary` (default), `timeseries`, `queries`, `pages`, `countries`, `devices`, atau `opportunities`. Parameter opsional: `limit`, `offset`, `search`, `page` (untuk `queries`), dan `orderBy` (`clicks`, `impressions`, `ctr`, `position`).

### Crawler Cloudflare tepi & AI

`cloudflare`: lalu lintas Cloudflare tepi yang disimpan secara permanen, rasio hit cache, crawler AI tanpa JS, dan jalur kesalahan `4xx`/`5xx` yang divalidasi dengan klik GSC (paket Pro dengan Cloudflare terhubung di [Integrasi](/id/docs/integrations)).

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/cloudflare?period=30d&view=crawlers" \
  -H "Authorization: Bearer a7s_…"
```

`view` adalah `summary` (default), `timeseries`, `crawlers`, atau `paths`. Saat `view=paths`, berikan `kind=ai_crawl`, `error_4xx`, atau `error_5xx` (ditambah parameter opsional `limit`).

## Periode & perbandingan

Tanggal dihitung dalam zona waktu situs, termasuk tanggal awal dan akhir. Gunakan nama periode pada `period`, atau tentukan pasangan `from` dan `to`:

| Parameter | Nilai |
| --- | --- |
| `period` | `today`, `yesterday`, `month` (sejak tanggal 1), `year` (sejak 1 Januari), atau sejumlah hari hingga hari ini: `7d`, `30d`, `90d`… Nilai default adalah `30d`. |
| `from`, `to` | Tanggal sebagai `YYYY-MM-DD`, dengan selisih maksimal 3660 hari. |
| `period=realtime` | Selama 30 menit terakhir, untuk `breakdown` dan `ai-readers`. |
| `compare` | Untuk `top` dan `sessions`: `previous` (periode sebelumnya dengan durasi yang sama, sebagai default), `dow` (hari yang sama dalam seminggu, dengan pergeseran mundur dalam kelipatan 7 hari), atau `yoy` (tanggal kalender satu tahun sebelumnya). |

Sementara periode masih berlangsung, periode perbandingan berhenti pada waktu yang sama setiap hari: pukul 10:30, `today` dibandingkan dengan `compare=dow` dibandingkan dengan hari kerja yang sama minggu lalu hingga pukul 10:30. `meta.previousRange.until` menyatakan kapan perbandingan berhenti.

## Lensa

`lens` memilih apa yang dihitung, dan setiap angka tetap memiliki makna:

| `lens` | Perhitungan |
| --- | --- |
| `all` (default) | manusia dan AI |
| `human` | hanya manusia; `aiVisits` bernilai 0 |
| `ai` | hanya AI; angka tentang manusia bernilai 0 |

## Filter & dimensi

`filter` mempersempit apa yang dihitung, seperti `dimension:operator:value`, dan dapat diulang:

```
filter=country:is:US&filter=page:contains:/docs&filter=page:is_not:/admin
```

Filter pada dimensi yang berbeda harus semua berlaku; beberapa filter `is` pada satu dimensi sesuai dengan salah satu nilainya. Operator adalah `is`, `is_not`, `contains`, dan `is_not_contains`. Saat memecah `dim=prop_key`, berikan nilai opsional `propKey=<name>` untuk mencantumkan nilai untuk properti khusus tersebut.

| Dimensi | Nilai-nilai |
| --- | --- |
| `source` | Asal pengguna: `Google`, `ChatGPT`, `Direct`, atau domain yang terkait. |
| `channel` | `direct`, `search`, `ai`, `social`, `referral`, `email`, `paid` |
| `campaign`, `utm_source`, `utm_medium`, `utm_content`, `utm_term` | Parameter UTM yang tercatat saat kedatangan (peristiwa mentah). |
| `page` | Sebuah jalur, seperti `/pricing`. |
| `entry_page`, `exit_page` | Jalur halaman pertama/terakhir dari setiap sesi pengguna (hanya uraian, peristiwa mentah). |
| `country`, `region`, `city` | Kode negara ISO dua huruf (`US`), wilayah/negara bagian, dan nama kota. |
| `device` | `desktop`, `mobile`, `tablet` |
| `browser`, `browser_version` | Nama peramban (`Chrome`) dan versi utama. |
| `os`, `os_version` | Nama sistem operasi (`iOS`, `macOS`, `Windows`) dan versi. |
| `agent` | Sebuah klien atau bot AI, seperti `GPTBot` atau `ClaudeBot`. |
| `event` | `pageview` atau nama dari [peristiwa khusus](/id/docs/custom-events). |
| `prop_key` | Kunci properti peristiwa khusus (atau nilai ketika `propKey` diatur). |

Pembayaran hanya mencantumkan sumber, saluran, halaman tujuan, dan negara: di bawah filter untuk hal lain, pendapatan adalah `null`.

## Jawaban

Jawaban dalam format JSON, dan dapat digunakan kembali selama 30 detik. Setiap jawaban tentang rentang memberi tahu Anda, dalam `meta`:

| Bidang | Makna |
| --- | --- |
| `source` | `events` ketika angka berasal dari peristiwa mentah, dengan jumlah unik yang tepat; `daily` ketika mereka berasal dari total harian, dengan jumlah unik yang merupakan perkiraan dalam sekitar setengah persen. |
| `dailyOnly` | `true` ketika rentang dimulai sebelum peristiwa mentah tertua di situs. Rentang seperti ini hanya dibaca dari total harian: filter, kampanye, dan titik per jam tidak diperbolehkan. |
| `rawFrom` | Hari pertama dengan peristiwa mentah, atau `null` jika peristiwa mentah disimpan selamanya. |
| `hasRevenue` | `false` untuk situs yang belum pernah melaporkan pendapatan, sehingga pendapatan dapat dihilangkan daripada ditampilkan sebagai $0. |

Lamanya data mentah disimpan tergantung pada rencana; lihat [Rencana dan batasan](/id/docs/plans-and-limits). Total harian disimpan selamanya pada setiap paket.

## Dasbor publik dan tautan berbagi

Ketika dasbor situs bersifat publik, setiap titik akhir statistik memberikan informasi untuknya tanpa memerlukan kredensial, berdasarkan ID situs:

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/top?period=7d"
```

Pendapatan tetap tidak ditampilkan pada dasbor publik hingga pemilik situs memilih untuk menampilkannya. Hingga saat itu, bidang pendapatan adalah `null`, `meta.hasRevenue` adalah `false`, dan titik akhir pendapatan memberikan jawaban `revenue_hidden`. Pembayaran juga tidak dihitung sebagai peristiwa, dan filter pada titik akhir peristiwa `revenue` memberikan jawaban `revenue_hidden`, sehingga jumlah pesanan juga tetap bersifat pribadi. Dasbor publik tidak ditampilkan oleh `/api/sites`, dan mengembalikannya ke status pribadi akan menutupnya secara otomatis.

Tautan berbagi membuka satu situs, atau semua situs dalam sebuah ruang kerja, untuk orang-orang yang tidak memiliki akun, terlepas dari apakah dasbor bersifat publik atau tidak. Untuk tautan peramban, A7s mengirimkan token dalam fragmen URL (`#auth=a7s_share_…`) sehingga tidak pernah muncul dalam header referer atau log server. Untuk panggilan API, kirimkan token sebagai `?share=a7s_share_…` atau sebagai token pembawa. Tautan mungkin meminta kata sandi, yang dikirim sebagai `X-Share-Password`, dan mungkin menyembunyikan pendapatan, dengan cara yang sama seperti di atas. Tautan berhenti berfungsi ketika ditarik.

Untuk menyematkan dasbor publik atau tautan berbagi apa pun dalam `<iframe>`, tambahkan `?embed=true` (opsional `&theme=light|dark&background=transparent` atau kode warna heksadesimal seperti `%23ffffff`). Mode penyematan menghapus bilah navigasi dan footer, dan memungkinkan penggunaan framing.

### Badge pengunjung SVG langsung

Setiap situs dengan dasbor publik mengekspos badge SVG langsung yang dapat Anda sematkan langsung dalam README GitHub atau footer situs tanpa memerlukan kredensial:

```markdown
![Analitik langsung](https://a7s.ai/api/sites/st_4f9k2m/badge.svg?theme=dark&metric=auto)
```

Parameter kueri yang didukung: `theme=dark|light` dan `metric=auto|live|30d`.

### Versi platform publik

Periksa versi rilis produksi langsung yang aktif (CalVer, tanpa autentikasi, dengan CORS yang diaktifkan) di:

```sh
curl "https://a7s.ai/api/version"
# {"version":"v2026.12.10.20","releasedAt":"2026-12-10T...Z"}
```

## Kesalahan

Penolakan memiliki satu bentuk:

```json
{ "error": { "code": "invalid_range", "message": "\"to\" must not be earlier than \"from\".", "parameter": "to" } }
```

`code` adalah kode yang stabil untuk diproses program; `message` ditujukan untuk manusia; `parameter` menyebut parameter yang salah, jika ada.

| Status | Kode | Saat |
| --- | --- | --- |
| 400 | `invalid_parameter`, `invalid_range`, `invalid_filter`, `invalid_dimension`, `invalid_metric`, `invalid_option`, `range_too_long` | Ketika sebuah parameter tidak diketahui, diulang, atau tidak diterima; pesan tersebut menyatakan apa yang terjadi. |
| 400 | `filters_unavailable`, `dimension_unavailable`, `interval_unavailable` | Filter, rincian kampanye, atau poin per jam pada tanggal yang hanya mencakup total harian. |
| 401 | `unauthorized`, `invalid_api_key`, `invalid_share_token`, `share_password_required` | Tidak ada kredensial untuk situs yang tidak bersifat publik, atau kredensial yang tidak valid. |
| 403 | `revenue_hidden` | Pendapatan tidak ditampilkan untuk kredensial ini. |
| 404 | `site_not_found` | Tidak ada situs seperti itu, atau situs yang kredensial Anda tidak dapat membaca. |
| 429 | `rate_limited` | Terlalu banyak permintaan; `Retry-After` akan memberi tahu kapan harus mencoba lagi. |
| 503 | `unavailable` | Statistik tidak tersedia atau sedang sibuk; `Retry-After`, jika ada, akan memberi tahu kapan harus mencoba lagi. |
| 504 | `query_timeout` | Pertanyaan membutuhkan lebih dari 15 detik; kurangi rentang atau hapus filter. |

Parameter yang tidak diketahui ditolak daripada diabaikan, sehingga filter yang salah tidak dapat mengembalikan angka tanpa filter dengan tenang.

## Batas kecepatan

| Apa | Batasan |
| --- | --- |
| Jumlah permintaan per kunci API | 60 dalam 10 detik dan 600 per jam, dibagikan dengan server MCP |
| Jumlah permintaan per alamat klien | 600 per menit, dengan atau tanpa kredensial |
| Kueri rincian dengan `search` per alamat klien | 60 per menit, sebagai batas tambahan di samping batas di atas |
| Pertanyaan ke satu dasbor publik atau tautan berbagi | 4 kali sekaligus, beberapa lagi sedang menunggu; di luar itu `429` dengan `Retry-After` |
| Upaya memasukkan kata sandi pada tautan berbagi | 10 kali dalam 10 menit per alamat, dan 100 kali per jam per tautan |
| Baris | Maksimal 1000 untuk setiap respons breakdown atau pendapatan, 500 untuk pembaca AI |
