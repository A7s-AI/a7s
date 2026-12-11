---
title: Gói dịch vụ và giới hạn
description: Mỗi kế hoạch bao gồm những gì, những yếu tố nào được tính vào, và điều gì xảy ra khi không gian làm việc vượt quá giới hạn.
---

Bắt đầu sử dụng miễn phí với phân tích web và AI cơ bản, nâng cấp lên gói **Indie** để theo dõi doanh thu, sử dụng đầy đủ Search Console và có giới hạn cao hơn, hoặc sử dụng gói **Pro** để xử lý lưu lượng lớn, lưu trữ không giới hạn và sử dụng dịch vụ lưu trữ của Cloudflare.

| Kế hoạch | Mỗi tháng | Mỗi năm | Số lượt xem trang của người dùng trong một tháng | Các trang | Số ghế | Các sự kiện ban đầu được lưu giữ. |
| --- | --- | --- | --- | --- | --- | --- |
| Miễn phí | $0 | $0 | 100,000 | 5 | 1 | 30 ngày |
| Độc lập | $9 | $90 | 500,000 | 15 | 2 | 365 ngày |
| Chuyên nghiệp · 2 triệu | $19 | $190 | 2,000,000 | 50 | 5 | Không giới hạn |
| Chuyên nghiệp · 5 triệu | $29 | $290 | 5,000,000 | 100 | 10 | Không giới hạn |
| Chuyên nghiệp · 10 triệu | $49 | $490 | 10,000,000 | Không giới hạn | Không giới hạn | Không giới hạn |
| Pro · 20 triệu | $79 | $790 | 20,000,000 | Không giới hạn | Không giới hạn | Không giới hạn |
| Chuyên nghiệp – 50 triệu | $129 | $1,290 | 50,000,000 | Không giới hạn | Không giới hạn | Không giới hạn |
| Chuyên nghiệp – 100 triệu | $199 | $1,990 | 100,000,000 | Không giới hạn | Không giới hạn | Không giới hạn |

Một năm dịch vụ có giá 10 tháng. Giá được tính bằng đô la Mỹ. Các gói trả trước là các gói đăng ký, thanh toán trước; chúng sẽ tự động gia hạn cho đến khi bạn hủy, và bạn có thể hủy bất kỳ lúc nào trong cài đặt thanh toán của nền tảng.

## Tính năng và giới hạn API theo cấp bậc

| Khả năng | Miễn phí | Độc lập | Chuyên nghiệp |
| --- | --- | --- | --- |
| Số lượng truy vấn API MCP và HTTP / tháng | 100 | 1,000 | 10.000 – 500.000 (theo cấp bậc) |
| Khóa API đang hoạt động | 1 | 5 | Không giới hạn |
| Liên kết chia sẻ chỉ đọc | 3 (với huy hiệu nhỏ) | 20 (biểu tượng đã gỡ bỏ) | 100 (biểu tượng đã loại bỏ) |
| Số lượng đường dẫn chuyển đổi trên mỗi trang | 1 | Không giới hạn | Không giới hạn |
| Google Search Console | 30 ngày, 5.000 hàng/ngày, 5 mục radar hàng đầu | Hoàn toàn bù đắp trong 16 tháng, 25.000 hàng/ngày, tất cả 4 radar không giới hạn. | Hoàn toàn bù đắp trong 16 tháng, 25.000 hàng/ngày, tất cả 4 radar không giới hạn. |
| Các nhà cung cấp dịch vụ thanh toán (Stripe, Creem, Waffo, Dodo Payments) | — | Bao gồm | Bao gồm |
| Lưu trữ vĩnh viễn hàng 6 giờ của Cloudflare và kiểm tra SEO 4xx/5xx | — | — | Bao gồm |
| Ưu đãi hàng tháng cho SEO và phân tích dữ liệu thông minh dựa trên AI | 100 lượt dùng thử (khi kết nối với GSC) | 1.800 sản phẩm/tháng | 4.000 – 40.000 / mỗi lô (theo cấp bậc) |

## Điều gì quan trọng

Chỉ số lượt xem trang do người dùng tạo ra mới được tính vào mục tiêu lưu lượng truy cập của một kế hoạch: đó là tổng số lượt xem trang mà A7s xác định là do người dùng thực hiện, được tính trong một tháng dương lịch theo giờ UTC trên tất cả các trang web của không gian làm việc.

Các lượt truy cập từ trình duyệt AI, trợ lý, đại lý và các bot khác sẽ xuất hiện trong báo cáo của bạn và không bị tính phí. Tương tự, các sự kiện tùy chỉnh cũng không bị tính phí. Để đảm bảo tính công bằng của dịch vụ, mỗi gói có giới hạn hàng tháng là mười lần số lượt truy cập trang so với gói thuê: một không gian làm việc trong gói miễn phí có thể ghi lại tối đa 1.000.000 lượt truy cập của AI và bot trong một tháng (theo giờ UTC), và riêng các sự kiện tùy chỉnh cũng có thể lên đến 1.000.000. Khi một không gian làm việc đạt đến một trong các giới hạn này, A7s sẽ ngừng ghi lại loại sự kiện đó cho đến khi bắt đầu tháng tiếp theo hoặc gói thuê cao hơn sẽ tăng giới hạn. Số lượt truy cập của người dùng và thanh toán vẫn được ghi lại, và chủ sở hữu và quản trị viên của không gian làm việc sẽ nhận được một email.

Các lệnh gọi công cụ MCP (ngoài `list_sites`) và các truy vấn API của HTTP Stats đều sử dụng giới hạn truy vấn API hàng tháng của không gian làm việc (tháng theo lịch UTC). Việc đọc bảng điều khiển web, bảng điều khiển công cộng, liên kết chia sẻ và tóm tắt Markdown của Ask AI không được tính.

## Xem lại

Khi một không gian làm việc đã sử dụng 80% số lượt truy cập trang trong tháng, chủ sở hữu và quản trị viên sẽ nhận được một email. Việc này không làm gián đoạn bất kỳ hoạt động nào và không tốn thêm chi phí; họ sẽ nhận được một email khác. Nếu không gian làm việc không nâng cấp trong vòng bảy ngày, A7s sẽ ngừng thu thập các sự kiện mới cho các trang của mình cho đến khi nâng cấp hoặc bắt đầu tháng mới, và họ sẽ được thông báo. Một kế hoạch lớn hơn, khi số lượt truy cập trang đã vượt quá số lượng trong tháng, sẽ có bảy ngày riêng. Các số liệu đã thu thập vẫn hiển thị được.

Số lượng trang, chỗ ngồi, liên kết chia sẻ, khóa API và các kênh phân phối đều có giới hạn cố định: việc tạo thêm bất kỳ thứ gì vượt quá giới hạn này sẽ bị từ chối cho đến khi bạn giải phóng một hoặc nâng cấp. Mỗi tài khoản người dùng có thể sở hữu một không gian làm việc miễn phí; việc nâng cấp sẽ mở khóa thêm các không gian làm việc (tối đa mười không gian làm việc được sở hữu).

## Dữ liệu được lưu giữ

Dữ liệu thô cho phép bạn lọc và kết hợp báo cáo theo ý muốn. Trên gói miễn phí, dữ liệu này được lưu trong 30 ngày, trên gói Indie là 365 ngày (1 năm), và trên gói Pro là vô hạn. Tổng số liệu hàng ngày được lưu lại vĩnh viễn trên tất cả các gói, vì vậy các khoảng thời gian trước vẫn hiển thị số lượng người truy cập, lượt xem trang, nguồn và trang mỗi ngày. Nếu một không gian làm việc chuyển sang gói thấp hơn, dữ liệu thô cũ hơn thời gian lưu trữ của gói mới sẽ bị xóa.

## Chính sách thử nghiệm và hoàn tiền

Không có gói dùng thử riêng: gói miễn phí không có thời hạn và không yêu cầu thẻ. Thanh toán đầu tiên cho không gian làm việc sẽ được hoàn trả đầy đủ nếu bạn yêu cầu trong vòng 14 ngày; vui lòng liên hệ với [support@a7s.ai](mailto:support@a7s.ai).
