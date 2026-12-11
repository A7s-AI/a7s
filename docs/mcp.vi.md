---
title: MCP và Ask AI
description: Hỏi Claude, ChatGPT, Cursor, Codex hoặc OpenClaw về lưu lượng, trình thu thập AI, cơ hội SEO từ Search Console, lỗi mạng biên Cloudflare, doanh thu và phân tích tăng trưởng SEO/AI qua 41 công cụ MCP hoặc Ask AI chỉ với 1 lần nhấp.
---

A7s cung cấp cho trợ lý AI của bạn **hai phương pháp độc đáo** để đọc dữ liệu thời gian thực và thực hiện kiểm tra SEO và tăng trưởng dựa trên AI:

1. **Máy chủ MCP (`https://a7s.ai/mcp`)** – **41 công cụ trực tiếp** thông qua OAuth 2.1 hoặc khóa API của không gian làm việc (**18** công cụ phân tích cốt lõi, tổng quan không gian làm việc, chất lượng phiên, GSC, Cloudflare & công cụ ghi chú + **23** công cụ SEO & AI của Growth Intelligence), sẵn sàng sử dụng với Claude Code, Cursor, Codex, VS Code, Claude Desktop, OpenClaw và ChatGPT.
2. **Ask AI (gói bảng điều khiển không cần cài đặt)** — nhấp vào **Ask AI** trên thanh điều hướng của bất kỳ trang web nào để trò chuyện với Copilot tích hợp hoặc sao chép/tải xuống một bản tóm tắt Markdown gồm **19 phần** (có 4 cài đặt phân tích) và tùy chọn tạo và tích hợp một khóa API chỉ đọc `stats:read` bên trong một `curl` playbook.

![Giao diện trò chuyện A7s với 4 cài đặt phân tích, xuất gói 19 phần, và khóa API chỉ đọc](./media/ask-ai-dialog-en.png)

Cả hai đều đọc được cùng một số như trên bảng điều khiển và [HTTP API](/vi/docs/api). Quyền đọc`stats:read`) là cài đặt mặc định; các công cụ viết và thanh toán bằng thẻ tín dụng chỉ được sử dụng khi người dùng chủ động chọn.

Địa chỉ máy chủ MCP là:

```
https://a7s.ai/mcp
```

## Kết nối MCP

Hầu hết các trợ lý đều kết nối bằng địa chỉ này. Khi bạn thêm địa chỉ này, trợ lý sẽ mở một trang đồng ý A7s: đăng nhập, chọn không gian làm việc mà nó có thể truy cập, và nhấp vào. **Cho phép** (xem) [Đăng nhập và phạm vi quyền truy cập](#signing-in--permission-scopes)).

### claude.ai và ứng dụng Claude Desktop

Trong claude.ai hoặc Claude Desktop, mở **Cài đặt → Kết nối**, chọn **Thêm kết nối tùy chỉnh**, đặt tên là **A7s**, và nhập `https://a7s.ai/mcp`. Claude sẽ mở trang đăng nhập; sau khi bạn cho phép, tất cả các công cụ được ủy quyền sẽ có sẵn trong các cuộc trò chuyện của bạn.

### Claude Code

```sh
claude mcp add --transport http a7s https://a7s.ai/mcp
```

Sau đó, chạy `/mcp` trong Claude Code, chọn `a7s`, và đăng nhập.

### ChatGPT

Trong ChatGPT, thêm một kết nối với URL `https://a7s.ai/mcp` và xác thực OAuth trong mục **Cài đặt → Ứng dụng & Kết nối** (khi chế độ nhà phát triển được bật).

### Cursor

Trong trường hợp `~/.cursor/mcp.json` (tất cả các dự án) hoặc `.cursor/mcp.json` (một dự án):

```json
{
  "mcpServers": {
    "a7s": { "url": "https://a7s.ai/mcp" }
  }
}
```

Chỉ báo hiển thị nút "đăng nhập" cho máy chủ trong cài đặt MCP.

### VS Code

Trong `.vscode/mcp.json`:

```json
{
  "servers": {
    "a7s": { "type": "http", "url": "https://a7s.ai/mcp" }
  }
}
```

VS Code yêu cầu bạn đăng nhập lần đầu khi máy chủ được khởi động.

### Các khách hàng khác (Codex, OpenClaw, các đại lý tùy chỉnh)

Bất kỳ khách hàng nào sử dụng MCP qua giao thức Streamable HTTP đều có thể kết nối bằng OAuth 2.1 hoặc [một khóa API](#with-an-api-key).

## Ask AI (Gói cài đặt không cần thiết + API key đọc-chỉ, hoạt động trực tiếp)

Khi bạn muốn cung cấp đầy đủ thông tin trong một cuộc trò chuyện trực tuyến (ví dụ: Claude, ChatGPT, Gemini) hoặc cung cấp thông tin ngắn gọn cho một trợ lý lập trình mà không cần thiết lập MCP:

1. Mở bất kỳ bảng điều khiển trang web nào và nhấp vào **Hỏi AI** (hoặc nhấn `⌘K` → *Mở Hỏi AI*).
2. Chọn **Ask AI Copilot** để trò chuyện trực tiếp trong A7s, hoặc chuyển sang **Export Packet** và chọn một trong 4 cài đặt phân tích: **Kiểm tra và đánh giá sự bất thường**, **Giám sát và khả năng nhận biết bằng AI**, **Chuyển đổi và mục tiêu**, hoặc **Tóm tắt cho cấp cao**.
3. *(Tùy chọn, dành cho thành viên)* Nhấn vào **Tạo khóa chỉ đọc** (hoặc dán một bản đã có) `a7s_…` (ví dụ) để tích hợp `stats:read` chìa khóa làm việc được nhập trực tiếp vào tệp xuất `curl` "Sử dụng playbook để cho phép AI thực hiện các truy vấn tiếp theo trên tất cả các điểm cuối dữ liệu một cách tự động. Các khóa vẫn chỉ lưu trong bộ nhớ trình duyệt và có thể bị thu hồi bất kỳ lúc nào." **Cài đặt → Khóa API**.
4. Nhấn vào **Sao chép toàn bộ gói AI** (tối đa **19 phần Markdown**: mô tả công việc, bối cảnh, chỉ số KPI + sự khác biệt và chất lượng phiên, chuỗi thời gian + đỉnh/thấp, 10 phân tích trên các kênh/nguồn/chiến dịch/trang/đi vào/ra khỏi/quốc gia/thiết bị/trình duyệt/Hệ điều hành, mục tiêu với tỷ lệ CR%, trình thu thập AI, GSC, Cloudflare và hướng dẫn API/MCP trực tiếp) hoặc **Tải xuống `.md`**.

Việc sao chép các gói tin tĩnh Ask AI **không** được tính vào số lượng truy vấn hàng tháng của bạn đối với MCP/API.

## Đăng nhập và phạm vi quyền truy cập

A7s thực thi **cơ chế phân quyền 3 cấp cho MCP**, đảm bảo rằng các ứng dụng không bao giờ sửa đổi dữ liệu hoặc sử dụng tài nguyên mà không có sự đồng ý rõ ràng của bạn.

| Phạm vi | Giá trị mặc định | Nó cho phép |
| --- | --- | --- |
| `stats:read` | Luôn luôn hoạt động | Đọc lưu lượng truy cập, chất lượng phiên, trình đọc AI, doanh thu (nếu được phép), GSC, Cloudflare, chú thích, kiểm toán AEO đã lưu, từ khóa đã lưu, theo dõi thứ hạng và báo cáo (`0` điểm). |
| `site:write` | Kích hoạt sử dụng API key | Tạo ghi chú theo thời gian (`create_annotation`), cập nhật bộ nhớ ngữ cảnh của trang web (`update_site_context`), lưu báo cáo (`save_report`), quản lý các từ khóa đã lưu/theo dõi, và kích hoạt kiểm tra không tính phí (`run_aeo_audit`, `submit_indexnow_urls`). |
| `intelligence:spend` | Tự đăng ký + giới hạn tín dụng hàng ngày | Sử dụng các công cụ nghiên cứu SEO và AI dựa trên dữ liệu, đồng thời sử dụng các công cụ này (`check_serp_and_aio`, `research_keywords`, `enrich_keywords_metrics`, `get_competitor_overview`, `get_backlinks_profile`, `run_ai_visibility_check`, `explore_ai_prompt`, `run_page_lighthouse`, `run_rank_check`). Luôn tuân thủ giới hạn tín dụng hàng ngày của không gian làm việc. |

Quản lý các quyền OAuth bất kỳ khi nào trong mục **Cài đặt → Ứng dụng đã kết nối** và phạm vi/giới hạn sử dụng API trong mục **Cài đặt → API Keys**.

### Với khóa API

Đối với các khách hàng không hỗ trợ OAuth và các script của bạn, họ có thể gửi khóa API của không gian làm việc (`Settings → API Keys`) theo định dạng `Authorization: Bearer a7s_…`:

```sh
claude mcp add --transport http a7s https://a7s.ai/mcp \
  --header "Authorization: Bearer a7s_…"
```

```json
{
  "mcpServers": {
    "a7s": {
      "url": "https://a7s.ai/mcp",
      "headers": { "Authorization": "Bearer a7s_…" }
    }
  }
}
```

## Tất cả 41 công cụ MCP

### Số lượng truy cập web, không gian làm việc, công cụ đọc AI và doanh thu (9 công cụ)

| Công cụ | Nó trả lời những gì |
| --- | --- |
| `list_sites` | Tất cả các trang web mà trợ lý có thể đọc, cùng với ID, tên miền và múi giờ (không bị tính vào giới hạn truy vấn hàng tháng). |
| `get_workspace_overview` | Tóm tắt báo cáo so sánh số lượng người truy cập, số lượt xem trang, lượt truy cập do AI, số lượng người được giới thiệu bởi AI và doanh thu trên tất cả các trang có thể truy cập, chỉ bằng một lần gọi. |
| `get_top_stats` | Số lượng khách tham quan, số lượt xem trang, số lượt truy cập AI, số lượt chia sẻ AI, số lượng người được giới thiệu bởi AI, và doanh thu, so sánh với `previous`, `dow` (cùng ngày trong tuần), hoặc `yoy`. |
| `get_session_stats` | Số lượt truy cập (giai đoạn), số lượt xem trên mỗi lần truy cập, tỷ lệ thoát, thời gian trung bình mỗi lần truy cập, sự kiện tương tác tùy chỉnh, độ sâu cuộn trang, và thời gian tương tác trên trang. |
| `get_timeseries` | Dữ liệu theo chuỗi thời gian với các chỉ số `hour`, `day`, `week` hoặc `month`, hiển thị lưu lượng giao thông do con người và trí tuệ nhân tạo cùng sánh. |
| `get_breakdown` | Các hàng đầu trên bất kỳ trong 21 chiều (nguồn, kênh, UTM, trang, trang nhập/xuất, địa lý, thiết bị/trình duyệt/phiên bản hệ điều hành, đại lý AI, sự kiện, thuộc tính tùy chỉnh) cộng với dữ liệu thời gian thực trong 30 phút qua. |
| `get_ai_readers` | Các trình duyệt AI (`ai_crawler`), trình thu thập dữ liệu trực tiếp (`ai_fetch`), trình duyệt ảo (`ai_agent`) và các bot khác với các trang riêng và thời điểm cuối cùng được truy cập. |
| `get_realtime` | Số lượng người dùng đang hoạt động và khách hàng sử dụng AI trong 5 phút qua, cùng với số lượng người dùng theo từng phút trong 30 phút qua. |
| `get_revenue` | Doanh thu ròng đã được xác minh, số lượng đơn hàng, gia hạn và hoàn tiền được gán cho nguồn, kênh, trang đích hoặc quốc gia đầu tiên. |

### Công cụ Google Search Console và SEO (4 công cụ)

| Công cụ | Nó trả lời những gì |
| --- | --- |
| `get_search_console_summary` | Số lượt nhấp chuột, số lượt hiển thị, tỷ lệ nhấp chuột (CTR), vị trí trung bình, số lượt chia sẻ truy vấn ẩn danh, và so sánh giữa các khoảng thời gian. |
| `get_search_queries` | Các truy vấn tìm kiếm hàng đầu trên Google có thể được lọc theo trang đích hoặc chuỗi ký tự, sắp xếp theo số lượt nhấp, số lượt hiển thị, tỷ lệ nhấp (CTR) hoặc vị trí. |
| `get_search_pages` | Các trang đích hữu cơ được kết nối trực tiếp với người dùng của A7s, số lượt xem trang, kết quả đọc của trình thu thập dữ liệu AI, và doanh thu được phân bổ. |
| `get_seo_opportunities` | Tất cả 4 công cụ giám sát SEO tự động: **Striking Distance** (vị trí 4–20, tăng), **AI Overview Risk** (tỷ lệ nhấp chuột giảm khi số lượng hiển thị ổn định), **Content Decay** (giảm chất lượng nội dung) và **Keyword Cannibalization** (cạnh tranh từ các từ khóa). |

### Kiểm soát biên và AI của Cloudflare (3 công cụ)

| Công cụ | Nó trả lời những gì |
| --- | --- |
| `get_cloudflare_summary` | Lưu trữ vĩnh viễn các yêu cầu từ biên, tỷ lệ thành công của bộ nhớ cache, băng thông, các mối đe dọa, phân chia trạng thái 2xx/3xx/4xx/5xx, và tổng số yêu cầu từ trình duyệt AI. |
| `get_cloudflare_ai_crawlers` | Các trình duyệt và bot AI dựa trên edge (không sử dụng JavaScript) (ví dụ: GPTBot, ClaudeBot, PerplexityBot, OAI-SearchBot, Bytespider, v.v.) với số lượng kết quả 2xx/3xx so với 4xx/5xx và băng thông. |
| `get_cloudflare_edge_paths` | Các tuyến đường được khám phá bằng AI hàng đầu và `4xx`/`5xx` Các đường dẫn bị lỗi được kiểm tra so với số lượng lượt truy cập tự nhiên từ Google Search Console, giúp các trang bị lỗi SEO dễ dàng được phát hiện. |

### Ghi chú (2 công cụ)

| Công cụ | Nó trả lời những gì |
| --- | --- |
| `list_annotations` | Liệt kê các sự kiện thời gian (khởi động, di chuyển, sự cố) cho một trang web và khoảng thời gian cụ thể. |
| `create_annotation` | Ghi lại thông tin về một sự kiện, chiến dịch hoặc dấu hiệu trong biểu đồ phân tích của trang web (`site:write`). |

### Năng lực phát triển – SEO và AI (23 công cụ)

Các công cụ chỉ đọc có giá `0` tín dụng; các dịch vụ nghiên cứu, kiểm tra thứ hạng trên SERP, kiểm tra thứ hạng, AI Visibility và các hành động kiểm toán chỉ trừ A7s tín dụng khi được kích hoạt một cách rõ ràng với `intelligence:spend` được bật (và tuân thủ giới hạn tín dụng MCP hàng ngày của không gian làm việc của bạn).

| Công cụ | Nó trả lời những gì |
| --- | --- |
| `get_credit_balance` / `estimate_action_credits` | Kiểm tra số lượng tín dụng SEO và AI còn lại, đồng thời ước tính chi phí chính xác trước khi thực hiện bất kỳ kiểm tra trả phí nào. |
| `get_site_context` / `update_site_context` | Đọc hoặc cập nhật thông tin về bối cảnh của trang web (tóm tắt kinh doanh, đối tượng mục tiêu, mục tiêu, giọng điệu thương hiệu). |
| `get_aeo_audit` / `run_aeo_audit` | Đọc lại dữ liệu đã lưu hoặc thực hiện kiểm tra khả năng sẵn sàng AEO/GEO mới.`robots.txt`, `llms.txt`(dữ liệu có cấu trúc, khả năng thu thập thông tin). |
| `get_ai_visibility_summary` / `run_ai_visibility_check` / `explore_ai_prompt` | Đo lường và phân tích mức độ tiếng nói của thương hiệu trên các nền tảng như ChatGPT, Perplexity, Gemini và Google AI Overviews. |
| `get_rank_tracking` / `add_rank_keywords` / `run_rank_check` | Theo dõi vị trí trên Google hàng ngày/theo yêu cầu cho các từ khóa mục tiêu và theo dõi sự thay đổi thứ hạng theo thời gian. |
| `list_saved_keywords` / `save_keywords` / `check_serp_and_aio` | Quản lý danh sách từ khóa đã lưu và kiểm tra thứ hạng trên Google SERP trực tiếp, cũng như trích dẫn từ các nguồn AI. |
| `research_keywords` / `enrich_keywords_metrics` | Tìm kiếm các ý tưởng từ khóa và thu thập thông tin về khối lượng tìm kiếm, chi phí trên mỗi lần nhấp (CPC) và độ khó của từ khóa. |
| `get_competitor_overview` / `get_backlinks_profile` / `run_page_lighthouse` | Kiểm tra các tên miền của đối thủ, hồ sơ liên kết ngược và điểm số Lighthouse Core Web Vitals trực tiếp. |
| `submit_indexnow_urls` | Gửi chỉ số IndexNow cho các công cụ tìm kiếm hỗ trợ (như Bing, Yandex, v.v.) với các URL đã được cập nhật. |
| `list_reports` / `save_report` | Liệt kê hoặc công bố các báo cáo "Growth Intelligence" bằng HTML trong môi trường an toàn, kèm theo các liên kết có thể chia sẻ. |

Ngày được tính theo giờ của khu vực địa lý của trang web. Các chuỗi được kiểm soát bởi người dùng không đáng tin cậy (đường dẫn, nguồn, truy vấn, tên bot) được trích dẫn, giới hạn độ dài và được trình bày như dữ liệu không đáng tin cậy để bảo vệ trợ lý của bạn khỏi các cuộc tấn công chèn mã.

## Danh sách kiểm tra nhanh để bắt đầu làm việc

Khi một tác nhân AI bắt đầu quá trình kiểm toán thông qua A7s MCP:

1. Gọi số `list_sites` (miễn phí, không tính vào gói cước) để giải quyết các vấn đề liên quan đến `siteId`, tên miền và múi giờ.
2. Gọi số `get_top_stats` + `get_session_stats` với số `compare: "dow"` (cùng ngày trong tuần) trước khi tiến hành tìm kiếm thông tin trong `get_breakdown` hoặc `get_revenue`.
3. Để phân loại và tối ưu hóa SEO/GEO, hãy kết hợp `get_seo_opportunities` với `get_cloudflare_edge_paths` (`error_4xx`) và `get_ai_readers`.
4. Trước khi sử dụng bất kỳ công cụ nào liên quan đến thanh toán, hãy gọi số `estimate_action_credits` và `get_credit_balance` trước.

## Ví dụ về các câu hỏi

- "So sánh lưu lượng và doanh thu của tuần này so với cùng ngày của tuần trước `dow`, và cho tôi biết ChatGPT hay Google có hiệu quả tốt hơn."
- "Chạy các phiên bản `get_seo_opportunities` và `get_cloudflare_edge_paths` (`error_4xx`) trên trang web của tôi – liệt kê bất kỳ URL bị lỗi nào làm giảm số lượng lượt nhấp từ Google hoặc các trang có số lượt hiển thị cao bị giảm tỷ lệ nhấp từ AI Overview, sau đó đề xuất các giải pháp sửa lỗi."
- *"Những trang đích có doanh thu cao nào mà GPTBot và ClaudeBot lại ít đọc?"*

## Giới hạn

- **Giới hạn an toàn theo yêu cầu/giờ**: 60 yêu cầu trong 10 giây và 600 yêu cầu mỗi giờ cho mỗi khóa API hoặc quyền OAuth (thời gian chờ đợi yêu cầu 15 giây).
- **Tiền chi cho không gian làm việc hàng tháng**: được chia sẻ cho các cuộc gọi đến công cụ MCP (trừ `list_sites`) và các truy vấn API thống kê HTTP – 100/tháng cho gói Free, 1.000/tháng cho gói Indie, và 10.000–500.000/tháng cho gói Pro (xem [Các gói và giới hạn](/vi/docs/plans-and-limits)).
