---
title: Sự kiện tùy chỉnh
description: Đếm số lượng đăng ký, tải xuống và các hành động khác bằng hàm a7s().
---

Số lượt xem được đếm riêng. Nếu bạn muốn đếm bất kỳ thứ gì khác, hãy cho chúng tôi biết và chúng tôi sẽ thực hiện:

```js
a7s('signup');
a7s('download', { file: 'report-2026.pdf' });
```

Gửi sự kiện khi hành động thành công: sau khi đăng ký đã được chấp nhận, chứ không phải khi nút được nhấn. Các cuộc gọi được thực hiện trước khi script được tải cần tham chiếu đến stub từ [Thẻ `<script>`](/vi/docs/script).

## Tên và đặc điểm

- Một tên có tối đa 64 ký tự; nếu dài hơn, sẽ bị cắt bớt. Sử dụng cùng một tên cho cùng một hành động ở mọi nơi, và giữ nguyên: một sự kiện được đổi tên sẽ bắt đầu một phép đếm mới.
- Các giá trị `pageview` và `revenue` đã được sử dụng. Thanh toán được thực hiện thông qua [Doanh thu](/vi/docs/revenue).
- Một sự kiện có thể chứa tối đa 16 thuộc tính. Giá trị có thể là chuỗi, số hoặc giá trị boolean; chúng được gửi đi dưới dạng văn bản với độ dài tối đa là 256 ký tự, và các giá trị khác sẽ bị bỏ qua.
- Tuyệt đối không nhập thông tin cá nhân vào tên hoặc địa chỉ: không có tên, địa chỉ email, số điện thoại hoặc ID tài khoản. Thiết bị A7s không cần những thông tin này, và [các điều khoản](/vi/terms) Vui lòng không cho phép điều đó xảy ra.

Số lượng sự kiện được đếm theo tên, riêng cho người và AI, và mọi báo cáo đều có thể được lọc theo sự kiện.

## Ví dụ

Một nút trong React:

```tsx
<button onClick={() => window.a7s?.('yearly_selected')}>Yearly</button>
```

Một biểu mẫu chỉ báo cáo thành công sau khi máy chủ đã nhận được.

```js
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const response = await fetch('/api/signup', { method: 'POST', body: new FormData(form) });
  if (response.ok) window.a7s?.('signup', { plan: form.elements.plan.value });
});
```

## Thanh toán

Các sự kiện tùy chỉnh không được tính vào gói dịch vụ của bạn. Trong mỗi tháng (theo giờ UTC), một không gian làm việc có thể ghi lại tối đa mười lần số lượng lượt xem trang theo gói dịch vụ hàng tháng. Nếu vượt quá giới hạn đó, A7s sẽ không ghi nhận thêm các sự kiện tùy chỉnh cho đến khi bắt đầu tháng tiếp theo hoặc gói dịch vụ lớn hơn tăng giới hạn; lượt xem trang và thanh toán vẫn được ghi nhận. Xem [Các gói dịch vụ và giới hạn](/vi/docs/plans-and-limits).
