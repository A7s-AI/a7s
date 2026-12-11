---
title: Plausible
description: Hướng dẫn toàn diện để di chuyển các script, sự kiện tùy chỉnh, doanh thu và toàn bộ dữ liệu lịch sử từ nền tảng Plausible (hoặc phiên bản tự lưu trữ) sang A7s trong một lần.
---

A7s được thiết kế để nâng cấp trực tiếp từ Plausible (cả Plausible Cloud và phiên bản Plausible CE được cài đặt trên máy chủ của người dùng). Bạn vẫn giữ lại giao diện bảng điều khiển đơn giản, đồng thời vẫn sử dụng các lớp CSS `plausible-event-name=` và `plausible-event-prop-*=` hiện có mà không cần chỉnh sửa HTML, tải toàn bộ dữ liệu Plausible `.zip` của bạn chỉ bằng một cú nhấp chuột, và có được khả năng theo dõi trình duyệt/agent AI, gán doanh thu từ phía máy chủ, và truy cập MCP/API.

> **Dành cho tác tử AI** — Trang này có bản Markdown thuần tại `https://a7s.ai/vi/docs/migrate/plausible.md` và được liệt kê trong `https://a7s.ai/llms.txt`. Trong A7s, cả thẻ **Migrate from Plausible** tại `/settings/integrations` và mục `/dashboard/sites/<siteId>/settings#import-history` của từng trang đều có nút **Copy Plausible migration prompt**. Nhấp một lần để sao chép câu lệnh đã điền sẵn khóa trang và URL nhập dữ liệu.

## Phân loại tính năng và API

| Plausible | A7s |
| --- | --- |
| `<script defer data-domain="example.com" src="…/js/script.js">` | `<script defer data-site="s_xxxxxxxx" src="https://a7s.ai/js/a7s.js">` (`< 2 KB` đã được nén bằng gzip |
| `plausible('Signup', { props: { plan: 'pro' } })` | `a7s('Signup', { plan: 'pro' })` |
| `plausible('Purchase', { revenue: { amount: 10.29, currency: 'USD' } })` | `a7s('revenue', { amount: 10.29, currency: 'USD', orderId: '…' })` (hoặc xác minh từ phía máy chủ thông qua `/api/collect`) |
| `class="plausible-event-name=Signup plausible-event-prop-plan=pro"` | **Hoạt động ngay khi nhận hàng** — `a7s.js` đọc cả `plausible-event-name=` và `plausible-event-prop-*=` tự động |
| `script.outbound-links.file-downloads.js` | Thêm `data-outbound-links` và/hoặc `data-file-downloads` vào thẻ `<script>` |
| `script.hash.js` / Gửi biểu mẫu / Độ sâu cuộn | Thêm `data-hash-routing`, `data-form-submissions`và/hoặc `data-scroll-depth` |
| Mục tiêu được cấu hình thủ công trong cài đặt của Plausible. | Không cần cài đặt – mọi sự kiện tùy chỉnh đều được lập chỉ mục tự động theo tên và thuộc tính. |
| Tệp CSV lưu trữ hợp lệ `.zip` | Nhập liệu 1 lần với `.zip` trong **Cài đặt trang web → Lịch sử nhập liệu** (`#import-history`, 8 bảng, bao gồm `custom_events`) |

> **Lưu ý về tỷ lệ thoát (bounce rate) khi sử dụng nhiều phương thức theo dõi:** Chỉ bật `data-outbound-links` / `data-file-downloads` / `data-form-submissions` nếu script Plausible hiện tại của bạn đã bật chúng; nếu không, các sự kiện tương tác bổ sung sẽ làm giảm tỷ lệ thoát so với Plausible. Các tín hiệu heartbeat thụ động `data-scroll-depth` không ảnh hưởng đến tỷ lệ thoát.

Plausible không lưu trữ bất kỳ dữ liệu nào trong trình duyệt (tự động reset hash hàng ngày). A7s sử dụng ID ngẫu nhiên do chính nó tạo ra theo mặc định, do đó, những người truy cập trở lại sẽ được phân loại riêng theo từng ngày; hãy bật tính năng này. [chế độ không sử dụng cookie](/vi/docs/privacy-options) nếu bạn muốn tính toán số lượng người dùng truy cập hàng ngày theo phương pháp của Plausible.

---

## Lựa chọn 1: Di chuyển toàn bộ với sự hỗ trợ của một tác nhân AI (Trình duyệt + Mã)

Nếu bạn sử dụng **Claude Code (cùng với Chrome DevTools / trình duyệt MCP)**, **OpenClaw**, **Cursor**, hoặc **Codex**, hãy dán hướng dẫn này để tự động **cả** xuất và nhập lịch sử của bạn trong Plausible `.zip` trong trình duyệt **và** thêm A7s song song trong mã nguồn của bạn. Thay thế `SITE_KEY` nếu bạn đã tạo trang web (hoặc để trình agent tạo trang web trong A7s).

```text
Giúp tôi chuyển toàn bộ trang web từ Plausible (phiên bản đám mây hoặc phiên bản tự lưu trữ) sang A7s. Thực hiện Giai đoạn 1 ngay bây giờ (xuất/nhập dữ liệu .zip lịch sử + so sánh mã song song), thực hiện kiểm tra và DỪNG lại trước khi xóa Plausible.

Hướng dẫn tham khảo (dạng Markdown đơn giản): https://a7s.ai/vi/docs/migrate/plausible.md
Chìa khóa trang web của A7s của tôi (nếu đã được tạo): SITE_KEY

Giai đoạn 1A — Di chuyển dữ liệu lịch sử trong trình duyệt (khi các công cụ trình duyệt có sẵn):
1. Mở bảng điều khiển Plausible trong trình duyệt (nếu cần đăng nhập hoặc sử dụng xác thực hai yếu tố, hãy tạm dừng và yêu cầu tôi đăng nhập). Truy cập vào Cài đặt trang -> Nhập/Xuất -> Xuất và tải xuống tệp .zip đầy đủ.
2. Mở https://a7s.ai/dashboard (tạm dừng nếu cần đăng nhập). Mở trang web tương ứng (hoặc tạo nó trước và ghi lại khóa site s_xxxxxxxx), sau đó vào mục Cài đặt trang web -> Nhập lịch sử (#import-history).
3. Xác minh trường "Bỏ qua ngày từ/sau ngày chuyển đổi" đã tự động điền (đặt giá trị là ngày đầu tiên nhận được sự kiện trực tiếp), tải tệp .zip đã tải xuống trực tiếp (không cần giải nén thủ công – A7s tự động nhập tất cả 8 bảng dữ liệu với tính năng loại bỏ trùng lặp SHA-256), nhấp vào "Nhập", và chờ cho đến khi tất cả các bảng đều hiển thị "OK".

Giai đoạn 1B – Theo dõi song song trong mã (VUI LÒNG KHÔNG XÓA Plausible):
1. Xác định vị trí nơi thẻ "Plausible <script>" được tải (ví dụ: app/layout.tsx, app/[locale]/layout.tsx, index.html, hoặc mẫu cơ sở). Bên cạnh đó, thêm các dòng sau theo thứ tự:
   <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
   <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
   (Trong ứng dụng Next.js, hãy đặt <Script id="a7s-analytics" src="https://a7s.ai/js/a7s.js" data-site="SITE_KEY" strategy="afterInteractive" /> ngay bên cạnh Plausible <Script>.)
   - a7s.js tự động theo dõi lượt xem trang ban đầu và các chuyển đổi SPA (Single Page Application) liên quan đến `pushState` và `popState`. **Tuyệt đối không** thêm các trình nghe (listeners) cho lượt xem trang một cách thủ công.
   - Chỉ thêm các phần mở rộng hiện có của script Plausible: chỉ thêm các thuộc tính `data-outbound-links`, `data-file-downloads`, hoặc `data-hash-routing` **chỉ khi** URL của script Plausible hiện tại cho phép chúng.
2. Tìm tất cả các hàm đóng gói hoặc gọi trực tiếp đến plausible(name, { props }):
   - Lặp lại mỗi lần gọi tương tác window.a7s?.(name, props) bên trong một khối try/catch, sử dụng chính cùng một bộ bảo vệ kênh/ bộ lọc mà Plausible sử dụng (không chuyển tiếp các sự kiện "impression" thụ động mà Plausible bỏ qua, để tỷ lệ "bounce" vẫn tương đồng).
   - Bỏ qua tên đã được đặt trước là 'visitor' nếu có. Để tất cả các plausible() cuộc gọi hiện có không bị ảnh hưởng.
3. Đối với plausible(name, { revenue: { amount, currency } }), thêm window.a7s?.('revenue', { amount, currency, orderId }) bằng cách sử dụng mã đặt hàng thực tế có sẵn trong ngữ cảnh (không bao giờ tự tạo mã đặt hàng; cho tôi biết nếu không có).
4. Để lại các thuộc tính hiện có `class="plausible-event-name=..."` và `class="plausible-event-prop-*=..."`, a7s.js sẽ theo dõi chúng một cách tự nhiên.
5. Thực hiện kiểm tra/phân tích loại dữ liệu cho dự án và báo cáo: các tệp đã sửa đổi, các sự kiện đã được ánh xạ, bất kỳ sự kiện nào chưa được ánh xạ, số lượng hàng lịch sử đã nhập, và cách xác minh theo dõi song song trực tiếp.

Giai đoạn 2 – Chuyển đổi hoàn toàn (CHỈ khi tôi yêu cầu rõ ràng sau khi đã xác minh tính tương thích):
Loại bỏ các đoạn mã Plausible, stub hàng đợi, các hàm gọi plausible() và các đường dẫn/biến môi trường chỉ dành cho Plausible (bạn có thể giữ lại các lớp CSS `plausible-event-*` hoặc chuyển chúng sang `data-a7s-event`).

Quy tắc an toàn nghiêm ngặt:
- Tuyệt đối không gửi email, tên hoặc thông tin cá nhân (PII) đến A7s, và tuyệt đối không in, ghi lại hoặc lưu trữ các bí mật triển khai hoặc khóa API.
- Tuyệt đối không bỏ qua các màn hình đăng nhập, yêu cầu xác thực hai yếu tố (2FA) hoặc CAPTCHA; hãy tạm dừng ngay lập tức và cho phép tôi hoàn thành chúng trong trình duyệt.
```

---

## Lựa chọn 2 · Nhập thủ công dữ liệu lịch sử

### Tải lên qua web (được khuyến nghị, tối đa 15 MB cho mỗi file CSV)

1. Trong Plausible (phiên bản đám mây hoặc phiên bản tự lưu trữ), hãy mở **Cài đặt trang → Nhập/Xuất → Xuất** và nhấp vào **Tải xuống** (hoặc **Chuẩn bị tải xuống**). Plausible sẽ xuất một tệp duy nhất, ví dụ như `example_com_20261209.zip`.
2. Trong A7s, hãy mở trang web của bạn → **Cài đặt → Nhập lịch sử (tệp ZIP/CSV từ Plausible)** `/dashboard/sites/<siteId>/settings#import-history`.
3. **Bảo vệ ngày chuyển đổi tự động:** Nếu A7s đã nhận được các sự kiện trực tiếp cho trang web này, tùy chọn "**Bỏ qua ngày từ/sau**" sẽ được điền tự động với ngày diễn ra sự kiện trực tiếp đầu tiên của trang web, để đảm bảo ngày chuyển đổi không bị đếm trùng.
4. Nhấn vào **Chọn ZIP hoặc CSV** và chọn trực tiếp tệp `.zip` đã tải xuống (không cần giải nén thủ công).
5. A7s tự động giải nén và nhập tất cả 8 bảng được hỗ trợ vào ClickHouse `daily_stats`:
   - `imported_visitors_*.csv` → Số lượng người truy cập và số lượt xem trang hàng ngày
   - `imported_pages_*.csv` → trang chủ
   - `imported_sources_*.csv` → Nguồn thu thập (`Direct / None` → `Direct`)
   - `imported_locations_*.csv` → quốc gia (tiêu chuẩn ISO-2)
   - `imported_devices_*.csv` → thiết bị (`Laptop` → `desktop`)
   - `imported_browsers_*.csv` → trình duyệt
   - `imported_operating_systems_*.csv` → hệ điều hành
   - `imported_custom_events_*.csv` → sự kiện/mục tiêu tùy chỉnh
   (Các tệp phụ `imported_entry_pages`, `imported_exit_pages` và `imported_custom_props` được bỏ qua một cách an toàn.)
6. Nhấn **Nhập khẩu** — lịch sử đã nhập sẽ hiển thị ngay lập tức trong các mục "7 ngày gần nhất / 30 ngày gần nhất / 12 tháng gần nhất / Tất cả các thời điểm". Việc tải lên lại cùng một tệp sẽ tự động loại bỏ trùng lặp bằng các token SHA-256 của ClickHouse.

### Xuất dữ liệu Plausible lớn, tự lưu trữ (trên > 15 MB CSV)

Nếu trang web của bạn có hàng triệu bản ghi lịch sử, hãy chạy trình nhập liệu dòng lệnh (CLI) đi kèm với các tham số `CLICKHOUSE_URL` và `DATABASE_URL` được chỉ định vào phiên bản A7s của bạn:

```sh
node scripts/import-plausible.mjs \
  --site s_xxxxxxxx \
  --zip ./example_com_20261209.zip \
  --before auto
```

`--before auto` kiểm tra `events` để xác định ngày diễn ra sự kiện trực tiếp đầu tiên tại địa điểm và bỏ qua ngày đó, sau đó tự động thực hiện. Sử dụng `--dry-run` trước để xem trước số lượng hàng.

---

## Bước 3: Xác minh theo dõi kép tự động bằng cách sử dụng MCP hoặc API

Quản lý khóa và kết nối OAuth của bạn trong A7s trong mục **Cài đặt**:

- **Khóa API**: `/settings/apikeys` (tạo/huỷ `a7s_k_…` khóa, cùng với các lệnh sao chép MCP nhanh chóng). Xem [API](/vi/docs/api).
- **Các ứng dụng được kết nối (MCP)**: `/settings/connected-apps` (Các phiên OAuth cho Claude Code, Cursor, ChatGPT). Xem [Máy chủ MCP](/vi/docs/mcp).

Sau khi đã kết nối với `https://a7s.ai/mcp`, hãy sao chép đoạn hướng dẫn xác minh này và dán vào ứng dụng của bạn sau khoảng 24–72 giờ khi thực hiện theo dõi kép:

```text
Sử dụng máy chủ A7s MCP, lấy dữ liệu trong 7 ngày gần nhất cho trang web của tôi (số lượng người truy cập, số lượt xem trang, tỷ lệ thoát, thời gian truy cập, 10 trang phổ biến nhất, 10 nguồn truy cập và 10 sự kiện tùy chỉnh), và so sánh với các số liệu từ Plausible mà tôi cung cấp bên dưới. Đánh dấu bất kỳ chỉ số nào khác biệt hơn 10% và xác định nguyên nhân có thể là sự khác biệt về múi giờ, sự khác biệt giữa cookie và ID người dùng, phân biệt giữa bot/AI, hoặc sự thiếu sót trong việc ánh xạ sự kiện tùy chỉnh.
```
