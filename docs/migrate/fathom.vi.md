---
title: Fathom Analytics
description: Một yêu cầu chuyển đổi một trang web từ Fathom Analytics sang A7s, bao gồm cả giá trị của các sự kiện và doanh thu.
---

## 1. Nhập dữ liệu CSV lịch sử từ Fathom

Xuất các tệp CSV hàng ngày từ Fathom (tổng số, trang, nguồn truy cập, thiết bị, trình duyệt hoặc quốc gia) và tải chúng trực tiếp vào mục **Cài đặt trang → Lịch sử nhập** `/dashboard/sites/<siteId>/settings#import-history`. A7s có thể nhận diện tự động tên cột của Fathom `uniques`, `pageviews`, `pathname`, `referrer_hostname`, tên quốc gia, loại bỏ các URL đầy đủ để tạo đường dẫn sạch, áp dụng ngày chuyển đổi tự động `Skip dates on/after` để tránh đếm trùng, và loại bỏ các bản tải lên lặp lại thông qua SHA-256.

## 2. Mức độ tương thích giữa bản đồ Fathom và A7s

Fathom tải `script.js` từ `cdn.usefathom.com` (hoặc một tên miền tùy chỉnh) và theo dõi mục tiêu thông qua `fathom.trackEvent(name, { _value })` (trong đó `_value` thường được biểu diễn bằng đơn vị tiền tệ, ví dụ: xu).

| Fathom Analytics | A7s |
| --- | --- |
| Thẻ `<script>` với tên "Fathom" `data-site` | Nhãn `<script>` A7s (`data-site`) |
| `fathom.trackEvent('Signup')` | `a7s('Signup')` |
| `fathom.trackEvent('Purchase', { _value: 2900 })` | `a7s('revenue', { amount: 29, currency: 'USD', orderId })` |
| `fathom.trackPageview()` | Tự động phát hiện thay đổi trong API History |

Cần không gian lưu trữ trong trình duyệt là 0? Hãy xem [tùy chọn bảo mật](/vi/docs/privacy-options). Xem thêm so sánh chi tiết [A7s so với Fathom Analytics](/vi/vs/fathom).

## 3. Câu lệnh chuyển đổi dành cho tác tử AI

```text
Khóa trang A7s của tôi là SITE_KEY và URL nhập dữ liệu lịch sử A7s là https://a7s.ai/vi/dashboard/sites/SITE_ID/settings#import-history.
Tài liệu tham khảo (Markdown thuần): https://a7s.ai/vi/docs/migrate/fathom.md
Di chuyển phân tích của dự án này từ Fathom Analytics sang A7s trong hai giai đoạn. Hoàn thành Giai đoạn 1 hiện tại, thực hiện kiểm tra và DỪNG lại trước khi xóa Fathom.

Giai đoạn 1A — Nhập dữ liệu CSV từ lịch sử (nếu có các công cụ trình duyệt hoặc xuất CSV từ Fathom cục bộ):
- Tải các tệp CSV của Fathom đã xuất ra tại https://a7s.ai/vi/dashboard/sites/SITE_ID/settings#import-history, xác nhận ô "Bỏ qua ngày từ/sau ngày chuyển đổi", và nhấp vào "Nhập". (Tạm dừng ngay lập tức để đăng nhập/sử dụng xác thực hai yếu tố/CAPTCHA).

Giai đoạn 1B – Theo dõi song song trong mã (VUI LÒNG KHÔNG XÓA Fathom):
- Thêm hai dòng này, theo đúng thứ tự, bên trong <head> trên mỗi trang, một lần, bên cạnh đoạn mã Fathom Analytics:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Kịch bản tự động đếm số lượt xem trang, bao gồm cả thay đổi đường dẫn. Không cần thêm bất kỳ hàm nào để đếm lượt xem trang.
- Bên cạnh mỗi fathom.trackEvent(name) Gọi mà không phải trả phí, thêm window.a7s?.(name).
- Khi fathom.trackEvent(name, { _value }) đại diện cho một khoản thanh toán đã hoàn thành (Fathom hiển thị bằng đơn vị phân), hãy thêm window.a7s?.('revenue', { amount: _value / 100, currency, orderId }) bằng tiền tệ thực tế và mã đơn hàng (cho tôi biết nếu thiếu bất kỳ thông tin nào thay vì đoán).
- Bỏ qua fathom.trackPageview() vì A7s đã tính toán các chuyển đổi trên tuyến đường SPA rồi.
- Vui lòng không gửi địa chỉ email, tên hoặc bất kỳ thông tin cá nhân nào khác cho A7s.
- Cuối cùng, liệt kê tất cả các sự kiện mà bạn đã lập bản đồ và tất cả các sự kiện mà bạn không thể lập bản đồ.

Bước 2, chỉ khi tôi yêu cầu: loại bỏ script Fathom, các thư viện `fathom-client`, mọi lệnh gọi `fathom.*()`, và các biến môi trường liên quan.
```
