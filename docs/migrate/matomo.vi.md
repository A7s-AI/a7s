---
title: Matomo
description: Một công cụ giúp chuyển đổi một trang web từ Matomo sang A7s, đồng thời ánh xạ `_paq.push` sự kiện và đơn hàng thương mại điện tử.
---

## 1. Nhập dữ liệu CSV lịch sử từ Matomo

Xuất báo cáo CSV hàng ngày từ Matomo và tải chúng trực tiếp vào mục **Cài đặt trang → Lịch sử nhập khẩu** `/dashboard/sites/<siteId>/settings#import-history`. A7s có khả năng phân tích cả dấu phân cách `,` và dấu phân cách của Châu Âu `;`, nhận diện tiêu đề của Matomo (`nb_uniq_visitors`, `nb_visits`, `nb_pageviews`, tên quốc gia), áp dụng bảo vệ ngày chuyển đổi tự động `Skip dates on/after` và loại bỏ các bản tải lên trùng lặp thông qua SHA-256.

## 2. Đối chiếu các tính năng của Matomo với A7s

Matomo thực hiện các cuộc gọi theo thứ tự `window._paq.push([...])` cho việc theo dõi lượt xem trang, theo dõi liên kết và các sự kiện tùy chỉnh`trackEvent`), và các đơn hàng (`trackEcommerceOrder`).

| Matomo | A7s |
| --- | --- |
| `matomo.js` / `piwik.js` | Nhãn `<A7s>` |
| `_paq.push(['trackPageView'])` | Tự động (bao gồm cả các tuyến đường SPA) |
| `_paq.push(['enableLinkTracking'])` | `data-outbound-links data-file-downloads` |
| `_paq.push(['trackEvent', cat, act, name, val])` | `a7s(act || cat, { category: cat, name, value: val })` |
| `_paq.push(['trackEcommerceOrder', id, total])` | `a7s('revenue', { amount: total, currency, orderId: id })` |

Cần không gian lưu trữ trong trình duyệt là 0? Hãy xem [tùy chọn bảo mật](/vi/docs/privacy-options). Xem thêm so sánh chi tiết [A7s so với Matomo](/vi/vs/matomo).

## 3. Câu lệnh chuyển đổi dành cho tác tử AI

```text
Khóa trang A7s của tôi là SITE_KEY và URL nhập dữ liệu lịch sử A7s là https://a7s.ai/vi/dashboard/sites/SITE_ID/settings#import-history.
Tài liệu tham khảo (Markdown thuần): https://a7s.ai/vi/docs/migrate/matomo.md
Hãy chuyển hệ thống phân tích của dự án từ Matomo sang A7s theo hai giai đoạn. Bây giờ hãy hoàn tất giai đoạn 1, chạy kiểm tra và DỪNG LẠI trước khi gỡ bỏ Matomo.

Giai đoạn 1A — Nhập dữ liệu CSV từ lịch sử (nếu có các công cụ trình duyệt hoặc xuất CSV Matomo cục bộ):
- Tải lên các tệp CSV Matomo đã xuất (tách bằng dấu phẩy hoặc dấu chấm phẩy), tại https://a7s.ai/vi/dashboard/sites/SITE_ID/settings#import-history, xác nhận ô "Bỏ qua ngày từ/sau ngày chuyển đổi" đã tự động điền, và nhấp vào "Nhập". (Tạm dừng ngay lập tức để đăng nhập/sử dụng xác thực hai yếu tố/CAPTCHA).

Giai đoạn 1B – Theo dõi song song trong mã (VUI LÒNG KHÔNG XÓA Matomo):
- Thêm hai dòng này, theo đúng thứ tự, bên trong <head> trên mỗi trang, một lần, bên cạnh đoạn mã Matomo:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-outbound-links data-file-downloads src="https://a7s.ai/js/a7s.js"></script>
  Kịch bản tự động đếm số lượt xem trang, bao gồm cả thay đổi đường dẫn. Không cần thêm bất kỳ hàm nào để đếm lượt xem trang.
- Đối với mỗi số _paq.push(['trackEvent', category, action, name, value]), thêm window.a7s?.(action || category, { category, name, value }). Bỏ qua hàm trackPageView.
- Bên cạnh _paq.push(['trackEcommerceOrder', orderId, grandTotal, ...]), thêm window.a7s?.('revenue', { amount: grandTotal, currency, orderId }) bằng cách sử dụng mã tiền tệ ba chữ cái thực của dự án.
- Vui lòng không gửi địa chỉ email, tên hoặc bất kỳ thông tin cá nhân nào khác cho A7s.
- Cuối cùng, liệt kê tất cả các sự kiện mà bạn đã lập bản đồ và tất cả các sự kiện mà bạn không thể lập bản đồ.

Bước 2, chỉ khi tôi yêu cầu: loại bỏ script Matomo/Piwik, _paq initialization, tất cả _paq.push() gọi, cũng như bất kỳ biến môi trường nào của Matomo.
```
