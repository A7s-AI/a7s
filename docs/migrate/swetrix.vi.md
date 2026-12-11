---
title: Swetrix
description: Quy trình hai giai đoạn để chuyển từ Swetrix sang A7s mà không mất dữ liệu, theo dõi trình thu thập AI và xác định nguồn mang lại doanh thu. Bạn hoặc tác tử AI đều có thể thực hiện.
---

## 1. Nhập dữ liệu lịch sử từ Swetrix

Xuất dữ liệu thống kê CSV lịch sử từ Swetrix và tải lên tại **Cài đặt trang → Nhập lịch sử** (`/dashboard/sites/<siteId>/settings#import-history`) với tính năng bảo vệ chuyển đổi tự động.

## 2. Đối chiếu các tính năng của Swetrix với A7s

Swetrix đang tải `swetrix.js` từ `swetrix.org` (`6.54 KB` Gzip đo được – nặng gấp 3.4 lần so với A7s) và theo dõi các sự kiện thông qua `swetrix.track({ ev, meta })`.

| Swetrix | A7s |
| --- | --- |
| `swetrix.org/swetrix.js` + `swetrix.init(PID)` | "A7s" với một thẻ duy nhất (`1.95 KB` gzip, cài đặt khởi tạo bằng 0) |
| `swetrix.track({ ev: 'Signup', meta })` | `a7s('Signup', meta)` |
| `swetrix.trackViews()` | Tự động kích hoạt khi tải trang và các đường dẫn ứng dụng single-page (SPA). |
| `swetrix.trackErrors()` | Nếu cần, hãy sử dụng trình theo dõi lỗi riêng biệt (ví dụ: Sentry). |

Cần không gian lưu trữ trên trình duyệt là 0? Hãy xem [tùy chọn bảo mật](/vi/docs/privacy-options). Xem thêm so sánh chi tiết và đã kiểm tra thực tế giữa [A7s và Swetrix](/vi/vs/swetrix).

## 3. Câu lệnh chuyển đổi dành cho tác tử AI

```text
Khóa trang A7s của tôi là SITE_KEY và URL nhập dữ liệu lịch sử A7s là https://a7s.ai/vi/dashboard/sites/SITE_ID/settings#import-history.
Tài liệu tham khảo (Markdown thuần): https://a7s.ai/vi/docs/migrate/swetrix.md
Hãy chuyển hệ thống phân tích của dự án từ Swetrix sang A7s theo hai giai đoạn. Bây giờ hãy hoàn tất giai đoạn 1, chạy kiểm tra và DỪNG LẠI trước khi gỡ bỏ Swetrix.

Giai đoạn 1 — Cài đặt song song và gửi sự kiện đến cả hai hệ thống. CHƯA gỡ Swetrix:
- Thêm hai dòng dưới đây đúng một lần vào <head> trên mỗi trang, theo đúng thứ tự:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Script tự động ghi nhận lượt xem trang và thao tác chuyển tuyến của SPA. Không thêm lệnh ghi nhận lượt xem trang thủ công.
- Lặp lại mỗi cuộc gọi `swetrix.track({ ev, meta })` với `window.a7s?.(ev, meta)` (không bao gồm thông tin cá nhân).
- Bỏ qua `swetrix.trackViews()` (Ứng dụng theo dõi số lượng lượt xem trang và chuyển đổi giữa ứng dụng web và ứng dụng di động).
- Lưu ý bất kỳ trường hợp sử dụng `swetrix.trackErrors()` nào để tôi biết có nên sử dụng một bộ ghi lỗi riêng biệt trước giai đoạn 2 hay không.
- Không gửi địa chỉ email, tên hoặc dữ liệu cá nhân khác đến A7s.
- Chạy kiểm tra kiểu và các bài kiểm thử. Liệt kê tệp đã sửa cùng mọi sự kiện đã ánh xạ hoặc bỏ qua.

Giai đoạn 2, CHỈ khi tôi xác nhận rõ ràng sau khi kiểm tra tính tương thích: loại bỏ các gói `swetrix.org/swetrix.js`, `swetrix` npm, `swetrix.init()` và tất cả các lệnh `swetrix.track*()`.
```
