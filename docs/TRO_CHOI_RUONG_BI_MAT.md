# Trò chơi “Cái rương bí mật – Giải mã lịch sử”

*Nâng cấp từ trò chơi “Kho báu Toán học” (TMath 0.1) · 29/10/2026*

## 1. Kiểm tra trò chơi cũ (Bước 1–2)

Trò chơi rương có sẵn trong TMath là **Kho báu Toán học** (`src/pages/TreasureGame.tsx`): 5 rương, mỗi rương một câu trắc nghiệm,
đúng thì mở 1 chữ của mật mã cố định “TOÁN6”, có gợi ý, giải thích, gợi ý học tiếp và lưu kết quả.

**Giữ lại và dùng tiếp:** lấy câu hỏi từ ngân hàng câu hỏi theo chương/bài (`gameEligible`), hiển thị câu hỏi bằng `QuestionView` (KaTeX),
hiện lời giải sau khi trả lời, trộn câu có hạt giống, lưu lượt chơi vào Hồ sơ, đường dẫn cũ `/tro-choi/kho-bau` và nút “Chơi củng cố” cuối bài học.

**Thay thế:** mật mã cố định → từ khóa lịch sử thật; 1 lần trả lời → được thử lại 1 lần; kết thúc khi hết 5 câu → đoán từ khóa bất cứ lúc nào.

## 2. Luồng chơi đã hoàn thiện

Chọn thử thách → **Giải Toán → Mở chữ → Đoán từ khóa → Mở rương → Khám phá lịch sử → Câu củng cố → Lưu kết quả** → Khám phá tiếp.

| Yêu cầu | Đã làm |
|---|---|
| Rương ở trung tâm, ô chữ bí mật | Rương vẽ SVG (đóng / phát sáng khi mở chữ / mở nắp khi thắng), ô chữ kiểu vở ô li, dấu cách và “/” luôn hiện |
| Mỗi câu đúng mở 1 hoặc nhiều chữ | Theo mức độ câu (cơ bản 1, vận dụng 2, nâng cao 3) và đủ để mở hết sau khoảng 6 câu đúng |
| Sai có phản hồi, gợi ý, thử lại | Sai lần 1: gợi ý (gợi ý của giáo viên hoặc liên kết phần Tổng kết bài liên quan) + Thử lại; sai lần 2: hiện lời giải, câu đó quay lại 1 lần cuối lượt |
| Thanh tiến độ, điểm, lượt đoán | Có; điểm cập nhật trực tiếp |
| Âm thanh bật/tắt | Âm thanh tạo bằng Web Audio, nút bật/tắt, ghi nhớ lựa chọn |
| Đoán khi chưa mở hết chữ | Nút “Đoán từ khóa” luôn hiện; chữ đã mở giữ nguyên vị trí |
| Có dấu/không dấu, hoa/thường, khoảng trắng | Chuẩn hóa tiếng Việt (bỏ dấu, đ→d); giáo viên khai báo thêm cách viết khác (ví dụ “Cách mạng tháng 8”) |
| Ngày tháng tương đương | 2/9/1945 = 02/09/1945 = 2-9-1945 = 2.9.1945 = “ngày 2 tháng 9 năm 1945” |
| Đoán đúng | Rương mở, pháo giấy, công bố từ khóa, điểm thưởng |
| Đoán sai | Lời nhắn khích lệ, không lộ đáp án, trừ 1 lượt (3 lượt/rương) |
| Hết lượt | Cho xem đáp án và khám phá, ghi “chưa đoán đúng” |
| Gợi ý 3 cấp | Mô tả · Dấu mốc · Hình ảnh (làm mờ theo độ khó; khó thì che thêm một phần). Từ khóa chưa có ảnh: Gợi ý 3 mở chữ cái đầu mỗi từ |
| Màn khám phá | Tên, ảnh (ghi tác giả, giấy phép), giải thích 60–100 từ, 2–3 ý cần nhớ, câu củng cố có giải thích, “Khám phá tiếp”, “Ghi nhớ từ khóa”, nguồn tham khảo |
| Chọn lớp, chủ đề | Lớp 6 (lớp 7–9 hiện “chưa có câu hỏi”), chương, bài, nhóm từ khóa |
| Giáo viên chọn bộ câu hỏi + bộ từ khóa | “Bộ chơi giao lớp” trong Khu vực giáo viên → Trò chơi |
| Lưu hồ sơ | Thời điểm, chủ đề Toán, số câu đúng/sai, từ khóa, số gợi ý, số lần đoán, điểm, câu củng cố, ghi nhớ; Sổ từ khóa; 3 huy hiệu mới |
| Quản trị | Thêm/sửa/ẩn/xóa từ khóa, nhập ảnh (đường dẫn hoặc tải lên, tự thu nhỏ), gợi ý, giải thích (đếm từ), câu củng cố, phân loại, độ khó, nguồn; giao bộ chơi; xem kết quả, xuất CSV ẩn danh |
| Tải lại trang | Lượt đang chơi được lưu theo tài khoản, mở lại có nút “Chơi tiếp” |
| Ảnh lỗi / mất mạng | Báo mất kết nối; ảnh lỗi hiện khung thay thế; trò chơi vẫn chạy |

**Cách tính điểm:** 10 điểm mỗi câu Toán đúng; đoán đúng +50 và +5 cho mỗi chữ còn che; mỗi gợi ý −5; không âm. Không tính giờ, không bảng xếp hạng.

**Huy hiệu:** Nhà khám phá lịch sử (khám phá 5 từ khóa) · Bậc thầy giải mã (3 lần đoán đúng khi còn ≥ một nửa số chữ bị che) · Nhà Toán học tài năng (20 câu Toán đúng trong trò chơi).

## 3. Tệp đã thêm/sửa

- Thêm: `src/domain/keywords.ts` (luật chơi, chuẩn hóa đáp án), `src/pages/SecretChest.tsx` (trò chơi), `src/pages/admin/Games.tsx` (quản trị),
  `src/lib/sound.ts`, `src/content/history-keywords.json` (ngân hàng từ khóa), `tests/unit/keywords.test.ts`, `tests/unit/secret-chest-api.test.ts`, `tests/e2e/run-e2e-game.mjs`.
- Sửa: `src/data/api.ts`, `src/data/local.ts` (từ khóa, bộ chơi, lượt dở, báo cáo), `src/domain/types.ts`, `src/domain/insights.ts` (huy hiệu, Sổ từ khóa),
  `src/pages/Profile.tsx`, `src/pages/GamesIndex.tsx`, `src/pages/Lesson.tsx`, `src/pages/admin/AdminLayout.tsx`, `src/App.tsx`, `src/content/index.ts`, `src/styles/pages.css`.
- Bỏ: `src/pages/TreasureGame.tsx` (chức năng đã chuyển vào trò chơi mới; đường dẫn cũ vẫn dùng được).

## 4. Còn chưa kết nối / giới hạn

- Dữ liệu vẫn lưu trên trình duyệt (chế độ thử nghiệm) như toàn bộ TMath 0.1 – cần máy chủ để giáo viên thấy kết quả học sinh chơi trên máy khác.
- **Chưa có ảnh minh họa cho 20 từ khóa.** Không truy cập được Wikimedia Commons từ môi trường làm việc nên không kiểm chứng được ảnh và giấy phép; mình không đưa ảnh chưa kiểm chứng. Khi chưa có ảnh, Gợi ý 3 mở chữ cái đầu của mỗi từ và màn khám phá ghi “Chưa có ảnh minh họa”. Giáo viên thêm ảnh trong Khu vực giáo viên → Trò chơi → Sửa (dán đường dẫn https hoặc tải ảnh từ máy, nhớ ghi tác giả, giấy phép).
- Ngân hàng câu hỏi Toán hiện chỉ có lớp 6 (Chương I, II, IV) nên lớp 7–9 chưa chơi được.
- Chưa thử trên thiết bị thật (iPad, điện thoại Android).

## 5. Ngân hàng 20 từ khóa

Nội dung được đối chiếu với các nguồn báo chí, cổng thông tin chính thống (chinhphu.vn, nhandan.vn, sggp.org.vn, baophapluat.vn, hatinh.gov.vn…) và Wikipedia tiếng Anh; nguồn của từng từ khóa hiện trong màn khám phá.
Những chi tiết các nguồn ghi khác nhau được viết thận trọng: thời gian chiến dịch Điện Biên Phủ ghi “13/3 – 7/5/1954, gần hai tháng” (không ghi 55 hay 56 ngày đêm);
Hội nghị thành lập Đảng ghi “đầu năm 1930”; Hoàng thành Thăng Long ghi năm UNESCO công nhận 2010; không ghi ngày cụ thể của trận Phai Khắt, Nà Ngần. Đề nghị giáo viên bộ môn Lịch sử đọc duyệt trước khi dùng chính thức.

## 6. Kiểm thử

- Kiểm thử đơn vị: 31/31 đạt (thêm 8 ca: chuẩn hóa có dấu/không dấu, ngày tương đương, ô chữ, điểm; quyền sửa từ khóa, bộ chơi theo lớp, lượt dở khi tải lại, chỉ chủ lượt chơi được cập nhật, báo cáo theo lớp).
- Kiểm thử đầu-cuối trò chơi: 29/29 đạt – giáo viên sửa từ khóa, giao bộ chơi; học sinh giải Toán mở chữ, mở 3 gợi ý, đoán sai (trừ lượt, không lộ đáp án), tải lại trang rồi chơi tiếp, đoán đúng sớm không dấu, mở rương, khám phá, câu củng cố, ghi nhớ; mốc thời gian hết 3 lượt → xem đáp án; hồ sơ, huy hiệu; mất mạng + ảnh lỗi; giáo viên xem kết quả, xuất CSV; màn hình 360px.
- Kiểm thử đầu-cuối toàn website: 31/31 đạt sau khi nâng cấp.
