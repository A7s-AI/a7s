---
title: Hotjar (Contentsquare)
description: Quy trình hai giai đoạn để chuyển từ Hotjar (Contentsquare) sang A7s mà không mất dữ liệu, theo dõi trình thu thập AI và xác định nguồn mang lại doanh thu. Bạn hoặc tác tử AI đều có thể thực hiện.
---

## 1. Nhập dữ liệu lịch sử từ Hotjar (Contentsquare)

Hotjar / Contentsquare tập trung vào việc ghi lại các phiên duyệt web thay vì xuất dữ liệu lượt xem trang lịch sử. Hãy cài đặt A7s ngay cạnh nhau để bắt đầu ghi lại lưu lượng truy cập sạch với dung lượng 1.95 KB, các trình thu thập dữ liệu bằng AI và tỷ lệ chuyển đổi ngay từ ngày đầu tiên.

## 2. Đối chiếu các tính năng của Hotjar (Contentsquare) với A7s

Hotjar / Contentsquare đưa vào nhiều tính năng `~35–55 KB+` thẻ tái phát dựa trên cookie`static.hotjar.com` / `t.contentsquare.net`) và kích hoạt các sự kiện thông qua `hj('event', name)`.

| Hotjar (Contentsquare) | A7s |
| --- | --- |
| Nhãn Hotjar / Contentsquare (`~38 KB+`, nén gzip, cookie) | Kịch bản A7s`1.95 KB` gzip — nhẹ hơn 20 lần, không cần hiển thị thông báo cookie |
| `hj('event', 'pricing_cta')` | `a7s('pricing_cta')` |
| `hj('stateChange', path)` | Tự động phát hiện và điều chỉnh khi thay đổi đường dẫn trong API History |
| `hj('identify', ...)` | Bỏ qua thông tin cá nhân — không có dữ liệu cá nhân nào được gửi đến A7s |

Cần không gian lưu trữ trong trình duyệt là 0? Hãy xem [tùy chọn bảo mật](/vi/docs/privacy-options). Xem thêm so sánh chi tiết và đã kiểm thử thực tế của chúng tôi: [so sánh A7s so với Hotjar (Contentsquare)](/vi/vs/hotjar).

## 3. Câu lệnh chuyển đổi dành cho tác tử AI

```text
Khóa trang A7s của tôi là SITE_KEY và URL nhập dữ liệu lịch sử A7s là https://a7s.ai/vi/dashboard/sites/SITE_ID/settings#import-history.
Tài liệu tham khảo (Markdown thuần): https://a7s.ai/vi/docs/migrate/hotjar.md
Hãy chuyển hệ thống phân tích của dự án từ Hotjar (Contentsquare) sang A7s theo hai giai đoạn. Bây giờ hãy hoàn tất giai đoạn 1, chạy kiểm tra và DỪNG LẠI trước khi gỡ bỏ Hotjar (Contentsquare).

Giai đoạn 1 — Cài đặt song song và gửi sự kiện đến cả hai hệ thống. CHƯA gỡ Hotjar (Contentsquare):
- Thêm hai dòng dưới đây đúng một lần vào <head> trên mỗi trang, theo đúng thứ tự:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Script tự động ghi nhận lượt xem trang và thao tác chuyển tuyến của SPA. Không thêm lệnh ghi nhận lượt xem trang thủ công.
- Thêm đoạn mã A7s cùng với các đoạn mã hiện có của Hotjar / Contentsquare mà không cần xóa đoạn mã Hotjar trước.
- Lặp lại mỗi lần gọi `hj('event', name)` với `window.a7s?.(name)`.
- Bỏ qua `hj('stateChange')` (tự động nhận dạng các tuyến đường SPA trên A7s) và không bao giờ sao chép `hj('identify')`.
- Không gửi địa chỉ email, tên hoặc dữ liệu cá nhân khác đến A7s.
- Chạy kiểm tra kiểu và các bài kiểm thử. Liệt kê tệp đã sửa cùng mọi sự kiện đã ánh xạ hoặc bỏ qua.

Giai đoạn 2, CHỈ khi tôi xác nhận rõ ràng sau khi kiểm tra tính đúng đắn: loại bỏ các đoạn mã `static.hotjar.com` / `t.contentsquare.net`, các gói `@hotjar/browser` và tất cả các hàm `hj()`.
```
