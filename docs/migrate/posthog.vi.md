---
title: PostHog
description: Một hướng dẫn để chuyển dữ liệu phân tích web của một trang web từ PostHog sang A7s.
---

PostHog tích hợp sẵn `posthog-js` hoặc các đoạn mã của nó và bắt đầu hoạt động với `posthog.init('phc_…', { … })`. Nó ghi lại lượt xem trang, cũng như nhấp chuột và thay đổi biểu mẫu nhờ tính năng tự động ghi lại; các sự kiện của bạn được xử lý thông qua `posthog.capture(name, properties)`.

PostHog cũng cung cấp phân tích sản phẩm, ghi lại phiên, cờ tính năng và thử nghiệm, những tính năng mà A7s không có. Nếu bạn sử dụng bất kỳ tính năng nào trong số này, hãy sử dụng PostHog cho các tính năng đó và chỉ chuyển dữ liệu phân tích web: số lượt truy cập trang, nguồn và các sự kiện quan trọng của bạn.

| PostHog | A7s |
| --- | --- |
| `posthog.init(…)` | thẻ script A7s |
| `$pageview`, được chụp tự động | số lượt xem, tự động gửi, ứng dụng một trang |
| `posthog.capture('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| tự động ghi nhận các lượt nhấp và dữ liệu nhập liệu | không có tính tự động; thêm một `a7s()` cuộc gọi khi cần |
| `posthog.identify(…)`, nhóm, thuộc tính người dùng | không có: A7s không xác định danh tính người dùng |
| `capture()` từ một thư viện máy chủ | Không có chức năng tương đương với máy chủ: gửi sự kiện từ trang mà người dùng thấy sau đó |
| một sự kiện mua hàng với một số tiền cụ thể | `a7s('revenue', { amount, currency, orderId })` |

## Prompt

```text
Khóa site của A7s của tôi là SITE_KEY. Thêm A7s vào dự án này cùng với PostHog, để sử dụng cho phân tích web. Thực hiện bước 1 trước, sau đó dừng lại.

Bước 1, chạy song song:
- Thêm hai dòng sau theo đúng thứ tự vào <head> của mỗi trang, đúng một lần:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Script tự đếm lượt xem trang, bao gồm cả thay đổi tuyến đường. Không thêm lệnh gọi ghi nhận lượt xem trang.
- Bên cạnh mỗi lệnh gọi posthog.capture(name, properties) ở trình duyệt cho sự kiện quan trọng (đăng ký, mua hàng, nâng cấp, v.v.), thêm window.a7s?.(name, props) với tối đa 16 thuộc tính (chuỗi, số hoặc boolean). Bỏ qua sự kiện chỉ phục vụ phân tích sản phẩm và giữ nguyên mọi lệnh gọi PostHog.
- Với giao dịch mua, thêm window.a7s?.('revenue', { amount, currency, orderId }) với số tiền thực theo đơn vị tiền tệ và mã đơn hàng.
- Không truyền dữ liệu identify(), thuộc tính người dùng, địa chỉ email hoặc tên tới A7s.
- Cuối cùng, liệt kê mọi sự kiện đã ánh xạ và mọi sự kiện đã bỏ qua.

Bước 2, chỉ khi tôi hỏi: nếu tôi vẫn sử dụng PostHog cho các mục đích khác, thì hãy loại bỏ chức năng ghi lại lượt xem trang (capture_pageview) của PostHog; hoặc nếu không, hãy loại bỏ hoàn toàn PostHog.
```
