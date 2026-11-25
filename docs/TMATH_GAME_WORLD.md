# TMath Game World – Phân hệ Trò chơi

*Cập nhật 30/10/2026*

## 1. Tổng quan

Thẻ **Trò chơi** là thư viện gồm 8 trò chơi Toán học. Mỗi trò có cơ chế chơi riêng, và mọi thẻ đều mở được trò chơi thật (không còn thẻ "sắp ra mắt").

| # | Trò chơi | Cơ chế riêng | Phạm vi |
|---|---|---|---|
| 1 | Cái rương bí mật | Giải Toán để mở ô chữ, đoán từ khóa lịch sử, mở rương, đọc câu chuyện, trả lời câu củng cố | Mọi bài có câu trắc nghiệm |
| 2 | Du hành vũ trụ Toán học | Lái phi thuyền (← →) sang luồng bay mang đáp án đúng rồi phóng. Sai thì mất một bình nhiên liệu và nhận câu khác | Mọi bài |
| 3 | Mê cung trí tuệ | Mê cung chỉ sáng quanh ngọn đuốc. Mỗi ngã rẽ là một câu hỏi, các cửa mang các đáp án. Đi nhầm cửa thì mất đuốc | Mọi bài |
| 4 | Kiến trúc sư nhí | Kéo hình vào đúng tên, tính chu vi và diện tích theo bản vẽ, tô ô vuông 1 cm để ghép công trình | Chương IV (Bài 18–20) |
| 5 | Đường đua Toán học | Nhập kết quả phép tính để xe tăng tốc, qua 3 chặng (mỗi chặng cần đúng ít nhất 2/4). Đua với "xe bóng mờ" là lần trước của chính em | Mọi bài có phép tính |
| 6 | Tháp thử thách TMath | Tháp 9 tầng: Cơ bản, rồi Vận dụng, rồi Thử thách. Có 3 trái tim; sai thì nhận câu khác cùng tầng | Mọi bài |
| 7 | Ghép đôi thần tốc | Kéo thả hoặc chạm hai thẻ để ghép khái niệm, phép tính, hình vẽ với kết quả. Có 3 vòng; đồng hồ không tính điểm | Mọi bài |
| 8 | Thám tử mật mã | Mỗi câu hỏi Toán (phép tính hoặc dãy số có quy luật) mở đúng một chữ cái của từ khóa. Đúng: lộ chữ; sai/bỏ qua: mất ô chữ. Hết câu hỏi mới giải mật mã cuối cùng (đoán sai mất 1 tim). Không có bảng mã | Mọi bài |

## 2. Câu hỏi

- **Ngân hàng câu hỏi TMath**: chỉ dùng câu đã xuất bản, được đánh dấu "dùng cho trò chơi", đúng bài học sinh chọn.
- **Bộ sinh câu hỏi theo bài** (`src/games/engine/generators.ts`):
  - Có 53 mẫu cho 15 bài Toán 6 (KNTT), mỗi mẫu chỉ dùng kiến thức của bài đó và các bài trước.
  - Đáp số do máy tính tính ra.
  - Kiểm thử tự động sinh 300 câu cho mỗi mẫu, rồi tính lại đáp án một cách độc lập (ƯCLN, BCNN, lũy thừa, số La Mã, thứ tự phép tính, chia có dư, dấu hiệu chia hết, chu vi – diện tích).
  - Một người rà soát độc lập đã kiểm tra nội dung theo SGK (in thử 3.000 câu cho mỗi mẫu, kiểm tra KaTeX). Các lỗi tìm được đã sửa:
    - hai thẻ cùng đúng trong một vòng ghép đôi;
    - câu hình thang cân hiểu được hai cách;
    - hình thoi có hai đường chéo bằng nhau (thực chất là hình vuông);
    - câu điền chữ số chỉ ra dạng chia hết cho 9.
- **Phạm vi**:
  - Học sinh chọn khối lớp, học kì, chương, bài và mức độ (Cơ bản, Vận dụng, Thử thách).
  - Câu hỏi không vượt quá bài đã chọn.
  - Khi chọn cả chương, có tùy chọn "Chỉ dùng bài em đã mở học".
- **Lớp 7–9**: giao diện và máy chủ đã sẵn sàng nhưng **chưa có học liệu**. Trang báo rõ điều này, không dùng câu hỏi giả.
- **Dữ liệu do giáo viên quản lý**:
  - Cặp khái niệm (Ghép đôi) do trợ lý soạn đang ở trạng thái **nháp**, chỉ dùng sau khi giáo viên duyệt.
  - Từ khóa mật mã là tên khái niệm trong tên bài học.

## 3. Máy chủ chấm – học sinh không nhận đáp án

- Máy chủ tạo màn chơi. Học sinh chỉ nhận câu hỏi, không kèm đáp án, lời giải hay gợi ý.
- Mỗi câu trả lời được gửi lên máy chủ để chấm. Máy chủ kiểm tra:
  - chủ lượt chơi;
  - thời hạn của nhiệm vụ;
  - thứ tự câu;
  - câu đã trả lời và cửa sai đã thử;
  - hình ghép ô vuông (diện tích, chu vi, liền mạch, không thủng, là hình chữ nhật).
- Kết quả, điểm thưởng, lỗi sai và huy hiệu do máy chủ tính từ nhật kí trả lời. Trình duyệt không gửi điểm.
- **Cái rương bí mật** cũng chấm qua máy chủ:
  - Khi lưu lượt chơi, chỉ những câu máy chủ đã chấm đúng mới được ghi nhận.
  - Máy chủ kiểm tra lại từ khóa đã đoán.
  - Điểm do máy chủ tính lại.
- **Tải lại trang**: lượt đang chơi được giữ ở máy chủ, học sinh tiếp tục đúng chỗ.
- **Bắt đầu lượt mới khi còn lượt dở**: lượt cũ được lưu là "Dừng giữa chừng", không bị xóa.
- **Mất kết nối**: trang báo rõ, giữ câu trả lời và tự gửi lại khi có mạng. Kết quả đã chấm không mất.
- **Thắng / thua / dừng**: có màn hình kết quả, xem lại từng câu với đáp án và giải thích, gợi ý nội dung cần luyện, và nút **Chơi lại** với câu hỏi mới.

## 4. Điểm, huy hiệu, hồ sơ

- **Điểm thưởng**: 10 điểm cho câu đúng ngay lần đầu, 5 điểm cho câu đúng sau khi sửa, cộng 20 khi hoàn thành. Hệ số theo mức độ: Vận dụng ×1,2, Thử thách ×1,5. **Không cộng điểm theo tốc độ.**
- **Huy hiệu**: Khởi đầu, Chính xác tuyệt đối, **Tiến bộ** (tỉ lệ đúng cao hơn lần tốt nhất trước đó của chính em), **Kiên trì** (chơi lại và hoàn thành sau một lần chưa qua), Dũng cảm thử thách, Nhà thám hiểm, Hoàn thành nhiệm vụ.
- Không có bảng xếp hạng công khai, không có cơ chế may rủi có thưởng, không có vật phẩm mua bằng tiền.
- **Hồ sơ cá nhân** (lưu theo mã định danh nội bộ, hiển thị kèm mã TM.HS), mỗi lượt chơi là một bản ghi, không ghi đè. Hồ sơ gồm:
  - trò chơi đã tham gia;
  - bài và mức độ;
  - số câu đúng, sai;
  - thời gian;
  - tỉ lệ đúng từ lần đầu đến lần gần nhất;
  - lỗi sai thường gặp;
  - nội dung cần luyện thêm (có liên kết về bài học);
  - huy hiệu.

## 5. Khu vực giáo viên (Quản trị → Trò chơi)

- **Nhiệm vụ theo lớp**: giáo viên chọn trò chơi, lớp, bài, độ khó, thời gian (1–120 phút), hạn và lời nhắn, và có thể chọn câu cụ thể trong ngân hàng.
  - Học sinh không đổi được phạm vi của nhiệm vụ.
  - Học sinh lớp khác không làm được.
  - Hết giờ thì kết quả được lưu là "Hết thời gian".
- **Trò chơi theo bài**: giáo viên chọn trò chơi gợi ý cho từng bài. Gợi ý hiện ở bước tiếp theo của bài học.
- **Kết quả và báo cáo**: lọc theo lớp, trò chơi, nhiệm vụ; xem tổng hợp theo học sinh và chi tiết từng lượt; xuất CSV (có tùy chọn ẩn tên).
- **Dữ liệu trò chơi**: thêm, sửa, duyệt, ẩn cặp ghép đôi và từ khóa mật mã mà không cần sửa mã nguồn.
- **Mẫu sinh câu hỏi**: xem ví dụ của từng mẫu và tắt mẫu không muốn dùng.
- Ba tab của Cái rương bí mật (từ khóa, bộ chơi, kết quả) giữ nguyên.

## 6. Kiến trúc

- `src/games/engine/`: Game Engine thuần TypeScript, không phụ thuộc giao diện:
  - rng (seed), generators, compose (ghép màn chơi), maze, cells, rules (kết quả, điểm, huy hiệu), data, types.
- `src/games/catalog.ts`: thông tin 8 trò chơi.
- `src/games/ui/`: giao diện (kit dùng chung, Figure vẽ hình đúng số đo bằng SVG, GameArt, 7 trò chơi).
- `src/data/local.ts`: lớp "máy chủ" (startGameRun, answerGameItem, finishGameRun, nhiệm vụ, báo cáo…).
- `supabase/migrations/004_tmath_game_world.sql`: thiết kế máy chủ thật.
  - Đáp án nằm ở bảng `game_run_keys`, học sinh không đọc được.
  - Hàm `answer_game_item` và `finish_game_run` chấm và kết thúc lượt.
  - RLS cho nhiệm vụ.
  - Đã chạy thử trên PostgreSQL 16 (`supabase/tests/05_tmath_game_world.sql`).
  - Màn chơi được tạo bởi Edge Function dùng chung engine (chưa triển khai).

## 7. Kiểm thử

- `tests/unit/games-engine.test.ts`: bộ sinh câu hỏi, ghép màn chơi cho 7 trò × 15 bài × 3 mức, mê cung, lưới ô, luật chơi, huy hiệu.
- `tests/unit/games-api.test.ts`: ẩn đáp án, chấm ở máy chủ, luật làm lại, thắng/thua, tải lại, không ghi đè, khách không lưu, quyền xem, nhiệm vụ, hết giờ, báo cáo, duyệt dữ liệu, rương bí mật.
- `tests/e2e/run-e2e-games.mjs`: chơi thật từng trò trên trình duyệt (bàn phím, kéo thả, chạm), tải lại, mất kết nối, chơi lại, dừng giữa chừng, hồ sơ, giáo viên giao nhiệm vụ và xuất CSV, điện thoại 390 px.

## 8. Còn tồn tại

- Dữ liệu vẫn lưu trên trình duyệt của từng máy cho tới khi nối Supabase. Ở chế độ này, "máy chủ" là lớp dữ liệu trong trình duyệt, nên chống gian lận chỉ đầy đủ khi chạy trên máy chủ thật.
- Chưa có học liệu lớp 7–9.
- Âm thanh là các tiếng ngắn tạo bằng Web Audio (không dùng tệp âm thanh có bản quyền).


## Thám tử mật mã – luật mới (02/11/2026)
- Số câu hỏi = số chữ cái của từ khóa; câu ở vị trí `slot = i` mở chữ thứ `i` (khai báo trong `board.wordSlots`). Không có câu phụ, không có bảng mã.
- Logic mở mật mã tách riêng ở `src/games/engine/cipher.ts` (`cipherCells`, `checkGuess`, `canGuess`); logic chấm câu vẫn ở máy chủ (`answerGameItem`).
- Máy chủ: `skipGameItem` (bỏ qua: mất chữ, không mất tim), `guessGameWord` (chỉ khi mọi câu đã kết thúc; so sánh bỏ qua hoa/thường và khoảng trắng, giữ dấu tiếng Việt). Từ khóa giữ ở `run.secret` (không gửi cho trình duyệt); chỉ khi thắng mới có `run.solved`.
- Trả lời sai: không trả đáp án/lời giải trong lúc chơi (xem lại ở trang kết quả sau khi kết thúc). Chữ cái của ô đã mất không bao giờ được gửi.
- Supabase: `supabase/migrations/005_tham_tu_mat_ma.sql` (bảng `game_run_secrets`, cột `guesses`, `solved`; hàm `skip_game_item`, `guess_game_word`); kiểm thử `supabase/tests/06_tham_tu_mat_ma.sql`. Edge Function `start-game-run` cần ghi thêm từ khóa vào `game_run_secrets`.
- Lượt chơi theo luật cũ (có bảng mã) đang dở: trò chơi báo đổi luật, em bấm Dừng chơi (kết quả vẫn lưu) rồi chơi lượt mới. Lượt cũ đã kết thúc giữ nguyên trong hồ sơ.
