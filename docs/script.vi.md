---
title: Thẻ script
description: "`< 2 KB A7s script thực hiện những gì, các thuộc tính mà nó đọc, và hàm `a7s()`."
---

```html
<script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
<script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
```

Dòng thứ hai là thẻ (đã nén gzip: `< 2 KB`), hãy đặt nó bên trong `<head>` trên mọi trang mà bạn muốn đếm. Với `defer`, trình duyệt sẽ hiển thị trang trước. Dòng đầu tiên, là một phần tử tạm, là tùy chọn. Nó giữ lại các lệnh gọi đến `a7s()` mà mã của bạn thực hiện trước khi script được tải, và script sẽ gửi chúng sau khi hiển thị trang đầu tiên.

## Nó làm gì

- Nó ghi nhận lượt xem trang khi trang tải, và lại khi đường dẫn thay đổi thông qua API Lịch sử của trình duyệt, tương tự như các ứng dụng một trang. Một chuỗi truy vấn mới hoặc `#` trên cùng một đường dẫn không phải là một trang mới (trừ khi bạn chọn `data-hash-routing`). Một trang mà trình duyệt đã tải trước khi hiển thị sẽ được đếm một lần khi ai đó xem nó.
- Nó lưu trữ một định danh ngẫu nhiên trong bộ nhớ cục bộ của trình duyệt, để khi người dùng quay lại, chỉ được đếm một lần. [Các tùy chọn bảo mật](/vi/docs/privacy-options) giải thích và hướng dẫn cách tắt tính năng này.
- Nó định nghĩa `a7s()` cho các sự kiện của bạn, cho các khoản thanh toán và cho ID của người truy cập.
- Nó không gửi bất kỳ dữ liệu nào từ địa chỉ `localhost`, `127.0.0.1` và các địa chỉ cục bộ khác, trừ khi thẻ có `data-debug`.

Mỗi sự kiện là một yêu cầu nhỏ, bao gồm địa chỉ của trang, địa chỉ tham chiếu, kích thước cửa sổ, thông tin về việc trình duyệt có tự động hay không, và định danh của người truy cập. Quốc gia, trình duyệt, hệ điều hành và thiết bị, cũng như nguồn truy cập, được xác định trên phía chúng tôi. Địa chỉ IP không được lưu trữ.

## Đặc điểm

| Thuộc tính | Ý nghĩa |
| --- | --- |
| `data-site` | Khóa site. Bắt buộc. |
| `data-cookieless` | Không lưu trữ bất kỳ thông tin nào trong trình duyệt. Sử dụng kết hợp với cài đặt "Không sử dụng cookie" của trang web; xem [Các tùy chọn bảo mật](/vi/docs/privacy-options). |
| `data-debug` | Ngoài ra, gửi từ `localhost` và ghi lại từng sự kiện trong bảng điều khiển của trình duyệt. |
| `data-api` | Thay vì gửi các sự kiện đến địa chỉ này, hãy sử dụng địa chỉ này để tạo một máy chủ proxy trên miền của bạn. Xem hướng dẫn bên dưới. |
| `data-outbound-links` | Tự động ghi lại các lần nhấp vào các liên kết bên ngoài `http(s)` như `outbound` với `{ url }`. |
| `data-file-downloads` | Tự động ghi lại các lần nhấp vào liên kết tải xuống các tệp phổ biến (ví dụ: PDF, ZIP, CSV, DMG, v.v.) và ghi lại thông tin tương ứng với `file_download` và `{ url }`. |
| `data-scroll-depth` | Gửi một sự kiện có giới hạn hiển thị `engagement` (`{ scroll_depth, engagement_time_ms }`) khi người dùng rời hoặc điều hướng. Không được tính vào số lượng lượt thoát. |
| `data-hash-routing` | Đếm `#` thay đổi định tuyến dựa trên hash như lượt xem trang (cho các ứng dụng web SPA dựa trên hash). |
| `data-form-submissions` | Tự động ghi lại các bản nhubmit gốc với `<form>` dưới dạng `form_submit`, sử dụng `{ form }` (sử dụng `data-a7s-form`, `id`, `name`, hoặc đường dẫn). |

Bạn cũng có thể theo dõi lượt nhấp trực tiếp trong HTML mà không cần viết JavaScript bằng cách sử dụng `data-a7s-event="signup"` (với các thuộc tính tùy chọn `data-a7s-prop-<key>="value"`) – hoặc các lớp hiện có `class="plausible-event-name=Signup plausible-event-prop-plan=pro"`, trong đó `+` trở thành một khoảng trắng.

## Hàm a7s()

```js
a7s('signup');                                                          // a custom event
a7s('signup', { plan: 'pro' });                                         // with properties
a7s('revenue', { amount: 19.99, currency: 'EUR', orderId: 'ord_123' }); // a payment
a7s('visitor');                                                         // this browser's visitor id
a7s('visitor', (id) => {});                                             // the same, also before the script loads
```

[Các sự kiện tùy chỉnh](/vi/docs/custom-events) và [Doanh thu](/vi/docs/revenue) mô tả các cuộc gọi này.

Nếu không dùng đoạn mã đệm, `a7s` chỉ tồn tại sau khi script đã chạy. Hãy gọi `window.a7s?.()` sau sự kiện `load` của trang để tránh lỗi khi trình chặn nội dung ngăn script chạy:

```js
window.addEventListener('load', () => window.a7s?.('signup'));
```

Trong TypeScript, bạn có thể khai báo một biến hoặc kiểu dữ liệu một lần, ví dụ như trong `a7s.d.ts`:

```ts
interface A7s {
  (name: 'visitor', callback?: (id: string | null) => void): string | null;
  (name: string, props?: Record<string, string | number | boolean>): void;
}
interface Window {
  a7s?: A7s;
}
```

## Các chuyến thăm của bạn

Để loại trừ các lượt truy cập của bạn khỏi số liệu thống kê, hãy mở trang web của bạn, sau đó mở trình duyệt và chạy lệnh sau:

```js
localStorage.setItem('a7s_ignore', 'true');
```

Sau đó, trình duyệt sẽ không gửi bất kỳ dữ liệu nào cho trang web. Xóa mục cần đếm lại.

## Một máy chủ proxy thuộc tên miền của bạn

Một số công cụ chặn nội dung có thể ngăn chặn các yêu cầu đến dịch vụ phân tích. Thay vào đó, `data-api`, script sẽ gửi các sự kiện của nó đến một địa chỉ trên miền của bạn, ví dụ `data-api="/a7s/event"`. Địa chỉ này phải chuyển tiếp mỗi yêu cầu đến `https://a7s.ai/api/event` với nội dung không thay đổi và với tiêu đề `User-Agent` của trình duyệt, mà A7s cần để thông báo cho người dùng từ các ứng dụng tự động.

A7s sẽ hiển thị địa chỉ IP của máy chủ proxy của bạn thay vì địa chỉ của từng người truy cập. Điều này có ba tác động: giới hạn 600 lượt truy cập trong một phút từ một địa chỉ chỉ áp dụng cho tất cả người truy cập của bạn (tức là 1.200 lượt truy cập nếu máy chủ proxy của bạn là Cloudflare Worker, và A7s sẽ đếm lượt truy cập cho mỗi trang web), quốc gia của mỗi lượt truy cập sẽ trống, và việc đếm lượt truy cập không sử dụng cookie không thể phân biệt những người truy cập có trình duyệt gửi cùng một thông tin định danh người dùng, do đó, chúng sẽ được nhóm lại.

## Những sự kiện nào được giữ lại

Một sự kiện chỉ được ghi nhận khi trang thuộc về một trang web: trang chủ, một trong các trang con, hoặc bất kỳ **tên miền Aliases** đã được cấu hình (trong Cài đặt trang → Chung). Các bản sao của thẻ trên các trang web khác không có giá trị.

Các trình duyệt có chức năng chặn nội dung có thể ngăn chặn script, và các lượt truy cập này sẽ không được tính. [Thu thập dữ liệu từ máy chủ](/vi/docs/server-side) và [tích hợp Cloudflare](/vi/docs/integrations#cloudflare) không bị ảnh hưởng bởi các bộ chặn, và có thể thu thập các trình duyệt AI tự động và các sự kiện từ máy chủ đã được xác minh một cách sạch sẽ.
