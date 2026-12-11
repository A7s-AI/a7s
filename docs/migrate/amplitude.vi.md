---
title: Amplitude
description: Quy trình hai giai đoạn để chuyển từ Amplitude sang A7s mà không mất dữ liệu, theo dõi trình thu thập AI và xác định nguồn mang lại doanh thu. Bạn hoặc tác tử AI đều có thể thực hiện.
---

## 1. Nhập dữ liệu lịch sử từ Amplitude

Xuất tóm tắt lưu lượng truy cập web hàng ngày dưới dạng file CSV từ Amplitude Charts và tải lên tại **Cài đặt trang web → Lịch sử nhập** (`/dashboard/sites/<siteId>/settings#import-history`).

## 2. Đối chiếu các tính năng của Amplitude với A7s

Amplitude tải `34.69 KB` gzip`129.2 KB` thư viện phát triển ứng dụng trình duyệt (SDK) – **17.8 lần nặng hơn A7s** — sử dụng `amplitude.track(name, props)` và `amplitude.identify()`.

| Amplitude | A7s |
| --- | --- |
| `@amplitude/analytics-browser` (`34.69 KB` nén gzip) | Định dạng A7s (`1.95 KB` gzip — nhẹ hơn 17,8 lần, không sử dụng MTU tổng hợp) |
| `amplitude.track('CTA Click', { placement })` | `a7s('CTA Click', { placement })` |
| `amplitude.revenue(event)` | `a7s('revenue', { amount, currency, orderId })` hoặc thông báo webhook từ Stripe/Creem/Waffo |
| `amplitude.setUserId()` / `amplitude.identify()` | Bỏ qua thông tin nhận dạng cá nhân (PII) – giữ các trang công khai không sử dụng cookie |

Cần không gian lưu trữ trong trình duyệt là 0? Hãy xem [tùy chọn bảo mật](/vi/docs/privacy-options). Xem thêm so sánh chi tiết và đã kiểm tra thực tế giữa [A7s và Amplitude](/vi/vs/amplitude).

## 3. Câu lệnh chuyển đổi dành cho tác tử AI

```text
Khóa trang A7s của tôi là SITE_KEY và URL nhập dữ liệu lịch sử A7s là https://a7s.ai/vi/dashboard/sites/SITE_ID/settings#import-history.
Tài liệu tham khảo (Markdown thuần): https://a7s.ai/vi/docs/migrate/amplitude.md
Hãy chuyển hệ thống phân tích của dự án từ Amplitude sang A7s theo hai giai đoạn. Bây giờ hãy hoàn tất giai đoạn 1, chạy kiểm tra và DỪNG LẠI trước khi gỡ bỏ Amplitude.

Giai đoạn 1 — Cài đặt song song và gửi sự kiện đến cả hai hệ thống. CHƯA gỡ Amplitude:
- Thêm hai dòng dưới đây đúng một lần vào <head> trên mỗi trang, theo đúng thứ tự:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Script tự động ghi nhận lượt xem trang và thao tác chuyển tuyến của SPA. Không thêm lệnh ghi nhận lượt xem trang thủ công.
- Chuyển đổi/marketing trên mạng xã hội `amplitude.track(name, props)` gọi điện `window.a7s?.(name, cleanProps)` (loại bỏ bất kỳ thông tin cá nhân nào).
- Bỏ qua các mục `amplitude.setUserId()` và `amplitude.identify()`.
- Vui lòng giữ giá trị Amplitude không đổi ở Giai đoạn 1 để chúng ta có thể so sánh các số một cách rõ ràng.
- Không gửi địa chỉ email, tên hoặc dữ liệu cá nhân khác đến A7s.
- Chạy kiểm tra kiểu và các bài kiểm thử. Liệt kê tệp đã sửa cùng mọi sự kiện đã ánh xạ hoặc bỏ qua.

Giai đoạn 2, CHỈ khi tôi xác nhận rõ ràng sau khi kiểm tra tính tương thích: loại bỏ các thẻ `@amplitude/analytics-browser` / CDN, `amplitude.init()` và các yêu cầu liên quan đến trang web công cộng `amplitude.*()`.
```
