---
title: Cài đặt A7s bằng tác tử AI
description: Câu lệnh dành cho Claude Code, Codex hoặc Cursor để thêm A7s vào dự án của bạn.
---

Tác tử lập trình có thể thêm A7s vào dự án nhanh hơn việc bạn tìm đúng tệp bố cục. Dán câu lệnh dưới đây vào Claude Code, Codex, Cursor hoặc tác tử nào làm việc trong kho mã của bạn. Trước tiên, thay `SITE_KEY` ở dòng đầu bằng khóa trang web; A7s hiển thị khóa này khi bạn thêm trang web.

```text
Khóa trang web A7s của tôi là SITE_KEY. Hãy thêm công cụ phân tích web A7s vào dự án này.

1. Tìm vị trí mà <head> của mỗi trang được hiển thị (ví dụ: `app/layout.tsx` trong Next.js, `index.html` trong ứng dụng Vite, mẫu cơ bản của trang được render trên server). Sau đó, thêm hai dòng sau bên trong <head>, một lần duy nhất, theo thứ tự sau:
   <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
   <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
   Tập lệnh tự động đếm lượt xem trang, bao gồm cả thay đổi tuyến trong ứng dụng một trang. Không thêm mã đếm lượt xem trang nào khác.
2. Nếu quy trình thanh toán của dự án kết thúc tại trang thành công hoặc trang cảm ơn riêng của dự án, hãy báo cáo mỗi khoản thanh toán tại đó đúng một lần:
   window.a7s('revenue', { amount: 19.99, currency: 'EUR', orderId: 'ORDER_ID' })
   cùng với số tiền thực (tính bằng đơn vị tiền tệ, không phải đơn vị phân hào), mã tiền tệ theo tiêu chuẩn ISO và số đơn hàng.
3. Nếu thanh toán được xác nhận trên máy chủ (một kết nối webhook thanh toán), hãy lấy ID của người dùng window.a7s('visitor', (id) => ...) khi quá trình thanh toán bắt đầu, truyền nó vào quá trình thanh toán (ví dụ, trong metadata của thanh toán), và yêu cầu webhook báo cáo mỗi thanh toán, gia hạn và hoàn tiền theo mô tả trong https://a7s.ai/vi/docs/revenue, với cùng một ID đơn hàng.
4. Nếu trang web có mã chạy trên máy chủ hoặc edge riêng (middleware hoặc proxy của Next.js, Express, Hono, Cloudflare Worker), hãy báo cáo yêu cầu từ máy khách tự động theo hướng dẫn tại https://a7s.ai/vi/docs/server-side.
5. Đọc khóa bí mật từ biến môi trường A7S_SECRET_KEY. Tuyệt đối không đưa khóa vào mã phía máy khách hoặc kho mã; tôi sẽ tự đặt biến này.
6. Vui lòng không gửi tên, địa chỉ email hoặc ID người dùng cho A7s, và không loại bỏ các công cụ phân tích khác.
7. Sau khi hoàn thành, hãy liệt kê các tệp bạn đã sửa đổi và cho tôi biết cách kiểm tra để đảm bảo rằng chúng hoạt động.
```

## Kiểm tra kết quả

- Mỗi trang chỉ có một bản mã khởi tạo (stub) và thẻ trong `<head>`. Trang tải thẻ hai lần sẽ đếm mỗi lượt xem hai lần.
- Khóa trong thẻ là khóa mà A7s hiển thị cho trang web này.
- Khóa bí mật chỉ nằm trong cấu hình môi trường, không nằm trong bất kỳ tệp nào tác tử đã sửa.
- Sau khi triển khai, mở trang web trong trình duyệt: lượt truy cập sẽ xuất hiện trong bảng điều khiển.

Nếu bạn muốn thực hiện thủ công, hãy làm theo hướng dẫn [Hướng dẫn bắt đầu](/vi/docs).
