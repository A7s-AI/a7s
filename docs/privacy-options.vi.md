---
title: Tùy chọn quyền riêng tư
description: Dữ liệu script lưu trong trình duyệt, chế độ không cookie và những gì A7s không bao giờ lưu.
---

## Giá trị mặc định: một ID người dùng ngẫu nhiên

Theo mặc định, script lưu một ID ngẫu nhiên trong local storage của trình duyệt với tên `a7s_vid`, để nhận ra cùng một khách truy cập khi họ quay lại vào ngày khác. ID được tạo trong trình duyệt và không chứa thông tin về người đó. A7s chỉ lưu giá trị băm một chiều của ID kết hợp với trang web, nên ID của cùng một trình duyệt trên hai trang web không liên quan đến nhau.

ID này giúp đếm chính xác khách quay lại, lượt truy cập qua nhiều ngày và gán doanh thu cho nguồn truy cập đầu tiên. `a7s('visitor')` trả về ID đó để máy chủ xác định người mua khi [gửi dữ liệu thanh toán](/vi/docs/revenue).

## Chế độ không sử dụng cookie

Một số trang web cần phải không lưu trữ bất kỳ dữ liệu nào trong trình duyệt. Đối với những trang web này:

1. Thêm `data-cookieless` vào thẻ:

   ```html
   <script defer data-cookieless data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
   ```

2. Bật tính năng "**Không sử dụng cookie**" trong cài đặt của trang web, để các ID được gửi từ một trang web vẫn còn sử dụng thẻ cũ bị bỏ qua.

Sau đó, script không lưu trữ bất kỳ thông tin nào. Một người dùng được nhận dạng thông qua một hàm băm (hash) của một giá trị ngẫu nhiên, giá trị này thay đổi hàng ngày vào lúc 00:00 giờ UTC, cùng với địa chỉ trang web, địa chỉ IP và thông tin trình duyệt. Giá trị hàng ngày cũ sẽ bị loại bỏ, do đó không thể liên kết một người dùng từ một ngày sang ngày khác, và hàm băm không thể được chuyển đổi trở lại thành một địa chỉ.

Những gì bạn từ bỏ: Nếu một khách hàng quay lại vào một ngày khác, sẽ được coi là một khách hàng mới, và thanh toán được thực hiện vào một ngày khác sẽ được ghi nhận cho ngày đó. Khi `a7s('visitor')` trả về `null`, do đó, một máy chủ báo cáo thanh toán sẽ gửi địa chỉ IP và thông tin trình duyệt của người mua, điều này chỉ khớp với ngày đó.

Nếu gửi sự kiện qua [proxy trên tên miền của bạn](/vi/docs/script), mọi lượt truy cập đều đến với địa chỉ IP của proxy. Vì vậy, chế độ không cookie gộp những khách có trình duyệt gửi cùng một user agent thành một người.

## Những dữ liệu A7s không bao giờ lưu

- Địa chỉ IP. Chúng được sử dụng khi một yêu cầu được xử lý và không được ghi vào cơ sở dữ liệu phân tích.
- Toàn bộ chuỗi user agent. A7s chỉ lưu tên trình duyệt, hệ điều hành và thiết bị được nhận diện từ chuỗi đó.
- Các chuỗi truy vấn, ngoại trừ `utm_source`, `utm_medium` và `utm_campaign`.
- Bất kỳ dữ liệu nào có thể liên kết cùng một người giữa các trang web.

## Đồng ý

A7s không hiển thị banner xin đồng ý. Việc trang web có phải xin sự đồng ý của khách hay không phụ thuộc vào luật áp dụng và các công cụ khác mà trang sử dụng. Trang này và [chính sách quyền riêng tư](/vi/privacy) mô tả dữ liệu A7s lưu để bạn có cơ sở quyết định. Trong chế độ không cookie, script không lưu gì trong trình duyệt.

## Dữ liệu được lưu trữ ở đâu

Dữ liệu thống kê được lưu trữ trên các máy chủ ở Hoa Kỳ.
