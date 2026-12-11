---
title: Doanh thu
description: Kết nối Stripe, Creem, Waffo hoặc Dodo Payments không cần mã, nhập dữ liệu lịch sử 365 ngày, hoặc báo cáo thanh toán từ trình duyệt hay máy chủ.
---

Khi A7s nhận được thanh toán đã được xác minh, hệ thống sẽ liên kết đơn hàng với người đã thanh toán, ghi nhận nguồn, kênh, trang đích và quốc gia nơi họ đã truy cập ban đầu. Sau đó, báo cáo sẽ hiển thị doanh thu thuần, doanh số mới, gia hạn, hoàn tiền và giá trị đơn hàng trung bình, cùng với số lượng truy cập.

Có **ba cách** đưa dữ liệu doanh thu vào A7s:

1. **Bộ kết nối tích hợp sẵn không cần mã (khuyến nghị)** — kết nối **Stripe**, **Creem**, **Waffo Pancake** hoặc **Dodo Payments** trong **Cài đặt trang web → Thanh toán** để tự động đăng ký webhook có chữ ký, **nhập dữ liệu lịch sử 365 ngày**, đối soát mỗi 6 giờ và dùng **Live Delivery Inspector** để kiểm tra việc gửi webhook (có trên Indie $9/tháng và Pro).
2. **API tùy chỉnh phía máy chủ** — chuyển tiếp đơn hàng đã thanh toán, giao dịch gia hạn và hoàn tiền từ nhà xử lý thanh toán khác đến `POST /api/collect`.
3. **Gọi script trình duyệt** — gọi `a7s('revenue', ...)` trên trang cảm ơn khi bạn chưa có webhook phía sau.

Sau khi xác nhận thanh toán từ phía máy chủ hoặc kết nối, các thanh toán được báo cáo bởi trình duyệt sẽ tự động bị bỏ qua, do đó không ai có thể giả mạo doanh thu từ DevTools.

## Các kết nối thanh toán gốc (Stripe, Creem, Waffo, Dodo Payments)

Mở `/dashboard/sites/<siteId>/settings#payments` và chọn nhà cung cấp của bạn:

| Nhà cung cấp | Những gì A7s tự động hóa | Nhập dữ liệu lịch sử |
| --- | --- | --- |
| **Waffo Pancake** | Xác minh chữ ký RSA không cần khóa bí mật + tự động đăng ký webhook và đối soát mỗi 6 giờ | 365 ngày (tối đa 25.000 đơn hàng) |
| **Dodo Payments** | Dán khóa API trực tiếp → tự động đăng ký `payment.succeeded` và `refund.succeeded` webhook + lưu `whsec_…` | 365 ngày + tự động đồng bộ mỗi 6 giờ |
| **Stripe** | Webhook (`checkout.session.completed`, `invoice.paid`, `charge.refunded`) + tùy chọn: Khóa chỉ đọc | 365 ngày + tự động đồng bộ mỗi 6 giờ |
| **Creem** | Webhook được xác thực bằng HMAC-SHA256 (`checkout.completed`, `subscription.paid`, `refund.created`) + khóa API tùy chọn | 365 ngày + tự động đồng bộ mỗi 6 giờ |

Xem [Các tích hợp](/vi/docs/integrations#waffo-stripe-creem-dodo-payments) để biết hướng dẫn chi tiết từng bước và một trình nhắc 1-bước từ trình duyệt. Để gán mỗi đơn hàng cho nguồn truy cập đầu tiên của người mua, vui lòng nhập `a7s('visitor')` vào dữ liệu thanh toán (`a7s_visitor_id` hoặc `visitor_id`) như trong ví dụ dưới đây.

## Từ trình duyệt

Trên trang xác nhận thanh toán, một lần cho mỗi đơn hàng:

```js
a7s('revenue', { amount: 19.99, currency: 'EUR', orderId: 'ord_123' });
```

| Thuộc tính | Ý nghĩa |
| --- | --- |
| `amount` | Số tiền đã thanh toán, tính bằng đơn vị của đồng tiền: `19.99`, chứ không phải `1999`. |
| `currency` | Mã ISO 4217 gồm ba chữ cái, không phân biệt hoa thường, ví dụ `EUR`, `usd`, `CNY`. |
| `orderId` | ID đơn hàng của bạn. Luôn gửi để mỗi đơn chỉ được tính một lần dù trang cảm ơn được tải lại hoặc máy chủ gửi trùng. |

Chỉ gửi sau khi thanh toán thành công. Lệnh gọi thiếu số tiền hoặc mã tiền tệ hợp lệ sẽ bị bỏ qua; bật [`data-debug`](/vi/docs/script) để xem lý do trong console.

## Từ máy chủ của bạn

Tiền từ bất kỳ nhà cung cấp dịch vụ thanh toán nào khác sẽ được chuyển đến [thu thập dữ liệu từ phía máy chủ](/vi/docs/server-side) với khóa bí mật của trang web:

```sh
curl https://a7s.ai/api/collect \
  -H "Authorization: Bearer $A7S_SECRET_KEY" \
  -H "Content-Type: application/json" \
  -d '{"events":[{"kind":"payment","order_id":"in_123","amount":19.99,"currency":"EUR","visitor":"5f0c1b2a3d4e5f60718293a4b5c6d7e8","t":1796720000}]}'
```

| Trường | Ý nghĩa |
| --- | --- |
| `kind` | `payment`, `renewal` hoặc `refund`. Bắt buộc. |
| `order_id` | Mã định danh cho đơn hàng hoặc hóa đơn, tối đa 256 ký tự. Bắt buộc. |
| `amount` | Số tiền theo đơn vị chính của tiền tệ. Khoản hoàn tiền có thể mang dấu dương hoặc âm. Bắt buộc. |
| `currency` | Mã ISO 4217 gồm ba chữ cái. Bắt buộc. |
| `visitor` | Mã định danh của người dùng từ trình duyệt của người mua, như được hiển thị bên dưới. |
| `t` | Thời điểm xảy ra, tính bằng giây Unix; mặc định là hiện tại nếu bỏ qua. Tối đa 7 ngày trước đối với `/api/collect` (bộ kết nối tích hợp sẵn nhập lịch sử 365 ngày). |
| `ip`, `ua` | Trên một trang web không sử dụng cookie, thay vì `visitor`: địa chỉ IP của người mua và thông tin trình duyệt. |

Gửi lại cùng `kind` và `order_id` có tính lũy đẳng, nên việc thử gửi webhook lại không bao giờ đếm trùng.

### Truyền ID người truy cập qua quy trình thanh toán

`a7s('visitor')` trả về ID của người dùng ẩn danh trong trình duyệt này:

```js
const visitor = a7s('visitor'); // a 32-character id, or null on a cookieless site
```

`a7s('visitor', (id) => {})` hoạt động ngay cả trước khi tập lệnh tải xong nhờ [mã khởi tạo](/vi/docs/script). Gắn ID vào metadata thanh toán (`a7s_visitor_id`) trong Stripe, Creem, Waffo hoặc Dodo Payments để webhook tự động phân bổ doanh thu theo lần tiếp xúc đầu tiên của người mua.

Trên [trang web không dùng cookie](/vi/docs/privacy-options), thay ID người truy cập bằng `ip` và `ua` được ghi nhận khi bắt đầu thanh toán (khớp với lượt truy cập trong cùng ngày UTC).

## Cách phân bổ doanh thu theo nguồn

Khoản thanh toán được phân bổ theo lần tiếp xúc đầu tiên của người truy cập (nguồn, kênh, trang đích, quốc gia). Thông tin này được lưu 90 ngày và gia hạn đến 400 ngày sau mỗi khoản thanh toán để giao dịch gia hạn đăng ký vẫn được phân bổ đúng nguồn. Đơn hàng không có ID người truy cập vẫn được tính vào tổng doanh thu (`RevenuePanel`), với trạng thái chưa xác định nguồn.

## Các loại tiền tệ

Bất kỳ loại tiền tệ nào theo tiêu chuẩn ISO 4217 đều được chấp nhận và chuyển đổi sang đô la Mỹ, sử dụng tỷ giá tham chiếu do Ngân hàng Trung ương Châu Âu công bố cho ngày thanh toán.

## Những điều không nên gửi

Tuyệt đối không sử dụng địa chỉ email hoặc mã khách hàng làm `order_id`, và tuyệt đối không gửi thông tin thẻ, tên hoặc địa chỉ thanh toán.
