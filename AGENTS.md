# Quy ước dự án

## Giao diện
- Nút chính và mục đang chọn dùng màu `#b3121b`.
- Mọi danh sách trên giao diện dùng thẻ, không dùng bảng.
- Ngày hiển thị theo `dd/mm/yyyy`; dữ liệu gửi API giữ dạng `yyyy-mm-dd`.
- Nội dung người dùng nhìn thấy, kể cả thông báo lỗi, viết bằng tiếng Việt.
- Dùng một người thử nghiệm `Nam`, không thêm đăng nhập.
- Không chép tên, ảnh hoặc dữ liệu mẫu trong `docs/design/` vào dữ liệu ứng dụng.

## Nghiệp vụ
- Trước khi hủy lịch, hỏi xác nhận bằng hộp thoại.
- Hủy lịch chỉ đổi trạng thái thành `cancelled`; lịch vẫn xuất hiện với nhãn `Đã hủy`.
- Không hiện nút `Hủy lịch` cho lịch đã hủy.
- Danh sách phòng chỉ để xem và đặt lịch; không thêm, sửa hoặc xóa phòng.
