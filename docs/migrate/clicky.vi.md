---
title: Clicky Web Analytics
description: Quy trình hai giai đoạn để chuyển từ Clicky Web Analytics sang A7s mà không mất dữ liệu, theo dõi trình thu thập AI và xác định nguồn mang lại doanh thu. Bạn hoặc tác tử AI đều có thể thực hiện.
---

## 1. Nhập dữ liệu lịch sử từ Clicky Web Analytics

Xuất báo cáo CSV hàng ngày từ Clicky và tải lên chúng trong mục **Cài đặt trang web → Lịch sử nhập** `/dashboard/sites/<siteId>/settings#import-history`.

## 2. Đối chiếu các tính năng của Clicky Web Analytics với A7s

Clicky tải các script cũ từ `static.getclicky.com` và ghi lại các mục tiêu tùy chỉnh thông qua `clicky.goal(id, revenue)` và `clicky.log(href, title, type)`.

| Clicky Web Analytics | A7s |
| --- | --- |
| `static.getclicky.com` + `clicky_site_ids` | Kịch bản A7s (`1.95 KB` gzip, không sử dụng cookie) |
| `clicky.log('/cta', 'Signup', 'click')` | `a7s('Signup')` |
| `clicky.goal('Purchase', 29)` | `a7s('revenue', { amount: 29, currency: 'USD', orderId })` |

Cần không gian lưu trữ trong trình duyệt là 0? Hãy xem [tùy chọn bảo mật](/vi/docs/privacy-options). Xem thêm so sánh chi tiết và đã kiểm tra thực tế giữa [A7s vs Clicky Web Analytics](/vi/vs/clicky).

## 3. Câu lệnh chuyển đổi dành cho tác tử AI

```text
Khóa trang A7s của tôi là SITE_KEY và URL nhập dữ liệu lịch sử A7s là https://a7s.ai/vi/dashboard/sites/SITE_ID/settings#import-history.
Tài liệu tham khảo (Markdown thuần): https://a7s.ai/vi/docs/migrate/clicky.md
Hãy chuyển hệ thống phân tích của dự án từ Clicky Web Analytics sang A7s theo hai giai đoạn. Bây giờ hãy hoàn tất giai đoạn 1, chạy kiểm tra và DỪNG LẠI trước khi gỡ bỏ Clicky Web Analytics.

Giai đoạn 1 — Cài đặt song song và gửi sự kiện đến cả hai hệ thống. CHƯA gỡ Clicky Web Analytics:
- Thêm hai dòng dưới đây đúng một lần vào <head> trên mỗi trang, theo đúng thứ tự:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Script tự động ghi nhận lượt xem trang và thao tác chuyển tuyến của SPA. Không thêm lệnh ghi nhận lượt xem trang thủ công.
- Xoay từ `clicky.log(href, title, 'click'|'download'|'outbound')` sang `window.a7s?.(title || href)`.
- Đối với trường hợp `clicky.goal(name, revenue)`, hãy sao chép giá trị sang `window.a7s?.('revenue', { amount: revenue, currency, orderId })` khi đó là một giao dịch thực (không bao giờ tự tạo một ID đơn hàng).
- Không gửi địa chỉ email, tên hoặc dữ liệu cá nhân khác đến A7s.
- Chạy kiểm tra kiểu và các bài kiểm thử. Liệt kê tệp đã sửa cùng mọi sự kiện đã ánh xạ hoặc bỏ qua.

Giai đoạn 2, CHỈ khi tôi xác nhận rõ ràng sau khi kiểm tra tính tương thích: loại bỏ các `static.getclicky.com` script, `clicky_site_ids`, các pixel theo dõi "noscript", và tất cả các `clicky.*()` lệnh gọi.
```
