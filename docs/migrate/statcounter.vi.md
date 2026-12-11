---
title: Statcounter
description: Quy trình hai giai đoạn để chuyển từ Statcounter sang A7s mà không mất dữ liệu, theo dõi trình thu thập AI và xác định nguồn mang lại doanh thu. Bạn hoặc tác tử AI đều có thể thực hiện.
---

## 1. Nhập dữ liệu lịch sử từ Statcounter

Xuất tệp CSV từ Statcounter và tải lên chúng tại **Cài đặt trang web → Lịch sử nhập** (`/dashboard/sites/<siteId>/settings#import-history`).

## 2. Đối chiếu các tính năng của Statcounter với A7s

Statcounter tải `counter.js` (`18.65 KB` gzip / `55 KB` dữ liệu thô – nặng gấp 9,6 lần so với A7s) cùng với `sc_project` và `sc_security` biến toàn cục.

| Statcounter | A7s |
| --- | --- |
| `statcounter.com/counter/counter.js` (`18.65 KB` nén gzip) | Kịch bản A7s`1.95 KB` gzip — nhẹ hơn 9,6 lần, không chứa quảng cáo |
| Tính năng: Ghi lại lượt xem miễn phí, tối đa 500 lần. | A7s, 100.000 điểm PV/tháng miễn phí vĩnh viễn |
| Hình ảnh không hỗ trợ JavaScript, độ phân giải pixel | Loại bỏ trong giai đoạn 2; A7s là hệ thống theo dõi không sử dụng cookie hiện đại |

Cần không gian lưu trữ trong trình duyệt là 0? Hãy xem [tùy chọn bảo mật](/vi/docs/privacy-options). Xem thêm so sánh chi tiết và đã kiểm tra thực tế giữa [A7s và Statcounter](/vi/vs/statcounter).

## 3. Câu lệnh chuyển đổi dành cho tác tử AI

```text
Khóa trang A7s của tôi là SITE_KEY và URL nhập dữ liệu lịch sử A7s là https://a7s.ai/vi/dashboard/sites/SITE_ID/settings#import-history.
Tài liệu tham khảo (Markdown thuần): https://a7s.ai/vi/docs/migrate/statcounter.md
Hãy chuyển hệ thống phân tích của dự án từ Statcounter sang A7s theo hai giai đoạn. Bây giờ hãy hoàn tất giai đoạn 1, chạy kiểm tra và DỪNG LẠI trước khi gỡ bỏ Statcounter.

Giai đoạn 1 — Cài đặt song song và gửi sự kiện đến cả hai hệ thống. CHƯA gỡ Statcounter:
- Thêm hai dòng dưới đây đúng một lần vào <head> trên mỗi trang, theo đúng thứ tự:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Script tự động ghi nhận lượt xem trang và thao tác chuyển tuyến của SPA. Không thêm lệnh ghi nhận lượt xem trang thủ công.
- Thêm đoạn mã A7s bên cạnh khối Statcounter hiện có `sc_project` / `counter.js` mà không cần xóa Statcounter trước.
- Kiểm tra xem có bất kỳ trình xử lý nhấp chuột Statcounter tùy chỉnh nào không và sao chép chúng vào `window.a7s?.(name)`.
- Không gửi địa chỉ email, tên hoặc dữ liệu cá nhân khác đến A7s.
- Chạy kiểm tra kiểu và các bài kiểm thử. Liệt kê tệp đã sửa cùng mọi sự kiện đã ánh xạ hoặc bỏ qua.

Giai đoạn 2, CHỈ khi tôi xác nhận rõ ràng sau khi kiểm tra tính tương đồng: loại bỏ các biến toàn cục `statcounter.com/counter/counter.js`, `sc_project`/`sc_security`/`sc_invisible` và các pixel Statcounter `<noscript>`.
```
