---
title: Ahrefs Web Analytics
description: Quy trình hai giai đoạn để chuyển từ Ahrefs Web Analytics sang A7s mà không mất dữ liệu, theo dõi trình thu thập AI và xác định nguồn mang lại doanh thu. Bạn hoặc tác tử AI đều có thể thực hiện.
---

## 1. Nhập dữ liệu lịch sử từ Ahrefs Web Analytics

Xuất dữ liệu thống kê CSV từ Ahrefs Web Analytics và tải lên dưới mục **Cài đặt trang → Nhập dữ liệu lịch sử** `/dashboard/sites/<siteId>/settings#import-history`.

## 2. Đối chiếu các tính năng của Ahrefs Web Analytics với A7s

Ahrefs Web Analytics đã tải `analytics.js` từ `analytics.ahrefs.com` (`2.81 KB` Gzip đo được – nặng hơn 44% so với A7s) với `data-key` thuộc tính và `window.AhrefsAnalytics.sendEvent(name, props)`.

| Ahrefs Web Analytics | A7s |
| --- | --- |
| `analytics.ahrefs.com/analytics.js` (`data-key`) | Script A7s (`1.95 KB` gzip, không cần nâng cấp gói SEO 129 USD/tháng khi vượt 1 triệu) |
| `AhrefsAnalytics.sendEvent('Signup', props)` | `a7s('Signup', props)` |
| Không có phân bổ nguồn doanh thu | Webhook doanh thu tích hợp Stripe / Creem / Waffo của A7s + 41 công cụ MCP |

Cần không gian lưu trữ trong trình duyệt là 0? Hãy xem [tùy chọn bảo mật](/vi/docs/privacy-options). Xem thêm so sánh chi tiết và đã kiểm tra thực tế giữa [A7s và Ahrefs Web Analytics](/vi/vs/ahrefs-web-analytics).

## 3. Prompt di chuyển dành cho agent

```text
Khóa trang web A7s của tôi là SITE_KEY và URL nhập lịch sử A7s là https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Tài liệu tham khảo (Markdown thuần): https://a7s.ai/vi/docs/migrate/ahrefs-web-analytics.md
Hãy chuyển hệ thống phân tích của dự án từ Ahrefs Web Analytics sang A7s theo hai giai đoạn. Bây giờ hãy hoàn tất giai đoạn 1, chạy kiểm tra và DỪNG LẠI trước khi gỡ bỏ Ahrefs Web Analytics.

Giai đoạn 1 — Cài đặt song song và gửi sự kiện đến cả hai hệ thống. CHƯA gỡ Ahrefs Web Analytics:
- Thêm hai dòng sau theo đúng thứ tự vào <head> của mỗi trang, đúng một lần:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Script tự động đếm lượt xem trang và chuyển tuyến SPA. Không thêm lệnh gọi pageview thủ công.
- Thêm đoạn mã A7s cùng với `analytics.ahrefs.com/analytics.js` mà không xóa Ahrefs trước.
- Thêm lệnh gọi `window.a7s?.(name, props)` bên cạnh mỗi `AhrefsAnalytics.sendEvent(name, props)`.
- Không gửi địa chỉ email, tên hoặc dữ liệu cá nhân khác tới A7s.
- Chạy kiểm tra kiểu dữ liệu/kiểm thử của dự án, rồi liệt kê các tệp đã sửa cùng mọi sự kiện đã ánh xạ hoặc bỏ qua.

Giai đoạn 2, CHỈ sau khi tôi đối chiếu dữ liệu hai hệ thống và xác nhận rõ ràng: loại bỏ các hàm `analytics.ahrefs.com/analytics.js`, `data-key` và bất kỳ hàm `AhrefsAnalytics.*` nào.
```
