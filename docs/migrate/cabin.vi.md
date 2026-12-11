---
title: Cabin Analytics
description: Quy trình hai giai đoạn để chuyển từ Cabin Analytics sang A7s mà không mất dữ liệu, theo dõi trình thu thập AI và xác định nguồn mang lại doanh thu. Bạn hoặc tác tử AI đều có thể thực hiện.
---

## 1. Nhập dữ liệu lịch sử từ Cabin Analytics

Xuất báo cáo CSV từ Cabin trước khi khoảng thời gian lưu trữ miễn phí 30 ngày của nó hết hạn, và tải chúng lên tại **Cài đặt trang web → Nhập dữ liệu lịch sử** `/dashboard/sites/<siteId>/settings#import-history`.

## 2. Đối chiếu các tính năng của Cabin Analytics với A7s

Cabin tải `hello.js` từ `scripts.withcabin.com` (dung lượng đo được sau khi nén gzip là `1.93 KB`) và ghi nhận sự kiện qua `cabin.event(name)`.

| Cabin Analytics | A7s |
| --- | --- |
| `scripts.withcabin.com/hello.js` | Script A7s (`1.95 KB` gzip, gói miễn phí với dung lượng gấp 10 lần) |
| `cabin.event('Newsletter Signup')` | `a7s('Newsletter Signup')` |
| Chỉ đếm lượt truy cập cơ bản | A7s còn theo dõi hơn 25 trình thu thập AI, ghi nhận doanh thu Stripe/Creem/Waffo và cung cấp 41 công cụ MCP |

Cần không gian lưu trữ trên trình duyệt là 0? Hãy xem [tùy chọn bảo mật](/vi/docs/privacy-options). Xem thêm so sánh chi tiết và đã kiểm tra thực tế giữa [A7s và Cabin Analytics](/vi/vs/cabin).

## 3. Prompt di chuyển dành cho agent

```text
Khóa trang web A7s của tôi là SITE_KEY và URL nhập lịch sử A7s là https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Tài liệu tham khảo (Markdown thuần): https://a7s.ai/vi/docs/migrate/cabin.md
Hãy chuyển hệ thống phân tích của dự án từ Cabin Analytics sang A7s theo hai giai đoạn. Bây giờ hãy hoàn tất giai đoạn 1, chạy kiểm tra và DỪNG LẠI trước khi gỡ bỏ Cabin Analytics.

Giai đoạn 1 — Cài đặt song song và gửi sự kiện đến cả hai hệ thống. CHƯA gỡ Cabin Analytics:
- Thêm hai dòng sau theo đúng thứ tự vào <head> của mỗi trang, đúng một lần:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Script tự động đếm lượt xem trang và chuyển tuyến SPA. Không thêm lệnh gọi pageview thủ công.
- Thêm lệnh gọi `window.a7s?.(name)` bên cạnh mỗi `window.cabin?.event(name)`.
- Không cần gọi pageview thủ công — A7s tự động theo dõi việc chuyển tuyến SPA.
- Không gửi địa chỉ email, tên hoặc dữ liệu cá nhân khác tới A7s.
- Chạy kiểm tra kiểu dữ liệu/kiểm thử của dự án, rồi liệt kê các tệp đã sửa cùng mọi sự kiện đã ánh xạ hoặc bỏ qua.

Giai đoạn 2, CHỈ sau khi tôi đối chiếu dữ liệu hai hệ thống và xác nhận rõ ràng: loại bỏ `scripts.withcabin.com/hello.js` và tất cả các lệnh gọi `cabin.event()`.
```
