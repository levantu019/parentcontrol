# ParentControl

Quản lý điện thoại Android của con từ iPhone, iPad. Mỗi gia đình có server riêng, chạy trên gói miễn phí của Cloudflare. Máy con không phải khôi phục cài đặt gốc.

App luôn cho con biết: có thông báo cố định, và có chấm đỏ mỗi khi có người xem màn hình hay camera. App này không dùng để theo dõi lén.

## Dựng server cho nhà bạn

Làm được hết trên điện thoại, không cần máy tính. **Mở hướng dẫn có hình trước, làm theo từng bước:**

### 👉 [Hướng dẫn cài đặt](https://levantu019.github.io/parentcontrol/web/help/cai-dat.html)

Đã có tài khoản GitHub, Cloudflare và khóa thiết lập thì bấm:

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/levantu019/parentcontrol)

Dựng xong, mở địa chỉ server, tạo gia đình rồi gửi **mã yêu cầu** hiện trên màn hình cho người chia sẻ ứng dụng cho bạn để nhận **mã kích hoạt**. Mã miễn phí.

Sau đó mở `địa-chỉ-server/tai` trên máy con để tải app Android.

## Bên trong có gì

| Thư mục | Nội dung |
|---|---|
| `server/` | Server, chạy trên Cloudflare Workers |
| `web/` | App của người quản lý, hướng dẫn, và hai app Android để tải (`web/tai/`) |
| `cap-nhat.mjs` | Lấy mã mới nhất từ kho này mỗi khi bạn bấm cập nhật server |

Kho này được đóng gói tự động từ mã gốc, nên không nhận chỉnh sửa trực tiếp. Mỗi bản phát hành có chữ ký số trong `web/tai/chu-ky.json`; server chỉ tự cập nhật khi chữ ký đúng.

## Bản quyền

© 2026 levantu019. Giữ mọi quyền. Được dùng miễn phí trong gia đình; không được bán, phát hành lại, hay phát hành bản đã sửa. Xem [LICENSE](LICENSE).
