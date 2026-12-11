---
title: DataFast
description: Một quy trình chuyển đổi một trang web từ DataFast sang A7s, đồng thời duy trì việc theo dõi các sự kiện mục tiêu và gán doanh thu từ phía máy chủ.
---

DataFast tải `script.js` từ `datafa.st`, theo dõi mục tiêu thông qua các thuộc tính `window.datafast(name, params)` hoặc `data-fast-goal`, và liên kết thanh toán thông qua cookie `datafast_visitor_id`.

| DataFast | A7s |
| --- | --- |
| Nhãn thẻ `<DataFast>` | Nhãn `<A7s>` |
| `window.datafast('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| `data-fast-goal="signup"` | `data-a7s-event="signup"` |
| `datafast_visitor_id` thu thập thông tin | Doanh thu: `a7s('visitor')` + `POST /api/collect` |

Cần không gian lưu trữ trên trình duyệt là 0? Hãy xem [tùy chọn bảo mật](/vi/docs/privacy-options). Xem thêm so sánh chi tiết [A7s so với DataFast](/vi/vs/datafast).

## Câu hỏi

```text
Chìa khóa trang web của A7s của tôi là SITE_KEY. Di chuyển phân tích cho dự án này từ DataFast sang A7s trong hai bước. Thực hiện bước 1 trước, sau đó dừng lại.

Bước 1, đặt cạnh nhau:
- Thêm hai dòng này, theo đúng thứ tự, bên trong <head> trên mỗi trang, một lần, bên cạnh đoạn mã DataFast:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Kịch bản tự động đếm số lượt xem trang, bao gồm cả thay đổi đường dẫn. Không cần thêm bất kỳ hàm nào để đếm lượt xem trang.
- Đối với mỗi lần gọi `window.datafast?.(name, params)`, thêm window.a7s?.(name, params). Giữ nguyên các cuộc gọi `DataFast`.
- Đối với các phần tử HTML có thuộc tính `data-fast-goal="name"`, cũng thêm thuộc tính `data-a7s-event="name"`.
- Khi thông tin thanh toán được gửi, cần bao gồm window.a7s?.('visitor') để trình webhooks thanh toán có thể chuyển thông tin doanh thu (số tiền, đơn vị tiền tệ, mã đơn hàng) đến https://a7s.ai/api/collect bằng cách sử dụng khóa A7S_SECRET_KEY từ môi trường.
- Vui lòng không gửi địa chỉ email, tên hoặc bất kỳ thông tin cá nhân nào khác cho A7s.
- Cuối cùng, liệt kê tất cả các sự kiện mà bạn đã lập bản đồ và tất cả các sự kiện mà bạn không thể lập bản đồ.

Bước 2, chỉ khi tôi yêu cầu: loại bỏ thẻ `<script>DataFast</script>`, mọi lệnh `window.datafast()`, thuộc tính `data-fast-goal-*`, và dữ liệu `datafast_visitor_id`.
```
