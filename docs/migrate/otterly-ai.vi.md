---
title: Otterly.AI
description: Quy trình hai giai đoạn để chuyển từ Otterly.AI sang A7s mà không mất dữ liệu, theo dõi trình thu thập AI và xác định nguồn mang lại doanh thu. Bạn hoặc tác tử AI đều có thể thực hiện.
---

## 1. Nâng cấp từ Otterly.AI lên hệ thống thu thập dữ liệu AI nội bộ

Otterly.AI hoạt động ngoài trang web bằng điểm prompt và không thu thập phiên trực tiếp trên trang của bạn. Chỉ cần một thẻ để cài A7s và xem lượt truy cập thực của trình thu thập AI (không tính phí), lưu lượng giới thiệu từ LLM và doanh thu Stripe/Creem/Waffo; cả gói Free cũng có 41 công cụ MCP.

## 2. Đối chiếu các tính năng của Otterly.AI với A7s

Otterly.AI không cài đặt bất kỳ script cho trang web nào và khóa API/MCP với gói Standard có giá 189 đô la/tháng. A7s cung cấp cho bạn `1.95 KB` thẻ không sử dụng cookie + 41 công cụ MCP từ `$0`.

| Otterly.AI | A7s |
| --- | --- |
| 16–400 gợi ý tổng hợp (giá từ 29 đô la Mỹ → 189 đô la Mỹ → 489 đô la Mỹ/tháng) | A7s: Giải pháp web + trình duyệt AI + giới thiệu AI (từ 0 đến 19 đô la/tháng) |
| API/MCP với mức giá tiêu chuẩn là $189/tháng | 41 công cụ MCP gốc được bao gồm trong mỗi kế hoạch (ngay cả kế hoạch miễn phí với giá $0) |
| Không thể đo lường số lượng tương tác thực tế với AI hoặc số tiền kiếm được. | Doanh thu từ Real ChatGPT / Perplexity / Claude → Stripe / Creem / Waffo |

Cần không gian lưu trữ trên trình duyệt là 0? Hãy xem [tùy chọn bảo mật](/vi/docs/privacy-options). Xem thêm so sánh chi tiết và đã kiểm tra thực tế giữa [A7s và Otterly.AI](/vi/vs/otterly-ai).

## 3. Prompt di chuyển dành cho agent

```text
Khóa trang web A7s của tôi là SITE_KEY và URL nhập lịch sử A7s là https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Tài liệu tham khảo (Markdown thuần): https://a7s.ai/vi/docs/migrate/otterly-ai.md
Hãy chuyển hệ thống phân tích của dự án từ Otterly.AI sang A7s theo hai giai đoạn. Bây giờ hãy hoàn tất giai đoạn 1, chạy kiểm tra và DỪNG LẠI trước khi gỡ bỏ Otterly.AI.

Giai đoạn 1 — Cài đặt song song và gửi sự kiện đến cả hai hệ thống. CHƯA gỡ Otterly.AI:
- Thêm hai dòng sau theo đúng thứ tự vào <head> của mỗi trang, đúng một lần:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Script tự động đếm lượt xem trang và chuyển tuyến SPA. Không thêm lệnh gọi pageview thủ công.
- Thêm hai dòng script A7s vào `<head>` của mọi trang để ghi nhận ngay lượt truy cập thực từ người dùng và lượt truy cập được AI giới thiệu.
- Nếu dự án có middleware edge/máy chủ, xem https://a7s.ai/vi/docs/server-side.md và đề xuất bộ chuyển tiếp dữ liệu trình thu thập AI gọn nhẹ để ghi nhận các bot headless (GPTBot, ClaudeBot, PerplexityBot) mà không phụ thuộc JavaScript.
- Kết nối A7s MCP (https://a7s.ai/vi/docs/mcp.md) để bạn có thể truy vấn trực tiếp lưu lượng và doanh thu AI từ môi trường phát triển (IDE).
- Không gửi địa chỉ email, tên hoặc dữ liệu cá nhân khác tới A7s.
- Chạy kiểm tra kiểu dữ liệu/kiểm thử của dự án, rồi liệt kê các tệp đã sửa cùng mọi sự kiện đã ánh xạ hoặc bỏ qua.

Giai đoạn 2, CHỈ sau khi tôi đối chiếu dữ liệu hai hệ thống và xác nhận rõ ràng: hủy đăng ký dịch vụ Otterly.AI với giá từ 29–489 đô la/tháng sau khi bảng điều khiển AI và doanh thu của A7s đã được triển khai.
```
