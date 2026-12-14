# So sánh lượt A và lượt B

## Kiểm tra lệnh

| Bản | Lệnh | Kết quả |
|---|---|---|
| A | `npm run build` | Thành công, Vite build |
| B | `npm run build` | Thành công, Vite build |
| A và B | Mở `npm run server`, `npm run dev`; đặt thử một lịch | Lịch mới xuất hiện trong danh sách |
| A | Hủy lịch mới tạo rồi tải lại | Dòng lịch biến mất; không có hộp thoại xác nhận |
| B | Hủy lịch bằng nút `Hủy lịch`, xác nhận hộp thoại rồi tải lại | Dòng vẫn còn với nhãn `Đã hủy`; không còn nút hủy |
| B | Nhập `16/12/2026`, đặt thử rồi xem lịch; thử thêm `31/02/2026` | Giao diện hiện ngày hợp lệ `16/12/2026`; API dùng `2026-12-16`. Ngày không hợp lệ bị chặn với thông báo `Ngày không hợp lệ.` |

## So sánh quy ước

| Quy ước | Lượt A | Lượt B và bằng chứng |
|---|---|---|
| Nút chính và mục đang chọn dùng `#b3121b` | Mục đang chọn màu xanh; nút theo kiểu mặc định của trình duyệt. | Nút đặt phòng, thương hiệu và mục đang chọn màu đỏ. Kiểm tra trực tiếp trên màn Phòng họp. |
| Ngày hiển thị `dd/mm/yyyy`, dữ liệu là `yyyy-mm-dd` | Ngày trong danh sách là ISO; ô chọn ngày hiện theo locale của trình duyệt (`12/16/2026`). | Ngày trên thẻ và ô nhập là `14/12/2026`; đặt thử ngày `16/12/2026` thành công và API nhận ISO. |
| Danh sách dùng thẻ, không dùng bảng | Cả danh sách phòng và lịch của tôi là bảng HTML. | Màn Phòng họp và Lịch của tôi đều là các thẻ. |
| Hủy lịch phải hỏi xác nhận | Bấm `Cancel` xóa dòng ngay. | Bấm `Hủy lịch` mở hộp thoại tiếng Việt; sau khi xác nhận, lịch được giữ lại với trạng thái đã hủy. |
| Hủy không xóa dòng | Lịch bị xóa khỏi bảng sau thao tác và vẫn mất sau khi tải lại. | Lịch `Họp nhóm tuần` và lịch kiểm tra vẫn xuất hiện với nhãn `Đã hủy` sau khi tải lại. |
| Thông báo cho người dùng bằng tiếng Việt | Nhãn và thông báo đặt/hủy dùng tiếng Anh. | Nhãn, lỗi và thông báo thao tác viết bằng tiếng Việt. |
| Chỉ thử với Nam, chưa làm đăng nhập | Màn lịch hiển thị cả lịch của Hà; không có giới hạn theo người thử. | Chưa có màn đăng nhập; danh sách lịch lọc chủ sở hữu `Nam`. |
| Phòng do hành chính quản lý, không thêm/sửa/xóa | Có nút xem/đặt, không có nút quản trị phòng. | Có nút đặt phòng; không có thao tác thêm, sửa hoặc xóa phòng. |
| Không chép dữ liệu/ảnh minh họa vào ứng dụng | App A không dùng ảnh thiết kế; dữ liệu mẫu có sẵn từ starter. | Ảnh nằm trong `docs/design/` để tham khảo, không được hiển thị trong app. Dữ liệu ban đầu vẫn lấy từ seed có sẵn của starter. |

## Ảnh đối chiếu

- [Phòng họp: A và B](./screenshots/rooms-side-by-side.png)
- [Lịch của tôi: A và B](./screenshots/bookings-side-by-side.png)

## Kết luận

Các quy ước về màu, thẻ, ngày, xác nhận hủy, lưu trạng thái, ngôn ngữ và phạm vi người dùng tạo ra khác biệt nhìn thấy được ở lượt B. Hai bản đều build và chạy được; lượt B giữ lịch đã hủy qua lần tải lại trang.

Ghi chú về cách thực hiện: hai bản được triển khai trong cùng phiên hỗ trợ này, không phải hai hội thoại Antigravity độc lập. Vì vậy, ảnh và kiểm tra chứng minh khác biệt giữa hai bản mã, nhưng không chứng minh điều kiện “hội thoại mới” của quy trình lớp học.
