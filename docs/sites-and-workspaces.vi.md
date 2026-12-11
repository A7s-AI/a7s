---
title: Trang web và không gian làm việc
description: Các trang web (tên miền), không gian làm việc, phạm vi thành viên/doanh thu, liên kết chia sẻ và các công cụ trên bảng điều khiển hoạt động như thế nào.
---

## Không gian làm việc

Một không gian làm việc chứa các trang web và những người làm việc trên đó. Tài khoản của bạn đi kèm với một không gian làm việc miễn phí (mỗi tài khoản có thể sở hữu một không gian làm việc miễn phí; nâng cấp cho phép bạn tạo tối đa mười không gian làm việc thuộc sở hữu của mình), và bạn có thể là thành viên của bất kỳ số lượng không gian làm việc khác. Kế hoạch, giới hạn, tích hợp, khóa API và thanh toán thuộc về không gian làm việc, chứ không phải một cá nhân.

Mời người khác tham gia bằng email từ cài đặt thành viên của không gian làm việc. Một lời mời sẽ chờ đợi cho đến khi được chấp nhận hoặc từ chối.

| Vai trò | Nó có thể làm gì |
| --- | --- |
| Chủ sở | Tất cả, bao gồm cả việc quản lý chủ sở hữu và xóa không gian làm việc. |
| Quản trị | Truy cập đầy đủ tất cả các trang web, doanh thu, tích hợp, khóa API, thành viên, lời mời và thanh toán. |
| Thành viên | Xem phân tích, chỉnh sửa cài đặt trang web, luồng và chia sẻ liên kết trên các **trang được giao nhiệm vụ**; không thể tạo/xóa trang, mời thành viên, quản lý thanh toán hoặc thay đổi tích hợp không gian làm việc. |
| Người xem | Chỉ có quyền truy cập đọc dữ liệu phân tích cho các **trang được chỉ định**; không thể thay đổi cài đặt hoặc mời thành viên. |

Một lời mời có thể cấp quyền cho vai trò Admin, Thành viên hoặc Người xem. Quyền sở hữu được chuyển giao, chứ không phải mời.

### Khả năng hiển thị phạm vi và doanh thu cho từng thành viên

Khi mời hoặc chỉnh sửa **Thành viên** hoặc **Người xem**, chủ sở hữu và quản trị viên lựa chọn:

- **Phạm vi dự án:** hoặc **Tất cả các địa điểm** (bao gồm cả các địa điểm trong tương lai), hoặc một danh sách cụ thể các địa điểm đã được chỉ định.
- **Hiển thị doanh thu:** tắt theo mặc định cho người dùng không phải quản trị viên. Khi tắt, các chỉ số doanh thu, cột phân bổ, bảng thanh toán, xuất file, liên kết chia sẻ do thành viên tạo và phản hồi doanh thu MCP sẽ tự động ẩn thông tin doanh thu.

## Các trang

Một trang web đại diện cho một tên miền chính, với các cài đặt sau:

- **Ví dụ:** `example.com`. Việc truy cập các subdomain như `blog.example.com` được tính là cùng một trang web. Một `www.` được loại bỏ, và mỗi domain có thể được thêm một lần trong mỗi không gian làm việc.
- **Tên miền thay thế.** Các tên miền bổ sung tùy chọn, được phân tách bằng dấu phẩy (ví dụ: `old.example.com` hoặc tên miền khu vực), mà lưu lượng truy cập được chuyển đến cùng một trang web và sử dụng cùng một khóa trang web. Google Search Console, Cloudflare và GA4 cũng nhận diện các tên miền thay thế đã được cấu hình.
- **Tên**, được hiển thị trên bảng điều khiển.
- **Khu vực thời gian.** Các ngày trong báo cáo bắt đầu từ nửa đêm đến nửa đêm trong khu vực này. Sau đó, mọi thứ sẽ thay đổi; các ngày đã được tính vẫn giữ nguyên ngày tháng.
- **Không sử dụng cookie.** Xem [Các tùy chọn bảo mật](/vi/docs/privacy-options).
- **Bảng điều khiển công khai.** Khi được kích hoạt, người dùng có thể xem bảng điều khiển của trang web mà không cần đăng nhập (với các tùy chọn riêng biệt cho các bảng điều khiển về Doanh thu, Search Console và Cloudflare).

**Chia sẻ liên kết** cho phép các bên liên quan truy cập vào bảng điều khiển của một trang web mà không cần đăng nhập — **3** trên gói Free, **20** không có thương hiệu trên gói Indie, và **100** không có thương hiệu trên gói Pro. Các liên kết hỗ trợ bảo mật bằng mật khẩu tùy chọn (sử dụng `#auth=` một đoạn mã để bảo vệ thông tin, tránh ghi vào nhật ký máy chủ), ẩn doanh thu, và các `?embed=true` iframe không có giao diện.

Mỗi trang web có hai khóa:

- Khóa **site** (`s_…`) được đặt trong thẻ `<script>`. Khóa này là công khai.
- **Khóa bí mật** (`a7s_sk_…`) được sử dụng cho [thu thập dữ liệu trên máy chủ](/vi/docs/server-side). Nó chỉ hiển thị một lần. Bạn có thể thay đổi nó trong cài đặt trang web, và khóa cũ sẽ ngừng hoạt động ngay lập tức.

Để thử nghiệm kịch bản trên máy tính của bạn, hãy thêm một trang web có tên miền `localhost` và bao gồm `data-debug` trong thẻ `<script>`.

Xóa một trang web sẽ xóa tất cả các thống kê, đường dẫn và liên kết chia sẻ của trang đó. Việc này không thể hoàn tác.

## Luồng công việc và các đường dẫn trên bảng điều khiển

Mỗi bảng điều khiển trang web hiển thị trên một trang duy nhất và bao gồm:

- **Quy trình chuyển đổi:** xác định các "dòng chảy" trang web nhiều bước hoặc các sự kiện tùy chỉnh.**1** cho mỗi trang trên Free **không giới hạn** (cho cả phiên bản Indie và Pro), với tỷ lệ giảm số lượng người dùng giữa các bước.
- **Biểu đồ tương tác:** nhấp và kéo trên biểu đồ chuỗi thời gian chính để phóng to trực tiếp vào khoảng thời gian tùy chỉnh, hoặc so sánh với khoảng thời gian trước đó, **cùng ngày trong tuần** (`compare=dow`), hoặc so sánh giữa các năm.
- **Tự động cập nhật và phím tắt:** các bảng điều khiển tự động cập nhật liên tục ở chế độ nền; nhấn `⌘K` (hoặc `Ctrl+K`) để chuyển đổi giữa các trang, khoảng thời gian và các hành động, hoặc nhấn `?` để sử dụng tất cả các phím tắt trên bàn phím.
- **Hỏi AI:** Nhấn vào **Hỏi AI** trên thanh công cụ bảng điều khiển để xuất một bộ công cụ chẩn đoán Markdown gồm 19 phần (có thể bao gồm khóa API chỉ đọc và `curl` hướng dẫn) để dán vào ChatGPT, Claude hoặc Cursor. Xem [Máy chủ MCP](/vi/docs/mcp).

## Giới hạn kế hoạch

Kế hoạch miễn phí bao gồm **5 trang web**, **100.000 lượt xem trang mỗi tháng** và **1 tài khoản**. Kế hoạch Indie cung cấp **15 trang web** và **2 tài khoản**. Kế hoạch Pro bắt đầu với **50 trang web** và **5 tài khoản** (có thể mở rộng lên vô hạn trang và tài khoản với mức giá 10 triệu+). Xem [Các kế hoạch và giới hạn](/vi/docs/plans-and-limits). Việc thêm trang web hoặc mời thêm người vượt quá giới hạn sẽ bị từ chối cho đến khi không gian làm việc được nâng cấp.
