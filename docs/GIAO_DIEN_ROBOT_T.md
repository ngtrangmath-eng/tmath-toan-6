# TMath – Giao diện Robot T 3D

*Cập nhật 30/10/2026*

## 1. Phân tích ảnh tham chiếu (2 ảnh cô Trang cung cấp)

| Ảnh | Bố cục | Dùng cho website |
|---|---|---|
| 1 – Studio + màn hình TMath | Robot T bay lơ lửng trên bệ tròn phát sáng, vẫy tay trái, tay phải đưa về phía màn hình hologram kính có logo TMath, khẩu hiệu và 3 ô biểu tượng (biểu đồ, phát, sách); biểu tượng π, tam giác, khối lập phương, dấu chia phát sáng neon; vòng đèn trần xanh – tím | Bố cục Hero: chữ trái, Robot T + màn hình hologram phải; bệ đỡ, đèn vòng, biểu tượng neon |
| 2 – Robot T giới thiệu giao diện | Robot T chỉ vào ngực, tay kia giới thiệu; màn hình là mẫu trang chủ: logo, 7 thẻ, “Học Toán” xanh + “thú vị hơn mỗi ngày!”, nút cam “Học thử miễn phí”, nút viền xanh “Tham gia bằng mã lớp”, hàng 6 ô chức năng | Màu nút, tiêu đề, hàng 6 thẻ chức năng chồng lên hero |

**Nhận diện Robot T giữ nguyên:** đầu tròn lớn, thân nhỏ; vỏ trắng bóng, chi tiết xanh cobalt; mặt màn hình đen bóng, mắt cười xanh cyan phát sáng; ăng-ten cầu xanh; chữ T trắng trên nền xanh ở ngực; bay lơ lửng.

## 2. Ảnh Robot T

- Lấy trực tiếp từ 2 ảnh tham chiếu: tách nền (mô hình isnet), xóa vệt nền sót (nét tam giác, số 6, khói, bút chì che chân) – **không vẽ lại, không đổi màu, khuôn mặt hay tỉ lệ**.
- 2 tư thế thật: `chao` (vẫy tay – ảnh 1), `gioi-thieu` (chỉ ngực + giới thiệu – ảnh 2) và ảnh khuôn mặt (cắt từ ảnh 2).
- Định dạng AVIF (dự phòng WebP), 2 kích thước mỗi tư thế (`srcset`): màn hình Retina nhận ảnh 768 px cho khung ~360 px. Tổng ~6–67 KB/ảnh.
- Bản gốc nền trong: `design/robot-t/`. Tệp web: `src/assets/robot-t/`.
- Robot SVG tự vẽ ở bản trước đã bị **xóa**; logo đổi sang khối vuông xanh cobalt chữ T trắng như ảnh tham chiếu.

## 3. Thành phần dùng chung

- `RobotTImage` (ảnh theo tư thế), `RobotTHead` (khuôn mặt), `RobotTAssistant` (Robot T + bong bóng lời thoại) – `src/components/RobotT.tsx`.
- Trạng thái `RobotTAssistant`: **chào mừng** (`chao`), **hướng dẫn** (`huong-dan`), **suy nghĩ** (`suy-nghi`: thêm 3 chấm đang nghĩ), **chúc mừng** (`chuc-mung`: thêm ánh sao), **động viên** (`dong-vien`: bong bóng vàng).
  Chỉ có 2 tư thế ảnh thật nên 5 trạng thái dùng 2 tư thế gốc + hiệu ứng/lời thoại; **không tự tạo tư thế robot mới**. Khi cô gửi thêm ảnh (suy nghĩ, chúc mừng…), chỉ cần thêm tệp vào `src/assets/robot-t/` và khai báo trong `POSES`/`MOOD_POSE`.
- `Neon.tsx`: biểu tượng π, tam giác, khối lập phương, dấu chia, ánh sao dạng nét phát sáng (SVG).

## 4. Design System

| Token | Giá trị | Dùng cho |
|---|---|---|
| Primary Blue | `#2563EB` | liên kết, nút chính, viền nút phụ |
| Deep Indigo | `#3730A3` | chữ thương hiệu, nền dải đậm |
| Violet | `#7C3AED` | gradient, điểm nhấn |
| Cyan Glow | `#22D3EE` | ánh sáng hologram, neon |
| Soft Lavender / Light BG | `#F3EEFF` / `#F8FAFF` | nền |
| Text Dark | `#172554` | chữ |
| Success | `#10B981` (nền), `#047857` (chữ) | đúng/hoàn thành |
| Highlight Orange | `#F59E0B` → nút CTA `#F97316 → #EA580C → #C2410C` | “Học thử miễn phí” (chữ trắng cỡ lớn, đạt tương phản chữ lớn) |

Font Be Vietnam Pro; thẻ bo 20–24 px; nút có hover, nhấn (`scale .985`), chờ (`aria-busy` hiện vòng quay); chế độ giảm chuyển động tắt mọi hoạt ảnh.

## 5. Các trang

- **Trang chủ:** header trắng trong, viền mảnh, trang đang chọn có gạch chân gradient; Hero studio (đèn vòng, ánh sáng, bệ phát sáng, neon), tiêu đề chữ thật “HỌC TOÁN THÚ VỊ HƠN MỖI NGÀY!”, mô tả đúng yêu cầu, nút cam + nút viền xanh, số liệu thật; Robot T vẫy tay trước màn hình hologram (logo, khẩu hiệu, tiến độ thật khi đăng nhập, 3 ô liên kết thật); 6 thẻ chức năng lớn (Tự học – Khám phá kiến thức, Luyện tập – Rèn luyện kỹ năng, Kiểm tra – Đánh giá năng lực, Trò chơi – Chinh phục thử thách, Gia sư AI – Đồng hành giải toán, Hồ sơ cá nhân – Theo dõi tiến bộ); khu Học thử 5 mục có liên kết thật + Robot T giới thiệu.
- **Tự học:** Robot T hướng dẫn ở đầu trang và ở cột mục lục của bài học (lời khuyên theo từng mục).
- **Luyện tập:** Robot T động viên; đúng có hiệu ứng nhẹ; trang kết quả Robot T chúc mừng/động viên theo số câu đúng.
- **Kiểm tra:** Robot T hướng dẫn trước khi làm và nhận xét sau khi nộp; **ẩn hoàn toàn khi đang làm bài**.
- **Trò chơi:** Robot T dẫn dắt thử thách; thẻ nổi bật “Cái rương bí mật – Giải mã lịch sử”.
- **Gia sư AI:** nút nổi và đầu khung chat dùng khuôn mặt Robot T; nút Gợi ý, Giải thích, Thử lại, Em đã hiểu (+ Cho em ví dụ, Em vẫn còn vướng). Vẫn ghi rõ “Hướng dẫn theo kịch bản – chưa kết nối AI”.
- **Hồ sơ cá nhân:** thẻ học sinh có mã TM.HS; Robot T thông báo tiến bộ, huy hiệu từ dữ liệu thật.
- **Đăng nhập/Đăng ký/Chào mừng/Học thử:** dùng Robot T thay nhân vật cũ.

## 6. Kiểm thử

`tests/e2e/run-e2e-robot.mjs` (26 bước): ảnh Robot T tải đúng AVIF/WebP và đủ nét Retina; tiêu đề/mô tả là chữ thật; 6 thẻ có liên kết; không còn robot cũ; các nút trang chủ hoạt động; Robot T có mặt ở 5 phân hệ + Gia sư + Hồ sơ; ẩn khi đang làm bài kiểm tra; tôn trọng giảm chuyển động; không tràn ngang ở 360 px và 768 px; không lỗi JavaScript/ảnh lỗi.
Các bộ cũ vẫn đạt: 53 unit, e2e 47 + 29 + 33 + 24.
