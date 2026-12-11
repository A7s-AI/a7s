---
title: Góp ý và hỗ trợ
description: Địa chỉ để báo cáo lỗi, yêu cầu tính năng, cải thiện tài liệu và liên hệ với chúng tôi qua email.
---

A7s duy trì tài liệu chính thức (ở tất cả 8 ngôn ngữ) và hệ thống theo dõi các vấn đề công cộng trong một kho lưu trữ GitHub công cộng: [github.com/A7s-AI/a7s](https://github.com/A7s-AI/a7s).

Để báo cáo lỗi sản phẩm, yêu cầu tính năng và sửa lỗi tài liệu, GitHub là phương tiện nhanh nhất – mọi người có thể tìm kiếm các chủ đề hiện có, bỏ phiếu ủng hộ ý tưởng và theo dõi tiến độ. Đối với các vấn đề liên quan đến tài khoản riêng, thanh toán hoặc bảo mật, vui lòng liên hệ với chúng tôi qua email.

| Bạn cần | Đi đâu? |
| --- | --- |
| Báo cáo lỗi trong bảng điều khiển, script, API hoặc MCP | [Tạo báo cáo lỗi](https://github.com/A7s-AI/a7s/issues/new?template=01-bug-report.yml) |
| Đề xuất một tính năng mới, tích hợp hoặc công cụ MCP | [Gửi yêu cầu về tính năng](https://github.com/A7s-AI/a7s/issues/new?template=02-feature-request.yml) |
| Sửa lỗi chính tả, thêm ảnh chụp màn hình/video, hoặc cải thiện bản dịch. | [Tạo một vấn đề trong kho lưu trữ tài liệu](https://github.com/A7s-AI/a7s/issues/new?template=03-documentation.yml) hoặc gửi một yêu cầu hợp nhất |
| Tài khoản, thanh toán, hoàn tiền, quyền riêng tư, hoặc bảo mật | Gửi email cho [support@a7s.ai](mailto:support@a7s.ai)] |

## Báo cáo lỗi và đề xuất các tính năng trên GitHub.

Bắt đầu bằng cách chọn vấn đề từ [cửa chọn vấn đề](https://github.com/A7s-AI/a7s/issues/new/choose) hoặc duyệt qua [các vấn đề hiện có](https://github.com/A7s-AI/a7s/issues). Bạn có thể viết bằng **tiếng Anh** hoặc **tiếng Trung**.

- **Báo cáo lỗi**: khi nhấp vào **Báo cáo lỗi** từ bất kỳ trang nào trên `a7s.ai`, thông tin phiên bản đang sử dụng sẽ tự động được điền. Nếu bạn mở một vấn đề trực tiếp trên GitHub và để trường phiên bản trống, hệ thống của chúng tôi sẽ tự động điền thông tin từ [`https://a7s.ai/api/version`](https://a7s.ai/api/version). Việc cung cấp các bước tái tạo, khu vực bị ảnh hưởng và thông tin trình duyệt hoặc trình khách AI của bạn sẽ giúp chúng tôi tái tạo và khắc phục lỗi nhanh hơn.
- **Yêu cầu tính năng**: Hãy cho chúng tôi biết bạn muốn đo lường hoặc tự động hóa điều gì – ví dụ như một kết nối thanh toán mới, nguồn di chuyển dữ liệu, phân tích bảng điều khiển, hoặc công cụ MCP.

## Cải thiện tài liệu này trên GitHub

Mỗi trang `a7s.ai/docs` — bao gồm cả thông tin có thể đọc được bởi các đại lý `.md` điểm cuối, ảnh chụp màn hình và video hướng dẫn — được đồng bộ trực tiếp từ [`docs/`](https://github.com/A7s-AI/a7s/tree/main/docs) Danh mục `A7s-AI/a7s`.

- Nhấn vào **Chỉnh sửa trên GitHub** ở đầu hoặc cuối trang để chuyển trực tiếp đến tệp chính xác đó bằng ngôn ngữ hiện tại của bạn (`docs/<slug>.md` cho tiếng Anh, `docs/<slug>.<locale>.md` cho bản dịch).
- Hình ảnh (`.png`, `.jpg`, `.webp`, `.gif`, `.svg`, `.avif`) và các video ngắn (`.mp4`, `.webm`, tối đa 50 MB) được lưu trữ trong `docs/media/` và được tham chiếu bằng đường dẫn tương đối, do đó chúng hiển thị cả trên GitHub và trên `a7s.ai`.
- Trước khi tạo một yêu cầu rút gọn, bạn có thể thực hiện các thao tác sau: `node scripts/validate-docs.mjs` cá nhân. Các hướng dẫn định dạng và dịch thuật đầy đủ có sẵn tại [HƯỚNG DẪN ĐỂ ĐI VÀO VIỆC](https://github.com/A7s-AI/a7s/blob/main/CONTRIBUTING.md).

## Lịch sử thay đổi và phiên bản trực tiếp

- **Ghi chú về bản phát hành**: [LỊCH SỬ CẬP NHẬT](https://github.com/A7s-AI/a7s/blob/main/CHANGELOG.md) Theo dõi tất cả các bản phát hành công khai.
- **Điểm cuối phiên bản trực tiếp**: [`https://a7s.ai/api/version`](https://a7s.ai/api/version) trả về phiên bản CalVer đang được triển khai mà không cần xác thực.

## Hỗ trợ và bảo mật qua email

Liên hệ [support@a7s.ai](mailto:support@a7s.ai) để giải quyết mọi vấn đề riêng tư:

- Các câu hỏi liên quan đến hóa đơn, hóa đơn và hoàn trả tiền lần đầu (trong vòng 14 ngày) (xem [Kế hoạch và giới hạn](/vi/docs/plans-and-limits))
- Yêu cầu chuyển quyền sở hữu không gian làm việc, khôi phục tài khoản hoặc xóa dữ liệu.
- Các lỗ hổng bảo mật hoặc bất kỳ vấn đề nào liên quan đến dữ liệu cá nhân.

> **Giữ thông tin bí mật ra khỏi các vấn đề công khai:** không sao chép các khóa API của không gian làm việc (`a7s_sk_...`), token OAuth, bí mật chữ ký webhook hoặc token chia sẻ riêng (`#auth=a7s_share_...`) vào các vấn đề hoặc yêu cầu trên GitHub.
