---
title: Cloudflare Web Analytics
description: Thay thế Cloudflare beacon bằng A7s, đồng thời đếm số lượng trình duyệt AI ở các điểm cuối.
---

Cloudflare Web Analytics là một đoạn mã, `static.cloudflareinsights.com/beacon.min.js` với một `data-cf-beacon` token. Đối với các trang web sử dụng Cloudflare, nó cũng có thể được chèn tự động, trong trường hợp này, không có đoạn mã nào trong code của bạn. Nó không có các sự kiện tùy chỉnh, vì vậy không có gì để ánh xạ.

| Cloudflare Web Analytics | A7s |
| --- | --- |
| kịch bản định vị | thẻ `<a7s>` |
| tự động tiêm vào cho các trang web được sử dụng qua proxy | Không cần tiêm: thêm thẻ; tắt chức năng tiêm trong Cloudflare khi bạn chuyển đổi. |
| số lượt xem trang | số lượt xem trang, bao gồm cả ứng dụng một trang |

Số liệu lưu lượng truy cập do Cloudflare cung cấp cho mỗi khu vực bao gồm tất cả các yêu cầu, người dùng, trình duyệt và tài sản. A7s đếm số lượng người dùng bằng cách sử dụng script và trí tuệ nhân tạo. [thu thập dữ liệu từ phía máy chủ](/vi/docs/server-side). Nếu trang web của bạn sử dụng Cloudflare, thì ví dụ về Worker trên đó báo cáo về các trình thu thập dữ liệu AI ngay tại biên.

Chức năng này không lưu trữ bất kỳ thông tin nào trong trình duyệt. A7s tự động tạo một ID ngẫu nhiên; nếu bạn muốn giữ thông tin này, hãy sử dụng [chế độ không sử dụng cookie](/vi/docs/privacy-options).

## Câu hỏi

```text
Chìa khóa trang web của tôi trên A7s là SITE_KEY. Di chuyển phân tích từ Cloudflare Web Analytics sang A7s trong hai bước. Thực hiện bước 1 ngay bây giờ, sau đó dừng lại.

Bước 1, đặt cạnh nhau:
- Thêm hai dòng dưới đây đúng một lần vào <head> trên mỗi trang, theo đúng thứ tự:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Kịch bản tự động đếm số lượt xem trang, bao gồm cả thay đổi đường dẫn. Không cần thêm bất kỳ hàm nào để đếm lượt xem trang.
- Để lại bất kỳ thẻ `beacon.min.js` hiện có nào. Nếu không có trong mã, vui lòng cho tôi biết: Có khả năng Cloudflare đang tự động thêm nó, và tôi sẽ kiểm tra bảng điều khiển.
- Cuối cùng, liệt kê các tệp bạn đã sửa đổi.

Bước 2, chỉ khi tôi yêu cầu: loại bỏ thẻ `beacon.min.js` và token của nó. Nhắc nhở tôi tắt tính năng tự động chèn trong bảng điều khiển Cloudflare nếu nó đã được bật.
```
