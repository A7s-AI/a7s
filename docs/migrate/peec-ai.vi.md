---
title: Peec AI
description: Quy trình hai giai đoạn để chuyển từ Peec AI sang A7s mà không mất dữ liệu, theo dõi trình thu thập AI và xác định nguồn mang lại doanh thu. Bạn hoặc tác tử AI đều có thể thực hiện.
---

## 1. Nâng cấp từ hệ thống AI của Peec lên hệ thống thu thập dữ liệu AI nội bộ

Peec AI hoạt động bên ngoài trang web của bạn thông qua việc thu thập dữ liệu bằng các câu hỏi tổng hợp và không có lịch sử trang web nội bộ để xuất. Việc thêm A7s mất khoảng 60 giây và ngay lập tức bắt đầu ghi lại **thực tế** lượt truy cập `GPTBot`, `OAI-SearchBot`, `ClaudeBot` và `PerplexityBot` (miễn phí, không tính phí) cùng với các lượt nhấp thực từ AI, cũng như doanh thu từ Stripe/Creem/Waffo.

## 2. Đối chiếu các tính năng của Peec AI với A7s

Peec AI không có bất kỳ script theo dõi nào trên trang web của bạn. A7s thêm một thẻ gzip `1.95 KB` (cùng với phần mềm trung gian tùy chọn cho các bot AI ở phía máy chủ) để chuyển đổi các ước tính GEO tổng hợp thành bằng chứng về lưu lượng truy cập và doanh thu từ nguồn nội bộ.

| Peec AI | A7s |
| --- | --- |
| Kiểm tra prompt mô phỏng bên ngoài (95–495 USD/tháng) | Bảng điều khiển A7s đo trực tiếp trình thu thập AI, nguồn giới thiệu và doanh thu trên trang (0–19 USD/tháng) |
| Không có nhật ký truy cập thực tế từ trình duyệt AI. | Hơn 25 trình bot AI được theo dõi tự động (GPTBot, ClaudeBot, PerplexityBot – không tính phí) |
| Không có khả năng xác định chính xác nguồn gốc từ các lượt nhấp chuột của ChatGPT/Perplexity và Stripe. | Các nguồn giới thiệu AI gốc → Luồng doanh thu của Stripe / Creem / Waffo |
| Không có MCP cho agent lập trình | 41 công cụ MCP tích hợp cho Claude Code, Cursor và Codex |

Cần không gian lưu trữ trên trình duyệt là 0? Hãy xem [tùy chọn bảo mật](/vi/docs/privacy-options). Xem thêm so sánh chi tiết giữa A7s và Peec AI đã được kiểm tra thực tế [A7s vs Peec AI comparison](/vi/vs/peec-ai).

## 3. Prompt di chuyển dành cho agent

```text
Khóa trang web A7s của tôi là SITE_KEY và URL nhập lịch sử A7s là https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Tài liệu tham khảo (Markdown thuần): https://a7s.ai/vi/docs/migrate/peec-ai.md
Hãy chuyển hệ thống phân tích của dự án từ Peec AI sang A7s theo hai giai đoạn. Bây giờ hãy hoàn tất giai đoạn 1, chạy kiểm tra và DỪNG LẠI trước khi gỡ bỏ Peec AI.

Giai đoạn 1 — Cài đặt song song và gửi sự kiện đến cả hai hệ thống. CHƯA gỡ Peec AI:
- Thêm hai dòng sau theo đúng thứ tự vào <head> của mỗi trang, đúng một lần:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Script tự động đếm lượt xem trang và chuyển tuyến SPA. Không thêm lệnh gọi pageview thủ công.
- Thêm hai dòng mã script A7s vào vị trí `<head>` trên mỗi trang để bắt đầu theo dõi lượt truy cập của người dùng thực, các lượt truy cập từ AI (như ChatGPT, Perplexity, Claude, Gemini) và tỷ lệ chuyển đổi ngay lập tức.
- Nếu kho lưu trữ này có middleware/trạm trung gian trên máy chủ (ví dụ: Next.js, Cloudflare Workers, TanStack Start, Express), hãy kiểm tra https://a7s.ai/vi/docs/server-side.md và đề xuất thêm trình chuyển tiếp AI-crawler nhẹ để các bot không sử dụng JavaScript như GPTBot và ClaudeBot có thể được ghi nhận với độ chính xác 100%.
- **Tuyệt đối không** loại bỏ bất kỳ phân tích nào hiện có; báo cáo các tệp đã sửa đổi và xác minh xem thẻ có tải lên thành công hay không.
- Không gửi địa chỉ email, tên hoặc dữ liệu cá nhân khác tới A7s.
- Chạy kiểm tra kiểu dữ liệu/kiểm thử của dự án, rồi liệt kê các tệp đã sửa cùng mọi sự kiện đã ánh xạ hoặc bỏ qua.

Giai đoạn 2, CHỈ sau khi tôi đối chiếu dữ liệu hai hệ thống và xác nhận rõ ràng: hủy đăng ký dịch vụ Peec AI với giá từ 95–495 đô la/tháng sau khi hệ thống thu thập dữ liệu AI và số liệu doanh thu của A7s đã hoạt động.
```
