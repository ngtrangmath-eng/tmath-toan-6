# TMath – Báo cáo hiện trạng, kiến trúc và kế hoạch triển khai

*Lập ngày 29/10/2026 · Phiên bản website 0.1 (thử nghiệm)*

## 1. Khảo sát ban đầu (trước khi lập trình)

**Đã kiểm tra:** Skill `thcs-learning-website` (kèm PRODUCT_SPEC, ACCEPTANCE_TESTS); thư mục `sk-2627` gồm 4 tài liệu đặc tả
(Kiến trúc website, Gia sư AI, Hồ sơ cá nhân, Trò chơi) và 23 tệp học liệu `.tex`; danh sách kho mã GitHub của tài khoản.

**Kết luận:** chưa có mã nguồn website TMath. Không có kho mã TMath trên GitHub; ba bản mẫu HTML được tài liệu nhắc tới
(`TMath_Gia_su_AI_Bai1.html`, `TMath_Ho_so_ca_nhan.html`, `TMath_Game_Bai1_TapHop.html`) không có trong thư mục.
Theo quyết định của cô: **xây mới**, làm **giao diện và nghiệp vụ trước với bộ lưu cục bộ**, nối máy chủ sau; học sinh **tự đăng ký bằng mã lớp**.

**Học liệu sẵn có:**

| Nhóm | Tệp | Nội dung |
|---|---|---|
| Chương I | B1–B7 + Ôn tập | 7 bài + 1 bài ôn (9 câu luyện tập) |
| Chương II | B8–B12 + Ôn tập | 5 bài + 1 bài ôn (13 câu luyện tập) |
| Chương IV | B18–B20 | 3 bài |
| KTTX | Lần 1 (A, B), Lần 2 (A, B) | 10 câu tự luận có điểm |
| KTĐK | Giữa kì I (A, B) | 26 câu (16 trắc nghiệm, 10 tự luận) |
| **Chưa có** | Chương III (Số nguyên), Chương V trở đi, Học kì II, đề cuối kì | — |

Tổng: 17 bài, 58 câu hỏi (26 trắc nghiệm 1 đáp án, 2 đúng/sai, 4 trả lời ngắn, 26 tự luận), 6 đề, 29 hình TikZ.
Học liệu **chưa có** “Mục tiêu bài học” và “Mở rộng kiến thức” → website để trống có ghi chú, giáo viên soạn trong Khu vực giáo viên
(không tự viết thay giáo viên).

## 2. Bảng đánh giá chức năng (sau phiên làm việc này)

Ký hiệu: ✅ có mã + đã kiểm thử · 🟡 chạy được nhưng có giới hạn · ⬜ chưa làm.

| Phân hệ | Chức năng | Trạng thái | Ghi chú / minh chứng kiểm thử |
|---|---|---|---|
| Khung | 7 thẻ đúng tên, thứ tự; thẻ 7 đổi thành menu tài khoản | ✅ | e2e: “Menu 7 thẻ”, “thẻ 7 thành menu tài khoản” |
| | Responsive 360px → desktop, điều hướng bàn phím, focus rõ | ✅ | e2e: không tràn ngang ở 360px (4 trang) |
| Học liệu | Chuyển `.tex` (macro mytex) → dữ liệu web tự động | ✅ | unit: 7 ca bộ chuyển đổi; 17 bài không có công thức lỗi |
| | Hình TikZ → SVG | ✅ | 29/29 hình dựng thành công |
| Trang chủ | Giới thiệu, chu trình 5 bước, tiếp tục học, nhiệm vụ hôm nay, tiến độ theo chương, thông báo | ✅ | |
| Tự học | Học kì → Chương → Bài; 5 mục + Tự đánh giá; lưu vị trí đang học | ✅ | e2e: học Bài 1 trọn vẹn |
| | Ví dụ ẩn lời giải đến khi bấm | ✅ | |
| | Mở rộng kiến thức 4 nhóm, tự chọn, không chặn hoàn thành | ✅ | unit + e2e |
| | Tự đánh giá 3 mức, ghi chú, gửi câu hỏi cho GV khi “Cần hỗ trợ” | ✅ | |
| Luyện tập | Theo bài / theo chương / theo mức độ; phản hồi ngay; gợi ý 2 tầng; lời giải; tự chấm câu tự luận | ✅ | e2e |
| | Làm lại câu sai (từ mọi lượt làm) | ✅ | |
| | Chấm số theo cách viết Việt Nam (8 440 000 = 8.440.000) | ✅ | unit |
| | Ghép cặp, kéo thả | ⬜ | Giai đoạn sau |
| Kiểm tra | Kiểm tra ngắn tự sinh, KTTX, ôn giữa kì; nhãn “tự luyện” | ✅ | |
| | Không trả đáp án khi đang làm; khóa Gia sư; nộp lặp không tạo bản ghi trùng | ✅ | unit + e2e |
| | Tự lưu nháp, khôi phục khi tải lại trang; đồng hồ đếm ngược, tự nộp khi hết giờ | ✅ | e2e khôi phục bài làm |
| | Phiên bản câu hỏi: sửa câu không làm đổi bài làm cũ | ✅ | unit |
| | Đề cuối kì | ⬜ | Chưa có học liệu |
| Trò chơi | Kho báu Toán học (5 rương, gợi ý, giải thích, gợi ý học tiếp, lưu kết quả) | ✅ | e2e |
| | Tên lửa, Ghép hình, Tháp thử thách | ⬜ | Hiển thị là “sắp có”, không có nút giả |
| Hồ sơ | Tổng quan, Tiến độ, Kết quả (biểu đồ), Nhật ký, Mục tiêu tuần (kế hoạch + nhìn lại), Thành tích, Thông tin | ✅ | e2e |
| | Gợi ý học tập có giải thích lý do; 5 chỉ báo minh chứng tự học | ✅ | |
| Đăng nhập | Đăng ký bằng mã lớp có hạn, đăng nhập/xuất, đổi mật khẩu, GV đặt lại mật khẩu, khóa tài khoản | ✅ | unit 5 ca phân quyền |
| | Mật khẩu băm PBKDF2; không thu email/SĐT học sinh | ✅ | |
| Gia sư AI | Gợi ý theo tầng, “Em chưa hiểu”, “Cho em ví dụ”, tra cứu trong bài, gửi câu hỏi/báo lỗi cho GV | 🟡 | **Chế độ mô phỏng** – có nhãn rõ, chưa gọi mô hình AI |
| Quản trị GV | Lớp & mã tham gia, xem hồ sơ HS (chỉ lớp mình), sửa bài (mục tiêu, mở rộng, trạng thái), tạo bài mới, ngân hàng câu hỏi (thêm/sửa, phiên bản, xem trước), đề (thời gian, trộn, ẩn/hiện, tạo từ ngân hàng), thông báo, hộp thư câu hỏi HS, báo cáo lớp + CSV ẩn danh | ✅ | e2e: sửa bài, báo cáo, xuất CSV |
| | Quản trị viên: cấp tài khoản GV, nhật ký thao tác | ✅ | |
| | Dữ liệu minh họa tách biệt, xóa được | ✅ | unit |
| Máy chủ | Lưu dữ liệu trên máy chủ, đồng bộ nhiều thiết bị | ⬜ | **Giới hạn lớn nhất hiện nay** – xem mục 4 |

## 3. Kiến trúc kỹ thuật

- **Giao diện:** React 18 + TypeScript + Vite; KaTeX cho công thức; hình SVG; phông Be Vietnam Pro (đóng gói sẵn, chạy không cần mạng).
- **Phân lớp:** trang (`pages`) → thành phần (`components`) → nghiệp vụ thuần (`domain`: chấm điểm, gợi ý, huy hiệu) → **hợp đồng dữ liệu `TMathApi`** (`data/api.ts`).
- **Bộ lưu hiện tại:** `LocalApi` (trình duyệt). Mọi kiểm tra quyền (học sinh chỉ thấy mình, GV chỉ thấy lớp mình), chấm lại ở “máy chủ”, tách đáp án khỏi đề khi đang kiểm tra… đã viết đúng như quy tắc máy chủ và có kiểm thử, để khi chuyển sang máy chủ chỉ cần viết `SupabaseApi` cùng interface.
- **Thiết kế CSDL máy chủ:** `supabase/schema.sql` – 15 bảng, tách bảng đáp án `question_keys`, quy tắc RLS theo vai trò (bản thiết kế, chưa chạy thật).
- **Triển khai:** trang tĩnh (GitHub Pages qua GitHub Actions có sẵn).

## 4. Kế hoạch tiếp theo theo mức ưu tiên

1. **Nối máy chủ (bắt buộc trước khi dùng với học sinh thật).** Cần cô: tạo dự án Supabase (miễn phí), cung cấp *Project URL* và *anon key* (không gửi *service_role key*). Việc của lập trình: chạy `schema.sql`, viết `SupabaseApi`, Edge Function chấm bài và trả đáp án sau khi nộp, chuyển dữ liệu thử nghiệm.
2. **Học liệu:** giáo viên nhập Mục tiêu + Mở rộng cho 17 bài; bổ sung Chương III, Học kì II, đề cuối kì; gắn thẻ `%[...]` cho câu hỏi trong đề KTTX/KTĐK để gắn vào bài; chỉnh điểm từng câu trắc nghiệm trong đề giữa kì (hiện mặc định 1 điểm/câu, nên tổng điểm đề chưa theo thang 10).
3. **Gia sư AI thật:** API trên máy chủ, giữ khóa ở máy chủ, giới hạn lượt, chỉ dùng học liệu đã duyệt, khóa khi đang kiểm tra (giao diện và luật đã sẵn).
4. **Trò chơi** thứ 2–4, dạng câu ghép cặp/kéo thả.
5. **Báo cáo sáng kiến:** phiếu khảo sát trước/sau, rubric 4 mức, xuất báo cáo theo giai đoạn.

## 5. Kết quả kiểm thử (29/10/2026)

- `npm run build` (typecheck + build): đạt.
- `npm test`: **22/22** ca đạt (bộ chuyển đổi `.tex`, chấm điểm, phân quyền, chống nộp lặp, phiên bản câu hỏi, khôi phục bài dở, dữ liệu minh họa).
- `npm run e2e`: **31/31** ca đạt trên Chromium, màn hình 1280px và 360px, gồm luồng đầy đủ: thiết lập → tạo lớp → GV soạn mục tiêu/mở rộng → HS đăng ký → học bài → luyện tập → kiểm tra (không lộ đáp án, khôi phục, nộp) → trò chơi → nhật ký, mục tiêu → huy hiệu → HS bị chặn khỏi khu GV → GV xem báo cáo, xuất CSV; rà 17 bài × 3 mục không có công thức lỗi; không có lỗi JavaScript.
- **Chưa kiểm thử:** trên thiết bị thật (iPad, điện thoại Android), trình đọc màn hình, với nhiều học sinh cùng lúc (cần máy chủ).
