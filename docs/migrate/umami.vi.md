---
title: Umami
description: Nhập dữ liệu lịch sử của Umami (dữ liệu thô CSV tự động chia thành 8 bảng hoặc tệp CSV tóm tắt) và cho trình phân tích của bạn chuyển mã từ Umami sang A7s.
---

Việc chuyển từ Umami (Cloud hoặc tự lưu trữ) sang A7s bao gồm hai phần: **Nhập dữ liệu lịch sử Umami của bạn chỉ bằng một cú nhấp chuột**, và **thêm `< 2 KB` Hình ảnh A7s bên cạnh Umami** để phản ánh chính xác các sự kiện tùy chỉnh và doanh thu trước khi chuyển đổi.

## 1. Nhập dữ liệu lịch sử về Umami chỉ với một cú nhấp chuột

Mở **Cài đặt trang → Lịch sử nhập khẩu** (`/dashboard/sites/<siteId>/settings#import-history`) và tải lên tệp CSV xuất từ Umami của bạn trực tiếp. A7s hỗ trợ cả hai định dạng xuất từ Umami:

### Lựa chọn A: Dữ liệu Umami thô `website_event` (được khuyến nghị – tự động chia thành tối đa 8 bảng)

Nếu bạn xuất dữ liệu sự kiện thô từ Umami Cloud hoặc cơ sở dữ liệu Postgres/MySQL do bạn tự quản lý,`website_event` tham gia `session`), tải lên **một tệp CSV duy nhất** trực tiếp. Khi A7s nhận được dấu thời gian và nhiều cột dữ liệu mà không có tổng hợp trước, nó sẽ tự động tổng hợp theo ngày + `session_id` trong trình duyệt của bạn và mở rộng nó lên đến **8 bàn làm việc cỡ nhỏ, dùng hàng ngày**:

- **Cột thời gian bắt buộc**: `created_at` (hoặc `timestamp` / `date`, định dạng ISO-8601 hoặc `YYYY-MM-DD`)
- **Cột được khuyến nghị để loại bỏ trùng lặp**: `session_id` (đếm số lượng người dùng duy nhất mỗi ngày)
- **Kích thước được tự động phát hiện**: `url_path` → trang, `referrer_domain` → nguồn, `country` → quốc gia, `device` → thiết bị, `browser` → trình duyệt, `os` → hệ điều hành, `event_name` + `event_type` (`2` hoặc không trống `event_name`) → sự kiện tùy chỉnh.

Ví dụ về việc xuất nhanh dữ liệu từ Postgres được tự lưu trữ:

```sql
\copy (
  SELECT e.created_at, e.session_id, e.url_path, e.referrer_domain,
         s.country, s.device, s.browser, s.os, e.event_type, e.event_name
  FROM website_event e
  JOIN session s ON s.session_id = e.session_id
  WHERE e.website_id = '<YOUR_UMAMI_WEBSITE_ID>'
) TO 'umami-export.csv' WITH CSV HEADER;
```

### Lựa chọn B: Tóm tắt hàng ngày dưới dạng tệp CSV

Bạn cũng có thể tải lên các tệp CSV tóm tắt hàng ngày, chứa các giá trị `date` + `visitors` / `pageviews` (và một cột chiều tùy chọn như `url_path`, `referrer_domain`, `country`, `device`, `browser`, `os`, hoặc `event_name`).

**An toàn khi chuyển đổi:** Xác nhận ngày tự động điền vào ô **Ngày bắt đầu/sau** (ngày đầu tiên các sự kiện trực tiếp được nhận bởi A7s), trước khi nhấp vào **Nhập**. Việc tải lên lại cùng một tệp sẽ tự động loại bỏ trùng lặp thông qua SHA-256.

## 2. Đối chiếu các tính năng của Umami với A7s

| Umami | A7s |
| --- | --- |
| Script Umami (`data-website-id`) | Thẻ script A7s (`data-site`) |
| `umami.track('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| `data-umami-event="signup"` với `data-umami-event-plan="pro"` | một trình xử lý sự kiện gọi `a7s('signup', { plan: 'pro' })` |
| `umami.track('checkout', { revenue: 19.99, currency: 'USD' })` | sinh ra [Stripe / Creem / Waffo / Dodo (cổng kết nối)](/vi/docs/revenue) hoặc `a7s('revenue', { amount: 19.99, currency: 'USD', orderId: '…' })` |
| `umami.identify(…)` | — "omitted" – Thiết bị A7s không bao giờ xác định danh tính của cá nhân. |

Umami không lưu trữ bất kỳ dữ liệu nào trong trình duyệt. A7s mặc định lưu một ID ngẫu nhiên từ bên thứ ba; nếu bạn muốn không lưu trữ dữ liệu trong trình duyệt, hãy bật chế độ [không sử dụng cookie](/vi/docs/privacy-options).

## 3. Câu lệnh chuyển đổi dành cho tác tử AI

Dán đoạn mã này vào Claude Code, Codex, Cursor hoặc OpenClaw (thay thế `SITE_KEY` và `SITE_ID`):

```text
Khóa trang A7s của tôi là SITE_KEY và URL nhập dữ liệu lịch sử A7s là https://a7s.ai/vi/dashboard/sites/SITE_ID/settings#import-history.
Tài liệu tham khảo (Markdown thuần): https://a7s.ai/vi/docs/migrate/umami.md
Hãy chuyển hệ thống phân tích của dự án từ Umami sang A7s theo hai giai đoạn. Bây giờ hãy hoàn tất giai đoạn 1, chạy kiểm tra và DỪNG LẠI trước khi gỡ bỏ Umami.

Giai đoạn 1A — Nhập dữ liệu lịch sử (nếu có các công cụ trình duyệt hoặc xuất CSV Umami cục bộ):
- Xuất tệp CSV của trang web "Umami" (dữ liệu thô từ trang web, bao gồm cột "created_at", "session_id", "url_path", "referrer_domain", "country", "device", "browser", "os", "event_type", "event_name" — hoặc các tệp CSV tóm tắt hàng ngày). Ngừng hoạt động ngay lập tức nếu cần đăng nhập, xác thực hai yếu tố hoặc CAPTCHA.
- Mở https://a7s.ai/vi/dashboard/sites/SITE_ID/settings#import-history, kiểm tra trường "Ngày bắt đầu/sau" đã tự động điền, tải tệp CSV trực tiếp (A7s tự động chia các tệp CSV sự kiện thô thành tối đa 8 bảng tổng hợp), nhấp vào "Nhập", và chờ cho đến khi tất cả các bảng hiển thị "OK".

Giai đoạn 1B – Theo dõi song song trong mã (VUI LÒNG KHÔNG XÓA Umami):
- Thêm hai dòng này, theo đúng thứ tự, bên trong <head> trên mỗi trang, một lần, bên cạnh ký tự "Umami":
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Kịch bản tự động đếm số lượt xem trang và chuyển đổi giữa các đường dẫn SPA. Không cần thêm các lệnh thủ công để đếm lượt xem trang.
- Đối với mỗi lần gọi umami.track(name, data), thêm window.a7s?.(name, data) bên trong khối `try/catch` với tối đa 16 giá trị số (chuỗi, số, boolean). Giữ nguyên các hàm `Umami`.
- Đối với các phần tử có thuộc tính `data-umami-event`, thêm một trình xử lý sự kiện (click handler) gọi đến window.a7s?.(name, props) bằng cách sử dụng các thuộc tính `data-umami-event-*`.
- Khi Umami nhận được doanh thu và tiền, hãy thêm window.a7s?.('revenue', { amount, currency, orderId }) bằng cách sử dụng mã đơn hàng thực tế trong phạm vi (cho tôi biết thay vì tự tạo một mã).
- Luôn luôn chú trọng đến hương vị umami.identify() dữ liệu, email hoặc tên đăng nhập, và tuyệt đối không in hoặc lưu trữ thông tin nhạy cảm.
- Thực hiện kiểm tra và chạy các bài kiểm tra, đồng thời báo cáo các tệp đã sửa đổi, các sự kiện đã được ánh xạ/bỏ ánh xạ, và số lượng hàng lịch sử đã nhập.

Giai đoạn 2 – Loại bỏ hoàn toàn (CHỈ khi tôi yêu cầu rõ ràng sau 24-72 giờ kiểm tra sự tương đồng):
Loại bỏ tất cả các đoạn mã "Umami", mọi lệnh và thuộc tính "umami-*", cũng như mọi biến môi trường liên quan đến Umami.
```
