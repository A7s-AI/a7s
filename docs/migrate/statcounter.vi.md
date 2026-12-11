---
title: Statcounter
description: Quy trình hai giai đoạn để chuyển từ Statcounter sang A7s mà không mất dữ liệu, theo dõi trình thu thập AI và xác định nguồn mang lại doanh thu. Bạn hoặc tác tử AI đều có thể thực hiện.
---

## 1. Nhập dữ liệu lịch sử từ Statcounter

Xuất tệp CSV từ Statcounter và tải lên chúng tại **Cài đặt trang web → Nhập dữ liệu lịch sử** (`/dashboard/sites/<siteId>/settings#import-history`).

## 2. Đối chiếu các tính năng của Statcounter với A7s

Statcounter tải `counter.js` (`18.65 KB` gzip / `55 KB` dữ liệu thô – nặng gấp 9,6 lần so với A7s) cùng với `sc_project` và `sc_security` biến toàn cục.

| Statcounter | A7s |
| --- | --- |
| `statcounter.com/counter/counter.js` (`18.65 KB` nén gzip) | Script A7s (`1.95 KB` gzip — nhẹ hơn 9,6 lần, không chứa quảng cáo) |
| Nhật ký miễn phí giới hạn 500 lượt xem trang | A7s miễn phí vĩnh viễn 100.000 lượt xem trang từ người dùng mỗi tháng |
| Pixel theo dõi ảnh noscript cũ | Gỡ ở giai đoạn 2; A7s dùng công nghệ đo lường hiện đại không cookie |

Cần không gian lưu trữ trong trình duyệt là 0? Hãy xem [tùy chọn bảo mật](/vi/docs/privacy-options). Xem thêm so sánh chi tiết và đã kiểm tra thực tế giữa [A7s và Statcounter](/vi/vs/statcounter).

## 3. Prompt di chuyển dành cho agent

```text
Khóa trang web A7s của tôi là SITE_KEY và URL nhập lịch sử A7s là https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Tài liệu tham khảo (Markdown thuần): https://a7s.ai/vi/docs/migrate/statcounter.md
Hãy chuyển hệ thống phân tích của dự án từ Statcounter sang A7s theo hai giai đoạn. Bây giờ hãy hoàn tất giai đoạn 1, chạy kiểm tra và DỪNG LẠI trước khi gỡ bỏ Statcounter.

Giai đoạn 1 — Cài đặt song song và gửi sự kiện đến cả hai hệ thống. CHƯA gỡ Statcounter:
- Thêm hai dòng sau theo đúng thứ tự vào <head> của mỗi trang, đúng một lần:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Script tự động đếm lượt xem trang và chuyển tuyến SPA. Không thêm lệnh gọi pageview thủ công.
- Thêm đoạn mã A7s bên cạnh khối Statcounter hiện có `sc_project` / `counter.js` mà không cần xóa Statcounter trước.
- Kiểm tra xem có bất kỳ trình xử lý nhấp chuột Statcounter tùy chỉnh nào không và sao chép chúng vào `window.a7s?.(name)`.
- Không gửi địa chỉ email, tên hoặc dữ liệu cá nhân khác tới A7s.
- Chạy kiểm tra kiểu dữ liệu/kiểm thử của dự án, rồi liệt kê các tệp đã sửa cùng mọi sự kiện đã ánh xạ hoặc bỏ qua.

Giai đoạn 2, CHỈ sau khi tôi đối chiếu dữ liệu hai hệ thống và xác nhận rõ ràng: loại bỏ các biến toàn cục `statcounter.com/counter/counter.js`, `sc_project`/`sc_security`/`sc_invisible` và các pixel Statcounter `<noscript>`.
```
