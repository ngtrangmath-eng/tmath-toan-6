# TMath – Giao diện hồng theo ảnh mẫu (bản 10–11)

*Cập nhật 01/11/2026*

## Mục tiêu
Bỏ phong cách "neon, hologram, xanh tím tương lai" (dễ bị nhận ra là giao diện kiểu AI). Chuyển sang giao diện lớp học sáng, ấm, màu hồng, theo ảnh mẫu của cô Trang. Robot T giữ nguyên như hiện tại.

## Thay đổi
- **Bảng màu**: hồng chủ đạo `#e8336e`, đậm `#c81d5a`, nền `#fff7fa`, chữ `#2b1d26`. Màu được khai báo ở `:root` trong `src/styles/global.css`. Các mã màu xanh/tím cũ trong toàn bộ CSS và hình SVG đã đổi sang tông hồng tương ứng.
- **Trang chủ**:
  - Tiêu đề lớn "HỌC TOÁN" kèm dải bút lông "Hiệu quả – Chủ động – Vững kiến thức" (phông viết tay Pangolin, có dấu tiếng Việt).
  - Dòng "Chào …!" và hai nút "Bắt đầu học ngay" / "Xem hướng dẫn".
  - Minh họa phòng học tự vẽ bằng SVG (`src/components/Classroom.tsx`): cửa sổ, bảng xanh có công thức, laptop TMath, chậu cây. Robot T đứng trước bàn.
  - Thanh số liệu thật: số bài học, câu hỏi, đề ôn luyện, trò chơi. Không có dấu "+" vì số là đúng, không phải ước lượng.
  - 6 thẻ chức năng có hình 3D, tiêu đề hồng, mô tả hai dòng, nút mũi tên tròn.
  - Mục Trò chơi thay phần "sắp ra mắt" cũ bằng 8 trò chơi thật.
- **Menu**: biểu tượng trước mỗi thẻ; thẻ đang mở có viền hồng bo tròn. Vẫn đúng 7 thẻ.
- **Bỏ emoji** trong trò chơi, thay bằng hình SVG tự vẽ (phi thuyền, xe đua, cờ đích, đuốc, cửa ra, huy hiệu, đồng hồ…). Hình hiển thị giống nhau trên mọi máy.
- **Nhãn "Trợ lý soạn"**: chỉ hiện trong khu giáo viên khi câu hỏi / cặp ghép còn là bản nháp, và tự mất khi giáo viên duyệt. Học sinh không bao giờ thấy nhãn này.
- **Sửa lỗi Trò chơi**: khi đang xem lời giải, màn chơi vẫn hiện câu vừa trả lời (trước đây nhảy sang câu kế tiếp).

## Kiểm thử
Toàn bộ 90 kiểm thử nghiệp vụ và 7 bộ kiểm thử trình duyệt đều đạt sau khi đổi giao diện.

## Bản 11 – Trang chủ y hệt ảnh mẫu (01/11/2026)
- **Phòng học**: dùng chính hình trong ảnh mẫu của cô Trang. Hình được cắt từ ảnh, mờ dần mép trái để hòa vào nền, lưu tại `src/assets/home/hero-scene-932.webp`. Robot trong cảnh này là robot hồng của ảnh mẫu; các trang khác vẫn dùng Robot T như cũ.
- **6 biểu tượng thẻ chức năng**: cắt từ ảnh mẫu, lưu tại `src/assets/home/icon-*.webp`.
- **Bố cục, chữ, cỡ chữ, khoảng cách theo ảnh mẫu**:
  - Tiêu đề "HỌC TOÁN" kèm ba vạch nhấn; dải bút lông "Hiệu quả – Chủ động – Vững kiến thức".
  - "Chào Trang!" và dòng mô tả hai dòng.
  - Nút "Bắt đầu học ngay" / "Xem hướng dẫn". Với khách chưa đăng nhập, nút "Bắt đầu học ngay" mở Học thử miễn phí.
  - Thanh số liệu viền hồng: 15+ Bài học, 58+ Câu hỏi, 6 Đề ôn luyện, 20 Tư liệu học tập. Số lấy từ dữ liệu thật; "Tư liệu học tập" là số tư liệu lịch sử đã kiểm chứng nguồn.
  - 6 thẻ chức năng với tiêu đề hồng, mô tả hai dòng và nút mũi tên tròn.
- **Hạn chế**: hình cắt từ ảnh mẫu có độ phân giải gốc 1672 px. Trên màn hình Retina, hình hơi kém sắc so với chữ. Nếu cô có file gốc lớn hơn, chỉ cần thay các tệp trong `src/assets/home/`.
