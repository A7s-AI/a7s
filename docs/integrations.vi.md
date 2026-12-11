---
title: Tích hợp
description: Kết nối Google Search Console, Cloudflare, Google Analytics 4 và Waffo, Stripe, Creem hoặc Dodo Payments – thủ công hoặc bằng một lệnh duy nhất cho trình duyệt AI.
---

Kết nối các nguồn dữ liệu bên ngoài một lần trong **Cài đặt → Tích hợp** (`/settings/integrations`) và đồng bộ chúng trên tất cả các trang web trong không gian làm việc của bạn. Mỗi kết nối chỉ sử dụng thông tin đăng nhập hoặc webhook đã được xác minh.

| Tích hợp | Truy cập | Nó mở ra những cơ hội nào | Sao lưu và lịch sử |
| --- | --- | --- | --- |
| [Google Search Console](#google-search-console) | Google OAuth (`webmasters.readonly`) | Lượt nhấp, lượt hiển thị, CTR, vị trí, truy vấn và trang phổ biến, công cụ phát hiện cơ hội SEO | Lấy 30 ngày trong vài giây, tự động bổ sung dữ liệu 16 tháng trong khoảng 2–3 phút, cập nhật mỗi ngày (Google chậm 24–48 giờ) |
| [Cloudflare](#cloudflare) | Mã API chỉ đọc (`Zone:Read`, `Analytics:Read`) | Tỷ lệ lưu lượng truy cập biên, tỷ lệ tìm kiếm trong bộ nhớ cache, số lượng đường dẫn 4xx/5xx, xác minh trình duyệt và tác nhân AI | Đồng bộ hóa mỗi 6 giờ; Lưu trữ miễn phí với trình thu thập dữ liệu 24 giờ / lưu trữ vĩnh viễn 30 ngày; Lưu trữ trả phí lên đến 365 ngày + trình thu thập dữ liệu 7 ngày |
| [Google Analytics 4](#google-analytics-4) | OAuth của Google `analytics.readonly` | Khách du lịch lịch sử, số lượt xem trang, nguồn, quốc gia, thiết bị và trang đích | Nhập liệu một lần với ngày chuyển đổi tự động, đảm bảo dữ liệu từ A7s không bị đếm trùng. |
| [Waffo, Stripe, Creem, Dodo Payments](#waffo-stripe-creem-dodo-payments) | Webhook đã được xác thực + khóa API trực tiếp (RSA không cần mật khẩu cho Waffo; webhook tự động cho Waffo và Dodo) | Doanh thu thuần, doanh số mới so với doanh số gia hạn, tiền hoàn trả và doanh thu theo nguồn. | Webhooks theo thời gian thực + Kiểm tra giao hàng trực tiếp + Khả năng hoàn trả trong 365 ngày và đối chiếu trong 6 giờ |

> **Đối với các tác nhân AI:** Trang này cũng được cung cấp dưới dạng Markdown thuần túy tại `https://a7s.ai/vi/docs/integrations.md` và được lập chỉ mục tại `https://a7s.ai/llms.txt`. Bên trong ứng dụng A7s, `/settings/integrations` cũng có một ô **"Yêu cầu tác nhân sao chép"** được điền sẵn với các tên miền và URL cài đặt thực tế của không gian làm việc của bạn.

## Kết nối tự động với một trợ lý dựa trên trí tuệ nhân tạo

Nếu bạn sử dụng **Claude Code (cùng với Chrome DevTools / trình duyệt MCP)**, **OpenClaw**, **Cursor**, **Codex**, hoặc bất kỳ trình AI nào có khả năng điều khiển trình duyệt, bạn có thể chuyển toàn bộ quy trình chỉ bằng một lệnh. Sao chép lệnh bên dưới, dán vào trình AI của bạn, và chỉ thực hiện khi trình duyệt yêu cầu bạn đăng nhập hoặc hoàn thành xác thực hai yếu tố (2FA).

```text
Giúp tôi kết nối các ứng dụng làm việc trên A7s trong trình duyệt.

Tài liệu tham khảo (dạng Markdown chỉ đọc): https://a7s.ai/vi/docs/integrations.md
Trung tâm tích hợp không gian làm việc: https://a7s.ai/settings/integrations

Quy trình làm việc:
1. Mở https://a7s.ai/settings/integrations trong trình duyệt. Nếu tôi chưa đăng nhập vào A7s, hãy tạm dừng và yêu cầu tôi đăng nhập trước. Kiểm tra các trang web và các tích hợp đã được kết nối trong không gian làm việc.
2. Công cụ Google Search Console:
   - Nhấn vào "Kết nối Google Search Console".
   - Nếu Google yêu cầu chọn một tài khoản, đăng nhập hoặc hoàn thành xác thực hai yếu tố (2FA), hãy tạm dừng và để tôi thực hiện.
   - Chấp thuận quyền truy cập Search Console chỉ đọc. Khi trở lại A7s, hệ thống sẽ tự động liên kết các trang web liên quan và bắt đầu quá trình "lấp đầy" kéo dài 16 tháng.
   - Kiểm tra bảng "Các trang web làm việc": nếu có bất kỳ trang web nào vẫn cần chọn thuộc tính thủ công, hãy chọn thuộc tính phù hợp và áp dụng.
3. Cloudflare (Công cụ tìm kiếm dựa trên biên và AI):
   - Sử dụng mẫu API token đã được điền trước của Cloudflare (Zone:Read + Analytics:Read, tất cả các zone):
     https://dash.cloudflare.com/profile/api-tokens?permissionGroupKeys=%5B%7B%22key%22%3A%22zone%22%2C%22type%22%3A%22read%22%7D%2C%7B%22key%22%3A%22analytics%22%2C%22type%22%3A%22read%22%7D%5D&name=A7s%20Analytics%20(Read-Only)&accountId=*&zoneId=all
   - Nếu Cloudflare yêu cầu đăng nhập hoặc thực hiện kiểm tra bảo mật, hãy tạm dừng và cho tôi hoàn thành.
   - Nhấn "Tiếp tục đến tóm tắt" -> "Tạo Token", sao chép token đã tạo, dán vào trường Token của Cloudflare trên A7s (ở /settings/integrations) (hoặc trực tiếp trên /dashboard/sites/<siteId>/settings#cloudflare nếu trang web thuộc về một tài khoản Cloudflare thứ hai), và gửi.
   - Ngay lập tức đóng tab token của Cloudflare sau khi lưu.
4. Google Analytics 4 (tùy chọn nhập dữ liệu lịch sử):
   - Nhấn vào "Kết nối Google Analytics" trong /settings/integrations#ga4 và hoàn thành quá trình ủy quyền chỉ đọc của Google.
   - Đối với mỗi trang web có lịch sử GA4 để nhập, hãy mở /dashboard/sites/<siteId>/settings#ga4-import, xác nhận thuộc tính GA4 đã tự động khớp và ngày chuyển đổi "Bỏ qua ngày từ/sau" đã tự động điền (để tránh đếm ngày A7s trùng lặp), và nhấp vào "Nhập lịch sử GA4".
5. Doanh thu từ thanh toán (Waffo Pancake / Stripe / Creem / Dodo Payments):
   - Đối với Waffo Pancake: nhấp vào /settings/integrations#payments "Thêm tài khoản Waffo" và nhập Mã nhà cung cấp + Khóa riêng của nhà sản xuất một lần để tự động khớp với tất cả các cửa hàng Waffo trong không gian làm việc của bạn, tự động đăng ký webhook và khôi phục lại lịch sử doanh thu trong 365 ngày; hoặc, đối với chế độ webhook duy nhất không cần khóa, mở tab /dashboard/sites/<siteId>/settings#payments -> Waffo của mỗi trang web, nhấp vào "Kích hoạt webhook Waffo (không cần khóa bí mật)" (A7s xác minh chữ ký bằng khóa công khai RSA tích hợp của Waffo), và đăng ký URL đó trong Waffo cho `order.completed`, `subscription.payment_succeeded` và `refund.succeeded`.
   - Đối với Dodo Payments: mở tab /dashboard/sites/<siteId>/settings#payments -> Dodo Payments trên mỗi trang web, dán khóa API Live của bạn và lưu – A7s tự động đăng ký webhook, lưu bí mật ký tên cho Webhooks tiêu chuẩn `whsec_` và khôi phục lịch sử 365 ngày (hoặc sử dụng chế độ chỉ sử dụng webhook với `payment.succeeded` và `refund.succeeded`).
   - Đối với Stripe / Creem: mở từng trang web /dashboard/sites/<siteId>/settings#payments, dán khóa API trực tiếp của bạn (mẫu chỉ đọc được do Stripe cung cấp: https://dashboard.stripe.com/apikeys/create?name=A7s%20Analytics%20(Read-Only&Quyền truy cập[]=rak_charge_read&quyền[]=rak_refund_read&quyền[]=đọc_hóa_đơn_rak&quyền[]=rak_checkout_session_read) để có khả năng hoàn tiền tức thì trong vòng 365 ngày và đồng bộ hóa trong vòng 6 giờ, đồng thời đăng ký URL webhook được tạo ra và bí mật ký để nhận cập nhật theo thời gian thực.
   - Nếu mã nguồn ứng dụng của tôi được mở trong phiên này, cũng vui lòng truyền giá trị `metadata: { a7s_visitor_id: window.a7s?.('visitor') ?? '' }` khi tạo các giao dịch thanh toán (và cho phép sử dụng danh sách `a7s_visitor_id` trong bất kỳ bộ lọc dữ liệu phía sau nào), để doanh thu được phân bổ cho nguồn truy cập của từng người dùng.
6. Xác minh dữ liệu trực tiếp:
   - Mở trang điều khiển của từng trang web đã kết nối. Khi kiểm tra Google Search Console, hãy chuyển ngày hiển thị thành "7 ngày gần nhất" hoặc "30 ngày gần nhất" (Lưu ý: Google có thể có độ trễ trong việc cung cấp dữ liệu từ GSC, khoảng 24-48 giờ).
   - Cung cấp một bản tóm tắt ngắn gọn về tất cả các trang web và tích hợp liên quan, cũng như bất kỳ công việc nào còn lại cần hoàn thành.

Quy tắc an toàn nghiêm ngặt:
- Tuyệt đối không in, hiển thị, ghi log hoặc chia sẻ bất kỳ token API của Cloudflare, khóa Stripe hoặc bí mật chữ ký webhook nào trong kết quả trò chuyện hoặc các tệp tin.
- Tuyệt đối không bỏ qua các màn hình đăng nhập, yêu cầu xác thực hai yếu tố (2FA) hoặc CAPTCHA; hãy tạm dừng ngay lập tức và yêu cầu tôi hoàn thành chúng trong trình duyệt.
```

## Google Search Console

Việc kết nối Google Search Console sẽ hiển thị trực tiếp số lượng lượt truy cập từ tìm kiếm tự nhiên, số lần hiển thị, tỷ lệ nhấp chuột trung bình, vị trí trung bình, các truy vấn hàng đầu, các trang đích hàng đầu và bốn chỉ số cơ hội SEO (**Số lần hiển thị cao / tỷ lệ nhấp chuột thấp**, **Kết quả nhanh chóng**, **Số lượng truy vấn giảm**, và **Cạnh tranh**) trên bảng điều khiển của mỗi trang web.

### Cài đặt thủ công

1. Mở `/settings/integrations` (hoặc trang **Cài đặt → Google Search Console** của một trang web cụ thể tại `/dashboard/sites/<siteId>/settings#gsc`).
2. Nhấn vào **Kết nối Google Search Console**.
3. Chọn tài khoản Google sở hữu các thuộc tính Search Console đã được xác minh của bạn và phê duyệt phạm vi đọc-chỉ (`https://www.googleapis.com/auth/webmasters.readonly`).
4. Khi bạn trở lại A7s, tất cả các trang web tương ứng trong không gian làm việc của bạn (bao gồm cả các trang web được cấu hình với **tên miền Alias**) sẽ tự động kết nối và bắt đầu đồng bộ ngay lập tức.
5. Nếu một trang web đang hoạt động dưới một tài khoản Google thứ hai, hãy nhấp vào **Kết nối một tài khoản Google khác**. Bạn cũng có thể mở rộng **Nhập các trang web chưa thêm** để tạo trang web A7s trực tiếp từ các thuộc tính đã xác minh trong Search Console.

### Phạm vi thời gian và bù thiếu

- **Dữ liệu tìm kiếm của Google trong vòng 24-48 giờ:** Google Search Console không hiển thị dữ liệu tìm kiếm hàng ngày. Khi chọn **Hôm nay** trên trang chủ, bạn thường sẽ không thấy bất kỳ dòng nào từ Google Search Console; thay vào đó, hãy chọn **7 ngày qua**, **30 ngày qua**, hoặc thời gian dài hơn.
- **Tự động hoàn nguyên 16 tháng:** Quá trình ban đầu sẽ thu thập 30 ngày cuối trong vài giây, sau đó tự động hoàn nguyên lại lịch sử còn lại (tối đa 16 tháng theo chính sách lưu trữ của Google) trong khoảng 2-3 phút tiếp theo.
- **Đồng bộ hóa liên tục:** Các trang web được kết nối sẽ tự động cập nhật theo lịch trình hàng ngày, hoặc bất cứ khi nào bạn nhấp vào nút **Đồng bộ hóa ngay lập tức**.

## Cloudflare

Kết nối với Cloudflare giúp A7s có khả năng giám sát chi tiết lưu lượng truy cập mà không thực thi JavaScript, bao gồm: trình duyệt AI đã được xác minh (`GPTBot`, `ClaudeBot`, `PerplexityBot`, `OAI-SearchBot`, `Google-Extended`, v.v.), bot của công cụ tìm kiếm, tỷ lệ "hit" của bộ nhớ cache, băng thông và các đường dẫn lỗi `4xx`/`5xx`.

### Cài đặt thủ công

1. Mở `/settings/integrations` và cuộn xuống đến **Cloudflare**, hoặc mở mục **Cài đặt → Cloudflare** của trang web `/dashboard/sites/<siteId>/settings#cloudflare`.
2. Nhấn **Tạo token chỉ đọc**: thao tác này sẽ mở ra mẫu mẫu được điền sẵn của Cloudflare với hai quyền chỉ đọc duy nhất trên tất cả các vùng (vùng `Zone:Read` và `Zone Analytics:Read`):
   ```text
   https://dash.cloudflare.com/profile/api-tokens?permissionGroupKeys=%5B%7B%22key%22%3A%22zone%22%2C%22type%22%3A%22read%22%7D%2C%7B%22key%22%3A%22analytics%22%2C%22type%22%3A%22read%22%7D%5D&name=A7s%20Analytics%20(Read-Only)&accountId=*&zoneId=all
   ```
   A7s không thể chỉnh sửa các bản ghi DNS, quy tắc tường lửa, người dùng hoặc bất kỳ cài đặt vùng nào.
3. Trong Cloudflare, nhấp vào **Tiếp tục đến tóm tắt** → **Tạo token** → **Sao chép**.
4. Dán mã token vào A7s và nhấp vào **Kết nối token**. Các trang web liên kết sẽ tự động kết nối và bắt đầu đồng bộ hóa ngay lập tức.
5. **Nhiều tài khoản Cloudflare:** Nếu trang web sử dụng tên miền trong một tài khoản Cloudflare khác, hãy mở trang web đó và chọn **Cài đặt → Cloudflare** `#cloudflare`, sau đó dán một token đọc-chỉ bổ sung trực tiếp. Ứng dụng A7s hỗ trợ nhiều token Cloudflare cho mỗi không gian làm việc.

### Phạm vi thời gian và giới hạn gói dịch vụ Cloudflare

- **Khu vực miễn phí:** API GraphQL của Cloudflare lưu giữ **24 giờ** nhật ký thu thập và lỗi thích ứng, cũng như **30 ngày** nhật ký hàng ngày. Ảnh chụp A7s mỗi 6 giờ và lưu trữ tất cả dữ liệu vĩnh viễn trong ClickHouse, vì vậy, dữ liệu sẽ được cập nhật liên tục từ ngày bạn kết nối.
- **Khu vực công nghiệp/doanh nghiệp/khu kinh tế:** A7s tự động bù đắp đến **365 ngày** vận tải đường biên và đến **7 ngày** của trình duyệt AI thích ứng `4xx`/`5xx` quá trình phân tích đường dẫn trên Connect, sau đó tiếp tục lưu trữ dữ liệu sau mỗi 6 giờ.

## Google Analytics 4

Nhập dữ liệu lưu lượng truy cập lịch sử từ Google Analytics 4 để các biểu đồ dài hạn của bạn hiển thị xu hướng trong nhiều năm, cùng với dữ liệu thời gian thực từ A7s.

### Cài đặt thủ công

1. Mở `/settings/integrations#ga4` và nhấp vào **Kết nối Google Analytics** (quyền truy cập chỉ đọc `https://www.googleapis.com/auth/analytics.readonly`).
2. Mở trang web mà bạn muốn nhập vào tại `/dashboard/sites/<siteId>/settings#ga4-import`.
3. Xác nhận thuộc tính GA4 được tự động khớp (A7s kiểm tra cả tên miền chính và các **tên miền phụ** đã được cấu hình).
4. Xem lại khoảng thời gian và **Bỏ qua các ngày từ/sau**:
   - A7s tự động phát hiện ngày sớm nhất mà nó đã có dữ liệu theo dõi cho trang web và tự động điền vào ô **Ngày bỏ qua từ/sau** với ngày chuyển đổi đó, đồng thời đặt phạm vi nhập liệu mặc định là 2 năm ngay trước đó.
   - Bất kỳ ngày nào sau ngày chuyển đổi đều bị bỏ qua, do đó, các chỉ số A7s thực tế không bao giờ được tính trùng lặp.
5. Nhấn vào **Nhập lịch sử GA4**. Việc nhập dữ liệu là có thể thực hiện nhiều lần – việc thực hiện lại cùng một khoảng thời gian sẽ thay thế các dòng dữ liệu GA4 trước đó cho những ngày đó mà không trùng lặp.

Để thay `gtag.js` bằng script A7s trong mã nguồn trang web, xem [Chuyển từ Google Analytics 4](/vi/docs/migrate/google-analytics). Nếu đang dùng Plausible, xem [Chuyển từ Plausible](/vi/docs/migrate/plausible) để nhập lịch sử từ tệp `.zip` bằng một lần nhấp và lấy câu lệnh cho tác tử AI thực hiện toàn bộ quy trình.

## Waffo, Stripe, Creem, Dodo Payments

Kết nối trực tiếp với nhà cung cấp thanh toán của bạn để A7s tự động ghi lại các thanh toán đã xác minh, gia hạn đăng ký và hoàn tiền – không cần mã webhook tùy chỉnh. Mỗi kết nối đều hỗ trợ **khả năng truy xuất lịch sử 365 ngày**, **tự động đối chiếu trong 6 giờ**, **bảo vệ khóa chế độ thử nghiệm** và một **người kiểm tra giao hàng Webhook trực tiếp** trong cài đặt trang web.

### Cài đặt nhanh cho Waffo Pancake (được khuyến nghị)

Waffo Pancake hỗ trợ hai chế độ cài đặt:

- **Lựa chọn 1: Đồng bộ hóa nhiều cửa hàng trong Workspace (tự động hóa thông qua webhook + bù thiếu trong 365 ngày):**
  1. Mở `/settings/integrations#payments` và nhấp vào **Thêm tài khoản Waffo**.
  2. Nhập **ID của nhà cung cấp** (`MER_…`) và **khóa API riêng tư** (đã mã hóa bằng AES-256-GCM khi không hoạt động; được sử dụng cho việc truy vấn dữ liệu GraphQL và đăng ký webhook).
  3. A7s có thể tìm thấy tất cả các cửa hàng thuộc nhà cung cấp đó, tự động khớp các trang web trong không gian làm việc của bạn, tự động đăng ký webhook thanh toán, và ghi lại lịch sử thanh toán thành công lên đến **365 ngày** (được phân loại chính xác thành thanh toán mới và gia hạn thông qua `periodNumber`), cũng như hoàn trả, cùng với đồng bộ hóa đối chiếu trong vòng 6 giờ.
- **Lựa chọn 2: Chế độ chỉ sử dụng webhook, không cần khóa bí mật:**
  1. Mở trang web `/dashboard/sites/<siteId>/settings#payments` và chuyển sang tab **Waffo**.
  2. Nhấn **Kích hoạt Webhook Waffo (không cần khóa bí mật)** — A7s tự động xác minh `X-Waffo-Signature: t=...,v1=...` bằng cách sử dụng khóa công khai RSA chính thức của Waffo.
  3. Dán URL đã tạo vào các Webhooks của Waffo Store và đánh dấu `order.completed`, `subscription.payment_succeeded` và `refund.succeeded`.

### Cài đặt nhanh của Dodo Payments (tự động hóa thông qua webhook + tích lũy dữ liệu trong 365 ngày)

1. Mở `/dashboard/sites/<siteId>/settings#payments` và chọn **Dodo Payments**.
2. Dán **chìa khóa API trực tiếp** của bạn (từ bảng điều khiển Dodo Payments → Nhà phát triển → Chìa khóa API) và nhấp vào **Lưu & kết nối**.
3. A7s tự động đăng ký điểm cuối webhook của mình trong Dodo Payments cho `payment.succeeded` và `refund.succeeded`, tải xuống và mã hóa bí mật ký **Standard Webhooks** (`whsec_…`), và bắt đầu quá trình **lưu trữ lịch sử trong 365 ngày** + đối chiếu trong 6 giờ.
4. *(Chế độ chỉ sử dụng webhook - tùy chọn)* Nhấn vào **Tạo URL webhook**, đăng ký nó trong Dodo Payments cho `payment.succeeded` và `refund.succeeded`, và dán `whsec_…` (bí mật ký) vào A7s.

### Thiết lập Stripe và Creem

1. Mở trang **Cài đặt → Doanh thu từ thanh toán** tại `/dashboard/sites/<siteId>/settings#payments`.
2. Chọn **Stripe** hoặc **Creem**.
3. Dán **Khóa API trực tiếp** ngay lập **Dữ liệu lịch sử kéo dài 365 ngày** & Giai đoạn đối chiếu kéo dài 6 giờ (cho Stripe, sử dụng liên kết khóa chỉ đọc đã điền trước ở dưới; nếu khóa Stripe của bạn cũng bao gồm `webhook_write`, A7s tự động đăng ký điểm cuối của webhook và tự động lưu trữ khóa bí mật để xác thực):
   ```text
   https://dashboard.stripe.com/apikeys/create?name=A7s%20Analytics%20(Read-Only)&permissions[]=rak_charge_read&permissions[]=rak_refund_read&permissions[]=rak_invoice_read&permissions[]=rak_checkout_session_read
   ```
4. Để sử dụng webhooks theo thời gian thực (khi chưa tự động đăng ký), hãy sao chép URL webhooks duy nhất của trang web của bạn:
   ```text
   https://a7s.ai/api/integrations/payments/webhook/<token>
   ```
   Đăng ký sự kiện sau trong bảng điều khiển của nhà cung cấp và lưu trữ mật khẩu xác thực trong A7s:

| Nhà cung cấp | Các sự kiện để đăng ký | Xác minh chữ ký | Tự động điền dữ liệu |
| --- | --- | --- | --- |
| **Bánh Waffo** | `order.completed`, `subscription.payment_succeeded`, `refund.succeeded` | **Không cần thiết** (khóa công khai RSA chính thức được tích hợp sẵn) | 365 ngày + tự động đồng bộ (tự động kết nối thông qua Workspace Hub) |
| **Stripe** | `invoice.paid`, `charge.succeeded`, `charge.refunded` | Khóa bí mật ký kết webhook `whsec_…` | 365 ngày + tự động đồng bộ 6 giờ thông qua Khóa Truy cập Hạn chế |
| **Creem** | `checkout.completed`, `subscription.paid`, `refund.created` | Khóa bí mật ký kết webhook (`whsec_…`, `creem-signature`) | 365 ngày + tự động đồng bộ 6 giờ thông qua API Key trực tiếp |
| **Dodo Payments** | `payment.succeeded`, `refund.succeeded` | Webhooks tiêu chuẩn (`whsec_…`, tự động lưu với khóa API) | 365 ngày + tự động đồng bộ (tự động kết nối thông qua khóa API Live) |

5. Kiểm tra trình kiểm **"Giao dịch webhook gần đây"** trực tiếp bên dưới cài đặt kết nối để xác minh việc xác thực chữ ký theo thời gian thực, số tiền đã ghi nhận và các lần ghi nhận.

### Gán doanh thu cho nguồn lưu lượng truy cập

Để liên kết mỗi khoản thanh toán với truy vấn tìm kiếm, trợ lý AI hoặc người giới thiệu đã đưa khách hàng đến, hãy thêm ID người dùng của A7s vào dữ liệu metadata của phiên thanh toán khi tạo phiên thanh toán:

```js
metadata: { a7s_visitor_id: window.a7s?.('visitor') ?? '' }
```

Để xử lý các sự kiện thanh toán tùy chỉnh trên máy chủ hoặc các yêu cầu doanh thu trên trình duyệt, vui lòng tham khảo [Doanh thu](/vi/docs/revenue)].

## Khắc phục sự cố

- **Bảng điều khiển "Hôm nay" trống:** Google công bố các chỉ số của Search Console với thời gian trễ 24-48 giờ. Thay đổi phạm vi hiển thị trên bảng điều khiển thành **7 ngày gần nhất** hoặc **30 ngày gần nhất** (trạng thái trống cũng cung cấp các nút chọn phạm vi chỉ với một cú nhấp chuột).
- **Cloudflare Free chỉ hiển thị các ngày gần đây:** Mức Cloudflare Free chỉ lưu trữ nhật ký của trình thu thập thông tin trong khoảng 24 giờ tại các điểm cuối. Duy trì kết nối — A7s lưu trữ dữ liệu mỗi 6 giờ, vì vậy lịch sử của bạn sẽ được ghi lại liên tục từ ngày kết nối.
- **Tên miền của trang web không được khớp tự động:** Thêm bất kỳ tên miền trước hoặc tên miền phụ nào thuộc về trang web trong mục **Cài đặt → Chung → Tên miền đồng nghĩa**, hoặc chọn thuộc tính/khu vực thủ công từ menu thả xuống.
- **Hủy bỏ quyền truy cập:** Bạn có thể hủy kết nối một trang web hoặc ngắt kết nối bất kỳ tài khoản nào bất kỳ lúc nào trong `/settings/integrations` (điều này sẽ xóa ngay lập tức thông tin đăng nhập đã lưu trong A7s). Bạn cũng có thể hủy quyền truy cập Google OAuth trong cài đặt bảo mật của tài khoản Google hoặc xóa các token API trên Cloudflare và Stripe.
