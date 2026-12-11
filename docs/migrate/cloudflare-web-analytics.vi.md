---
title: Cloudflare Web Analytics
description: Thay beacon Cloudflare bằng A7s và đếm trình thu thập dữ liệu AI tại biên mạng.
---

Cloudflare Web Analytics là một đoạn mã, `static.cloudflareinsights.com/beacon.min.js` với một `data-cf-beacon` token. Đối với các trang web sử dụng Cloudflare, nó cũng có thể được chèn tự động, trong trường hợp này, không có đoạn mã nào trong code của bạn. Nó không có các sự kiện tùy chỉnh, vì vậy không có gì để ánh xạ.

| Cloudflare Web Analytics | A7s |
| --- | --- |
| script beacon | thẻ script A7s |
| tự động chèn cho trang web qua proxy | không tự động chèn: thêm thẻ; tắt tính năng tự động chèn trong Cloudflare khi chuyển đổi |
| số lượt xem trang | số lượt xem trang, bao gồm cả ứng dụng một trang |

Số liệu lưu lượng của Cloudflare cho một zone tính mọi yêu cầu, bao gồm người dùng, trình thu thập dữ liệu và tài nguyên tĩnh. A7s đếm người dùng bằng script và AI bằng [thu thập phía máy chủ](/vi/docs/server-side). Nếu trang web dùng Cloudflare, ví dụ Worker trong tài liệu đó ghi nhận trình thu thập dữ liệu AI ngay tại biên mạng.

Beacon không lưu gì trong trình duyệt. A7s mặc định lưu một ID ngẫu nhiên; để tiếp tục không lưu dữ liệu trong trình duyệt, hãy dùng [chế độ không cookie](/vi/docs/privacy-options).

## Prompt

```text
Chìa khóa trang web của tôi trên A7s là SITE_KEY. Di chuyển phân tích từ Cloudflare Web Analytics sang A7s trong hai bước. Thực hiện bước 1 ngay bây giờ, sau đó dừng lại.

Bước 1, chạy song song:
- Thêm hai dòng sau theo đúng thứ tự vào <head> của mỗi trang, đúng một lần:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Script tự đếm lượt xem trang, bao gồm cả thay đổi tuyến đường. Không thêm lệnh gọi ghi nhận lượt xem trang.
- Để lại bất kỳ thẻ `beacon.min.js` hiện có nào. Nếu không có trong mã, vui lòng cho tôi biết: Có khả năng Cloudflare đang tự động thêm nó, và tôi sẽ kiểm tra bảng điều khiển.
- Cuối cùng, liệt kê các tệp đã sửa.

Bước 2, chỉ khi tôi yêu cầu: loại bỏ thẻ `beacon.min.js` và token của nó. Nhắc nhở tôi tắt tính năng tự động chèn trong bảng điều khiển Cloudflare nếu nó đã được bật.
```
