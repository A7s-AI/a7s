---
title: Pirsch Analytics
description: Quy trình hai giai đoạn để chuyển từ Pirsch Analytics sang A7s mà không mất dữ liệu, theo dõi trình thu thập AI và xác định nguồn mang lại doanh thu. Bạn hoặc tác tử AI đều có thể thực hiện.
---

## 1. Nhập dữ liệu lịch sử từ Pirsch Analytics

Xuất các tệp CSV hàng ngày từ Pirsch (**Cài đặt → Xuất** hoặc xuất CSV qua API) và tải chúng lên trong mục **Cài đặt trang web → Lịch sử nhập** `/dashboard/sites/<siteId>/settings#import-history`. A7s tự động phát hiện ngày, số lượng người truy cập, lượt xem, đường dẫn và nguồn truy cập, đồng thời cung cấp tính năng bảo vệ chuyển đổi tự động (`Skip dates on/after`) và loại bỏ trùng lặp bằng SHA-256.

## 2. Đối chiếu các tính năng của Pirsch Analytics với A7s

Pirsch đã tải `pa.js` từ `api.pirsch.io` (`3.37 KB` (đo bằng gzip) và theo dõi các sự kiện tùy chỉnh thông qua `pirsch(name, { meta })` hoặc `data-pirsch-event` đặc điểm.

| Pirsch Analytics | A7s |
| --- | --- |
| Kịch bản của Pirsch`api.pirsch.io/pa.js`, `data-code`) | Kịch bản A7s`https://a7s.ai/js/a7s.js`, `data-site`) |
| `pirsch('Signup', { meta: { plan: 'pro' } })` | `a7s('Signup', { plan: 'pro' })` |
| `data-pirsch-event="CTA"` | `data-a7s-event="CTA"` |
| Các middleware hoạt động ở phía máy chủ `pirsch-sdk` | Tùy chọn: API phía máy chủ A7s (`/docs/server-side`) + thẻ giao diện người dùng 1.95 KB |

Cần không gian lưu trữ trong trình duyệt là 0? Xem [tùy chọn bảo mật](/vi/docs/privacy-options). Xem thêm các bài kiểm tra thực tế của chúng tôi [So sánh A7s và Pirsch Analytics](/vi/vs/pirsch).

## 3. Câu lệnh chuyển đổi dành cho tác tử AI

```text
Khóa trang A7s của tôi là SITE_KEY và URL nhập dữ liệu lịch sử A7s là https://a7s.ai/vi/dashboard/sites/SITE_ID/settings#import-history.
Tài liệu tham khảo (Markdown thuần): https://a7s.ai/vi/docs/migrate/pirsch.md
Hãy chuyển hệ thống phân tích của dự án từ Pirsch Analytics sang A7s theo hai giai đoạn. Bây giờ hãy hoàn tất giai đoạn 1, chạy kiểm tra và DỪNG LẠI trước khi gỡ bỏ Pirsch Analytics.

Giai đoạn 1 — Cài đặt song song và gửi sự kiện đến cả hai hệ thống. CHƯA gỡ Pirsch Analytics:
- Thêm hai dòng dưới đây đúng một lần vào <head> trên mỗi trang, theo đúng thứ tự:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Script tự động ghi nhận lượt xem trang và thao tác chuyển tuyến của SPA. Không thêm lệnh ghi nhận lượt xem trang thủ công.
- Lặp lại mỗi lần gọi `pirsch(name, { meta })` thành `window.a7s?.(name, meta)` bên trong một khối try/catch (bỏ qua thời gian/tiếng ồn không tương tác trừ khi có ý nghĩa).
- Ngoài bất kỳ thuộc tính `data-pirsch-event` của DOM, hãy thêm `data-a7s-event` với cùng tên sự kiện.
- Trong giai đoạn 1, hãy giữ nguyên các cuộc gọi đến SDK của Pirsch ở phía máy chủ, đồng thời liệt kê tất cả các đường dẫn chỉ hoạt động trên máy chủ.
- Không gửi địa chỉ email, tên hoặc dữ liệu cá nhân khác đến A7s.
- Chạy kiểm tra kiểu và các bài kiểm thử. Liệt kê tệp đã sửa cùng mọi sự kiện đã ánh xạ hoặc bỏ qua.

Giai đoạn 2, CHỈ khi tôi xác nhận rõ ràng sau khi kiểm tra tính tương thích: loại bỏ các import `api.pirsch.io/pa.js`, `pirsch-sdk`, tất cả các hàm gọi `pirsch()`, thuộc tính `data-pirsch-*` và các biến môi trường của Pirsch.
```
