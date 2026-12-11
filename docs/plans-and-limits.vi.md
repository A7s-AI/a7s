---
title: Gói dịch vụ và giới hạn
description: Nội dung từng gói, cách tính hạn mức sử dụng và điều gì xảy ra khi không gian làm việc vượt hạn mức.
---

Bắt đầu miễn phí với phân tích web và AI cốt lõi; nâng cấp lên **Indie** để phân bổ doanh thu thanh toán theo nguồn, dùng đầy đủ Search Console và có hạn mức cao hơn; hoặc chọn **Pro** cho lưu lượng lớn, lưu giữ sự kiện thô vô thời hạn và lưu trữ tại edge qua Cloudflare.

| Gói | Theo tháng | Theo năm | Lượt xem trang của người thật mỗi tháng | Trang web | Thành viên | Thời gian lưu sự kiện thô |
| --- | --- | --- | --- | --- | --- | --- |
| Free | $0 | $0 | 100,000 | 5 | 1 | 30 ngày |
| Indie | $9 | $90 | 500,000 | 15 | 2 | 365 ngày |
| Pro · 2M | $19 | $190 | 2,000,000 | 50 | 5 | Không giới hạn |
| Pro · 5M | $29 | $290 | 5,000,000 | 100 | 10 | Không giới hạn |
| Pro · 10M | $49 | $490 | 10,000,000 | Không giới hạn | Không giới hạn | Không giới hạn |
| Pro · 20M | $79 | $790 | 20,000,000 | Không giới hạn | Không giới hạn | Không giới hạn |
| Pro · 50M | $129 | $1,290 | 50,000,000 | Không giới hạn | Không giới hạn | Không giới hạn |
| Pro · 100M | $199 | $1,990 | 100,000,000 | Không giới hạn | Không giới hạn | Không giới hạn |

Giá một năm bằng mười tháng. Giá tính bằng đô la Mỹ. Các gói trả phí là gói đăng ký, thanh toán trước và tự động gia hạn cho đến khi bạn hủy. Bạn có thể hủy bất cứ lúc nào trong cài đặt thanh toán của không gian làm việc.

## Tính năng và giới hạn API theo cấp bậc

| Tính năng | Free | Indie | Pro |
| --- | --- | --- | --- |
| Số lượng truy vấn API MCP và HTTP / tháng | 100 | 1,000 | 10.000 – 500.000 (theo cấp bậc) |
| Khóa API đang hoạt động | 1 | 5 | Không giới hạn |
| Liên kết chia sẻ chỉ đọc | 3 (với huy hiệu nhỏ) | 20 (biểu tượng đã gỡ bỏ) | 100 (biểu tượng đã loại bỏ) |
| Phễu chuyển đổi trên mỗi trang web | 1 | Không giới hạn | Không giới hạn |
| Google Search Console | 30 ngày, 5.000 hàng/ngày, 5 mục radar hàng đầu | Nhập đầy đủ dữ liệu lịch sử 16 tháng, 25.000 hàng/ngày, cả 4 radar không giới hạn | Nhập đầy đủ dữ liệu lịch sử 16 tháng, 25.000 hàng/ngày, cả 4 radar không giới hạn |
| Bộ kết nối doanh thu thanh toán (Stripe, Creem, Waffo, Dodo Payments) | — | Bao gồm | Bao gồm |
| Lưu trữ vĩnh viễn hàng 6 giờ của Cloudflare và kiểm tra SEO 4xx/5xx | — | — | Bao gồm |
| Điểm SEO & AI Growth Intelligence hàng tháng | 100 điểm dùng thử (khi kết nối GSC) | 1.800 / tháng | 4.000 – 40.000 / tháng (tăng theo cấp gói) |

## Những gì được tính vào hạn mức

Chỉ lượt xem trang của người thật được tính vào hạn mức lưu lượng của gói: các lượt xem trang được A7s phân loại là người thật, cộng trên tất cả trang web trong không gian làm việc theo tháng dương lịch UTC.

Các lượt truy cập từ trình thu thập dữ liệu AI, trợ lý, tác tử và các bot khác sẽ xuất hiện trong báo cáo của bạn và không bị tính phí. Tương tự, các sự kiện tùy chỉnh cũng không bị tính phí. Để đảm bảo tính công bằng của dịch vụ, mỗi loại có giới hạn hàng tháng riêng bằng mười lần hạn mức lượt xem trang của gói: một không gian làm việc trong gói miễn phí có thể ghi lại tối đa 1.000.000 lượt truy cập của AI và bot trong một tháng (theo giờ UTC), và riêng các sự kiện tùy chỉnh cũng có thể lên đến 1.000.000. Khi một không gian làm việc đạt đến một trong các giới hạn này, A7s sẽ ngừng ghi lại loại sự kiện đó cho đến khi bắt đầu tháng tiếp theo hoặc gói thuê cao hơn sẽ tăng giới hạn. Số lượt truy cập của người dùng và thanh toán vẫn được ghi lại, và chủ sở hữu và quản trị viên của không gian làm việc sẽ nhận được một email.

Các lệnh gọi công cụ MCP (ngoài `list_sites`) và các truy vấn API của HTTP Stats đều sử dụng giới hạn truy vấn API hàng tháng của không gian làm việc (tháng theo lịch UTC). Việc đọc bảng điều khiển web, bảng điều khiển công cộng, liên kết chia sẻ và tóm tắt Markdown của Ask AI không được tính.

## Vượt hạn mức

Khi không gian làm việc dùng 80% hạn mức lượt xem trang trong tháng, chủ sở hữu và quản trị viên nhận được email. Khi vượt hạn mức, việc thu thập vẫn tiếp tục, không phát sinh phí và họ nhận thêm email. Nếu không nâng cấp trong bảy ngày kể từ lúc vượt hạn mức, A7s ngừng thu thập sự kiện mới cho các trang web cho đến khi nâng cấp hoặc bắt đầu tháng sau, đồng thời thông báo cho họ. Nếu lượt xem trang trong tháng cũng đã vượt hạn mức của gói cao hơn vừa chọn, gói đó có thêm thời gian gia hạn bảy ngày riêng. Số liệu đã thu thập vẫn đọc được.

Số trang web, thành viên, liên kết chia sẻ, khóa API và phễu chuyển đổi có giới hạn cố định: yêu cầu tạo thêm vượt hạn mức sẽ bị từ chối cho đến khi bạn giải phóng một chỗ hoặc nâng cấp. Mỗi tài khoản được sở hữu một không gian làm việc Free; nâng cấp cho phép sở hữu thêm, tối đa mười không gian làm việc.

## Dữ liệu được lưu giữ

Dữ liệu thô cho phép bạn lọc và kết hợp báo cáo theo ý muốn. Trên gói miễn phí, dữ liệu này được lưu trong 30 ngày, trên gói Indie là 365 ngày (1 năm), và trên gói Pro là vô hạn. Tổng số liệu hàng ngày được lưu lại vĩnh viễn trên tất cả các gói, vì vậy các khoảng thời gian trước vẫn hiển thị số lượng người truy cập, lượt xem trang, nguồn và trang mỗi ngày. Nếu một không gian làm việc chuyển sang gói thấp hơn, dữ liệu thô cũ hơn thời gian lưu trữ của gói mới sẽ bị xóa.

## Chính sách thử nghiệm và hoàn tiền

Không có gói dùng thử riêng: gói miễn phí không có thời hạn và không yêu cầu thẻ. Thanh toán đầu tiên cho không gian làm việc sẽ được hoàn trả đầy đủ nếu bạn yêu cầu trong vòng 14 ngày; vui lòng liên hệ với [support@a7s.ai](mailto:support@a7s.ai).
