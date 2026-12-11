---
title: Microsoft Clarity
description: Một công cụ cài đặt A7s, đồng thời hoặc thay thế cho Microsoft Clarity, với tính năng hiển thị độ cuộn được kích hoạt.
---

Microsoft Clarity ghi lại các phiên DOM và bản đồ nhiệt thông qua `clarity.ms/tag/…` và các sự kiện tùy chỉnh thông qua `window.clarity("event", name)`. A7s thay thế trình ghi nặng để theo dõi lưu lượng truy cập hàng ngày, phân tích AI và doanh thu (hoặc hoạt động song song với nó).

| Microsoft Clarity | A7s |
| --- | --- |
| Nhãn "Clarity inline" (`clarity.ms`) | Nhãn `<A7s>` |
| Bản đồ nhiệt hiển thị sự cuộn (ghi lại DOM) | `data-scroll-depth` (trọng lượng nhẹ + thời gian) |
| `clarity('event', 'signup')` | `a7s('signup')` |
| `clarity('identify', ...)` | Vui lòng không gửi thông tin nhận dạng cá nhân. |

Cần không gian lưu trữ trong trình duyệt là 0? Hãy xem [tùy chọn bảo mật](/vi/docs/privacy-options). Xem thêm so sánh chi tiết [A7s so với Microsoft Clarity](/vi/vs/microsoft-clarity).

## Câu hỏi

```text
Chìa khóa trang web của tôi trên A7s là SITE_KEY. Di chuyển phân tích cho dự án này từ Microsoft Clarity sang A7s trong hai bước. Thực hiện bước 1 ngay bây giờ, sau đó dừng lại.

Bước 1, đặt cạnh nhau:
- Thêm hai dòng này, theo đúng thứ tự, bên trong <head> trên mỗi trang, một lần, bên cạnh đoạn mã Microsoft Clarity:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-scroll-depth src="https://a7s.ai/js/a7s.js"></script>
  Kịch bản tự động đếm số lượt xem trang, bao gồm cả thay đổi đường dẫn. Không cần thêm bất kỳ hàm nào để đếm lượt xem trang.
- Đối với mỗi lần gọi `window.clarity?.('event', name)`, thêm window.a7s?.(name).
- KHÔNG sao chép lệnh clarity('identify', ...) hoặc gửi địa chỉ email hay tên người dùng đến A7s.
- Vui lòng không gửi địa chỉ email, tên hoặc bất kỳ thông tin cá nhân nào khác cho A7s.
- Cuối cùng, liệt kê tất cả các sự kiện mà bạn đã lập bản đồ và tất cả các sự kiện mà bạn không thể lập bản đồ.

Bước 2, chỉ khi tôi yêu cầu: loại bỏ đoạn mã `clarity.ms`, các import `@microsoft/clarity`, mọi lệnh gọi `clarity()`, và các biến môi trường liên quan đến ID dự án Clarity.
```
