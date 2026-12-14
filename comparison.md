# So sánh lượt A và lượt B

| # | Quyết định (chép từ AGENTS.md) | Cách kiểm trên web | Lượt A | Lượt B | Bằng chứng |
|---|---|---|---|---|---|
| 1 | Nút chính và mục đang chọn dùng `#b3121b`. | Mở từng màn, so màu nút và tab đang chọn với màu quy ước. | Không đạt: tab xanh, nút kiểu mặc định. | Đạt: nút đặt phòng và tab đang chọn màu đỏ. | [A Phòng họp](./screenshots/a-rooms.png), [B Phòng họp](./screenshots/rooms.png). |
| 2 | Danh sách trên các màn dùng thẻ, không dùng bảng. | Mở Phòng họp và Lịch của tôi, quan sát cách trình bày. | Không đạt: cả hai danh sách là bảng. | Đạt: cả hai danh sách là thẻ. | [A Lịch](./screenshots/a-bookings.png), [B Lịch](./screenshots/bookings.png). |
| 3 | Ngày hiển thị `dd/mm/yyyy`, dữ liệu API giữ `yyyy-mm-dd`. | Đọc ngày ở màn lịch; đặt thử `16/12/2026`, kiểm tra API. | Không đạt: lịch hiện ISO, ô nhập theo locale trình duyệt. | Đạt: giao diện hiện `16/12/2026`; API lưu `2026-12-16`. | A hiển thị `2026-12-14`; B hiển thị `16/12/2026`, API `GET /api/bookings` trả ISO. |
| 4 | Thông báo và nội dung người dùng thấy viết bằng tiếng Việt. | Mở hai màn, tạo một lịch và quan sát thông báo. | Không đạt: điều hướng, nút và thông báo tiếng Anh. | Đạt: nhãn, nút và thông báo tiếng Việt. | A hiện `My bookings`, `Cancel`; B hiện `Lịch của tôi`, `Hủy lịch`, `Lịch đã được hủy.` |
| 5 | Chỉ có người dùng thử Nam; chưa làm đăng nhập. | Mở Lịch của tôi, kiểm tra lịch hiển thị và màn đăng nhập. | Không đạt: có lịch của Hà và Nam; không có đăng nhập. | Đạt: chỉ hiện lịch Nam; không có đăng nhập. | A có lịch `Phỏng vấn` của Hà; B lọc `owner === 'Nam'`. |
| 6 | Không chép tên, ảnh hoặc dữ liệu giả từ mockup vào ứng dụng. | So nội dung hai màn với `docs/design/`; kiểm tra ảnh không được nhúng vào giao diện. | Đạt: dùng dữ liệu seed starter, không nhúng ảnh. | Đạt: dùng dữ liệu seed sẵn có, không chép mẫu `Ôn tập sprint` từ ảnh. | So [ảnh thiết kế](../docs/design/) với [B Lịch](./screenshots/bookings.png). |
| 7 | Trước khi hủy phải hỏi xác nhận. | Bấm nút hủy trên lịch đang đặt. | Không đạt: lịch bị xóa ngay, không hỏi. | Đạt: hiện hộp thoại xác nhận tiếng Việt. | Bấm `Hủy lịch` hiện `Bạn có chắc muốn hủy lịch ... không?`. |
| 8 | Hủy lịch đổi trạng thái, không xóa dòng. | Xác nhận hủy rồi tải lại trang. | Không đạt: lịch biến mất sau khi tải lại. | Đạt: lịch còn với trạng thái `Đã hủy`. | Bản ghi `Họp nhóm tuần` còn; API trả `status: cancelled`. |
| 9 | Lịch đã hủy không có nút `Hủy lịch`. | Sau khi hủy, kiểm tra lại thẻ lịch. | Không đạt: bản ghi bị xóa nên không thể hiện trạng thái. | Đạt: thẻ đã hủy chỉ hiện nhãn, không còn nút hủy. | Thẻ B có `Đã hủy`, không có nút `Hủy lịch`. |
| 10 | Phòng chỉ để xem và đặt; không thêm, sửa hoặc xóa phòng. | Mở Phòng họp, kiểm tra hành động từng phòng. | Đạt: chỉ có `Book`. | Đạt: chỉ có `Đặt phòng này`. | Không có nút quản trị trong [A Phòng họp](./screenshots/a-rooms.png) hoặc [B Phòng họp](./screenshots/rooms.png). |

## Ghi nhanh cả hai lượt

- Màn đặt phòng có sẵn từ starter còn dùng được: đã đặt thử ở cả A và B; lịch mới hiện trong Lịch của tôi.
- Không có tính năng ngoài phạm vi; biểu mẫu và API đặt/hủy hỗ trợ hai màn được yêu cầu.
- Khi kiểm thử B, ô ngày ban đầu dùng locale trình duyệt. Đã sửa để nhập/hiện `dd/mm/yyyy`, chặn ngày không hợp lệ và giữ ngày API ở ISO.

## Kết luận

- Số quyết định đạt: lượt A **2/10**, lượt B **10/10**.
- Agent không thể tự đoán quy ước màu, cách hiện ngày, dạng thẻ và cách hủy nếu không đọc tin nhắn nhóm.
- Lệch ở B: ô ngày hiển thị theo locale trình duyệt; đã sửa và kiểm lại ngày hợp lệ/không hợp lệ cùng API.

## Kiểm tra chạy

| Bản | Lệnh | Kết quả |
|---|---|---|
| A | `npm run build` | Thành công. |
| B | `npm run build` | Thành công. |
| A và B | Chạy API + giao diện; đặt lịch mới | Lịch được tạo và hiện trong danh sách. |
| A | Hủy lịch rồi tải lại | Dòng bị xóa, không có xác nhận. |
| B | Hủy lịch, xác nhận rồi tải lại | Dòng còn nhãn `Đã hủy`, không còn nút hủy. |

Ảnh: [Phòng họp A/B](./screenshots/rooms-side-by-side.png) · [Lịch A/B](./screenshots/bookings-side-by-side.png).

Ghi chú quy trình: hai bản được triển khai trong cùng phiên hỗ trợ, không phải hai hội thoại Antigravity độc lập. Ảnh và kiểm tra chứng minh khác biệt giữa hai bản, nhưng không chứng minh điều kiện hội thoại mới.
