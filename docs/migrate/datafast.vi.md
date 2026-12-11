---
title: DataFast
description: Một quy trình chuyển đổi một trang web từ DataFast sang A7s, đồng thời duy trì việc theo dõi các sự kiện mục tiêu và gán doanh thu từ phía máy chủ.
---

DataFast tải `script.js` từ `datafa.st`, theo dõi mục tiêu thông qua các thuộc tính `window.datafast(name, params)` hoặc `data-fast-goal`, và liên kết thanh toán thông qua cookie `datafast_visitor_id`.

| DataFast | A7s |
| --- | --- |
| thẻ script DataFast | thẻ script A7s |
| `window.datafast('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| `data-fast-goal="signup"` | `data-a7s-event="signup"` |
| metadata thanh toán `datafast_visitor_id` | doanh thu qua `a7s('visitor')` + `POST /api/collect` |

Cần không gian lưu trữ trên trình duyệt là 0? Hãy xem [tùy chọn bảo mật](/vi/docs/privacy-options). Xem thêm so sánh chi tiết [A7s so với DataFast](/vi/vs/datafast).

## Prompt

```text
Chìa khóa trang web của A7s của tôi là SITE_KEY. Di chuyển phân tích cho dự án này từ DataFast sang A7s trong hai bước. Thực hiện bước 1 trước, sau đó dừng lại.

Bước 1, chạy song song:
- Thêm hai dòng này, theo đúng thứ tự, bên trong <head> trên mỗi trang, một lần, bên cạnh đoạn mã DataFast:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Script tự đếm lượt xem trang, bao gồm cả thay đổi tuyến đường. Không thêm lệnh gọi ghi nhận lượt xem trang.
- Đối với mỗi lần gọi `window.datafast?.(name, params)`, thêm window.a7s?.(name, params). Giữ nguyên các cuộc gọi `DataFast`.
- Đối với các phần tử HTML có thuộc tính `data-fast-goal="name"`, cũng thêm thuộc tính `data-a7s-event="name"`.
- Tại nơi metadata thanh toán đính kèm datafast_visitor_id, hãy truyền thêm window.a7s?.('visitor') để webhook thanh toán gửi doanh thu (amount, currency, orderId) tới https://a7s.ai/api/collect bằng A7S_SECRET_KEY từ biến môi trường.
- Không gửi địa chỉ email, tên hoặc dữ liệu cá nhân khác tới A7s.
- Cuối cùng, liệt kê từng sự kiện đã ánh xạ và từng sự kiện không thể ánh xạ.

Bước 2, chỉ khi tôi yêu cầu: xóa thẻ script DataFast, mọi lệnh gọi window.datafast(), các thuộc tính data-fast-goal-* và metadata datafast_visitor_id.
```
