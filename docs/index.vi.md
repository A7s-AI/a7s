---
title: Bắt đầu sử dụng
description: Thêm A7s vào trang web chỉ trong vài phút và xem số lượng người và AI được phân loại riêng.
---

A7s đếm riêng hai nhóm khách truy cập: người mở trang bằng trình duyệt và hệ thống AI đọc nội dung trang. Bạn có thể xem trợ lý AI nào đưa người dùng đến trang web. Nếu gửi cả dữ liệu thanh toán, bạn còn biết mỗi nguồn mang lại bao nhiêu doanh thu.

## 1. Tạo tài khoản

[Đăng ký](/vi/auth/register) bằng tài khoản Google hoặc mã gửi đến email. Gói miễn phí không yêu cầu thẻ thanh toán. Tài khoản có sẵn một không gian làm việc để quản lý các trang web.

## 2. Thêm trang web của bạn

Trong bảng điều khiển, thêm trang web bằng tên miền, chẳng hạn `example.com`. Lượt truy cập các tên miền phụ cũng được tính cho cùng trang web đó. Chọn múi giờ cho báo cáo. Một ngày trong báo cáo bắt đầu lúc nửa đêm theo múi giờ này.

A7s sẽ hiển thị thẻ script cho trang web. Giá trị `data-site` là khóa của trang. Khóa này xuất hiện công khai trong mã trang và chỉ dùng để xác định một sự kiện thuộc về trang web nào.

## 3. Thêm thẻ `<script>`

Đặt thẻ này vào vị trí `<head>` trên mọi trang của trang web:

```html
<script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
```

Thay thế `SITE_KEY` bằng khóa của bạn. Nếu mã của bạn gọi `a7s()` trong khi các trang vẫn đang tải, hãy thêm đoạn mã ngắn từ [thẻ script](/vi/docs/script) trước đó. Một bố cục hoặc mẫu chung thường hiển thị một `<head>` cho tất cả các trang, vì vậy thẻ này chỉ cần được thêm một lần. [Thẻ script](/vi/docs/script) giải thích chức năng của nó, và [ứng dụng một trang](/vi/docs/single-page-apps) cho biết vị trí của nó trong các framework phổ biến.

Bạn cũng có thể ủy thác bước này cho một trình tạo mã: "[Cài đặt với trình tạo mã](/vi/docs/install-with-an-agent) có các tùy chọn cho Claude Code, Codex hoặc Cursor."

## 4. Kiểm tra xem nó có hoạt động không

Triển khai thay đổi, mở trang web trong trình duyệt rồi mở bảng điều khiển của trang đó trên A7s. Lượt truy cập của bạn sẽ xuất hiện.

![Bảng điều khiển trực tiếp của A7s hiển thị số lượng người dùng, trình duyệt AI, nguồn và doanh thu trên một màn hình.](./media/dashboard-overview-en.png)

Kịch bản không gửi bất kỳ dữ liệu nào từ địa chỉ `localhost` và các địa chỉ cục bộ khác, do đó các trang được phục vụ bởi máy chủ phát triển sẽ không được tính. Để thử nghiệm cục bộ, hãy thêm một trang web khác với tên miền `localhost` và đặt `data-debug` vào thẻ trong khi bạn đang phát triển. Sau đó, nó sẽ gửi dữ liệu từ `localhost` và ghi lại mỗi sự kiện trong bảng điều khiển trình duyệt:

```html
<script defer data-debug data-site="LOCALHOST_SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
```

## 5. Xem AI không chạy JavaScript

Script ghi nhận người dùng và các tác tử AI điều khiển trình duyệt. Trình thu thập dữ liệu của AI và trợ lý tải trang để trả lời câu hỏi thường chỉ lấy HTML mà không chạy script. Máy chủ của bạn vẫn nhận được từng yêu cầu đó. Xem [Thu thập dữ liệu phía máy chủ](/vi/docs/server-side) để gửi chúng đến A7s bằng vài dòng mã.

## Tiếp theo

- [Sự kiện tùy chỉnh](/vi/docs/custom-events): ghi nhận lượt đăng ký, lượt tải xuống và những hành động khác bạn muốn đếm.
- [Doanh thu](/vi/docs/revenue): kết nối Stripe, Creem, Waffo hoặc Dodo Payments để lấy lại dữ liệu của 365 ngày trước, hoặc gửi đơn hàng qua API.
- [Tích hợp](/vi/docs/integrations): kết nối Google Search Console (dữ liệu 16 tháng và 4 công cụ phát hiện cơ hội SEO), dữ liệu biên và trình thu thập AI của Cloudflare, lịch sử GA4 và dịch vụ thanh toán. Bạn có thể tự làm hoặc giao cho tác tử AI.
- [MCP và Ask AI](/vi/docs/mcp): dùng Claude, Cursor, Codex hoặc OpenClaw để truy vấn 41 công cụ MCP. Trong đó có 18 công cụ cho lưu lượng, không gian làm việc, phiên, trình thu thập AI, Search Console, Cloudflare, doanh thu và chú thích, cùng 23 công cụ phân tích SEO và tăng trưởng bằng AI. Bạn cũng có thể xuất gói Ask AI gồm 19 phần và đính kèm khóa API chỉ đọc bằng một lần nhấp.
- [Di chuyển từ một công cụ khác](/vi/docs/migrate): nhập dữ liệu lịch sử chỉ với một cú nhấp chuột từ GA4 (OAuth hoặc CSV), Plausible (`.zip` / CSV), Umami (dữ liệu sự kiện hoặc tệp CSV), Fathom, Simple Analytics hoặc Matomo, và chạy theo dõi kép có thể thực thi bằng trình điều khiển.
- [Kế hoạch và giới hạn](/vi/docs/plans-and-limits): những yếu tố nào được tính vào kế hoạch của bạn.
- [Phản hồi và hỗ trợ](/vi/docs/feedback-and-support): báo cáo lỗi, yêu cầu tính năng, hoặc chỉnh sửa tài liệu này trên GitHub.
