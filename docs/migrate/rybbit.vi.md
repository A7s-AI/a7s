---
title: Rybbit
description: Quy trình hai giai đoạn để chuyển từ Rybbit sang A7s mà không mất dữ liệu, theo dõi trình thu thập AI và xác định nguồn mang lại doanh thu. Bạn hoặc tác tử AI đều có thể thực hiện.
---

## 1. Nhập dữ liệu lịch sử từ Rybbit

Xuất báo cáo CSV hàng ngày từ Rybbit (dựa trên đám mây hoặc tự lưu trữ) và tải lên chúng trong mục **Cài đặt trang → Nhập dữ liệu lịch sử** `/dashboard/sites/<siteId>/settings#import-history`.

## 2. Đối chiếu các tính năng của Rybbit với A7s

Rybbit đang tải `script.js` từ `app.rybbit.io/api/script.js` (`11.53 KB` Gzip đo được – gấp 5.9 lần nặng hơn so với A7s) và theo dõi các sự kiện tùy chỉnh thông qua `window.rybbit.event(name, props)`.

| Rybbit | A7s |
| --- | --- |
| `app.rybbit.io/api/script.js` (`data-site-id`) | Định dạng tập lệnh A7s (`1.95 KB` gzip — nhẹ hơn 5.9 lần, `data-site`) |
| `window.rybbit.event('Signup', { plan })` | `a7s('Signup', { plan })` |
| `window.rybbit.pageview()` | Tự động ghi nhận khi tuyến thay đổi qua History API |
| `window.rybbit.identify(userId)` | Bỏ qua thông tin nhận dạng cá nhân (PII) – giữ cho A7s hoạt động mà không cần cookie và kết nối các webhook của Stripe/Creem/Waffo |

Cần không gian lưu trữ trên trình duyệt là 0? Hãy xem [tùy chọn bảo mật](/vi/docs/privacy-options). Xem thêm so sánh chi tiết giữa [A7s và Rybbit đã được kiểm thử thực tế](/vi/vs/rybbit).

## 3. Prompt di chuyển dành cho agent

```text
Khóa trang web A7s của tôi là SITE_KEY và URL nhập lịch sử A7s là https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Tài liệu tham khảo (Markdown thuần): https://a7s.ai/vi/docs/migrate/rybbit.md
Hãy chuyển hệ thống phân tích của dự án từ Rybbit sang A7s theo hai giai đoạn. Bây giờ hãy hoàn tất giai đoạn 1, chạy kiểm tra và DỪNG LẠI trước khi gỡ bỏ Rybbit.

Giai đoạn 1 — Cài đặt song song và gửi sự kiện đến cả hai hệ thống. CHƯA gỡ Rybbit:
- Thêm hai dòng sau theo đúng thứ tự vào <head> của mỗi trang, đúng một lần:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Script tự động đếm lượt xem trang và chuyển tuyến SPA. Không thêm lệnh gọi pageview thủ công.
- Lặp lại mỗi lần gọi `window.rybbit?.event(name, props)` với `window.a7s?.(name, props)` (loại bỏ thông tin nhận dạng cá nhân).
- Bỏ qua `rybbit.pageview()` (tự động nhận dạng các tuyến đường SPA trên A7s) và bỏ qua `rybbit.identify()`.
- Không gửi địa chỉ email, tên hoặc dữ liệu cá nhân khác tới A7s.
- Chạy kiểm tra kiểu dữ liệu/kiểm thử của dự án, rồi liệt kê các tệp đã sửa cùng mọi sự kiện đã ánh xạ hoặc bỏ qua.

Giai đoạn 2, CHỈ sau khi tôi đối chiếu dữ liệu hai hệ thống và xác nhận rõ ràng: loại bỏ `app.rybbit.io/api/script.js` (hoặc script Rybbit được tự lưu trữ), `rybbit` các cuộc gọi, và các biến môi trường của Rybbit site-id.
```
