---
title: Doanh thu
description: Kết nối Stripe, Creem, Waffo hoặc Dodo Payments mà không cần viết code và có khả năng hỗ trợ trong 365 ngày, hoặc báo cáo thanh toán từ trình duyệt hoặc máy chủ của bạn.
---

Khi A7s nhận được thanh toán đã được xác minh, hệ thống sẽ liên kết đơn hàng với người đã thanh toán, ghi nhận nguồn, kênh, trang đích và quốc gia nơi họ đã truy cập ban đầu. Sau đó, báo cáo sẽ hiển thị doanh thu thuần, doanh số mới, gia hạn, hoàn tiền và giá trị đơn hàng trung bình, cùng với số lượng truy cập.

Có **ba cách** để tạo ra doanh thu cho A7s:

1. **Kết nối gốc không cần mã (được khuyến nghị)** – kết nối **Stripe**, **Creem**, **Waffo Pancake**, hoặc **Dodo Payments** trong **Cài đặt trang web → Thanh toán** để tự động đăng ký và sử dụng webhooks, **lịch sử 365 ngày**, thời gian đối chiếu 6 giờ, và **Công cụ kiểm tra giao hàng trực tiếp** (có sẵn trên Indie với giá 9 đô la/tháng và Pro).
2. **API tùy chỉnh trên máy chủ** – chuyển tiếp các đơn hàng, thanh toán và hoàn tiền đã hoàn thành từ bất kỳ nhà cung cấp thanh toán nào đến `POST /api/collect`.
3. **Gọi script trình duyệt** — gọi `a7s('revenue', ...)` trên trang cảm ơn khi bạn chưa có webhook phía sau.

Sau khi xác nhận thanh toán từ phía máy chủ hoặc kết nối, các thanh toán được báo cáo bởi trình duyệt sẽ tự động bị bỏ qua, do đó không ai có thể giả mạo doanh thu từ DevTools.

## Các kết nối thanh toán gốc (Stripe, Creem, Waffo, Dodo Payments)

Mở `/dashboard/sites/<siteId>/settings#payments` và chọn nhà cung cấp của bạn:

| Nhà cung cấp | A7s tự động hóa những gì? | Lấp đầy bằng vật liệu lịch sử |
| --- | --- | --- |
| **Bánh Waffo** | Xác thực chữ ký RSA không tiết lộ thông tin + đăng ký tự động thông qua webhook + đối chiếu trong vòng 6 giờ | 365 ngày (có thể đạt tới 25.000 đơn hàng) |
| **Dodo Payments** | Dán khóa API trực tiếp → tự động đăng ký `payment.succeeded` và `refund.succeeded` webhook + lưu `whsec_…` | 365 ngày + tự động đồng bộ 6 giờ |
| **Stripe** | Webhook (`checkout.session.completed`, `invoice.paid`, `charge.refunded`) + tùy chọn: Khóa chỉ đọc | 365 ngày + tự động đồng bộ 6 giờ |
| **Creem** | Webhook được xác thực bằng HMAC-SHA256 (`checkout.completed`, `subscription.paid`, `refund.created`) + khóa API tùy chọn | 365 ngày + tự động đồng bộ 6 giờ |

Xem [Các tích hợp](/vi/docs/integrations#waffo-stripe-creem-dodo-payments) để biết hướng dẫn chi tiết từng bước và một trình nhắc 1-bước từ trình duyệt. Để gán mỗi đơn hàng cho nguồn truy cập đầu tiên của người mua, vui lòng nhập `a7s('visitor')` vào dữ liệu thanh toán (`a7s_visitor_id` hoặc `visitor_id`) như trong ví dụ dưới đây.

## Từ trình duyệt

Trên trang xác nhận thanh toán, một lần cho mỗi đơn hàng:

```js
a7s('revenue', { amount: 19.99, currency: 'EUR', orderId: 'ord_123' });
```

| Bất động sản | Ý nghĩa |
| --- | --- |
| `amount` | Số tiền đã thanh toán, tính bằng đơn vị của đồng tiền: `19.99`, chứ không phải `1999`. |
| `currency` | Mã ISO 4217 gồm ba chữ cái, trong cả hai trường hợp: `EUR`, `usd`, `CNY`. |
| `orderId` | Mã định danh của đơn hàng. Vui lòng gửi mã này để đảm bảo rằng trang cảm ơn được tải lại hoặc số lần đếm trên máy chủ được ghi lại chính xác. |

Chỉ gửi khi thanh toán đã thành công. Cuộc gọi không có số tiền và đơn vị tiền tệ hợp lệ sẽ bị bỏ qua; với [`data-debug`](/vi/docs/script) hệ điều hành in ra lý do.

## Từ máy chủ của bạn

Tiền từ bất kỳ nhà cung cấp dịch vụ thanh toán nào khác sẽ được chuyển đến [thu thập dữ liệu từ phía máy chủ](/vi/docs/server-side) với khóa bí mật của trang web:

```sh
curl https://a7s.ai/api/collect \
  -H "Authorization: Bearer $A7S_SECRET_KEY" \
  -H "Content-Type: application/json" \
  -d '{"events":[{"kind":"payment","order_id":"in_123","amount":19.99,"currency":"EUR","visitor":"5f0c1b2a3d4e5f60718293a4b5c6d7e8","t":1796720000}]}'
```

| Lĩnh vực | Ý nghĩa |
| --- | --- |
| `kind` | `payment`, `renewal` hoặc `refund`. Bắt buộc. |
| `order_id` | Mã định danh cho đơn hàng hoặc hóa đơn, tối đa 256 ký tự. Bắt buộc. |
| `amount` | Với đơn vị của tiền tệ. Việc hoàn tiền có thể được thực hiện bằng cả hai phương thức thanh toán. Bắt buộc. |
| `currency` | Mã ISO 4217 gồm ba chữ cái. Bắt buộc. |
| `visitor` | Mã định danh của người dùng từ trình duyệt của người mua, như được hiển thị bên dưới. |
| `t` | Khi sự kiện xảy ra, tính theo giây Unix; hiện tại khi không còn. Độ tuổi tối đa là 7 ngày đối với `/api/collect` (khi sử dụng các kết nối gốc, thời gian là 365 ngày). |
| `ip`, `ua` | Trên một trang web không sử dụng cookie, thay vì `visitor`: địa chỉ IP của người mua và thông tin trình duyệt. |

Việc báo cáo cùng các giá trị `kind` và `order_id` một lần nữa là vô nghĩa, do đó, việc thử lại webhook sẽ không bao giờ đếm trùng.

### Hướng dẫn khách hàng qua quá trình thanh toán

`a7s('visitor')` trả về ID của người dùng ẩn danh trong trình duyệt này:

```js
const visitor = a7s('visitor'); // a 32-character id, or null on a cookieless site
```

`a7s('visitor', (id) => {})` hoạt động ngay cả trước khi kịch bản được tải, thông qua [stub](/vi/docs/script). Gắn ID vào dữ liệu thanh toán (`a7s_visitor_id`) trên Stripe, Creem, Waffo hoặc Dodo Payments để webhooks tự động ghi nợ số tiền cho người mua lần đầu tiên.

Trên [trang web không sử dụng cookie](/vi/docs/privacy-options), gửi `ip` và `ua` bắt đầu ghi nhận khi thanh toán thay vì (tương ứng với số lượt truy cập trong cùng một ngày UTC).

## Các khoản thanh toán được ghi nợ như thế nào

Một khoản thanh toán được ghi nhận cho lần tương tác đầu tiên của người truy cập (nguồn, kênh, trang đích, quốc gia), được giữ trong 90 ngày và kéo dài thêm 400 ngày sau mỗi lần thanh toán để đảm bảo việc gia hạn đăng ký vẫn được ghi nhận. Các đơn hàng không có ID của người truy cập vẫn được tính vào tổng doanh thu (`RevenuePanel`) như chưa được ghi nhận.

## Các loại tiền tệ

Bất kỳ loại tiền tệ nào theo tiêu chuẩn ISO 4217 đều được chấp nhận và chuyển đổi sang đô la Mỹ, sử dụng tỷ giá tham chiếu do Ngân hàng Trung ương Châu Âu công bố cho ngày thanh toán.

## Những điều không nên gửi

Tuyệt đối không sử dụng địa chỉ email hoặc mã khách hàng làm `order_id`, và tuyệt đối không gửi thông tin thẻ, tên hoặc địa chỉ thanh toán.
