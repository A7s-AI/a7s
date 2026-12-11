---
title: Tùy chọn quyền riêng tư
description: Kịch bản lưu trữ trong trình duyệt, chế độ không sử dụng cookie, và những thứ mà máy ảnh A7s không lưu trữ.
---

## Giá trị mặc định: một ID người dùng ngẫu nhiên

Theo mặc định, script sẽ lưu trữ một ID ngẫu nhiên trong bộ nhớ cục bộ của trình duyệt, với tên `a7s_vid`, để một người truy cập quay lại vào ngày hôm sau vẫn được tính là cùng một người. ID được tạo trong trình duyệt và không liên quan đến bất kỳ ai. A7s chỉ lưu trữ một bản mã hóa một chiều kết hợp với trang web, do đó, cùng một trình duyệt có thể có các ID khác nhau trên hai trang web.

Đây là lý do khiến khách hàng quay lại, họ có thể đến nhiều lần trong một khoảng thời gian và việc ghi nhận thanh toán chính xác được thực hiện. `a7s('visitor')` trả về ID, giúp máy chủ của bạn có thể xác định người mua khi [báo cáo thanh toán](/vi/docs/revenue).

## Chế độ không sử dụng cookie

Một số trang web cần phải không lưu trữ bất kỳ dữ liệu nào trong trình duyệt. Đối với những trang web này:

1. Thêm `data-cookieless` vào thẻ:

   ```html
   <script defer data-cookieless data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
   ```

2. Bật tính năng "**Không sử dụng cookie**" trong cài đặt của trang web, để các ID được gửi từ một trang web vẫn còn sử dụng thẻ cũ bị bỏ qua.

Sau đó, script không lưu trữ bất kỳ thông tin nào. Một người dùng được nhận dạng thông qua một hàm băm (hash) của một giá trị ngẫu nhiên, giá trị này thay đổi hàng ngày vào lúc 00:00 giờ UTC, cùng với địa chỉ trang web, địa chỉ IP và thông tin trình duyệt. Giá trị hàng ngày cũ sẽ bị loại bỏ, do đó không thể liên kết một người dùng từ một ngày sang ngày khác, và hàm băm không thể được chuyển đổi trở lại thành một địa chỉ.

Những gì bạn từ bỏ: Nếu một khách hàng quay lại vào một ngày khác, sẽ được coi là một khách hàng mới, và thanh toán được thực hiện vào một ngày khác sẽ được ghi nhận cho ngày đó. Khi `a7s('visitor')` trả về `null`, do đó, một máy chủ báo cáo thanh toán sẽ gửi địa chỉ IP và thông tin trình duyệt của người mua, điều này chỉ khớp với ngày đó.

Nếu bạn cũng gửi thông tin sự kiện thông qua [tường lửa trên miền của bạn](/vi/docs/script)"Mỗi lần truy cập đều bao gồm địa chỉ của người dùng, và việc đếm người dùng không sử dụng cookie kết hợp những người dùng có trình duyệt gửi cùng một thông tin định danh người dùng."

## Những điều mà máy ảnh A7s không thể lưu

- Địa chỉ IP. Chúng được sử dụng khi một yêu cầu được xử lý và không được ghi vào cơ sở dữ liệu phân tích.
- Toàn bộ thông tin trình duyệt. Chỉ thông tin về trình duyệt, hệ điều hành và thiết bị được lưu lại.
- Các chuỗi truy vấn, ngoại trừ `utm_source`, `utm_medium` và `utm_campaign`.
- Bất kỳ thứ gì theo sau một người từ một địa điểm sang một địa điểm khác.

## Đồng ý

A7s không hiển thị một hộp thoại yêu cầu sự đồng ý. Việc trang web của bạn có cần yêu cầu sự đồng ý từ người dùng hay không phụ thuộc vào các quy định áp dụng và các công cụ khác mà trang web sử dụng. Trang này và các [chính sách bảo mật](/vi/privacy) Mô tả chính xác những gì A7s lưu trữ, để bạn có thể đưa ra quyết định; với chế độ không sử dụng cookie, script sẽ không lưu trữ bất kỳ dữ liệu nào trong trình duyệt.

## Dữ liệu được lưu trữ ở đâu

Dữ liệu thống kê được lưu trữ trên các máy chủ ở Hoa Kỳ.
