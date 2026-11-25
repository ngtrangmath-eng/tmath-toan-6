# TMath – Kiểm tra nhanh “Em đã hiểu bài chưa?”

*Cập nhật 30/10/2026*

## 1. Cấu trúc

- Mục cuối của mỗi bài học trong thẻ **Tự học** (mục 7 “Kiểm tra nhanh”), mở lại được từ thẻ **Kiểm tra** (nhóm “Kiểm tra ngắn”).
- Mỗi đề đúng **4 câu**: Câu 1, 2 trắc nghiệm A–D; Câu 3 tự luận trình bày cách giải; Câu 4 tự luận vận dụng/phân hóa.
- Điểm đề xuất **1 – 1 – 3 – 5**. Giáo viên chỉnh được từng câu (bước 0,25), hệ thống chặn lưu nếu tổng khác 10.
- Câu hỏi nằm trong **ngân hàng câu hỏi chung** (không nhân đôi). Đề chỉ tham chiếu mã câu và điểm.
- Bài ôn tập chương không có kiểm tra nhanh (dùng bộ luyện tập của chương).
- Kết quả là kết quả **tự học**, không phải điểm kiểm tra chính thức trên lớp.

## 2. Nội dung và quy trình duyệt

- 15 bài học Toán 6 đã có đề 4 câu ở dạng **bản nháp**:
  - 10 câu trắc nghiệm lấy từ ngân hàng của cô (tệp .tex, đã duyệt);
  - 50 câu do trợ lý soạn (nhãn “Trợ lý soạn – cần giáo viên kiểm tra”), mỗi câu tự luận có lời giải, hướng dẫn chấm theo ý và ô đáp số tự kiểm tra.
- Nguồn soạn: `scripts/quick-quizzes-source.py` (có kiểm tra đáp số tự động bằng Python) → `src/content/quick-quizzes.json`.
  Một tác tử độc lập đã rà lại toàn bộ 60 câu (đáp án, lời giải, tổng điểm hướng dẫn chấm, quy ước KNTT, LaTeX); các góp ý đã được sửa.
- **Học sinh chỉ thấy đề sau khi giáo viên duyệt**: *Khu vực giáo viên → Kiểm tra nhanh → Soạn và duyệt đề → mở bài → “Duyệt và mở cho học sinh”* (xuất bản cả 4 câu, mỗi lần duyệt tạo phiên bản câu hỏi mới).
- Giáo viên sửa câu ngay trên web: đề, phương án, đáp án, lời giải, công thức LaTeX, **hình minh họa** (chèn ảnh, tự thu nhỏ ≤ 900 px, lưu WebP, có mô tả cho học sinh khiếm thị), **hướng dẫn chấm và điểm thành phần**, **ô đáp số** (số / tập hợp / chữ, nhiều cách viết). Không cần sửa mã nguồn.

## 3. Học sinh làm bài

- Thanh tiến độ “x/4 câu đã làm”, nút chuyển nhanh tới từng câu.
- Trắc nghiệm chọn một đáp án.
- Tự luận có **bàn phím Toán học**: ∈ ∉ ⊂ ℕ ℕ* { ; } · : ≤ ≥ ≠ lũy thừa phân số √ ° ⇒ ƯCLN BCNN; công thức viết trong `$…$` và **xem trước** bằng MathJax.
- **Tự lưu nháp** sau 1,2 giây (có nút “Lưu nháp” và trạng thái “Đã lưu nháp lúc …”); tải lại trang hoặc đăng nhập lại vẫn còn bài. Cảnh báo nếu rời trang khi chưa lưu.
- **Nộp bài có xác nhận**, báo rõ câu chưa làm (câu bỏ trống 0 điểm).
- Trước khi nộp, máy chủ không gửi đáp án, lời giải, gợi ý, hướng dẫn chấm hay đáp số mẫu (chỉ gửi nhãn ô đáp số).
- Gia sư tạm khóa trong khi làm bài; Robot T đứng yên, chỉ hướng dẫn thao tác.

## 4. Chấm điểm

- **Trắc nghiệm**: tự chấm theo đáp án giáo viên đã duyệt; sau khi nộp hiện đáp án đúng và giải thích.
- **Tự luận**:
  - lưu đầy đủ lời giải và đáp số;
  - **bộ quy tắc** kiểm tra đáp số: số theo cách viết Việt Nam (1 023 = 1023 = 1.023), tập hợp không phân biệt thứ tự `{10; 6; 7…}`. Chỉ **gợi ý điểm** cho ý gắn với đáp số – không phải điểm chính thức;
  - **học sinh tự chấm** theo hướng dẫn chấm sau khi nộp (ghi rõ “tham khảo”, tổng điểm “tạm tính”);
  - **giáo viên chấm/duyệt** từng ý, viết nhận xét → điểm giáo viên là điểm được ghi nhận; học sinh không ghi đè được;
  - lời giải mẫu ghi rõ “cách giải khác nhưng đúng vẫn được trọn điểm”;
  - không dùng AI chấm (chưa kết nối AI); khi có AI, nhận xét AI chỉ là gợi ý cho giáo viên duyệt.

## 5. Kết quả, hồ sơ, báo cáo

- Trang kết quả: điểm trắc nghiệm đã xác định; trạng thái chấm từng câu tự luận; tổng điểm khi chấm xong (chính thức/tạm tính); thời gian làm bài; nhận xét từng câu; kiến thức cần ôn (liên kết Kiến thức trọng tâm, Ví dụ của bài); gợi ý luyện tập; Robot T động viên theo kết quả, không tạo áp lực.
- Lưu theo **mã định danh nội bộ** của học sinh (hiển thị kèm mã TM.HS): bài học, thời gian, đáp án trắc nghiệm, bài giải tự luận, điểm, trạng thái chấm, nhận xét, lịch sử các lần.
- **Mỗi lần làm là một bản ghi mới**, không ghi đè lần cũ; hồ sơ hiện tiến độ qua các lần (“4 → 8,5 · tiến bộ”).
- Giáo viên: tab “Chấm tự luận” (bài chờ chấm của lớp mình) và “Kết quả và báo cáo” (lọc theo lớp, bài; xuất CSV có/không ẩn danh, phục vụ đánh giá năng lực tự học).
- Đề kiểm tra thường xuyên, giữa kì giữ nguyên. Kiểm tra ngắn tự động cũ chỉ ẩn ở bài đã có kiểm tra nhanh được duyệt; kết quả cũ vẫn xem được.

## 6. Máy chủ (thiết kế)

`supabase/migrations/003_kiem_tra_nhanh.sql`:
- bảng `quick_quizzes` có ràng buộc 4 câu và tổng 10;
- hướng dẫn chấm và đáp số mẫu nằm trong `question_keys` (học sinh không đọc được);
- hàm `grade_quick_essay` kiểm quyền: giáo viên chỉ lớp mình, học sinh chỉ bài mình, không vượt điểm, không ghi đè điểm giáo viên;
- khóa sửa bài đã nộp.

Đã chạy thử trên PostgreSQL 16 (`supabase/tests/04_kiem_tra_nhanh.sql`).

## 7. Kiểm thử

- Unit `tests/unit/quick-quiz.test.ts` (9 ca): cấu trúc 15 đề, quy tắc tổng 10, kiểm tra đáp số, co giãn hướng dẫn chấm, ẩn đề nháp, không lộ đáp án, lưu nháp và đăng nhập lại, nộp lặp, câu bỏ trống, tự chấm, giáo viên lớp khác bị chặn, giáo viên chấm, làm lại không ghi đè, ẩn đề vẫn xem kết quả cũ.
- E2E `tests/e2e/run-e2e-quick.mjs` (34 bước, Bài 1 – Tập hợp): toàn bộ luồng duyệt → làm → lưu nháp → tải lại → xác nhận nộp → kết quả → tự chấm → đăng nhập lại → giáo viên chấm, nhận xét → CSV → làm lại → truy cập từ thẻ Kiểm tra → điện thoại 360 px.
