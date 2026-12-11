---
title: Pendapatan
description: Hubungkan Stripe, Creem, Waffo, atau Dodo Payments tanpa kode dan impor riwayat 365 hari, atau laporkan pembayaran dari browser maupun server.
---

Saat A7s menerima pembayaran terverifikasi, pesanan dihubungkan dengan pengunjung yang membayar dan diatribusikan ke sumber, saluran, halaman arahan, dan negara pada kunjungan pertamanya. Laporan menampilkan pendapatan bersih, penjualan baru, perpanjangan, pengembalian dana, dan nilai pesanan rata-rata di samping data lalu lintas.

Ada **tiga cara** untuk memasukkan data pendapatan ke A7s:

1. **Konektor bawaan tanpa kode (disarankan)** — hubungkan **Stripe**, **Creem**, **Waffo Pancake**, atau **Dodo Payments** di **Pengaturan Situs → Pembayaran** untuk pendaftaran otomatis webhook bertanda tangan, **impor riwayat 365 hari**, rekonsiliasi setiap 6 jam, dan **Live Delivery Inspector** (tersedia pada Indie $9/bulan dan Pro).
2. **API khusus sisi server** — meneruskan pesanan yang telah selesai, perpanjangan, dan pengembalian dana dari penyedia pembayaran lainnya ke `POST /api/collect`.
3. **Panggilan skrip browser** — panggil `a7s('revenue', ...)` pada halaman terima kasih ketika Anda belum memiliki webhook backend.

Setelah pembayaran yang diverifikasi di sisi server atau melalui konektor diterima untuk sebuah situs, pembayaran yang dilaporkan oleh browser secara otomatis diabaikan, sehingga tidak ada pihak yang dapat memalsukan pendapatan dari DevTools.

## Konektor pembayaran bawaan (Stripe, Creem, Waffo, Dodo Payments)

Buka `/dashboard/sites/<siteId>/settings#payments` dan pilih penyedia layanan Anda:

| Penyedia | Yang diotomatiskan A7s | Impor riwayat |
| --- | --- | --- |
| **Waffo Pancake** | Verifikasi tanda tangan RSA tanpa rahasia + pendaftaran webhook otomatis & rekonsiliasi setiap 6 jam | 365 hari (hingga 25.000 pesanan) |
| **Dodo Payments** | Tempelkan Kunci API Langsung → secara otomatis mendaftarkan `payment.succeeded` & `refund.succeeded` webhook + menyimpan `whsec_…` | 365 hari + sinkronisasi otomatis setiap 6 jam |
| **Stripe** | Webhook (`checkout.session.completed`, `invoice.paid`, `charge.refunded`) + Kunci Terbatas (hanya untuk membaca) | 365 hari + sinkronisasi otomatis setiap 6 jam |
| **Creem** | Webhook HMAC-SHA256 yang diverifikasi (`checkout.completed`, `subscription.paid`, `refund.created`) + Kunci API opsional | 365 hari + sinkronisasi otomatis setiap 6 jam |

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
| `orderId` | ID pesanan Anda. Selalu kirim agar pemuatan ulang halaman terima kasih atau pengiriman ulang dari server hanya dihitung sekali. |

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
| `amount` | Dalam satuan utama mata uang. Nilai pengembalian dana boleh positif atau negatif. Wajib. |
| `currency` | Kode ISO 4217 dengan tiga huruf. Wajib. |
| `visitor` | ID pengunjung pembeli dari browser, lihat di bawah. |
| `t` | Waktu kejadian dalam detik Unix; jika tidak diisi, gunakan waktu saat ini. Maksimal 7 hari yang lalu untuk `/api/collect` (konektor bawaan mengimpor riwayat 365 hari). |
| `ip`, `ua` | Pada situs tanpa penggunaan cookie, alih-alih `visitor`: alamat IP pembeli dan agen pengguna. |

Pengiriman ulang `kind` dan `order_id` yang sama bersifat idempoten, sehingga percobaan ulang webhook tidak pernah dihitung ganda.

### Meneruskan ID pengunjung melalui checkout

`a7s('visitor')` mengembalikan ID pengunjung anonim untuk peramban ini:

```js
const visitor = a7s('visitor'); // a 32-character id, or null on a cookieless site
```

`a7s('visitor', (id) => {})` berfungsi bahkan sebelum skrip dimuat, melalui [stub](/id/docs/script). Lampirkan ID ke metadata pembayaran (`a7s_visitor_id`) di Stripe, Creem, Waffo, atau Dodo Payments sehingga webhook secara otomatis memberikan kredit pada sumber kunjungan pertama pembeli.

Pada [situs tanpa cookie](/id/docs/privacy-options), kirim `ip` dan `ua` yang dicatat saat checkout dimulai sebagai pengganti ID pengunjung (dicocokkan dengan kunjungan pada hari UTC yang sama).

## Bagaimana pembayaran dicatat

Pembayaran akan dicatat pada interaksi pertama pengunjung (sumber, saluran, halaman utama, negara), dan disimpan selama 90 hari, serta diperpanjang hingga 400 hari setelah setiap pembayaran, sehingga langganan tetap tercatat. Pesanan tanpa ID pengunjung tetap dihitung dalam total pendapatan (`RevenuePanel`) sebagai pendapatan tanpa atribusi.

## Mata uang

Setiap mata uang yang sesuai dengan standar ISO 4217 diterima dan dikonversi ke dolar AS menggunakan tingkat referensi yang ditetapkan oleh Bank Sentral Eropa untuk tanggal pembayaran.

## Hal-hal yang sebaiknya tidak dikirim

Jangan pernah menggunakan alamat email atau ID pelanggan sebagai `order_id`, dan jangan pernah mengirimkan detail kartu, nama, atau alamat penagihan.
