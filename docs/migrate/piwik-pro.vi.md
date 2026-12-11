---
title: Piwik PRO
description: Quy trình hai giai đoạn để chuyển từ Piwik PRO sang A7s mà không mất dữ liệu, theo dõi trình thu thập AI và xác định nguồn mang lại doanh thu. Bạn hoặc tác tử AI đều có thể thực hiện.
---

## 1. Nhập dữ liệu lịch sử từ Piwik PRO

Xuất báo cáo CSV hàng ngày từ Piwik PRO Analytics và tải lên tại **Cài đặt trang web → Lịch sử nhập** `/dashboard/sites/<siteId>/settings#import-history`. A7s hỗ trợ cả dấu phân cách CSV `,` và kiểu châu Âu `;` một cách tự động.

## 2. Đối chiếu các tính năng của Piwik PRO với A7s

Piwik PRO tải các container Tag Manager + Consent Manager + Analytics từ `*.containers.piwik.pro` và theo dõi các sự kiện thông qua `_paq.push(['trackEvent', ...])`.

| Piwik PRO | A7s |
| --- | --- |
| Hộp Piwik PRO + Quản lý sự đồng ý (`18–35 KB+`) | Kịch bản A7s`1.95 KB` gzip, không sử dụng cookie — cần hiển thị thông báo yêu cầu sự đồng ý |
| `_paq.push(['trackEvent', cat, action, name])` | `a7s(action, { category: cat, label: name })` |
| `_paq.push(['trackPageView'])` | Tự động kích hoạt khi trang tải và thay đổi đường dẫn bằng API History |
| Banner CMP theo số lượt tương tác | Đã loại bỏ hoàn toàn bằng công nghệ A7s không sử dụng cookie. |

Cần không gian lưu trữ trong trình duyệt là 0? Hãy xem [tùy chọn bảo mật](/vi/docs/privacy-options). Xem thêm so sánh chi tiết và đã kiểm tra thực tế giữa [A7s và Piwik PRO](/vi/vs/piwik-pro).

## 3. Câu lệnh chuyển đổi dành cho tác tử AI

```text
Khóa trang A7s của tôi là SITE_KEY và URL nhập dữ liệu lịch sử A7s là https://a7s.ai/vi/dashboard/sites/SITE_ID/settings#import-history.
Tài liệu tham khảo (Markdown thuần): https://a7s.ai/vi/docs/migrate/piwik-pro.md
Hãy chuyển hệ thống phân tích của dự án từ Piwik PRO sang A7s theo hai giai đoạn. Bây giờ hãy hoàn tất giai đoạn 1, chạy kiểm tra và DỪNG LẠI trước khi gỡ bỏ Piwik PRO.

Giai đoạn 1 — Cài đặt song song và gửi sự kiện đến cả hai hệ thống. CHƯA gỡ Piwik PRO:
- Thêm hai dòng dưới đây đúng một lần vào <head> trên mỗi trang, theo đúng thứ tự:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Script tự động ghi nhận lượt xem trang và thao tác chuyển tuyến của SPA. Không thêm lệnh ghi nhận lượt xem trang thủ công.
- Thêm đoạn mã A7s bên cạnh container của Piwik PRO mà không cần phải loại bỏ Piwik PRO trước.
- Lặp lại mỗi lần gọi `_paq.push(['trackEvent', category, action, name])` với `window.a7s?.(action, { category, label: name })`.
- Bỏ qua mục `trackPageView` và `setUserId` (không chứa thông tin cá nhân).
- Không gửi địa chỉ email, tên hoặc dữ liệu cá nhân khác đến A7s.
- Chạy kiểm tra kiểu và các bài kiểm thử. Liệt kê tệp đã sửa cùng mọi sự kiện đã ánh xạ hoặc bỏ qua.

Giai đoạn 2, CHỈ khi tôi xác nhận rõ ràng sau khi kiểm tra tính tương thích: loại bỏ các thẻ `*.containers.piwik.pro`, các script của Piwik PRO Consent Manager và tất cả các `_paq.push()` lệnh gọi.
```
