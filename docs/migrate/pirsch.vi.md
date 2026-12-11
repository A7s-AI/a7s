---
title: Pirsch Analytics
description: Quy trình hai giai đoạn để chuyển từ Pirsch Analytics sang A7s mà không mất dữ liệu, theo dõi trình thu thập AI và xác định nguồn mang lại doanh thu. Bạn hoặc tác tử AI đều có thể thực hiện.
---

## 1. Nhập dữ liệu lịch sử từ Pirsch Analytics

Xuất các tệp CSV hàng ngày từ Pirsch (**Cài đặt → Xuất** hoặc xuất CSV qua API) và tải chúng lên trong mục **Cài đặt trang web → Nhập dữ liệu lịch sử** `/dashboard/sites/<siteId>/settings#import-history`. A7s tự động phát hiện ngày, số lượng người truy cập, lượt xem, đường dẫn và nguồn truy cập, đồng thời cung cấp tính năng bảo vệ chuyển đổi tự động (`Skip dates on/after`) và loại bỏ trùng lặp bằng SHA-256.

## 2. Đối chiếu các tính năng của Pirsch Analytics với A7s

Pirsch tải `pa.js` từ `api.pirsch.io` (kích thước đo được `3.37 KB` gzip) và theo dõi sự kiện tùy chỉnh qua `pirsch(name, { meta })` hoặc thuộc tính `data-pirsch-event`.

| Pirsch Analytics | A7s |
| --- | --- |
| Script Pirsch (`api.pirsch.io/pa.js`, `data-code`) | Script A7s (`https://a7s.ai/js/a7s.js`, `data-site`) |
| `pirsch('Signup', { meta: { plan: 'pro' } })` | `a7s('Signup', { plan: 'pro' })` |
| `data-pirsch-event="CTA"` | `data-a7s-event="CTA"` |
| Các middleware hoạt động ở phía máy chủ `pirsch-sdk` | Tùy chọn: API phía máy chủ A7s (`/docs/server-side`) + thẻ giao diện người dùng 1.95 KB |

Cần không gian lưu trữ trong trình duyệt là 0? Xem [tùy chọn bảo mật](/vi/docs/privacy-options). Xem thêm các bài kiểm tra thực tế của chúng tôi [So sánh A7s và Pirsch Analytics](/vi/vs/pirsch).

## 3. Prompt di chuyển dành cho agent

```text
Khóa trang web A7s của tôi là SITE_KEY và URL nhập lịch sử A7s là https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Tài liệu tham khảo (Markdown thuần): https://a7s.ai/vi/docs/migrate/pirsch.md
Hãy chuyển hệ thống phân tích của dự án từ Pirsch Analytics sang A7s theo hai giai đoạn. Bây giờ hãy hoàn tất giai đoạn 1, chạy kiểm tra và DỪNG LẠI trước khi gỡ bỏ Pirsch Analytics.

Giai đoạn 1 — Cài đặt song song và gửi sự kiện đến cả hai hệ thống. CHƯA gỡ Pirsch Analytics:
- Thêm hai dòng sau theo đúng thứ tự vào <head> của mỗi trang, đúng một lần:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Script tự động đếm lượt xem trang và chuyển tuyến SPA. Không thêm lệnh gọi pageview thủ công.
- Trong khối try/catch, thêm `window.a7s?.(name, meta)` bên cạnh mỗi lệnh gọi `pirsch(name, { meta })`. Bỏ qua dữ liệu duration/non_interactive trừ khi có ý nghĩa.
- Ngoài bất kỳ thuộc tính `data-pirsch-event` của DOM, hãy thêm `data-a7s-event` với cùng tên sự kiện.
- Trong giai đoạn 1, hãy giữ nguyên các cuộc gọi đến SDK của Pirsch ở phía máy chủ, đồng thời liệt kê tất cả các đường dẫn chỉ hoạt động trên máy chủ.
- Không gửi địa chỉ email, tên hoặc dữ liệu cá nhân khác tới A7s.
- Chạy kiểm tra kiểu dữ liệu/kiểm thử của dự án, rồi liệt kê các tệp đã sửa cùng mọi sự kiện đã ánh xạ hoặc bỏ qua.

Giai đoạn 2, CHỈ sau khi tôi đối chiếu dữ liệu hai hệ thống và xác nhận rõ ràng: loại bỏ các import `api.pirsch.io/pa.js`, `pirsch-sdk`, tất cả các hàm gọi `pirsch()`, thuộc tính `data-pirsch-*` và các biến môi trường của Pirsch.
```
