---
title: Sự kiện tùy chỉnh
description: Đếm số lượng đăng ký, tải xuống và các hành động khác bằng hàm a7s().
---

Lượt xem trang được đếm tự động. Đối với hành động khác cần theo dõi, hãy đặt tên sự kiện và gửi sự kiện đó bằng mã sau.

```js
a7s('signup');
a7s('download', { file: 'report-2026.pdf' });
```

Gửi sự kiện khi hành động đã thành công, chẳng hạn sau khi máy chủ chấp nhận đăng ký. Nếu gọi hàm trước khi script tải xong, hãy thêm đoạn mã đệm trong [Thẻ script](/vi/docs/script).

## Tên và thuộc tính

- Một tên có tối đa 64 ký tự; nếu dài hơn, sẽ bị cắt bớt. Sử dụng cùng một tên cho cùng một hành động ở mọi nơi, và giữ nguyên: một sự kiện được đổi tên sẽ bắt đầu một phép đếm mới.
- `pageview` và `revenue` là các tên dành riêng. Để ghi nhận thanh toán, xem [Doanh thu](/vi/docs/revenue).
- Một sự kiện có thể chứa tối đa 16 thuộc tính. Giá trị có thể là chuỗi, số hoặc giá trị boolean; chúng được gửi đi dưới dạng văn bản với độ dài tối đa là 256 ký tự, và các giá trị khác sẽ bị bỏ qua.
- Không đưa dữ liệu cá nhân vào tên hoặc thuộc tính của sự kiện, bao gồm họ tên, địa chỉ email, số điện thoại và ID tài khoản. A7s không cần các dữ liệu này và [điều khoản](/vi/terms) không cho phép gửi chúng.

Số lượng sự kiện được đếm theo tên, riêng cho người và AI, và mọi báo cáo đều có thể được lọc theo sự kiện.

## Ví dụ

Một nút trong React:

```tsx
<button onClick={() => window.a7s?.('yearly_selected')}>Yearly</button>
```

Biểu mẫu chỉ gửi sự kiện thành công sau khi máy chủ chấp nhận dữ liệu.

```js
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const response = await fetch('/api/signup', { method: 'POST', body: new FormData(form) });
  if (response.ok) window.a7s?.('signup', { plan: form.elements.plan.value });
});
```

## Thanh toán

Sự kiện tùy chỉnh không tính vào hạn mức lượt xem trang của gói. Trong mỗi tháng dương lịch theo UTC, một không gian làm việc được ghi nhận số sự kiện tùy chỉnh tối đa bằng mười lần hạn mức lượt xem trang hằng tháng. Khi vượt mức này, A7s ngừng lưu sự kiện tùy chỉnh mới cho đến tháng tiếp theo hoặc khi nâng cấp gói để tăng hạn mức. Lượt xem trang và thanh toán vẫn được ghi nhận. Xem [Gói dịch vụ và giới hạn](/vi/docs/plans-and-limits).
