---
title: Seline
description: Quy trình hai giai đoạn để chuyển từ Seline sang A7s mà không mất dữ liệu, theo dõi trình thu thập AI và xác định nguồn mang lại doanh thu. Bạn hoặc tác tử AI đều có thể thực hiện.
---

## 1. Nhập dữ liệu lịch sử từ Seline

Xuất thống kê CSV từ bảng điều khiển Seline và tải lên **Cài đặt trang web → Nhập dữ liệu lịch sử** (`/dashboard/sites/<siteId>/settings#import-history`). A7s tự ánh xạ ngày, lượt xem trang, khách truy cập và đường dẫn, với cơ chế bảo vệ mốc chuyển đổi tích hợp.

## 2. Đối chiếu các tính năng của Seline với A7s

Seline tải `seline.js` từ `cdn.seline.com` (kích thước đo được `1.88 KB` gzip) và theo dõi sự kiện qua `seline.track(name, data)` và `data-sln-event`.

| Seline | A7s |
| --- | --- |
| Script Seline (`cdn.seline.com/seline.js`, `data-token`) | Script A7s (`https://a7s.ai/js/a7s.js`, `data-site`) |
| `seline.track('Signup', { tier: 'pro' })` | `a7s('Signup', { tier: 'pro' })` |
| `data-sln-event="upgrade"` | `data-a7s-event="upgrade"` |
| `seline.setUser(...)` (Thông tin cá nhân) | Bỏ qua thông tin nhận dạng cá nhân (PII) – kết nối các webhook của Stripe/Creem/Waffo một cách trực tiếp trong A7s |

Cần không gian lưu trữ trên trình duyệt là 0? Hãy xem [tùy chọn bảo mật](/vi/docs/privacy-options). Xem thêm so sánh chi tiết giữa [A7s và Seline đã được kiểm thử thực tế](/vi/vs/seline).

## 3. Prompt di chuyển dành cho agent

```text
Khóa trang web A7s của tôi là SITE_KEY và URL nhập lịch sử A7s là https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Tài liệu tham khảo (Markdown thuần): https://a7s.ai/vi/docs/migrate/seline.md
Hãy chuyển hệ thống phân tích của dự án từ Seline sang A7s theo hai giai đoạn. Bây giờ hãy hoàn tất giai đoạn 1, chạy kiểm tra và DỪNG LẠI trước khi gỡ bỏ Seline.

Giai đoạn 1 — Cài đặt song song và gửi sự kiện đến cả hai hệ thống. CHƯA gỡ Seline:
- Thêm hai dòng sau theo đúng thứ tự vào <head> của mỗi trang, đúng một lần:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Script tự động đếm lượt xem trang và chuyển tuyến SPA. Không thêm lệnh gọi pageview thủ công.
- Lặp lại mỗi lần gọi `seline.track(name, props)` với `window.a7s?.(name, props)` (loại bỏ bất kỳ thông tin cá nhân liên quan đến email/tên nào từ các thuộc tính).
- Ngoài các thuộc tính `data-sln-event`, hãy thêm `data-a7s-event`.
- Vui lòng KHÔNG sao chép `seline.setUser()` – với email hoặc dữ liệu cá nhân – A7s hoạt động mà không sử dụng cookie và tự động ghi nhận doanh thu thông qua các kết nối webhooks của Stripe/Creem/Waffo.
- Không gửi địa chỉ email, tên hoặc dữ liệu cá nhân khác tới A7s.
- Chạy kiểm tra kiểu dữ liệu/kiểm thử của dự án, rồi liệt kê các tệp đã sửa cùng mọi sự kiện đã ánh xạ hoặc bỏ qua.

Giai đoạn 2, CHỈ sau khi tôi đối chiếu dữ liệu hai hệ thống và xác nhận rõ ràng: loại bỏ các hàm nhập `cdn.seline.com/seline.js`, `@seline-analytics/web`, các hàm gọi `seline.*()` và các thuộc tính `data-sln-*`.
```
