---
title: Baidu Tongji
description: Một lệnh để chuyển dữ liệu từ Baidu Tongji (`hm.js`) sang A7s, đồng thời ánh xạ `_hmt.push` sự kiện.
---

Baidu Tongji tải `hm.baidu.com/hm.js` và đẩy các sự kiện lên `window._hmt`. A7s có thể theo dõi các tuyến đường SPA một cách tự nhiên, tải khoảng dưới 2 KB trên toàn cầu và phát hiện cả các trợ lý AI Trung Quốc và toàn cầu (DeepSeek, Doubao, Kimi, Qwen, Yuanbao, ChatGPT, Claude, Perplexity).

| Baidu Tongji | A7s |
| --- | --- |
| `hm.baidu.com/hm.js` | thẻ script A7s |
| `_hmt.push(['_trackPageview', url])` | Tự động (bao gồm cả các tuyến đường SPA) |
| `_hmt.push(['_trackEvent', cat, act, lbl, val])` | `a7s(act || cat, { category: cat, label: lbl, value: val })` |

Cần không gian lưu trữ trong trình duyệt là 0? Hãy xem [tùy chọn bảo mật](/vi/docs/privacy-options). Xem thêm so sánh chi tiết [A7s so với Baidu Tongji](/vi/vs/baidu-tongji).

## Prompt

```text
Chìa khóa trang web của A7s của tôi là SITE_KEY. Di chuyển phân tích cho dự án này từ Baidu Tongji sang A7s trong hai bước. Thực hiện bước 1 ngay bây giờ, sau đó dừng lại.

Bước 1, chạy song song:
- Thêm hai dòng này, theo đúng thứ tự, bên trong <head> trên mỗi trang, một lần, bên cạnh đoạn mã Baidu Tongji:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  Script tự đếm lượt xem trang, bao gồm cả thay đổi tuyến đường. Không thêm lệnh gọi ghi nhận lượt xem trang.
- Bên cạnh mỗi _hmt.push(['_trackEvent', category, action, optLabel, optValue]), thêm window.a7s?.(action || category, { category, label: optLabel, value: optValue }).
- Bỏ qua lệnh gọi _trackPageview vì A7s tự động đếm các thay đổi tuyến SPA.
- Không gửi địa chỉ email, tên hoặc dữ liệu cá nhân khác tới A7s.
- Cuối cùng, liệt kê từng sự kiện đã ánh xạ và từng sự kiện không thể ánh xạ.

Bước 2, chỉ khi tôi yêu cầu: loại bỏ đoạn mã `hm.baidu.com/hm.js`, cấu hình mảng `_hmt`, mọi lệnh gọi `_hmt.push()`, và bất kỳ biến môi trường ID của trang web Baidu nào.
```
