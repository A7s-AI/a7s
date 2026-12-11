---
title: Vercel Web Analytics
description: Một lệnh để chuyển một trang web từ Vercel Web Analytics sang A7s.
---

Phân tích web của Vercel đến từ gói `@vercel/analytics`: một thành phần `<Analytics />` trong bố cục gốc, và `track(name, properties)` cho các sự kiện tùy chỉnh, trên trình duyệt hoặc trên máy chủ.

| Vercel Web Analytics | A7s |
| --- | --- |
| `<Analytics />` từ `@vercel/analytics` | thẻ `<A7s>` trong bố cục gốc |
| `track('Signup', { plan: 'pro' })` trong trình duyệt | `a7s('Signup', { plan: 'pro' })` |
| `track()` từ `@vercel/analytics/server` | Không có chức năng tương đương với máy chủ: gửi sự kiện từ trang mà người dùng thấy sau đó |
| `beforeSend` để ẩn trang | chỉ áp dụng thẻ này cho các trang mà bạn muốn thống kê. |

Speed Insights (`@vercel/speed-insights`) đo lường hiệu suất, trong khi A7s không làm được điều đó; hãy giữ lại nếu bạn đang sử dụng nó.

Vercel Web Analytics không lưu trữ bất kỳ dữ liệu nào trong trình duyệt. A7s mặc định lưu một ID ngẫu nhiên; nếu bạn muốn lưu trữ thuộc tính này, hãy sử dụng [chế độ không sử dụng cookie](/vi/docs/privacy-options).

Nếu trang web chạy trên Vercel, ví dụ Next.js trong [Thu thập dữ liệu từ phía máy chủ](/vi/docs/server-side) báo cáo về các trình duyệt AI không thực hiện JavaScript.

## Câu hỏi

```text
Chìa khóa trang web của tôi trên A7s là SITE_KEY. Di chuyển phân tích của dự án này từ Vercel Web Analytics sang A7s trong hai bước. Thực hiện bước 1 ngay bây giờ, sau đó dừng lại.

Bước 1, đặt cạnh nhau:
- Thêm hai dòng này, theo thứ tự, bên trong <head> của bố cục gốc, một lần, bên cạnh <Analytics />:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Kịch bản tự động đếm số lượt xem trang, bao gồm cả thay đổi đường dẫn. Không cần thêm bất kỳ hàm nào để đếm lượt xem trang.
- Đối với mỗi lần gọi window.a7s?.(name, properties) từ `@vercel/analytics` trên phía trình duyệt (bao gồm tên và các thuộc tính), hãy thêm một lần gọi tương tự với các thuộc tính giống nhau. Giữ nguyên các lần gọi này.
- Đối với các lệnh `track()` từ `@vercel/analytics/server`, hãy tìm trang mà người dùng thấy sau hành động đó và đề xuất một lệnh `a7s()` trên trang đó. Không thêm các lệnh gọi từ máy chủ.
- Vui lòng không gửi địa chỉ email, tên hoặc ID người dùng cho A7s.
- Vui lòng không can thiệp vào `@vercel/speed-insights`.
- Cuối cùng, liệt kê tất cả các sự kiện mà bạn đã lập bản đồ và tất cả các sự kiện mà bạn không thể lập bản đồ.

Bước 2, chỉ khi tôi yêu cầu: loại bỏ <Analytics />, mọi lệnh gọi `track()`, và gói `@vercel/analytics`.
```
