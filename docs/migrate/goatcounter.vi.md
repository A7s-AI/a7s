---
title: GoatCounter
description: Quy trình hai giai đoạn để chuyển từ GoatCounter sang A7s mà không mất dữ liệu, theo dõi trình thu thập AI và xác định nguồn mang lại doanh thu. Bạn hoặc tác tử AI đều có thể thực hiện.
---

## 1. Nhập dữ liệu lịch sử từ GoatCounter

Xuất tệp CSV của GoatCounter (**Cài đặt → Xuất**) và tải lên tại **Cài đặt trang web → Lịch sử nhập** (`/dashboard/sites/<siteId>/settings#import-history`). A7s tự động loại bỏ và bảo vệ ngày chuyển đổi.

## 2. Đối chiếu các tính năng của GoatCounter với A7s

GoatCounter đang tải `count.js` từ `gc.zgo.at` (`3.25 KB` Gzip đo được – nặng hơn 67% so với A7s) và theo dõi các sự kiện tùy chỉnh thông qua `window.goatcounter.count({ path, event: true })`.

| GoatCounter | A7s |
| --- | --- |
| `gc.zgo.at/count.js` (`data-goatcounter`) | Định dạng tập lệnh A7s (`1.95 KB` gzip — nhẹ hơn 67%, `data-site`) |
| `goatcounter.count({ path: 'click-cta', event: true })` | `a7s('click-cta')` |
| `goatcounter.count({ path })` (lượt xem trang) | Tự động kích hoạt khi trang tải và thay đổi đường dẫn bằng API History |

Cần không gian lưu trữ trong trình duyệt là 0? Hãy xem [tùy chọn bảo mật](/vi/docs/privacy-options). Xem thêm so sánh chi tiết và đã kiểm tra thực tế giữa [A7s và GoatCounter](/vi/vs/goatcounter).

## 3. Câu lệnh chuyển đổi dành cho tác tử AI

```text
Khóa trang A7s của tôi là SITE_KEY và URL nhập dữ liệu lịch sử A7s là https://a7s.ai/vi/dashboard/sites/SITE_ID/settings#import-history.
Tài liệu tham khảo (Markdown thuần): https://a7s.ai/vi/docs/migrate/goatcounter.md
Hãy chuyển hệ thống phân tích của dự án từ GoatCounter sang A7s theo hai giai đoạn. Bây giờ hãy hoàn tất giai đoạn 1, chạy kiểm tra và DỪNG LẠI trước khi gỡ bỏ GoatCounter.

Giai đoạn 1 — Cài đặt song song và gửi sự kiện đến cả hai hệ thống. CHƯA gỡ GoatCounter:
- Thêm hai dòng dưới đây đúng một lần vào <head> trên mỗi trang, theo đúng thứ tự:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Script tự động ghi nhận lượt xem trang và thao tác chuyển tuyến của SPA. Không thêm lệnh ghi nhận lượt xem trang thủ công.
- Lặp lại mỗi lần gọi sự kiện `goatcounter.count({ path, title, event: true })` cho `window.a7s?.(path || title)`.
- Bỏ qua các lần hiển thị trang đơn giản `goatcounter.count()` – Camera A7s tự động theo dõi các tuyến đường SPA.
- Không gửi địa chỉ email, tên hoặc dữ liệu cá nhân khác đến A7s.
- Chạy kiểm tra kiểu và các bài kiểm thử. Liệt kê tệp đã sửa cùng mọi sự kiện đã ánh xạ hoặc bỏ qua.

Giai đoạn 2, CHỈ khi tôi xác nhận rõ ràng sau khi kiểm tra tính đúng đắn: loại bỏ các hàm `gc.zgo.at/count.js`, `data-goatcounter` và tất cả các hàm `window.goatcounter.*`.
```
