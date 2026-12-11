---
title: Mixpanel
description: Quy trình hai giai đoạn để chuyển từ Mixpanel sang A7s mà không mất dữ liệu, theo dõi trình thu thập AI và xác định nguồn mang lại doanh thu. Bạn hoặc tác tử AI đều có thể thực hiện.
---

## 1. Nhập dữ liệu lịch sử từ Mixpanel

Xuất tóm tắt lưu lượng truy cập web hàng ngày dưới dạng file CSV từ Mixpanel Insights và tải lên tại **Cài đặt trang web → Nhập dữ liệu lịch sử** (`/dashboard/sites/<siteId>/settings#import-history`).

## 2. Đối chiếu các tính năng của Mixpanel với A7s

Mixpanel cung cấp SDK trình duyệt `40.92 KB` gzip (`128.6 KB` chưa nén), **lớn gấp 21 lần A7s**, dùng `mixpanel.track(name, props)` và `mixpanel.identify()`.

| Mixpanel | A7s |
| --- | --- |
| `mixpanel-browser` / `mixpanel-2-latest.min.js` (`40.92 KB` gzip) | Script A7s (`1.95 KB` gzip — nhẹ hơn 21 lần, không sử dụng cookie) |
| `mixpanel.track('Signup', { plan })` | `a7s('Signup', { plan })` |
| `mixpanel.track_pageview()` | Tự động kích hoạt khi trang tải và thay đổi đường dẫn bằng API History |
| `mixpanel.identify()` / `mixpanel.people.set()` | Bỏ qua PII để A7s không cần banner xin đồng ý GDPR và dùng webhook Stripe/Creem/Waffo |

Cần không gian lưu trữ trong trình duyệt là 0? Hãy xem [tùy chọn bảo mật](/vi/docs/privacy-options). Xem thêm so sánh chi tiết và đã kiểm tra thực tế giữa [A7s và Mixpanel](/vi/vs/mixpanel).

## 3. Prompt di chuyển dành cho agent

```text
Khóa trang web A7s của tôi là SITE_KEY và URL nhập lịch sử A7s là https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Tài liệu tham khảo (Markdown thuần): https://a7s.ai/vi/docs/migrate/mixpanel.md
Hãy chuyển hệ thống phân tích của dự án từ Mixpanel sang A7s theo hai giai đoạn. Bây giờ hãy hoàn tất giai đoạn 1, chạy kiểm tra và DỪNG LẠI trước khi gỡ bỏ Mixpanel.

Giai đoạn 1 — Cài đặt song song và gửi sự kiện đến cả hai hệ thống. CHƯA gỡ Mixpanel:
- Thêm hai dòng sau theo đúng thứ tự vào <head> của mỗi trang, đúng một lần:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Script tự động đếm lượt xem trang và chuyển tuyến SPA. Không thêm lệnh gọi pageview thủ công.
- Bên cạnh mỗi `mixpanel.track(name, props)` cho sự kiện tiếp thị/chuyển đổi, thêm `window.a7s?.(name, cleanProps)`; loại bỏ email, tên, userId và mọi PII khác.
- Bỏ qua các mục `mixpanel.track_pageview()`, `mixpanel.identify()` và `mixpanel.people.*()`.
- Trước khi gỡ ở giai đoạn 2, ghi rõ có còn cần Mixpanel trong các màn hình sản phẩm yêu cầu đăng nhập hay không.
- Không gửi địa chỉ email, tên hoặc dữ liệu cá nhân khác tới A7s.
- Chạy kiểm tra kiểu dữ liệu/kiểm thử của dự án, rồi liệt kê các tệp đã sửa cùng mọi sự kiện đã ánh xạ hoặc bỏ qua.

Giai đoạn 2, CHỈ sau khi tôi đối chiếu dữ liệu hai hệ thống và xác nhận rõ ràng: loại bỏ đoạn mã `mixpanel-browser` / CDN, `mixpanel.init()` và các cuộc gọi đến trang web tiếp thị `mixpanel.*()`.
```
