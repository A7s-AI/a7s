---
title: Simple Analytics
description: Một quy trình chuyển đổi một trang web từ Simple Analytics sang A7s, bao gồm cả việc thiết lập `sa_event` và các sự kiện tự động.
---

## 1. Nhập dữ liệu CSV lịch sử từ Simple Analytics

Xuất các tệp CSV hàng ngày từ Simple Analytics và tải chúng trực tiếp vào mục **Cài đặt trang → Lịch sử nhập** (`/dashboard/sites/<siteId>/settings#import-history`). A7s tự động phát hiện `path`, `referrer`, `country_code`, `device_type`, `browser_name`, `os_name`, `visitors` và `pageviews`, áp dụng bảo vệ ngày chuyển đổi tự động (`Skip dates on/after`), và loại bỏ các bản tải lên trùng lặp thông qua SHA-256.

## 2. Đối chiếu các tính năng của Simple Analytics với A7s

Simple Analytics tải `latest.js` (và tùy chọn `auto-events.js`) và gửi các sự kiện tùy chỉnh thông qua `window.sa_event(name, metadata)`.

| Simple Analytics | A7s |
| --- | --- |
| `latest.js` thẻ `<script>` | Nhãn `<A7s>` |
| `auto-events.js` (gửi / tải xuống) | `data-outbound-links data-file-downloads` |
| `sa_event('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| `data-sa-link-event="name"` | `data-a7s-event="name"` |

Cần không gian lưu trữ trong trình duyệt là 0? Hãy xem [tùy chọn bảo mật](/vi/docs/privacy-options). Xem thêm so sánh chi tiết [A7s so với Simple Analytics](/vi/vs/simple-analytics).

## 3. Câu lệnh chuyển đổi dành cho tác tử AI

```text
Khóa trang A7s của tôi là SITE_KEY và URL nhập dữ liệu lịch sử A7s là https://a7s.ai/vi/dashboard/sites/SITE_ID/settings#import-history.
Tài liệu tham khảo (Markdown thuần): https://a7s.ai/vi/docs/migrate/simple-analytics.md
Hãy chuyển hệ thống phân tích của dự án từ Simple Analytics sang A7s theo hai giai đoạn. Bây giờ hãy hoàn tất giai đoạn 1, chạy kiểm tra và DỪNG LẠI trước khi gỡ bỏ Simple Analytics.

Giai đoạn 1A — Nhập dữ liệu CSV từ lịch sử (nếu có các công cụ trình duyệt hoặc xuất CSV từ Simple Analytics cục bộ):
- Tải lên các tệp CSV Simple Analytics đã xuất, tại https://a7s.ai/vi/dashboard/sites/SITE_ID/settings#import-history, xác nhận ô "Bỏ qua ngày từ/sau ngày chuyển đổi", và nhấp vào "Nhập". (Tạm dừng ngay lập tức để đăng nhập/sử dụng xác thực hai yếu tố/CAPTCHA).

Giai đoạn 1B – Theo dõi song song trong mã (VUI LÒNG KHÔNG XÓA Simple Analytics):
- Thêm hai dòng này, theo đúng thứ tự, bên trong <head> trên mỗi trang, một lần, bên cạnh đoạn mã Simple Analytics:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-outbound-links data-file-downloads src="https://a7s.ai/js/a7s.js"></script>
  Kịch bản tự động đếm số lượt xem trang, bao gồm cả thay đổi đường dẫn. Không cần thêm bất kỳ hàm nào để đếm lượt xem trang.
- Đối với mỗi lần gọi `window.sa_event?.(name, metadata)`, thêm window.a7s?.(name, metadata).
- Đối với các liên kết/nút có thuộc tính `data-sa-link-event="name"`, cũng cần thêm thuộc tính `data-a7s-event="name"`.
- Vui lòng không gửi địa chỉ email, tên hoặc bất kỳ thông tin cá nhân nào khác cho A7s.
- Cuối cùng, liệt kê tất cả các sự kiện mà bạn đã lập bản đồ và tất cả các sự kiện mà bạn không thể lập bản đồ.

Bước 2, chỉ khi tôi yêu cầu: loại bỏ các script "Simple Analytics latest.js" và "auto-events.js" sa_event() gọi, thuộc tính `data-sa-*`, và thẻ đánh dấu hình ảnh `noscript`.
```
