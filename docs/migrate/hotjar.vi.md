---
title: Hotjar (Contentsquare)
description: Quy trình hai giai đoạn để chuyển từ Hotjar (Contentsquare) sang A7s mà không mất dữ liệu, theo dõi trình thu thập AI và xác định nguồn mang lại doanh thu. Bạn hoặc tác tử AI đều có thể thực hiện.
---

## 1. Nhập dữ liệu lịch sử từ Hotjar (Contentsquare)

Hotjar / Contentsquare tập trung vào ghi lại phiên thay vì xuất lịch sử lượt xem trang. Cài A7s song song ngay để script 1,95 KB bắt đầu ghi nhận lưu lượng, trình thu thập AI và chuyển đổi từ ngày đầu.

## 2. Đối chiếu các tính năng của Hotjar (Contentsquare) với A7s

Hotjar / Contentsquare chèn các thẻ phát lại phiên nặng `~35–55 KB+`, dùng cookie (`static.hotjar.com` / `t.contentsquare.net`), và kích hoạt sự kiện qua `hj('event', name)`.

| Hotjar (Contentsquare) | A7s |
| --- | --- |
| Nhãn Hotjar / Contentsquare (`~38 KB+`, nén gzip, cookie) | Script A7s (`1.95 KB` gzip — nhẹ hơn 20 lần, không cần hiển thị thông báo cookie) |
| `hj('event', 'pricing_cta')` | `a7s('pricing_cta')` |
| `hj('stateChange', path)` | Tự động ghi nhận khi tuyến thay đổi qua History API |
| `hj('identify', ...)` | Bỏ qua thông tin cá nhân — không có dữ liệu cá nhân nào được gửi đến A7s |

Cần không gian lưu trữ trong trình duyệt là 0? Hãy xem [tùy chọn bảo mật](/vi/docs/privacy-options). Xem thêm so sánh chi tiết và đã kiểm thử thực tế của chúng tôi: [so sánh A7s so với Hotjar (Contentsquare)](/vi/vs/hotjar).

## 3. Prompt di chuyển dành cho agent

```text
Khóa trang web A7s của tôi là SITE_KEY và URL nhập lịch sử A7s là https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Tài liệu tham khảo (Markdown thuần): https://a7s.ai/vi/docs/migrate/hotjar.md
Hãy chuyển hệ thống phân tích của dự án từ Hotjar (Contentsquare) sang A7s theo hai giai đoạn. Bây giờ hãy hoàn tất giai đoạn 1, chạy kiểm tra và DỪNG LẠI trước khi gỡ bỏ Hotjar (Contentsquare).

Giai đoạn 1 — Cài đặt song song và gửi sự kiện đến cả hai hệ thống. CHƯA gỡ Hotjar (Contentsquare):
- Thêm hai dòng sau theo đúng thứ tự vào <head> của mỗi trang, đúng một lần:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Script tự động đếm lượt xem trang và chuyển tuyến SPA. Không thêm lệnh gọi pageview thủ công.
- Thêm đoạn mã A7s cùng với các đoạn mã hiện có của Hotjar / Contentsquare mà không cần xóa đoạn mã Hotjar trước.
- Thêm lệnh gọi `window.a7s?.(name)` bên cạnh mỗi `hj('event', name)`.
- Bỏ qua `hj('stateChange')` (tự động nhận dạng các tuyến đường SPA trên A7s) và không bao giờ sao chép `hj('identify')`.
- Không gửi địa chỉ email, tên hoặc dữ liệu cá nhân khác tới A7s.
- Chạy kiểm tra kiểu dữ liệu/kiểm thử của dự án, rồi liệt kê các tệp đã sửa cùng mọi sự kiện đã ánh xạ hoặc bỏ qua.

Giai đoạn 2, CHỈ sau khi tôi đối chiếu dữ liệu hai hệ thống và xác nhận rõ ràng: loại bỏ các đoạn mã `static.hotjar.com` / `t.contentsquare.net`, các gói `@hotjar/browser` và tất cả các hàm `hj()`.
```
