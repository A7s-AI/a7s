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
| `openpanel.dev/op1.js` hoặc `<OpenPanelComponent />` | Kịch bản A7s`1.95 KB` gzip, kích thước gói React (gần bằng 0) |
| `op.track('checkout_started', { plan })` | `a7s('checkout_started', { plan })` |
| `op.screenView()` | Tự động phát hiện và điều chỉnh khi thay đổi đường dẫn trong API History |
| `op.identify({ email })` | Bỏ qua thông tin nhận dạng cá nhân (PII) – giữ cho A7s hoạt động mà không cần cookie và không hiển thị quảng cáo theo quy định GDPR. |

Cần không gian lưu trữ trên trình duyệt là 0? Hãy xem [tùy chọn bảo mật](/vi/docs/privacy-options). Xem thêm so sánh chi tiết và đã kiểm tra thực tế giữa [A7s và OpenPanel](/vi/vs/openpanel).

## 3. Câu lệnh chuyển đổi dành cho tác tử AI

```text
Khóa trang A7s của tôi là SITE_KEY và URL nhập dữ liệu lịch sử A7s là https://a7s.ai/vi/dashboard/sites/SITE_ID/settings#import-history.
Tài liệu tham khảo (Markdown thuần): https://a7s.ai/vi/docs/migrate/openpanel.md
Hãy chuyển hệ thống phân tích của dự án từ OpenPanel sang A7s theo hai giai đoạn. Bây giờ hãy hoàn tất giai đoạn 1, chạy kiểm tra và DỪNG LẠI trước khi gỡ bỏ OpenPanel.

Giai đoạn 1 — Cài đặt song song và gửi sự kiện đến cả hai hệ thống. CHƯA gỡ OpenPanel:
- Thêm hai dòng dưới đây đúng một lần vào <head> trên mỗi trang, theo đúng thứ tự:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Script tự động ghi nhận lượt xem trang và thao tác chuyển tuyến của SPA. Không thêm lệnh ghi nhận lượt xem trang thủ công.
- Sao chép mỗi lần gọi `op.track(name, props)` hoặc `window.op('track', name, props)` cho `window.a7s?.(name, props)` (bỏ qua bất kỳ trường dữ liệu cá nhân nào).
- Bỏ qua `op.screenView()` (tự động nhận dạng các tuyến đường SPA) và bỏ qua `op.identify()` / `op.setGlobalProperties()` chứa thông tin cá nhân.
- Không gửi địa chỉ email, tên hoặc dữ liệu cá nhân khác đến A7s.
- Chạy kiểm tra kiểu và các bài kiểm thử. Liệt kê tệp đã sửa cùng mọi sự kiện đã ánh xạ hoặc bỏ qua.

Giai đoạn 2, CHỈ khi tôi xác nhận rõ ràng sau khi kiểm tra tính tương đồng: loại bỏ các gói `openpanel.dev/op1.js`, `@openpanel/web` / `@openpanel/nextjs`, tất cả các cuộc gọi `op.*()` và các ID của khách hàng OpenPanel.
```
