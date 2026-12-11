---
title: Ahrefs Web Analytics
description: Quy trình hai giai đoạn để chuyển từ Ahrefs Web Analytics sang A7s mà không mất dữ liệu, theo dõi trình thu thập AI và xác định nguồn mang lại doanh thu. Bạn hoặc tác tử AI đều có thể thực hiện.
---

## 1. Nhập dữ liệu lịch sử từ Ahrefs Web Analytics

Xuất dữ liệu thống kê CSV từ Ahrefs Web Analytics và tải lên dưới mục **Cài đặt trang → Lịch sử nhập** `/dashboard/sites/<siteId>/settings#import-history`.

## 2. Đối chiếu các tính năng của Ahrefs Web Analytics với A7s

Ahrefs Web Analytics đã tải `analytics.js` từ `analytics.ahrefs.com` (`2.81 KB` Gzip đo được – nặng hơn 44% so với A7s) với `data-key` thuộc tính và `window.AhrefsAnalytics.sendEvent(name, props)`.

| Ahrefs Web Analytics | A7s |
| --- | --- |
| `analytics.ahrefs.com/analytics.js` (`data-key`) | Kịch bản A7s`1.95 KB` gzip, không tính thêm phí SEO 129 đô la/tháng (cho gói dịch vụ trên 1 triệu lượt truy cập) |
| `AhrefsAnalytics.sendEvent('Signup', props)` | `a7s('Signup', props)` |
| Không ghi nhận khoản thanh toán | Tính năng tích hợp sẵn Stripe / Creem / Waffo của A7s + 41 công cụ MCP |

Cần không gian lưu trữ trong trình duyệt là 0? Hãy xem [tùy chọn bảo mật](/vi/docs/privacy-options). Xem thêm so sánh chi tiết và đã kiểm tra thực tế giữa [A7s và Ahrefs Web Analytics](/vi/vs/ahrefs-web-analytics).

## 3. Câu lệnh chuyển đổi dành cho tác tử AI

```text
Khóa trang A7s của tôi là SITE_KEY và URL nhập dữ liệu lịch sử A7s là https://a7s.ai/vi/dashboard/sites/SITE_ID/settings#import-history.
Tài liệu tham khảo (Markdown thuần): https://a7s.ai/vi/docs/migrate/ahrefs-web-analytics.md
Hãy chuyển hệ thống phân tích của dự án từ Ahrefs Web Analytics sang A7s theo hai giai đoạn. Bây giờ hãy hoàn tất giai đoạn 1, chạy kiểm tra và DỪNG LẠI trước khi gỡ bỏ Ahrefs Web Analytics.

Giai đoạn 1 — Cài đặt song song và gửi sự kiện đến cả hai hệ thống. CHƯA gỡ Ahrefs Web Analytics:
- Thêm hai dòng dưới đây đúng một lần vào <head> trên mỗi trang, theo đúng thứ tự:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Script tự động ghi nhận lượt xem trang và thao tác chuyển tuyến của SPA. Không thêm lệnh ghi nhận lượt xem trang thủ công.
- Thêm đoạn mã A7s cùng với `analytics.ahrefs.com/analytics.js` mà không xóa Ahrefs trước.
- Lặp lại mỗi lần gọi `AhrefsAnalytics.sendEvent(name, props)` với `window.a7s?.(name, props)`.
- Không gửi địa chỉ email, tên hoặc dữ liệu cá nhân khác đến A7s.
- Chạy kiểm tra kiểu và các bài kiểm thử. Liệt kê tệp đã sửa cùng mọi sự kiện đã ánh xạ hoặc bỏ qua.

Giai đoạn 2, CHỈ khi tôi xác nhận rõ ràng sau khi kiểm tra tính đúng đắn: loại bỏ các hàm `analytics.ahrefs.com/analytics.js`, `data-key` và bất kỳ hàm `AhrefsAnalytics.*` nào.
```
