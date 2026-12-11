---
title: OpenPanel
description: Quy trình hai giai đoạn để chuyển từ OpenPanel sang A7s mà không mất dữ liệu, theo dõi trình thu thập AI và xác định nguồn mang lại doanh thu. Bạn hoặc tác tử AI đều có thể thực hiện.
---

## 1. Nhập dữ liệu lịch sử từ OpenPanel

Xuất tóm tắt CSV lịch sử từ OpenPanel và tải lên tại **Cài đặt trang web → Nhập lịch sử** `/dashboard/sites/<siteId>/settings#import-history`. A7s tự động thiết lập ngày chuyển đổi và loại bỏ các dòng trùng lặp thông qua SHA-256.

## 2. Đối chiếu các tính năng của OpenPanel với A7s

OpenPanel đã được tải `op1.js` từ `openpanel.dev` (`3.58 KB` Gzip đo được – nặng gấp 1.8 lần so với A7s) hoặc `@openpanel/web` và theo dõi các sự kiện thông qua `op.track(name, props)`.

| OpenPanel | A7s |
| --- | --- |
| `openpanel.dev/op1.js` hoặc `<OpenPanelComponent />` | Script A7s (`1.95 KB` gzip, không tăng kích thước gói React) |
| `op.track('checkout_started', { plan })` | `a7s('checkout_started', { plan })` |
| `op.screenView()` | Tự động ghi nhận khi tuyến thay đổi qua History API |
| `op.identify({ email })` | Bỏ qua PII để A7s không dùng cookie và không cần banner xin đồng ý GDPR |

Cần không gian lưu trữ trên trình duyệt là 0? Hãy xem [tùy chọn bảo mật](/vi/docs/privacy-options). Xem thêm so sánh chi tiết và đã kiểm tra thực tế giữa [A7s và OpenPanel](/vi/vs/openpanel).

## 3. Prompt di chuyển dành cho agent

```text
Khóa trang web A7s của tôi là SITE_KEY và URL nhập lịch sử A7s là https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Tài liệu tham khảo (Markdown thuần): https://a7s.ai/vi/docs/migrate/openpanel.md
Hãy chuyển hệ thống phân tích của dự án từ OpenPanel sang A7s theo hai giai đoạn. Bây giờ hãy hoàn tất giai đoạn 1, chạy kiểm tra và DỪNG LẠI trước khi gỡ bỏ OpenPanel.

Giai đoạn 1 — Cài đặt song song và gửi sự kiện đến cả hai hệ thống. CHƯA gỡ OpenPanel:
- Thêm hai dòng sau theo đúng thứ tự vào <head> của mỗi trang, đúng một lần:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Script tự động đếm lượt xem trang và chuyển tuyến SPA. Không thêm lệnh gọi pageview thủ công.
- Sao chép mỗi lần gọi `op.track(name, props)` hoặc `window.op('track', name, props)` cho `window.a7s?.(name, props)` (bỏ qua bất kỳ trường dữ liệu cá nhân nào).
- Bỏ qua `op.screenView()` (tự động nhận dạng các tuyến đường SPA) và bỏ qua `op.identify()` / `op.setGlobalProperties()` chứa thông tin cá nhân.
- Không gửi địa chỉ email, tên hoặc dữ liệu cá nhân khác tới A7s.
- Chạy kiểm tra kiểu dữ liệu/kiểm thử của dự án, rồi liệt kê các tệp đã sửa cùng mọi sự kiện đã ánh xạ hoặc bỏ qua.

Giai đoạn 2, CHỈ sau khi tôi đối chiếu dữ liệu hai hệ thống và xác nhận rõ ràng: loại bỏ các gói `openpanel.dev/op1.js`, `@openpanel/web` / `@openpanel/nextjs`, tất cả các cuộc gọi `op.*()` và các ID của khách hàng OpenPanel.
```
