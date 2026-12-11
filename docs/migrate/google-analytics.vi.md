---
title: Google Analytics 4
description: Nhập lại lịch sử GA4 của bạn chỉ với một cú nhấp chuột thông qua Google OAuth (hoặc tệp CSV của GA4) và cho phép trình quản lý mã của bạn chuyển `gtag.js` sang A7s một cách dễ dàng.
---

Việc chuyển từ Google Analytics 4 sang A7s bao gồm hai bước: **nhập dữ liệu hàng ngày của bạn từ Google Analytics 4 chỉ bằng một thao tác**, và **chuyển đổi đoạn mã `gtag.js` sang đoạn mã `< 2 KB` của A7s** (ban đầu so sánh hai đoạn mã để bạn có thể kiểm tra số liệu trước khi xóa Google Analytics 4).

## 1. Nhập lịch sử GA4 chỉ với một cú nhấp chuột (không mất dữ liệu)

Trước khi sửa mã nguồn, hãy nhập dữ liệu lịch sử GA4 vào A7s để các biểu đồ 30 ngày, 12 tháng và toàn bộ thời gian có đủ dữ liệu ngay từ ngày đầu:

### Lựa chọn A: Nhập trực tiếp thông qua Google OAuth với một cú nhấp chuột (được khuyến nghị)

1. Mở **Cài đặt → Tích hợp** (hoặc **Cài đặt trang web → `#ga4-import`** của trang web của bạn) và nhấp vào **Kết nối Google Analytics 4** để đăng nhập bằng quyền truy cập đọc-chỉ Google OAuth (`analytics.readonly`).
2. Chọn thuộc tính GA4 đã được ghép đôi tự động và nhấp vào **Nhập lịch sử GA4**.
3. A7s tự động ghi lại ngày kết thúc nhập liệu trước sự kiện A7s đầu tiên của bạn (để tránh việc đếm trùng vào ngày chuyển đổi) và đồng bộ tổng số, trang, nguồn, kênh, quốc gia, thiết bị, trình duyệt, hệ điều hành và sự kiện lên đến **2 năm** một cách an toàn vào ClickHouse.

### Lựa chọn B: Tải lên các tệp CSV xuất từ GA4 trực tiếp

Nếu bạn không thể cấp quyền truy cập OAuth (hoặc chỉ có các bảng tính đã xuất), hãy mở **Cài đặt trang → `#import-history`** và tải trực tiếp các tệp CSV GA4 của bạn. A7s tự động bỏ qua các dòng bình luận `#` đầu tiên của GA4, chuyển đổi `YYYYMMDD` ngày tháng, ánh xạ tên quốc gia (ví dụ: `United States`, `Germany`, `Taiwan`) sang mã ISO-2, và nhận diện `Active users`, `Views`, `Page path`, `Session source`, `Device category`, và `Event name`.

Xem [Thông tin chi tiết và hướng dẫn khắc phục sự cố trong phần Tích hợp](/vi/docs/integrations#google-analytics-4).

## 2. Mối quan hệ giữa GA4 và A7s

GA4 được tải thông qua `gtag.js` (`googletagmanager.com/gtag/js?id=G-…`) hoặc Google Tag Manager.

| GA4 | A7s |
| --- | --- |
| Đoạn mã `gtag.js` (~50 KB) | Thẻ script A7s (`< 2 KB` sau khi nén gzip) |
| tự động theo dõi lượt xem trang và thay đổi lịch sử SPA | tự động hiển thị trang và thay đổi đường dẫn SPA |
| đo lường nâng cao (số lượt nhấp ngoài, tải xuống tệp, độ sâu cuộn, gửi biểu mẫu) | thuộc tính HTML để đăng ký: `data-outbound-links`, `data-file-downloads`, `data-scroll-depth`, `data-form-submissions` |
| `gtag('event', 'sign_up', { method: 'email' })` | `a7s('sign_up', { method: 'email' })` |
| `gtag('event', 'purchase', { value, currency, transaction_id })` | tùy chọn: [Kết nối Stripe / Creem / Waffo / Dodo Payments](/vi/docs/revenue) (được khuyến nghị), hoặc `a7s('revenue', { amount: value, currency, orderId: transaction_id })` |
| ID người dùng và thông tin người dùng | bỏ qua theo thiết kế — Máy ảnh A7s không ghi lại thông tin cá nhân |

## 3. Câu lệnh chuyển đổi dành cho tác tử AI

Dán đoạn mã này vào Claude Code, Codex, Cursor hoặc OpenClaw (thay thế `SITE_KEY` và `SITE_ID`):

```text
Chìa khóa trang web của A7s của tôi là SITE_KEY và URL nhập dữ liệu GA4 của A7s là https://a7s.ai/vi/dashboard/sites/SITE_ID/settings#ga4-import.
Tài liệu tham khảo (Markdown thuần): https://a7s.ai/vi/docs/migrate/google-analytics.md
Di chuyển phân tích của dự án này từ Google Analytics 4 sang A7s trong hai giai đoạn. Hoàn thành Giai đoạn 1 hiện tại, thực hiện kiểm tra và DỪNG lại trước khi xóa GA4.

Giai đoạn 1A – Nhập dữ liệu GA4 lịch sử (nếu có các công cụ trình duyệt hoặc xuất CSV GA4 cục bộ):
- Ưu tiên (OAuth): Mở https://a7s.ai/vi/dashboard/sites/SITE_ID/settings#ga4-import, kết nối Google Analytics 4 (ngừng hoạt động ngay lập tức nếu có yêu cầu đăng nhập Google, xác thực hai yếu tố hoặc CAPTCHA), xác nhận thuộc tính đã khớp và tự động điền "Bỏ qua ngày từ/sau ngày chuyển đổi", sau đó nhấp vào "Nhập lịch sử GA4".
- Phương án dự phòng (CSV): Tải lên các tệp xuất CSV từ GA4 trực tiếp tại https://a7s.ai/vi/dashboard/sites/SITE_ID/settings#import-history (A7s bỏ qua các dòng comment bắt đầu bằng "#" và tự động phân tích ngày tháng theo định dạng YYYYMMDD).

Giai đoạn 1B – Theo dõi song song trong mã (VUI LÒNG KHÔNG XÓA GA4):
- Thêm hai dòng này, theo đúng thứ tự, bên trong <head> trên mỗi trang, một lần, bên cạnh mã GA4 hiện có:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-outbound-links data-file-downloads data-scroll-depth src="https://a7s.ai/js/a7s.js"></script>
  Kịch bản tự động đếm số lượt xem trang và thay đổi đường dẫn SPA. Không cần thêm các lệnh thủ công để đếm lượt xem trang.
- Đối với mỗi lần gọi gtag('event', name, params), thêm window.a7s?.(name, props) bên trong khối try/catch, đồng thời giữ lại tối đa 16 tham số (chuỗi, số hoặc giá trị boolean). Để các lệnh gtag như hiện tại.
- Bên cạnh gtag('event', 'purchase', ...), thêm window.a7s?.('revenue', { amount: value, currency, orderId: transaction_id }) – hoặc ghi chú nếu thanh toán sẽ được đồng bộ trực tiếp thông qua kết nối Stripe/Creem/Waffo/Dodo của A7s.
- Tuyệt đối không cung cấp `user_id`, địa chỉ email, tên hoặc bất kỳ thông tin cá nhân nào khác cho A7s, và tuyệt đối không in hoặc lưu trữ các thông tin bí mật.
- Nếu GA4 được triển khai thông qua Google Tag Manager, vui lòng không chỉnh sửa container GTM. Thay vào đó, hãy liệt kê các thẻ và điều kiện kích hoạt nào cần được xem xét.
- Thực hiện kiểm tra và chạy các bài kiểm tra, đồng thời báo cáo các tệp đã sửa đổi, các sự kiện đã được ánh xạ/bỏ ánh xạ, và các khoảng thời gian và số lượng hàng đã nhập từ GA4.

Giai đoạn 2 – Loại bỏ hoàn toàn (CHỈ khi tôi yêu cầu rõ ràng sau 24-72 giờ kiểm tra sự tương đồng):
Xóa gtag.js, ID đo lường của GA4, trong gtag() Gọi, cũng như bất kỳ gói GA4 và biến môi trường nào.
```

## Sau khi chuyển đổi

So sánh A7s với GA4 trong vài ngày (hoặc yêu cầu trợ lý AI của bạn thông qua [MCP / Hỏi AI](/vi/docs/mcp) để kiểm tra cả hai], các cài đặt chỉ tồn tại trong giao diện của Google, chẳng hạn như liên kết Google Ads hoặc đối tượng quảng cáo, không có bản tương đương trong mã; sau khi hoàn thành giai đoạn 2, hãy xóa GTM nếu nó chỉ được sử dụng để hỗ trợ GA4.
