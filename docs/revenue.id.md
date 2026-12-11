---
title: Pendapatan
description: Hubungkan Stripe, Creem, Waffo, atau Dodo Payments tanpa memerlukan kode, dengan fitur pengisian ulang selama 365 hari, atau laporkan pembayaran langsung dari browser atau server Anda.
---

Ketika A7s menerima pembayaran yang terverifikasi, sistem akan menghubungkan pesanan dengan pengunjung yang melakukan pembayaran, serta memberikan kredit kepada sumber, saluran, halaman arahan, dan negara tempat mereka pertama kali melakukan pembelian. Laporan kemudian menampilkan pendapatan bersih, penjualan baru, perpanjangan, pengembalian dana, dan nilai pesanan rata-rata, beserta data lalu lintas.

Ada **tiga cara** untuk menghasilkan pendapatan bagi A7s:

1. **Konektor asli tanpa kode (disarankan)** — hubungkan **Stripe**, **Creem**, **Waffo Pancake**, atau **Dodo Payments** di **Pengaturan Situs → Pembayaran** untuk webhook yang terdaftar secara otomatis, **pengisian data historis selama 365 hari**, rekonsiliasi selama 6 jam, dan **Live Delivery Inspector** (tersedia di Indie dengan harga $9/bulan dan Pro).
2. **API khusus sisi server** — meneruskan pesanan yang telah selesai, perpanjangan, dan pengembalian dana dari penyedia pembayaran lainnya ke `POST /api/collect`.
3. **Panggilan skrip browser** — panggil `a7s('revenue', ...)` pada halaman terima kasih ketika Anda belum memiliki webhook backend.

Setelah pembayaran yang diverifikasi di sisi server atau melalui konektor diterima untuk sebuah situs, pembayaran yang dilaporkan oleh browser secara otomatis diabaikan, sehingga tidak ada pihak yang dapat memalsukan pendapatan dari DevTools.

## Konektor pembayaran bawaan (Stripe, Creem, Waffo, Dodo Payments)

Buka `/dashboard/sites/<siteId>/settings#payments` dan pilih penyedia layanan Anda:

| Penyedia | Apa saja yang diotomatiskan oleh A7s? | Pengisian kembali berdasarkan catatan sejarah |
| --- | --- | --- |
| **Pancake Waffo** | Verifikasi tanda tangan RSA tanpa rahasia + pendaftaran webhook otomatis & rekonsiliasi 6 jam | 365 hari (hingga 25.000 pesanan) |
| **Pembayaran Dodo** | Tempelkan Kunci API Langsung → secara otomatis mendaftarkan `payment.succeeded` & `refund.succeeded` webhook + menyimpan `whsec_…` | 365 hari + sinkronisasi otomatis 6 jam |
| **Stripe** | Webhook`checkout.session.completed`, `invoice.paid`, `charge.refunded`) + Kunci Terbatas (hanya untuk membaca) | 365 hari + sinkronisasi otomatis 6 jam |
| **Creem** | Webhook HMAC-SHA256 yang diverifikasi (`checkout.completed`, `subscription.paid`, `refund.created`) + Kunci API opsional | 365 hari + sinkronisasi otomatis 6 jam |

Lihat [Integrasi](/id/docs/integrations#waffo-stripe-creem-dodo-payments) untuk langkah-langkah instalasi yang tepat dan perintah agen browser dengan 1 langkah. Untuk mengaitkan setiap pesanan dengan sumber lalu lintas pertama pembeli, masukkan `a7s('visitor')` ke dalam metadata pembayaran (`a7s_visitor_id` atau `visitor_id`) seperti yang ditunjukkan di bawah.

## Dari peramban web

Pada halaman yang mengonfirmasi pembayaran, sekali untuk setiap pesanan:

```js
a7s('revenue', { amount: 19.99, currency: 'EUR', orderId: 'ord_123' });
```

| Properti | Makna |
| --- | --- |
| `amount` | Jumlah yang dibayarkan, dalam satuan mata uang: `19.99`, bukan `1999`. |
| `currency` | Kode ISO 4217 dengan tiga huruf, dalam kedua kasus: `EUR`, `usd`, `CNY`. |
| `orderId` | ID Anda untuk pesanan. Selalu berikan ID ini agar halaman ucapan terima kasih yang dimuat ulang atau penghitungan duplikat server dapat berfungsi dengan benar. |

Kirim hanya setelah pembayaran berhasil. Jika ada panggilan tanpa jumlah dan mata uang yang valid, panggilan tersebut akan dibatalkan; dengan [`data-debug`](/id/docs/script), konsol akan mencetak alasan mengapa.

## Dari server Anda

Pembayaran dari penyedia layanan lain akan masuk ke [pengumpulan data di sisi server](/id/docs/server-side) dengan kunci rahasia situs tersebut:

```sh
curl https://a7s.ai/api/collect \
  -H "Authorization: Bearer $A7S_SECRET_KEY" \
  -H "Content-Type: application/json" \
  -d '{"events":[{"kind":"payment","order_id":"in_123","amount":19.99,"currency":"EUR","visitor":"5f0c1b2a3d4e5f60718293a4b5c6d7e8","t":1796720000}]}'
```

| Bidang | Makna |
| --- | --- |
| `kind` | `payment`, `renewal` atau `refund`. Wajib diisi. |
| `order_id` | ID Anda untuk pesanan atau faktur, maksimal 256 karakter. Wajib diisi. |
| `amount` | Dalam satuan mata uang. Pengembalian dana dapat dikirimkan dengan kedua tanda tangan. Wajib. |
| `currency` | Kode ISO 4217 dengan tiga huruf. Wajib. |
| `visitor` | ID pengunjung pembeli dari browser, lihat di bawah. |
| `t` | Ketika kejadian tersebut terjadi, dalam satuan detik Unix; sekarang ketika tidak ada. Maksimal 7 hari untuk `/api/collect` (penyelesaian konektor asli hingga 365 hari). |
| `ip`, `ua` | Pada situs tanpa penggunaan cookie, alih-alih `visitor`: alamat IP pembeli dan agen pengguna. |

Melaporkan nilai `kind` dan `order_id` yang sama berulang kali adalah tindakan yang sama, sehingga upaya pengiriman webhook tidak akan menghitungnya dua kali.

### Memandu pengunjung melalui proses pembayaran

`a7s('visitor')` mengembalikan ID pengunjung anonim untuk peramban ini:

```js
const visitor = a7s('visitor'); // a 32-character id, or null on a cookieless site
```

`a7s('visitor', (id) => {})` berfungsi bahkan sebelum skrip dimuat, melalui [stub](/id/docs/script). Lampirkan ID ke metadata pembayaran (`a7s_visitor_id`) di Stripe, Creem, Waffo, atau Dodo Payments sehingga webhook secara otomatis memberikan kredit pada transaksi pertama pembeli.

Pada [situs tanpa penggunaan cookie](/id/docs/privacy-options), kirim `ip` dan `ua` tercatat pada saat proses pembayaran, bukan pada saat kunjungan dimulai (sesuai dengan kunjungan pada hari yang sama dalam UTC).

## Bagaimana pembayaran dicatat

Pembayaran akan dicatat pada interaksi pertama pengunjung (sumber, saluran, halaman utama, negara), dan disimpan selama 90 hari, serta diperpanjang hingga 400 hari setelah setiap pembayaran, sehingga langganan tetap tercatat. Pesanan tanpa ID pengunjung tetap dihitung dalam total pendapatan (`RevenuePanel`) sebagai tidak tercatat.

## Mata uang

Setiap mata uang yang sesuai dengan standar ISO 4217 diterima dan dikonversi ke dolar AS menggunakan tingkat referensi yang ditetapkan oleh Bank Sentral Eropa untuk tanggal pembayaran.

## Hal-hal yang sebaiknya tidak dikirim

Jangan pernah menggunakan alamat email atau ID pelanggan sebagai `order_id`, dan jangan pernah mengirimkan detail kartu, nama, atau alamat penagihan.
