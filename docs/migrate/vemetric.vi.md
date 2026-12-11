---
title: Vemetric
description: Quy trình hai giai đoạn để chuyển từ Vemetric sang A7s mà không mất dữ liệu, theo dõi trình thu thập AI và xác định nguồn mang lại doanh thu. Bạn hoặc tác tử AI đều có thể thực hiện.
---

## 1. Nhập dữ liệu lịch sử từ Vemetric

Xuất bất kỳ dữ liệu CSV hàng ngày nào có sẵn từ Vemetric trước khi khoảng thời gian lưu trữ miễn phí 1 tháng của nó hết hạn, và tải lên nó tại **Cài đặt trang → Lịch sử nhập khẩu** `/dashboard/sites/<siteId>/settings#import-history`.

## 2. Đối chiếu các tính năng của Vemetric với A7s

Tải trọng `main.js` từ `cdn.vemetric.com` (`2.57 KB` (đo bằng gzip) và theo dõi các sự kiện thông qua `vmtr.trackEvent(name, { eventData })` hoặc `data-vmtrc`.

| Vemetric | A7s |
| --- | --- |
| Ký tự Vemetric (`cdn.vemetric.com/main.js`, `data-token`) | Kịch bản A7s`1.95 KB` gzip `data-site`) |
| `vmtr.trackEvent('Signup', { eventData: { plan } })` | `a7s('Signup', { plan })` |
| `data-vmtrc="cta_click"` | `data-a7s-event="cta_click"` |
| `vmtr.identify(...)` | Bỏ qua thông tin nhận dạng cá nhân (PII) – thanh toán trực tiếp thông qua Stripe/Creem/Waffo |

Cần không gian lưu trữ trên trình duyệt là 0? Hãy xem [tùy chọn bảo mật](/vi/docs/privacy-options). Xem thêm so sánh chi tiết và đã kiểm tra thực tế giữa [A7s và Vemetric](/vi/vs/vemetric).

## 3. Câu lệnh chuyển đổi dành cho tác tử AI

```text
Khóa trang A7s của tôi là SITE_KEY và URL nhập dữ liệu lịch sử A7s là https://a7s.ai/vi/dashboard/sites/SITE_ID/settings#import-history.
Tài liệu tham khảo (Markdown thuần): https://a7s.ai/vi/docs/migrate/vemetric.md
Hãy chuyển hệ thống phân tích của dự án từ Vemetric sang A7s theo hai giai đoạn. Bây giờ hãy hoàn tất giai đoạn 1, chạy kiểm tra và DỪNG LẠI trước khi gỡ bỏ Vemetric.

Giai đoạn 1 — Cài đặt song song và gửi sự kiện đến cả hai hệ thống. CHƯA gỡ Vemetric:
- Thêm hai dòng dưới đây đúng một lần vào <head> trên mỗi trang, theo đúng thứ tự:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Script tự động ghi nhận lượt xem trang và thao tác chuyển tuyến của SPA. Không thêm lệnh ghi nhận lượt xem trang thủ công.
- Lặp lại mỗi lần gọi `vmtr.trackEvent(name, opts)` hoặc `window.vmtr?.('trackEvent', ...)` cho `window.a7s?.(name, opts?.eventData)`.
- Ngoài các thuộc tính `data-vmtrc`, hãy thêm `data-a7s-event`.
- Vui lòng KHÔNG chuyển tiếp các email/tên người dùng `vmtr.identify()`.
- Không gửi địa chỉ email, tên hoặc dữ liệu cá nhân khác đến A7s.
- Chạy kiểm tra kiểu và các bài kiểm thử. Liệt kê tệp đã sửa cùng mọi sự kiện đã ánh xạ hoặc bỏ qua.

Giai đoạn 2, CHỈ khi tôi xác nhận rõ ràng sau khi kiểm tra tính tương thích: loại bỏ các gói SDK `cdn.vemetric.com/main.js`, `@vemetric/*`, các cuộc gọi `vmtr.*()` và các thuộc tính `data-vmtrc*`.
```
