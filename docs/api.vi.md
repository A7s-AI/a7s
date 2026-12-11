---
title: API
description: Đọc dữ liệu thống kê dưới dạng JSON, sử dụng API key hoặc từ một bảng điều khiển công khai.
---

API của A7s trả về các số liệu trên bảng điều khiển dưới dạng JSON: các số liệu chính, chuỗi thời gian, các trang và nguồn hàng đầu, các hệ thống AI đọc trang web của bạn, những gì đang diễn ra hiện tại và doanh thu. Mỗi điểm cuối đều chỉ có thể đọc. Thay vì viết các yêu cầu, bạn có thể sử dụng trợ lý AI bằng cách kết nối nó với [máy chủ MCP](/vi/docs/mcp), và nó sẽ trả về các số liệu tương tự.

## Lấy khóa API

Trong mục **Cài đặt → Khóa API**, chọn **Tạo khóa API**, đặt tên cho nó và sao chép khóa. Khóa chỉ hiển thị một lần: chỉ lưu trữ một bản mã (hash), vì vậy nếu khóa bị mất, không thể hiển thị lại. Bạn có thể thu hồi và tạo một khóa mới. Người sở hữu, quản trị viên và thành viên của không gian làm việc có thể tạo và thu hồi khóa; người xem có thể thấy các khóa nào đang tồn tại.

Khóa thuộc không gian làm việc, không thuộc người tạo. Khóa chỉ đọc được mọi trang web trong không gian làm việc đó, không sửa được dữ liệu, hiển thị lần sử dụng gần nhất và mất hiệu lực ngay khi bị thu hồi.

## Xác thực

Gửi khóa dưới dạng Bearer token:

```sh
curl https://a7s.ai/api/sites \
  -H "Authorization: Bearer a7s_…"
```

```json
{
  "data": [
    {
      "id": "st_4f9k2m",
      "domain": "example.com",
      "name": "Example",
      "timezone": "Asia/Shanghai",
      "workspaceId": "ws_7Hq2Lr0m"
    }
  ]
}
```

Giá trị `id` của một trang web là thông tin mà mọi điểm cuối (endpoint) thống kê đều sử dụng. Có hai cách khác để truy cập, được mô tả [dưới đây](#bảng-điều-khiển-công-cộng-và-liên-kết-chia-sẻ): một trang web có bảng điều khiển công khai có thể được truy cập mà không cần xác thực, và một liên kết chia sẻ sẽ mở các trang web mà nó bao gồm.

## Thống kê

Mỗi điểm cuối (endpoint) thống kê đều có cấu trúc như sau:

```
GET https://a7s.ai/api/sites/{site_id}/stats/{name}
```

và trả lời các câu hỏi `{ "data": …, "meta": … }`. `meta` nêu rõ các ngày đã được đọc và cách đọc (xem [Trả lời](#đáp-án)).

### Chỉ số chính

`top`: số lượng người truy cập, số lượt xem trang, số lượt truy cập do AI, tỷ lệ lưu lượng truy cập do AI, số lượng người truy cập được giới thiệu bởi trợ lý AI và doanh thu, với cùng các con số cho giai đoạn ngay trước đó.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/top?period=7d" \
  -H "Authorization: Bearer a7s_…"
```

```json
{
  "data": {
    "visitors": 25445,
    "pageviews": 36579,
    "aiVisits": 18127,
    "aiShare": 0.3314,
    "aiReferredVisitors": 10023,
    "revenueUsd": 4779,
    "previous": { "visitors": 25578, "pageviews": 37067, "aiVisits": 18706, "aiShare": 0.3354, "aiReferredVisitors": 10172, "revenueUsd": 5844 }
  },
  "meta": {
    "siteId": "st_4f9k2m",
    "timezone": "Asia/Shanghai",
    "range": { "from": "2026-12-02", "to": "2026-12-08" },
    "previousRange": { "from": "2026-11-25", "to": "2026-12-01", "until": "2026-12-01T19:52:06+08:00" },
    "dailyOnly": false,
    "source": "events",
    "rawFrom": null,
    "hasRevenue": true
  }
}
```

| Trường | Ý nghĩa |
| --- | --- |
| `visitors` | Số người truy cập không trùng lặp. |
| `pageviews` | Số lượt xem trang do người dùng thực hiện. |
| `aiVisits` | Yêu cầu từ các trình thu thập dữ liệu AI, trợ lý trí tuệ nhân tạo đọc một trang thay cho người dùng, và các tác nhân trí tuệ nhân tạo. |
| `aiShare` | `aiVisits / (pageviews + aiVisits)`từ 0 đến 1. |
| `aiReferredVisitors` | Số người truy cập không trùng lặp đến từ trợ lý AI. |
| `revenueUsd` | Số tiền thanh toán và gia hạn, trừ đi các khoản hoàn tiền, tính bằng đô la Mỹ. |

Các công cụ tìm kiếm, công cụ SEO và các bot khác không được tính vào các con số này.

### Dữ liệu theo chuỗi thời gian

`timeseries`: một điểm dữ liệu mỗi giờ, ngày hoặc tháng, hiển thị lượt truy cập của người thật và AI cạnh nhau.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/timeseries?period=30d&metric=pageviews" \
  -H "Authorization: Bearer a7s_…"
```

`metric` chọn chỉ số của chuỗi dữ liệu người thật: `visitors` (mặc định), `pageviews`, `events`, `aiReferredVisitors` hoặc `revenueUsd`. `interval` là `hour` (tối đa 31 ngày), `day` (tối đa 1100 ngày), `week` hoặc `month`. Mặc định chia theo giờ cho khoảng một hoặc hai ngày, theo ngày cho khoảng tối đa 92 ngày, theo tháng cho khoảng dài hơn. Mỗi điểm có dạng `{ "t": …, "human": …, "ai": … }`.

### Giá trị cao nhất

`breakdown`: các giá trị của một chiều, sắp xếp theo thứ tự lớn nhất: trang đích, nguồn, quốc gia, chiến dịch, các tác nhân AI, v.v.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/breakdown?period=7d&dim=page&lens=ai&limit=5" \
  -H "Authorization: Bearer a7s_…"
```

`dim` là một trong các [thông số](#bộ-lọc-và-chiều-phân-tích). `limit` có thể chọn từ 1 đến 1000 hàng (mặc định là 100), `offset` bỏ qua các hàng để chuyển sang trang tiếp theo, `search` giữ lại các giá trị chứa văn bản, và `orderBy` sắp xếp theo `visitors`, `pageviews` hoặc `aiVisits`. Mỗi hàng có `key`, `visitors`, `pageviews`, `aiVisits` và `revenueUsd`; doanh thu được phân bổ theo lần tiếp xúc đầu tiên của người mua và chỉ áp dụng cho nguồn, kênh, trang đích và quốc gia.

### Công cụ đọc bằng trí tuệ nhân tạo

`ai-readers`: trình tự các máy khách tự động đọc trang web, với một dòng cho mỗi tác tử, bao gồm nhà cung cấp, phân loại (`ai_crawler`, `ai_fetch`, `ai_agent` hoặc `bot` cho các bot khác), số lần truy cập, các trang đã đọc và thời điểm lần cuối truy cập.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/ai-readers?period=30d" \
  -H "Authorization: Bearer a7s_…"
```

### Hiện tại

`realtime`: danh sách người dùng và máy khách AI đang hoạt động trong 5 phút qua và 30 phút qua, theo từng phút.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/realtime" \
  -H "Authorization: Bearer a7s_…"
```

Để xem người truy cập trong 30 phút qua đến từ đâu hoặc đọc gì, gọi `breakdown` hoặc `ai-readers` với `period=realtime`.

### Doanh thu

`revenue`: Doanh thu theo nguồn máy khách ban đầu, cùng với số lượng đơn hàng và hoàn trả.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/revenue?period=month&by=channel" \
  -H "Authorization: Bearer a7s_…"
```

`by` là `source` (mặc định), `channel`, `page` (trang đích) hoặc `country`. Xem [Doanh thu](/vi/docs/revenue) để biết cách báo cáo thanh toán và phân bổ doanh thu theo nguồn.

### Phiên truy cập

`sessions`: Các chỉ số chất lượng phiên người dùng trong khoảng thời gian (số lượt truy cập, số lượt xem trên mỗi lượt truy cập, tỷ lệ thoát, thời lượng trung bình của mỗi lượt truy cập tính bằng giây, cùng với chiều sâu cuộn và thời gian hoạt động trên trang, tùy chọn), với `previous` cho khoảng thời gian so sánh. Trả về `null` cho các khoảng thời gian nằm ngoài phạm vi lưu giữ sự kiện thô.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/sessions?period=30d&compare=dow" \
  -H "Authorization: Bearer a7s_…"
```

Tín hiệu `engagement` thụ động do `data-scroll-depth` gửi không được tính vào số phiên hoặc tỷ lệ thoát.

### Google Search Console

`gsc`: chỉ số tìm kiếm tự nhiên, các truy vấn hàng đầu, trang đích liên kết với người dùng A7s/đọc từ AI/doanh thu, và tất cả 4 bộ radar SEO tự động (yêu cầu kết nối với Google Search Console theo [Tích hợp](/vi/docs/integrations)).

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/gsc?period=30d&view=opportunities" \
  -H "Authorization: Bearer a7s_…"
```

`view` là `summary` (mặc định), `timeseries`, `queries`, `pages`, `countries`, `devices`, hoặc `opportunities`. Các tham số tùy chọn: `limit`, `offset`, `search`, `page` (cho `queries`), và `orderBy` (`clicks`, `impressions`, `ctr`, `position`).

### Công cụ thu thập dữ liệu từ Cloudflare và trí tuệ nhân tạo

`cloudflare`: lưu trữ vĩnh viễn lưu lượng truy cập Cloudflare ở các điểm cuối, tỷ lệ khớp cache, trình thu thập dữ liệu AI không sử dụng JavaScript, và các đường dẫn lỗi `4xx`/`5xx` được kiểm tra chéo với số lượt nhấp trong GSC (kế hoạch Pro với Cloudflare được kết nối thông qua [Tích hợp](/vi/docs/integrations)).

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/cloudflare?period=30d&view=crawlers" \
  -H "Authorization: Bearer a7s_…"
```

`view` là `summary` (mặc định), `timeseries`, `crawlers`, hoặc `paths`. Khi `view=paths`, vui lòng nhập `kind=ai_crawl`, `error_4xx`, hoặc `error_5xx` (cùng với tùy chọn `limit`).

## Thời gian và so sánh

Ngày được tính là ngày trong múi giờ của trang web, bao gồm cả hai đầu. Cung cấp một giá trị có tên là `period` hoặc `from` và `to`:

| Tham số | Giá trị |
| --- | --- |
| `period` | `today`, `yesterday`, `month` (từ ngày 1), `year` (từ ngày 1 tháng 1), hoặc một số ngày tính đến ngày hôm nay: `7d`, `30d`, `90d`… Giá trị mặc định là `30d`. |
| `from`, `to` | Ngày theo định dạng `YYYY-MM-DD`, cách nhau tối đa 3660 ngày. |
| `period=realtime` | 30 phút cuối, dành cho người dùng `breakdown` và `ai-readers`. |
| `compare` | Đối với `top` và `sessions`: `previous` (thời kỳ trước mặc định, cùng độ dài), `dow` (cùng ngày trong tuần, được dịch chuyển lại trong khoảng 7 ngày), hoặc `yoy` (cùng ngày trong lịch một năm trước). |

Trong khi một khoảng thời gian vẫn còn, giai đoạn so sánh kết thúc vào cùng một thời điểm trong ngày: 10:30, `today` được so sánh với `compare=dow`, và so sánh này kéo dài đến 10:30, tương ứng với cùng một ngày trong tuần như tuần trước. `meta.previousRange.until` cho biết thời điểm kết thúc so sánh.

## Ống kính

`lens` xác định những gì được tính, và mỗi số vẫn giữ nguyên ý nghĩa của nó:

| `lens` | Số lượng |
| --- | --- |
| `all` (mặc định) | con người và trí tuệ nhân tạo |
| `human` | chỉ dành cho người; `aiVisits` là 0 |
| `ai` | Chỉ sử dụng AI; các số liệu liên quan đến con người là 0 |

## Bộ lọc và chiều phân tích

`filter` giới hạn phạm vi được tính, tương tự như `dimension:operator:value`, và có thể lặp lại:

```
filter=country:is:US&filter=page:contains:/docs&filter=page:is_not:/admin
```

Các bộ lọc trên các chiều khác nhau phải đều đúng; nhiều bộ lọc `is` trên một chiều có thể khớp với bất kỳ giá trị nào. Các toán tử là `is`, `is_not`, `contains` và `is_not_contains`. Khi phân tích `dim=prop_key`, có thể truyền các giá trị tùy chọn `propKey=<name>` để liệt kê các giá trị cho thuộc tính tùy chỉnh đó.

| Chiều phân tích | Giá trị |
| --- | --- |
| `source` | Nguồn gốc của người dùng: `Google`, `ChatGPT`, `Direct`, hoặc miền liên quan. |
| `channel` | `direct`, `search`, `ai`, `social`, `referral`, `email`, `paid` |
| `campaign`, `utm_source`, `utm_medium`, `utm_content`, `utm_term` | Các thông số UTM được ghi nhận khi truy cập trang web (dữ liệu thô). |
| `page` | Một con đường, ví dụ như `/pricing`. |
| `entry_page`, `exit_page` | Đường dẫn trang đầu/cuối của mỗi phiên người thật (chỉ dùng cho breakdown, cần sự kiện thô). |
| `country`, `region`, `city` | Mã quốc gia ISO hai chữ (`US`), tên khu vực/tỉnh và tên thành phố. |
| `device` | `desktop`, `mobile`, `tablet` |
| `browser`, `browser_version` | Tên trình duyệt (`Chrome`) và phiên bản chính. |
| `os`, `os_version` | Tên hệ điều hành (`iOS`, `macOS`, `Windows`) và phiên bản. |
| `agent` | Một máy khách hoặc bot dựa trên trí tuệ nhân tạo, ví dụ như `GPTBot` hoặc `ClaudeBot`. |
| `event` | `pageview` hoặc tên của [sự kiện tùy chỉnh](/vi/docs/custom-events). |
| `prop_key` | Các khóa (hoặc giá trị) của thuộc tính sự kiện tùy chỉnh (khi `propKey` được đặt). |

Khoản thanh toán chỉ chứa nguồn, kênh, trang đích và quốc gia. Nếu lọc theo chiều khác, doanh thu là `null`.

## Đáp án

Câu trả lời là ở định dạng JSON và có thể được sử dụng lại trong vòng 30 giây. Mỗi câu trả lời về một khoảng thời gian sẽ cung cấp cho bạn, trong `meta`:

| Trường | Ý nghĩa |
| --- | --- |
| `source` | `events` khi các số liệu đến từ các sự kiện thô, với số lượng duy nhất chính xác; `daily` khi các số liệu đến từ tổng hàng ngày, với số lượng duy nhất là ước tính, dao động khoảng 0,5%. |
| `dailyOnly` | `true` Khi khoảng thời gian bắt đầu trước thời điểm các sự kiện thô lâu đời nhất của trang web. Khoảng thời gian như vậy chỉ được đọc từ tổng số hàng ngày: các bộ lọc, chiến dịch và dữ liệu theo giờ bị loại bỏ. |
| `rawFrom` | Ngày đầu tiên có sự kiện thô, hoặc `null` khi sự kiện thô được giữ vĩnh viễn. |
| `hasRevenue` | `false` nếu trang web chưa từng báo cáo doanh thu, để có thể ẩn doanh thu thay vì hiển thị $0. |

Thời gian giữ sự kiện thô tùy theo gói; xem [Gói dịch vụ và giới hạn](/vi/docs/plans-and-limits). Tổng số liệu hằng ngày được giữ vĩnh viễn trên mọi gói.

## Bảng điều khiển công cộng và liên kết chia sẻ

Khi bảng điều khiển của một trang web được công khai, tất cả các điểm truy cập thống kê sẽ trả về kết quả mà không cần xác thực, dựa trên ID của trang web.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/top?period=7d"
```

Doanh thu chỉ hiển thị trên bảng điều khiển công khai khi chủ sở hữu quyết định hiển thị nó. Trước đó, các trường doanh thu sẽ hiển thị `null`, `meta.hasRevenue` hiển thị `false`, và điểm cuối doanh thu sẽ trả về `revenue_hidden`. Các khoản thanh toán cũng không được tính là sự kiện, và bộ lọc trên sự kiện `revenue` sẽ trả về `revenue_hidden`, do đó, số lượng đơn hàng cũng vẫn được giữ riêng tư. Bảng điều khiển công khai không được liệt kê bởi `/api/sites`, và việc đưa nó trở lại chế độ riêng tư sẽ đóng nó ngay lập tức.

Một liên kết chia sẻ mở một trang web, hoặc tất cả các trang web của một không gian làm việc, cho những người dùng không có tài khoản, bất kể bảng điều khiển có công khai hay không. Đối với liên kết trình duyệt, A7s truyền token vào phần URL (`#auth=a7s_share_…`) để nó không bị rò rỉ trong tiêu đề tham chiếu hoặc nhật ký máy chủ. Đối với các cuộc gọi API, hãy truyền token theo `?share=a7s_share_…` hoặc dưới dạng token "bearer". Một liên kết có thể yêu cầu mật khẩu, được gửi theo `X-Share-Password`, và có thể ẩn doanh thu, tương tự như trên. Một liên kết sẽ ngừng hoạt động khi nó bị thu hồi.

Để nhúng bất kỳ bảng điều khiển công cộng hoặc liên kết chia sẻ nào vào một `<iframe>`, hãy thêm `?embed=true` (tùy chọn `&theme=light|dark&background=transparent` hoặc một mã màu thập lục phân như `%23ffffff`). Chế độ nhúng sẽ loại bỏ thanh điều hướng và phần chân trang và cho phép tạo khung.

### Huy hiệu SVG hiển thị người truy cập theo thời gian thực

Bất kỳ trang web nào có bảng điều khiển công khai cũng sẽ hiển thị một biểu tượng SVG có thể lưu lại, mà bạn có thể tích hợp trực tiếp vào tệp README của GitHub hoặc phần chân trang của trang web mà không cần thông tin đăng nhập.

```markdown
![Phân tích theo thời gian thực](https://a7s.ai/api/sites/st_4f9k2m/badge.svg?theme=dark&metric=auto)
```

Các tham số truy vấn được hỗ trợ: `theme=dark|light` và `metric=auto|live|30d`.

### Phiên bản dành cho nền tảng công cộng

Kiểm tra phiên bản phát hành đang hoạt động (CalVer, không xác thực, hỗ trợ CORS) tại:

```sh
curl "https://a7s.ai/api/version"
# {"version":"v2026.12.10.20","releasedAt":"2026-12-10T...Z"}
```

## Lỗi

Phản hồi từ chối có định dạng thống nhất:

```json
{ "error": { "code": "invalid_range", "message": "\"to\" must not be earlier than \"from\".", "parameter": "to" } }
```

`code` là mã ổn định để chương trình xử lý; `message` dành cho người đọc; `parameter` chỉ tên tham số sai nếu có.

| Trạng thái | Mã | Khi |
| --- | --- | --- |
| 400 | `invalid_parameter`, `invalid_range`, `invalid_filter`, `invalid_dimension`, `invalid_metric`, `invalid_option`, `range_too_long` | Một tham số không xác định, bị lặp lại hoặc không được chấp nhận; thông báo cho biết điều đó. |
| 400 | `filters_unavailable`, `dimension_unavailable`, `interval_unavailable` | Một bộ lọc, phân tích chiến dịch hoặc số điểm theo giờ trong các ngày cụ thể, chỉ bao gồm tổng số hàng ngày. |
| 401 | `unauthorized`, `invalid_api_key`, `invalid_share_token`, `share_password_required` | Không có thông tin xác thực cho một trang web không công khai, hoặc thông tin xác thực không hợp lệ. |
| 403 | `revenue_hidden` | Thông tin xác thực này không có quyền xem doanh thu. |
| 404 | `site_not_found` | Trang web không tồn tại, hoặc thông tin xác thực của bạn không có quyền đọc trang web đó. |
| 429 | `rate_limited` | Quá nhiều yêu cầu; `Retry-After` cho biết thời điểm nên thử lại. |
| 503 | `unavailable` | Thông tin thống kê có thể không sẵn hoặc đang bận; `Retry-After`, khi có, sẽ cho biết thời điểm nên thử lại. |
| 504 | `query_timeout` | Câu hỏi này mất hơn 15 giây; hãy giảm phạm vi tìm kiếm hoặc loại bỏ các bộ lọc. |

Các tham số không xác định sẽ bị từ chối thay vì bỏ qua, do đó, một bộ lọc bị gõ sai sẽ không thể trả về các số không được lọc một cách lặng lẽ.

## Giới hạn tốc độ

| Cái gì | Giới hạn |
| --- | --- |
| Số lượng yêu cầu cho mỗi khóa API | 60 trong khoảng 10 giây và 600 mỗi giờ, được chia sẻ với máy chủ MCP. |
| Yêu cầu theo mỗi địa chỉ máy khách | 600 mỗi phút, dù có hay không có thông tin xác thực |
| Truy vấn breakdown có `search` theo mỗi địa chỉ máy khách | 60 mỗi phút, là giới hạn bổ sung bên cạnh các giới hạn trên |
| Truy vấn tới một bảng điều khiển công khai hoặc các liên kết chia sẻ của nó | 4 truy vấn đồng thời, thêm một số truy vấn chờ; vượt mức trả `429` kèm `Retry-After` |
| Lần thử mật khẩu của liên kết chia sẻ | 10 lần trong 10 phút theo mỗi địa chỉ và 100 lần mỗi giờ theo mỗi liên kết |
| Số hàng | Tối đa 1000 mỗi phản hồi breakdown hoặc doanh thu, 500 cho AI readers |
