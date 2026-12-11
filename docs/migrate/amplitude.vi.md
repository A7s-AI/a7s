---
title: Amplitude
description: Quy trình hai giai đoạn để chuyển từ Amplitude sang A7s mà không mất dữ liệu, theo dõi trình thu thập AI và xác định nguồn mang lại doanh thu. Bạn hoặc tác tử AI đều có thể thực hiện.
---

## 1. Nhập dữ liệu lịch sử từ Amplitude

Xuất tóm tắt lưu lượng truy cập web hàng ngày dưới dạng file CSV từ Amplitude Charts và tải lên tại **Cài đặt trang web → Nhập dữ liệu lịch sử** (`/dashboard/sites/<siteId>/settings#import-history`).

## 2. Đối chiếu các tính năng của Amplitude với A7s

Amplitude tải SDK trình duyệt `34.69 KB` gzip (`129.2 KB` chưa nén), **lớn gấp 17,8 lần A7s**, dùng `amplitude.track(name, props)` và `amplitude.identify()`.

| Amplitude | A7s |
| --- | --- |
| `@amplitude/analytics-browser` (`34.69 KB` nén gzip) | Định dạng A7s (`1.95 KB` gzip — nhẹ hơn 17,8 lần, không sử dụng MTU tổng hợp) |
| `amplitude.track('CTA Click', { placement })` | `a7s('CTA Click', { placement })` |
| `amplitude.revenue(event)` | `a7s('revenue', { amount, currency, orderId })` hoặc thông báo webhook từ Stripe/Creem/Waffo |
| `amplitude.setUserId()` / `amplitude.identify()` | Bỏ qua thông tin nhận dạng cá nhân (PII) – giữ các trang công khai không sử dụng cookie |

Cần không gian lưu trữ trong trình duyệt là 0? Hãy xem [tùy chọn bảo mật](/vi/docs/privacy-options). Xem thêm so sánh chi tiết và đã kiểm tra thực tế giữa [A7s và Amplitude](/vi/vs/amplitude).

## 3. Prompt di chuyển dành cho agent

```text
Khóa trang web A7s của tôi là SITE_KEY và URL nhập lịch sử A7s là https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Tài liệu tham khảo (Markdown thuần): https://a7s.ai/vi/docs/migrate/amplitude.md
Hãy chuyển hệ thống phân tích của dự án từ Amplitude sang A7s theo hai giai đoạn. Bây giờ hãy hoàn tất giai đoạn 1, chạy kiểm tra và DỪNG LẠI trước khi gỡ bỏ Amplitude.

Giai đoạn 1 — Cài đặt song song và gửi sự kiện đến cả hai hệ thống. CHƯA gỡ Amplitude:
- Thêm hai dòng sau theo đúng thứ tự vào <head> của mỗi trang, đúng một lần:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Script tự động đếm lượt xem trang và chuyển tuyến SPA. Không thêm lệnh gọi pageview thủ công.
- Bên cạnh mỗi `amplitude.track(name, props)` cho sự kiện tiếp thị/chuyển đổi, thêm `window.a7s?.(name, cleanProps)`; loại bỏ email, tên, userId và mọi PII khác.
- Bỏ qua các mục `amplitude.setUserId()` và `amplitude.identify()`.
- Giữ nguyên mã Amplitude ở giai đoạn 1 để đối chiếu số liệu chính xác.
- Không gửi địa chỉ email, tên hoặc dữ liệu cá nhân khác tới A7s.
- Chạy kiểm tra kiểu dữ liệu/kiểm thử của dự án, rồi liệt kê các tệp đã sửa cùng mọi sự kiện đã ánh xạ hoặc bỏ qua.

Giai đoạn 2, CHỈ sau khi tôi đối chiếu dữ liệu hai hệ thống và xác nhận rõ ràng: loại bỏ các thẻ `@amplitude/analytics-browser` / CDN, `amplitude.init()` và các yêu cầu liên quan đến trang web công cộng `amplitude.*()`.
```
