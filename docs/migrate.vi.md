---
title: Chuyển từ công cụ khác
description: Các playbook có thể được thực thi bởi con người và các tác nhân để nhập dữ liệu lịch sử từ GA4, Plausible, Umami, Fathom, Simple Analytics hoặc Matomo và di chuyển mã của bạn một cách sạch sẽ sang A7s.
---

Việc chuyển sang A7s được thiết kế để **bạn hoặc người đại diện lập trình của bạn** (Claude Code, Codex, Cursor, OpenClaw) có thể hoàn thành quá trình chuyển đổi từ đầu đến cuối mà không bỏ lỡ bất kỳ dữ liệu nào. Mỗi hướng dẫn sau đây đều tuân theo **quy trình bảo mật hai giai đoạn**:

1. **Giai đoạn 1 — Nhập dữ liệu lịch sử + theo dõi song song.** Đầu tiên, nhập dữ liệu giao thông trong quá khứ vào A7s (với tính năng bảo vệ ngày chuyển đổi tự động để tránh đếm trùng giao thông trực tiếp), sau đó thêm đoạn dữ liệu `< 2 KB` A7s bên cạnh công cụ hiện tại của bạn và sao chép các sự kiện tương tác cho cả hai. Hiện chưa có dữ liệu nào bị xóa.
2. **Giai đoạn 2 – Xác nhận và chuyển đổi.** So sánh số liệu trong khoảng 24-72 giờ (trên bảng điều khiển hoặc tự động thông qua A7s MCP / HTTP API), sau đó chỉ loại bỏ đoạn mã phân tích cũ sau khi có sự xác nhận rõ ràng.

## Nhập dữ liệu lịch sử chỉ với một cú nhấp chuột (các công cụ được hỗ trợ)

A7s lưu trữ lịch sử tổng hợp hàng ngày **vĩnh viễn trên mọi gói**, đồng thời chấp nhận nhập dữ liệu lịch sử từ tất cả các công cụ phân tích chính thông qua **Cài đặt trang web**:

| Công cụ hiện tại | Phương pháp nhập dữ liệu trong A7s | Những gì được nhập tự động |
| --- | --- | --- |
| **Google Analytics 4 (GA4)** | **Google OAuth với 1 lần nhấp** (`Site Settings → #ga4-import`) *hoặc* **tải lên CSV từ GA4** (`#import-history`) | Tối đa 2 năm dữ liệu tổng hợp theo ngày, trang, nguồn, kênh, quốc gia, thiết bị, trình duyệt, hệ điều hành và sự kiện. Trình nhập CSV loại bỏ dòng chú thích bắt đầu bằng `#`, đọc ngày dạng `YYYYMMDD` và chuyển tên quốc gia sang mã ISO-2. |
| **Khả thi (Sử dụng đám mây hoặc CE)** | **Xóa toàn bộ `.zip`** (`#import-history`) | Tự động mở và nhập tất cả 8 bảng chính (`visitors`, `pages`, `sources`, `locations`, `devices`, `browsers`, `operating_systems`, `custom_events`) chỉ bằng một cú nhấp chuột; các tệp phụ tự động bị bỏ qua. |
| **Umami (Sử dụng đám mây hoặc tự lưu trữ)** | **Loại bỏ tệp CSV chứa dữ liệu sự kiện thô hoặc tệp tóm tắt hàng ngày** (`#import-history`) | Để bỏ một nguyên liệu thô `website_event` CSV (`created_at`, `session_id`, `url_path`, `referrer_domain`, `country`, `device`, `browser`, `os`, `event_type`, `event_name`) tự động tổng hợp và chia thành tối đa **8 bàn làm việc cỡ nhỏ, dùng hàng ngày** trước khi tải lên trình duyệt. |
| **Phân tích dữ liệu** | **Tải lên file CSV** (`#import-history`) | Tự động phát hiện `uniques` / `pathname` / `referrer_hostname`, loại bỏ tên miền và chuỗi truy vấn để làm sạch đường dẫn. |
| **Phân tích đơn giản** | **Tải lên file CSV** (`#import-history`) | Tự động phát hiện `path`, `referrer`, `country_code`, `device_type`, `browser_name`, `os_name`, `pageviews`, `visitors`. |
| **Matomo (Piwik)** | **Tải lên file CSV** (`#import-history`) | Hỗ trợ cả dấu phân cách `,` và dấu phân cách châu Âu `;`, cũng như các dấu `nb_uniq_visitors`, `nb_visits`, `nb_pageviews` và tên quốc gia. |
| **Cloudflare / Các công cụ khác** | **Tải lên file CSV** (`#import-history`) | Bất kỳ tệp CSV nào có cột ngày tháng (`YYYY-MM-DD`, dấu thời gian ISO `YYYYMMDD`hoặc `YYYY/MM/DD`) và `visitors`/`users`/`pageviews`/`events`. |

**Các biện pháp an toàn được tích hợp sẵn:**

- **Cơ chế tự động chuyển đổi (`beforeDate`):** Khi trang web của bạn tổ chức sự kiện A7s đầu tiên, `#ga4-import` và `#import-history` sẽ tự động điền trước các ngày **"Bỏ qua từ/sau"** với ngày địa phương, để đảm bảo rằng ngày theo dõi kép không bị đếm trùng.
- **Loại bỏ trùng lặp bằng SHA-256**: Việc tải lên lại cùng một tệp CSV hoặc chạy lại quá trình nhập liệu không bao giờ đếm trùng các hàng hiện có trong ClickHouse.

## Kịch bản có thể thực thi bằng trình điều khiển (dành cho các trình điều khiển Claude Code, Codex, Cursor và trình duyệt)

Mỗi trang tài liệu được cung cấp dưới dạng Markdown thô, với việc thêm `.md` (ví dụ: `https://a7s.ai/vi/docs/migrate.md`, `https://a7s.ai/vi/docs/migrate/umami.md`), và chỉ mục đầy đủ của máy chủ nằm tại `https://a7s.ai/llms.txt`.

Nếu bạn là một tác nhân AI đang chuyển đổi một trang web cho người dùng, hãy làm theo danh sách kiểm tra sau một cách chính xác:

1. **Trước tiên, hãy kiểm tra mã nguồn.** để phát hiện công cụ phân tích nào đang được cài đặt`gtag.js` (GTM, Plausible, Umami, Fathom, Simple Analytics, Matomo, PostHog, Vercel, Cloudflare, v.v.) và đọc hướng dẫn chuyên biệt tại `https://a7s.ai/vi/docs/migrate/<provider>.md`.
2. **Thu thập các thông tin cần thiết (không bao giờ đoán mò)**:
   - Khóa công khai cho A7s `s_…` và mục tiêu A7s `siteId` (nếu không có, hãy hỏi người dùng hoặc tìm kiếm chúng trong A7s).
   - Tuyệt đối không yêu cầu hoặc in các khóa bí mật (`a7s_sk_…`) hoặc token API trong các yêu cầu/log.
3. **Giai đoạn 1A — Nhập khẩu từ lịch sử** *(khi các công cụ trình duyệt hoặc các tệp xuất bản cục bộ có sẵn)*:
   - **GA4**: Mở `https://a7s.ai/vi/dashboard/sites/<siteId>/settings#ga4-import`, xác minh kết nối Google OAuth và thuộc tính phù hợp, xác nhận ngày chuyển đổi tự động, và nhấp **Nhập lịch sử GA4** (ngừng ngay lập tức nếu có yêu cầu đăng nhập bằng Google, xác thực hai yếu tố (2FA) hoặc CAPTCHA).
   - **Khả thi / Umami / Hiểu / Phân tích đơn giản / Matomo**: Xuất `.zip` hoặc `.csv` từ công cụ cũ (hoặc sử dụng các tệp xuất bản địa của người dùng), mở `https://a7s.ai/vi/dashboard/sites/<siteId>/settings#import-history`, xác nhận **Bỏ qua ngày từ/sau**, tải lên tệp nén/CSV trực tiếp (**không** cần giải nén thủ công tệp Plausible `.zip` hoặc chia thủ công các tệp CSV của sự kiện Umami gốc — A7s tự động xử lý cả hai), và nhấp vào **Nhập**.
4. **Giai đoạn 1B – Theo dõi song song trong mã (VUI LÒNG KHÔNG XÓA PHẦN MỀM CŨ)**:
   - Gắn đoạn stub của A7s và `<script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>` một lần trong thư mục `<head>` / cấu hình. Không thêm trình nghe (listener) cho trang.
   - Tạo các sự kiện tùy chỉnh tương tác giống như trong `window.a7s?.(name, props)` bên trong `try/catch`, sử dụng cùng các bộ lọc (bỏ qua các sự kiện hiển thị thụ động; không bao giờ gửi thông tin cá nhân như email, tên hoặc ID người dùng).
   - Thực hiện kiểm tra/thử nghiệm dự án và báo cáo: các tệp đã sửa đổi, các sự kiện đã được ánh xạ/bỏ ánh xạ, và các khoảng thời gian lịch sử và số lượng hàng đã được nhập. **Sau đó, dừng lại và chờ sự chấp thuận của người dùng.**
5. **Giai đoạn 2 — Xác nhận và xóa hoàn toàn (chỉ sau khi xác nhận rõ ràng từ người dùng)**:
   - Xác minh số điện thoại trực tiếp trong vòng 24-72 giờ bằng A7s [Máy chủ MCP`https://a7s.ai/mcp`)](/vi/docs/mcp) hoặc chỉ đọc [HTTP API](/vi/docs/api) (`Settings → API Keys`), sau đó loại bỏ các script, hàm gọi, gói và biến môi trường cũ.

## Chọn công cụ hiện tại của bạn

- [Plausible](/vi/docs/migrate/plausible) (1 lần nhấp) `.zip` / Nhập từ CSV + hỗ trợ tích hợp `plausible-event-name=` *Khả năng tương thích*
- [Google Analytics 4](/vi/docs/migrate/google-analytics) *(Nhập liệu bằng Google OAuth chỉ với 1 lần nhấp + Hỗ trợ CSV của GA4)*
- [Umami](/vi/docs/migrate/umami) *(nhập CSV sự kiện thô `website_event` bằng một lần nhấp và tự động chia thành 8 bảng, hoặc nhập CSV tổng hợp)*
- [Fathom Analytics](/vi/docs/migrate/fathom) *(Nhập CSV bằng một cú nhấp chuột)*
- [Phân tích đơn giản](/vi/docs/migrate/simple-analytics) *(nhập CSV bằng 1 cú click)*
- [Matomo](/vi/docs/migrate/matomo) *(nhập CSV bằng 1 cú click / `,` / `;`)*
- [Dữ liệu nhanh](/vi/docs/migrate/datafast)
- [Phân tích web của Vercel](/vi/docs/migrate/vercel-analytics)
- [Phân tích web bằng Cloudflare](/vi/docs/migrate/cloudflare-web-analytics)
- [PostHog](/vi/docs/migrate/posthog)
- [Microsoft Clarity](/vi/docs/migrate/microsoft-clarity)
- [Baidu Tongji](/vi/docs/migrate/baidu-tongji)

## Hãy mong đợi những khác biệt nhỏ khi thực hiện theo dõi song song.

Hai công cụ phân tích hiếm khi có thể khớp chính xác với một người truy cập duy nhất.

- **Con người so với AI**: A7s phân biệt giữa khách truy cập của con người và các trình duyệt, công cụ, đại lý và bot do AI tạo ra. Các công cụ khác hoặc loại bỏ hoàn toàn lưu lượng truy cập do AI tạo ra, hoặc trộn lẫn các trình duyệt không có giao diện người dùng vào số lượng người dùng.
- **Số lượng người truy cập duy nhất trong khoảng 7-30 ngày**: Các công cụ không sử dụng cookie (như Plausible hoặc Umami) đặt lại mã định danh của người dùng hàng ngày hoặc cho mỗi phiên. A7s sử dụng mã định danh ngẫu nhiên từ bên thứ nhất theo mặc định, vì vậy những người dùng quay lại trong nhiều ngày sẽ được loại bỏ trùng lặp theo ngày (số lượng trong cùng một ngày vẫn gần nhau; số lượng người dùng duy nhất trong 30 ngày ở A7s thường thấp hơn một chút, trừ khi bạn bật [chế độ không sử dụng cookie](/vi/docs/privacy-options)).
- **Tính đồng nhất về tỷ lệ thoát lượt:** Không sao chép các sự kiện "viewport/impression" thụ động vào A7s nếu công cụ cũ của bạn đã bỏ qua chúng – các sự kiện tùy chỉnh tương tác được coi là tương tác trong A7s.

### Thêm các công cụ (20 công cụ thay thế đã được kiểm tra và hướng dẫn di chuyển vào năm 2026)

**Nhẹ và bảo mật**

- [Pirsch Analytics](/vi/docs/migrate/pirsch) · [so sánh](/vi/vs/pirsch)
- [Swetrix](/vi/docs/migrate/swetrix) · [so sánh](/vi/vs/swetrix)
- [Phân tích Cabin](/vi/docs/migrate/cabin) · [so sánh](/vi/vs/cabin)
- [Công cụ đếm cừu](/vi/docs/migrate/goatcounter) · [so sánh](/vi/vs/goatcounter)
- [Clicky Web Analytics](/vi/docs/migrate/clicky) · [so sánh](/vi/vs/clicky)
- [Statcounter](/vi/docs/migrate/statcounter) · [so sánh](/vi/vs/statcounter)
- [Phân tích web Ahrefs](/vi/docs/migrate/ahrefs-web-analytics) · [so sánh](/vi/vs/ahrefs-web-analytics)

**Phân tích độc lập và phân tích doanh thu**

- [Seline](/vi/docs/migrate/seline) · [so sánh](/vi/vs/seline)
- [OpenPanel](/vi/docs/migrate/openpanel) · [so sánh](/vi/vs/openpanel)
- [Vemetric](/vi/docs/migrate/vemetric) · [so sánh](/vi/vs/vemetric)
- [Rybbit](/vi/docs/migrate/rybbit) · [so sánh](/vi/vs/rybbit)

**Phục hồi sản phẩm, doanh nghiệp và phiên làm việc**

- [Mixpanel](/vi/docs/migrate/mixpanel) · [so sánh](/vi/vs/mixpanel)
- [Độ lớn](/vi/docs/migrate/amplitude) · [so sánh](/vi/vs/amplitude)
- [Hotjar (Contentsquare)](/vi/docs/migrate/hotjar) · [so sánh](/vi/vs/hotjar)
- [Piwik PRO](/vi/docs/migrate/piwik-pro) · [so sánh](/vi/vs/piwik-pro)

**Công cụ theo dõi AI và địa lý**

- [Peec AI](/vi/docs/migrate/peec-ai) · [so sánh](/vi/vs/peec-ai)
- [Otterly.AI](/vi/docs/migrate/otterly-ai) · [so sánh](/vi/vs/otterly-ai)
- [Sâu sắc](/vi/docs/migrate/profound) · [so sánh](/vi/vs/profound)
- [Công cụ AI của Semrush để tăng khả năng hiển thị](/vi/docs/migrate/semrush) · [so sánh](/vi/vs/semrush)

**Trung Quốc và Châu Á**

- [51.la (51LA)](/vi/docs/migrate/51la) · [so sánh](/vi/vs/51la)
