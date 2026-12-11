---
title: Profound
description: Quy trình hai giai đoạn để chuyển từ Profound sang A7s mà không mất dữ liệu, theo dõi trình thu thập AI và xác định nguồn mang lại doanh thu. Bạn hoặc tác tử AI đều có thể thực hiện.
---

## 1. Nâng cấp từ hệ thống thu thập dữ liệu AI "Profound" lên hệ thống thu thập dữ liệu AI của chính mình.

Việc chuyển từ gói phần mềm demo chuyên dụng của Profound sang sử dụng A7s tự phục vụ chỉ mất dưới 2 phút: cài đặt thẻ 1.95 KB của chúng tôi (cùng với phần mềm middleware tùy chọn cho các bot AI không có giao diện) và nhận ngay nhật ký thu thập dữ liệu AI từ bên thứ nhất, phân bổ nguồn gốc AI và doanh thu từ Stripe/Creem/Waffo với mức giá từ 0–19 đô la/tháng.

## 2. Đối chiếu các tính năng của Profound với A7s

Profound yêu cầu tích hợp nhật ký CDN cho doanh nghiệp và hợp đồng bán hàng. A7s cung cấp cho bạn giải pháp "tất cả trong một". `1.95 KB` web + AI + phân tích doanh thu, cộng với phần mềm trung gian nhẹ cho biên.

| Profound | A7s |
| --- | --- |
| Trình diễn cho doanh nghiệp và hợp đồng cho không gian làm việc (từ 399$/không gian làm việc) | Tự phục vụ: 0 Miễn phí / 9 Bắt đầu / 19 Chuyên nghiệp (2M PV) |
| Việc phân tích web riêng vẫn là cần thiết. | Quản lý lưu lượng người dùng, hơn 25 trình duyệt AI và doanh thu tập trung trong một bảng điều khiển duy nhất. |
| Không có gói MCP dành cho nhà phát triển với giá 0 đô la. | 41 công cụ MCP gốc được tích hợp vào Claude Code, Cursor & Codex |

Cần không gian lưu trữ trong trình duyệt là 0? Xem [tùy chọn bảo mật](/vi/docs/privacy-options). Xem thêm các bài kiểm tra thực tế của chúng tôi [So sánh A7s và Profound](/vi/vs/profound).

## 3. Câu lệnh chuyển đổi dành cho tác tử AI

```text
Khóa trang A7s của tôi là SITE_KEY và URL nhập dữ liệu lịch sử A7s là https://a7s.ai/vi/dashboard/sites/SITE_ID/settings#import-history.
Tài liệu tham khảo (Markdown thuần): https://a7s.ai/vi/docs/migrate/profound.md
Hãy chuyển hệ thống phân tích của dự án từ Profound sang A7s theo hai giai đoạn. Bây giờ hãy hoàn tất giai đoạn 1, chạy kiểm tra và DỪNG LẠI trước khi gỡ bỏ Profound.

Giai đoạn 1 — Cài đặt song song và gửi sự kiện đến cả hai hệ thống. CHƯA gỡ Profound:
- Thêm hai dòng dưới đây đúng một lần vào <head> trên mỗi trang, theo đúng thứ tự:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Script tự động ghi nhận lượt xem trang và thao tác chuyển tuyến của SPA. Không thêm lệnh ghi nhận lượt xem trang thủ công.
- Thêm hai dòng mã script A7s vào `<head>` trên mỗi trang để có phân tích nhanh chóng về lưu lượng truy cập và phân tích AI từ các nguồn nội bộ.
- Kiểm tra xem có bất kỳ worker hoặc webhook chuyển log của Profound CDN nào hay không trong kho lưu trữ này; giữ nguyên trạng thái trong giai đoạn 1 và đề xuất thêm trình thu thập dữ liệu AI nhẹ từ máy chủ của A7s (https://a7s.ai/vi/docs/server-side.md).
- Không gửi địa chỉ email, tên hoặc dữ liệu cá nhân khác đến A7s.
- Chạy kiểm tra kiểu và các bài kiểm thử. Liệt kê tệp đã sửa cùng mọi sự kiện đã ánh xạ hoặc bỏ qua.

Giai đoạn 2, chỉ khi tôi xác nhận rõ ràng sau khi kiểm tra tính tương thích: loại bỏ tất cả các ứng dụng/điểm cuối liên quan đến "Profound log-drain" và hủy hợp đồng kinh doanh của bạn sau khi xác nhận.
```
