---
title: PostHog
description: Một hướng dẫn để chuyển dữ liệu phân tích web của một trang web từ PostHog sang A7s.
---

PostHog tích hợp sẵn `posthog-js` hoặc các đoạn mã của nó và bắt đầu hoạt động với `posthog.init('phc_…', { … })`. Nó ghi lại lượt xem trang, cũng như nhấp chuột và thay đổi biểu mẫu nhờ tính năng tự động ghi lại; các sự kiện của bạn được xử lý thông qua `posthog.capture(name, properties)`.

PostHog cũng cung cấp phân tích sản phẩm, ghi lại phiên, cờ tính năng và thử nghiệm, những tính năng mà A7s không có. Nếu bạn sử dụng bất kỳ tính năng nào trong số này, hãy sử dụng PostHog cho các tính năng đó và chỉ chuyển dữ liệu phân tích web: số lượt truy cập trang, nguồn và các sự kiện quan trọng của bạn.

| PostHog | A7s |
| --- | --- |
| `posthog.init(…)` | thẻ `<a7s>` |
| `$pageview`, được chụp tự động | số lượt xem, tự động gửi, ứng dụng một trang |
| `posthog.capture('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| tự động ghi nhận các lượt nhấp và dữ liệu nhập liệu | không có tính tự động; thêm một `a7s()` cuộc gọi khi cần |
| `posthog.identify(…)`, nhóm, thuộc tính của người | không có: Máy ảnh A7s không nhận dạng người |
| `capture()` từ một thư viện máy chủ | Không có chức năng tương đương với máy chủ: gửi sự kiện từ trang mà người dùng thấy sau đó |
| một sự kiện mua hàng với một số tiền cụ thể | `a7s('revenue', { amount, currency, orderId })` |

## Câu hỏi

```text
Khóa site của A7s của tôi là SITE_KEY. Thêm A7s vào dự án này cùng với PostHog, để sử dụng cho phân tích web. Thực hiện bước 1 trước, sau đó dừng lại.

Bước 1, đặt cạnh nhau:
- Thêm hai dòng dưới đây đúng một lần vào <head> trên mỗi trang, theo đúng thứ tự:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Kịch bản tự động đếm số lượt xem trang, bao gồm cả thay đổi đường dẫn. Không cần thêm bất kỳ hàm nào để đếm lượt xem trang.
- Bên cạnh mỗi trình duyệt posthog.capture(name, properties) yêu cầu về một sự kiện quan trọng (đăng ký, mua hàng, nâng cấp, v.v.), thêm window.a7s?.(name, props) Với tối đa 16 thuộc tính của các tính năng (chuỗi, số hoặc giá trị boolean). Bỏ qua các sự kiện chỉ phục vụ phân tích sản phẩm, và giữ nguyên tất cả các cuộc gọi PostHog.
- Khi thanh toán, vui lòng nhập window.a7s?.('revenue', { amount, currency, orderId }) cùng với số tiền thực và đơn hàng.
- Vui lòng không đi qua identify() dữ liệu, thông tin cá nhân, địa chỉ email hoặc tên để gửi đến A7s.
- Cuối cùng, liệt kê tất cả các sự kiện mà bạn đã lập kế hoạch và các sự kiện mà bạn đã bỏ qua.

Bước 2, chỉ khi tôi hỏi: nếu tôi vẫn sử dụng PostHog cho các mục đích khác, thì hãy loại bỏ chức năng ghi lại lượt xem trang (capture_pageview) của PostHog; hoặc nếu không, hãy loại bỏ hoàn toàn PostHog.
```
