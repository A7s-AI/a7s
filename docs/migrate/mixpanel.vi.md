---
title: Mixpanel
description: Quy trình hai giai đoạn để chuyển từ Mixpanel sang A7s mà không mất dữ liệu, theo dõi trình thu thập AI và xác định nguồn mang lại doanh thu. Bạn hoặc tác tử AI đều có thể thực hiện.
---

## 1. Nhập dữ liệu lịch sử từ Mixpanel

Xuất tóm tắt lưu lượng truy cập web hàng ngày dưới dạng file CSV từ Mixpanel Insights và tải lên tại **Cài đặt trang web → Lịch sử nhập** (`/dashboard/sites/<siteId>/settings#import-history`).

## 2. Đối chiếu các tính năng của Mixpanel với A7s

Mixpanel cung cấp `40.92 KB` gzip`128.6 KB` thư viện phát triển ứng dụng trình duyệt (SDK) – **21 lần nặng hơn A7s** — sử dụng `mixpanel.track(name, props)` và `mixpanel.identify()`.

| Mixpanel | A7s |
| --- | --- |
| `mixpanel-browser` / `mixpanel-2-latest.min.js` (`40.92 KB` gzip) | Kịch bản A7s (`1.95 KB` gzip — nhẹ hơn 21 lần, không sử dụng cookie) |
| `mixpanel.track('Signup', { plan })` | `a7s('Signup', { plan })` |
| `mixpanel.track_pageview()` | Tự động kích hoạt khi trang tải và thay đổi đường dẫn bằng API History |
| `mixpanel.identify()` / `mixpanel.people.set()` | Bỏ qua thông tin nhận dạng cá nhân (PII) – giữ cho trang banner tuân thủ GDPR trên A7s và sử dụng các webhook của Stripe/Creem/Waffo. |

Cần không gian lưu trữ trong trình duyệt là 0? Hãy xem [tùy chọn bảo mật](/vi/docs/privacy-options). Xem thêm so sánh chi tiết và đã kiểm tra thực tế giữa [A7s và Mixpanel](/vi/vs/mixpanel).

## 3. Câu lệnh chuyển đổi dành cho tác tử AI

```text
Khóa trang A7s của tôi là SITE_KEY và URL nhập dữ liệu lịch sử A7s là https://a7s.ai/vi/dashboard/sites/SITE_ID/settings#import-history.
Tài liệu tham khảo (Markdown thuần): https://a7s.ai/vi/docs/migrate/mixpanel.md
Hãy chuyển hệ thống phân tích của dự án từ Mixpanel sang A7s theo hai giai đoạn. Bây giờ hãy hoàn tất giai đoạn 1, chạy kiểm tra và DỪNG LẠI trước khi gỡ bỏ Mixpanel.

Giai đoạn 1 — Cài đặt song song và gửi sự kiện đến cả hai hệ thống. CHƯA gỡ Mixpanel:
- Thêm hai dòng dưới đây đúng một lần vào <head> trên mỗi trang, theo đúng thứ tự:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Script tự động ghi nhận lượt xem trang và thao tác chuyển tuyến của SPA. Không thêm lệnh ghi nhận lượt xem trang thủ công.
- Chiến lược/kỹ thuật tiếp thị và chuyển đổi `mixpanel.track(name, props)` gọi điện `window.a7s?.(name, cleanProps)`, loại bỏ tất cả thông tin cá nhân liên quan đến email/tên/ID người dùng.
- Bỏ qua các mục `mixpanel.track_pageview()`, `mixpanel.identify()` và `mixpanel.people.*()`.
- Lưu ý xem Mixpanel có còn cần thiết trong các màn hình sản phẩm sau khi đã loại bỏ giai đoạn 2 hay không.
- Không gửi địa chỉ email, tên hoặc dữ liệu cá nhân khác đến A7s.
- Chạy kiểm tra kiểu và các bài kiểm thử. Liệt kê tệp đã sửa cùng mọi sự kiện đã ánh xạ hoặc bỏ qua.

Giai đoạn 2, CHỈ khi tôi xác nhận rõ ràng sau khi kiểm tra tính tương thích: loại bỏ đoạn mã `mixpanel-browser` / CDN, `mixpanel.init()` và các cuộc gọi đến trang web tiếp thị `mixpanel.*()`.
```
