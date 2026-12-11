---
title: Cài đặt A7s bằng tác tử AI
description: Một gợi ý dành cho Claude Code, Codex hoặc Cursor, giúp bạn thêm A7s vào dự án của mình.
---

Một trình tạo mã có thể thêm các đoạn mã A7s nhanh hơn so với việc bạn tìm kiếm tệp bố cục phù hợp. Sao chép đoạn mã sau vào Claude Code, Codex, Cursor hoặc bất kỳ trình tạo mã nào khác hoạt động trong kho lưu trữ của bạn. Đầu tiên, thay thế `SITE_KEY` trên dòng đầu tiên bằng khóa trang web của bạn; A7s sẽ hiển thị khi bạn thêm trang web.

```text
Chìa khóa trang web của A7s của tôi là SITE_KEY. Thêm phân tích web cho A7s vào dự án này.

1. Tìm vị trí mà <head> của mỗi trang được hiển thị (ví dụ: `app/layout.tsx` trong Next.js, `index.html` trong ứng dụng Vite, mẫu cơ bản của trang được render trên server). Sau đó, thêm hai dòng sau bên trong <head>, một lần duy nhất, theo thứ tự sau:
   <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
   <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
   Kịch bản tự động đếm số lượt xem trang, bao gồm cả thay đổi đường dẫn trong các ứng dụng một trang. Không thêm bất kỳ mã đếm lượt xem trang nào khác.
2. Nếu dự án có chức năng thanh toán tự động kết thúc hoặc trang "cảm ơn", hãy báo cáo mỗi giao dịch một lần ở đó:
   window.a7s('revenue', { amount: 19.99, currency: 'EUR', orderId: 'ORDER_ID' })
   cùng với số tiền thực (tính bằng đơn vị tiền tệ, không phải đơn vị phân hào), mã tiền tệ theo tiêu chuẩn ISO và số đơn hàng.
3. Nếu thanh toán được xác nhận trên máy chủ (một kết nối webhook thanh toán), hãy lấy ID của người dùng window.a7s('visitor', (id) => ...) khi quá trình thanh toán bắt đầu, truyền nó vào quá trình thanh toán (ví dụ, trong metadata của thanh toán), và yêu cầu webhook báo cáo mỗi thanh toán, gia hạn và hoàn tiền theo mô tả trong https://a7s.ai/vi/docs/revenue, với cùng một ID đơn hàng.
4. Nếu trang web có máy chủ riêng hoặc mã trung gian (ví dụ: middleware hoặc proxy của Next.js, Express, Hono, Cloudflare Worker), hãy báo cáo các yêu cầu từ các ứng dụng tự động theo hướng dẫn trong https://a7s.ai/vi/docs/server-side.
5. Đọc khóa bí mật từ biến môi trường A7S_SECRET_KEY. Không bao giờ đặt nó vào mã của ứng dụng hoặc trong kho lưu trữ; tôi sẽ tự thiết lập biến này.
6. Vui lòng không gửi tên, địa chỉ email hoặc ID người dùng cho A7s, và không loại bỏ các công cụ phân tích khác.
7. Sau khi hoàn thành, hãy liệt kê các tệp bạn đã sửa đổi và cho tôi biết cách kiểm tra để đảm bảo rằng chúng hoạt động.
```

## Kiểm tra kết quả

- Đoạn chữ và nhãn nằm ở `<head>` Đối với mỗi trang, chỉ đếm một lần. Trang nào tải thẻ hai lần thì sẽ đếm mỗi lượt xem hai lần.
- Khóa trong thẻ là khóa mà A7s hiển thị cho trang web này.
- Khóa bí mật chỉ nằm trong cài đặt môi trường của bạn, chứ không nằm trong bất kỳ tệp nào mà trình quản lý đã thay đổi.
- Sau khi bạn triển khai, hãy mở trang web bằng trình duyệt: trang web sẽ hiển thị trên bảng điều khiển.

Nếu bạn muốn thực hiện thủ công, hãy làm theo hướng dẫn [Hướng dẫn bắt đầu](/vi/docs).
