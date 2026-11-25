# Chức năng “Học thử miễn phí”

*TMath · 29/10/2026*

## 1. Kiểm tra trước khi làm

Trước khi bổ sung, khách (chưa đăng nhập) đã đọc được bài học, luyện tập và chơi trò chơi nhưng kết quả không được giữ; trang Kiểm tra, Hồ sơ, Quản trị đã yêu cầu đăng nhập; Gia sư không giới hạn lượt.
Chức năng học thử **dùng lại** đúng các trang đó (Tự học, Luyện tập, Trò chơi, Gia sư, khung câu hỏi), chỉ thêm trang hành trình, phần kiểm tra thử và phần lưu tạm – không tạo hệ thống riêng.

## 2. Đã làm

| Yêu cầu | Cách làm |
|---|---|
| Trang chủ: 3 nút | Khách thấy **Học thử miễn phí** (nút chính) · **Tham gia lớp bằng mã lớp** · **Đăng nhập**. Đã đăng nhập thì giữ nút cũ |
| Khu vực học thử | `/hoc-thu` (và `/demo` chuyển về đây): hành trình 5 bước, thanh tiến độ 0/4 → 4/4 |
| A. Học thử Bài 1 – Tập hợp | Mở trang bài học thật: 5 mục + Tự đánh giá; khách tự đánh giá được (lưu trên thiết bị) |
| B. Luyện tập thử | Bộ 9 câu ôn tập Chương I: chấm ngay, đúng/sai, gợi ý 2 tầng, lời giải |
| C. Kiểm tra thử | `/hoc-thu/kiem-tra`: 6 câu khách quan (phần bài tập Chương II); không hiện đáp án khi đang làm; kết quả + “Kiến thức cần ôn” + nhãn “không phải điểm đánh giá chính thức” |
| D. Trò chơi thử | Cái rương bí mật chạy đầy đủ không cần tài khoản |
| E. Gia sư thử | Ghi rõ **“Hướng dẫn theo kịch bản – chưa kết nối AI”**; khách có 10 lượt hỏi/ngày/thiết bị, hiện số lượt còn lại, hết lượt thì mời tham gia lớp |
| Lời mời sau hoạt động | Đúng câu chữ yêu cầu, 2 nút **Nhập mã lớp và đăng ký** · **Tiếp tục khám phá**; nằm trong trang, không chặn thao tác; tối đa 1 lần/15 phút (trừ khi hoàn thành cả hành trình) |
| Phân quyền khách | Khách chỉ dùng nội dung công khai; vào `/kiem-tra/…`, `/ho-so`, `/quan-tri` sẽ được chuyển tới Đăng nhập; không xem được đề, lớp, dữ liệu lớp chính thức |
| Lưu tạm, không thông tin cá nhân | Tiến độ học thử lưu trên thiết bị (không tên, email, SĐT); có nút xóa dữ liệu học thử |
| Ghép dữ liệu khi đăng ký | Trang đăng ký hỏi ý kiến (mặc định **chưa chọn**). Nếu đồng ý: chỉ ghép vào tài khoản **mới, chưa có dữ liệu**; câu trả lời được chấm lại; ghi nhãn “(học thử)”; xong thì xóa dữ liệu học thử trên máy. Tài khoản đã có dữ liệu bị từ chối ghép để không thay đổi dữ liệu cũ |

## 3. Tệp đã thêm/sửa

- Thêm: `src/lib/trial.ts`, `src/pages/Trial.tsx`, `src/components/TrialInvite.tsx`, `tests/unit/trial-api.test.ts`, `tests/e2e/run-e2e-trial.mjs`.
- Sửa: `src/pages/Home.tsx` (3 nút), `src/pages/Lesson.tsx`, `src/pages/PracticeSession.tsx`, `src/pages/SecretChest.tsx` (ghi tiến độ học thử + lời mời), `src/components/Tutor.tsx` (giới hạn lượt, nhãn kịch bản), `src/pages/Auth.tsx` (đồng ý ghép dữ liệu), `src/data/api.ts`, `src/data/local.ts` (`getTrialQuiz`, `gradeTrialQuiz`, `importTrial`), `src/App.tsx`, `src/pages/About.tsx`, `src/styles/pages.css`.

## 4. Kiểm thử

- Đơn vị: 35/35 đạt (thêm 4 ca: kiểm tra thử không lộ đáp án; khách không vào dữ liệu lớp; ghép kết quả vào tài khoản mới có chấm lại và bỏ câu không hợp lệ; không ghép vào tài khoản đã có dữ liệu).
- Đầu-cuối học thử: 30/30 đạt – trang chủ 3 nút → học thử → Bài 1 đủ 5 mục + tự đánh giá → lời mời → luyện tập 9 câu, gợi ý, chấm ngay → Gia sư hết 10 lượt → lời mời không lặp lại → kiểm tra thử → trò chơi → 4/4 + lời mời cuối → khách bị chặn khỏi kiểm tra/hồ sơ/quản trị → đăng ký bằng mã lớp có đồng ý → hồ sơ có kết quả “(học thử)”, dữ liệu trên máy được xóa → màn hình 360px.
- Toàn website 31/31 và trò chơi 29/29 vẫn đạt sau khi thêm học thử.

## 5. Giới hạn

- Như toàn bộ TMath 0.1, dữ liệu lưu trên trình duyệt; giới hạn lượt Gia sư hiện tính trên thiết bị. Khi có máy chủ và AI thật, giới hạn phải đặt thêm ở máy chủ.
- Lời mời dùng nội dung cố định; chưa có thống kê số khách học thử (cần máy chủ).
