// Dữ liệu trò chơi ban đầu. Giáo viên sửa / thêm / ẩn trong Khu vực giáo viên → Trò chơi → Dữ liệu trò chơi.
// - Cặp khái niệm (Ghép đôi thần tốc): trợ lý soạn theo SGK KNTT Toán 6 → ở trạng thái NHÁP, chỉ dùng khi giáo viên duyệt.
// - Từ khóa mật mã (Thám tử mật mã): chỉ là tên các bài/khái niệm có trong mục lục bài học → dùng ngay.
import type { CipherWord, GamePair } from './types';

const P = (id: string, lessonId: string, left: string, right: string, explanation: string, level: GamePair['level'] = 'co-ban'): GamePair => ({
  id, lessonId, left, right, explanation, level, status: 'draft', origin: 'tro-ly',
});

export const DEFAULT_PAIRS: GamePair[] = [
  P('p-b1-nsao', 't6-c1-b1', '$\\mathbb N^*$', 'Tập hợp các số tự nhiên khác $0$', '$\\mathbb N^*=\\{1;2;3;\\dots\\}$.'),
  P('p-b1-n', 't6-c1-b1', '$\\mathbb N$', 'Tập hợp các số tự nhiên', '$\\mathbb N=\\{0;1;2;3;\\dots\\}$.'),
  P('p-b6-luythua', 't6-c1-b6', '$a^n$ ($n\\in\\mathbb N^*$)', 'Tích của $n$ thừa số bằng nhau, mỗi thừa số bằng $a$', 'Đó là định nghĩa lũy thừa bậc $n$ của $a$.'),
  P('p-b6-nhan', 't6-c1-b6', '$a^m\\cdot a^n$', '$a^{m+n}$', 'Nhân hai lũy thừa cùng cơ số: giữ nguyên cơ số, cộng các số mũ.', 'van-dung'),
  P('p-b6-chia', 't6-c1-b6', '$a^m:a^n$ ($a\\ne0$, $m\\ge n$)', '$a^{m-n}$', 'Chia hai lũy thừa cùng cơ số: giữ nguyên cơ số, trừ các số mũ.', 'van-dung'),
  P('p-b6-mu0', 't6-c1-b6', '$a^0$ ($a\\ne0$)', '$1$', 'Quy ước $a^0=1$ với $a\\ne0$.', 'van-dung'),
  P('p-b10-nt', 't6-c2-b10', 'Số nguyên tố', 'Số tự nhiên lớn hơn $1$, chỉ có hai ước là $1$ và chính nó', 'Ví dụ: $2;3;5;7;11$.'),
  P('p-b10-hs', 't6-c2-b10', 'Hợp số', 'Số tự nhiên lớn hơn $1$, có nhiều hơn hai ước', 'Ví dụ: $4;6;8;9$.'),
  P('p-b9-2', 't6-c2-b9', 'Số chia hết cho $2$', 'Có chữ số tận cùng là $0;2;4;6;8$', 'Dấu hiệu chia hết cho $2$.'),
  P('p-b9-5', 't6-c2-b9', 'Số chia hết cho $5$', 'Có chữ số tận cùng là $0$ hoặc $5$', 'Dấu hiệu chia hết cho $5$.'),
  P('p-b9-9', 't6-c2-b9', 'Số chia hết cho $9$', 'Có tổng các chữ số chia hết cho $9$', 'Dấu hiệu chia hết cho $9$.'),
  P('p-b9-3', 't6-c2-b9', 'Số chia hết cho $3$', 'Có tổng các chữ số chia hết cho $3$', 'Dấu hiệu chia hết cho $3$.'),
  P('p-b11-ucln', 't6-c2-b11', '$\\text{ƯCLN}(a,b)$', 'Số lớn nhất trong tập hợp các ước chung của $a$ và $b$', 'Định nghĩa ước chung lớn nhất.'),
  P('p-b11-ntcn', 't6-c2-b11', 'Hai số nguyên tố cùng nhau', 'Hai số có $\\text{ƯCLN}$ bằng $1$', 'Ví dụ: $8$ và $9$.', 'van-dung'),
  P('p-b12-bcnn', 't6-c2-b12', '$\\text{BCNN}(a,b)$', 'Số nhỏ nhất khác $0$ trong tập hợp các bội chung của $a$ và $b$', 'Định nghĩa bội chung nhỏ nhất.'),
  P('p-b18-tgd', 't6-c4-b18', 'Tam giác đều', 'Ba cạnh bằng nhau, ba góc bằng nhau', 'Tính chất của tam giác đều.'),
  P('p-b18-hv', 't6-c4-b18', 'Hình vuông', 'Bốn cạnh bằng nhau, bốn góc vuông, hai đường chéo bằng nhau', 'Tính chất của hình vuông.'),
  P('p-b18-lgd', 't6-c4-b18', 'Lục giác đều', 'Sáu cạnh bằng nhau, sáu góc bằng nhau, ba đường chéo chính bằng nhau', 'Tính chất của lục giác đều.'),
  P('p-b19-hcn', 't6-c4-b19', 'Hình chữ nhật', 'Bốn góc vuông, hai đường chéo bằng nhau', 'Tính chất của hình chữ nhật.'),
  P('p-b19-ht', 't6-c4-b19', 'Hình thoi', 'Bốn cạnh bằng nhau, hai đường chéo vuông góc', 'Tính chất của hình thoi.'),
  P('p-b19-hbh', 't6-c4-b19', 'Hình bình hành', 'Các cạnh đối bằng nhau, hai đường chéo cắt nhau tại trung điểm mỗi đường', 'Tính chất của hình bình hành.'),
  P('p-b19-htc', 't6-c4-b19', 'Hình thang cân', 'Hai đáy song song, hai cạnh bên bằng nhau, hai đường chéo bằng nhau', 'Tính chất của hình thang cân.'),
  P('p-b20-shbh', 't6-c4-b20', 'Diện tích hình bình hành', '$S=a\\cdot h$', '$a$ là cạnh đáy, $h$ là chiều cao tương ứng.'),
  P('p-b20-sht', 't6-c4-b20', 'Diện tích hình thoi', '$S=\\dfrac{1}{2}\\cdot d_1\\cdot d_2$', '$d_1,d_2$ là độ dài hai đường chéo.'),
  P('p-b20-shthang', 't6-c4-b20', 'Diện tích hình thang', '$S=\\dfrac{(a+b)\\cdot h}{2}$', '$a,b$ là hai đáy, $h$ là chiều cao.'),
  P('p-b20-cvhcn', 't6-c4-b20', 'Chu vi hình chữ nhật', '$C=2\\cdot(a+b)$', '$a,b$ là chiều dài, chiều rộng.'),
];

const W = (id: string, lessonId: string, word: string, meaning: string): CipherWord => ({ id, lessonId, word, meaning, status: 'published', origin: 'tro-ly' });

/** Từ khóa = tên khái niệm có trong tên bài học; "ý nghĩa" chỉ dẫn về bài học, không thêm kiến thức mới. */
export const DEFAULT_WORDS: CipherWord[] = [
  W('w-b1', 't6-c1-b1', 'TẬP HỢP', 'Bài 1 – Tập hợp.'),
  W('w-b2', 't6-c1-b2', 'LA MÃ', 'Bài 2 – Cách ghi số tự nhiên: số La Mã.'),
  W('w-b3', 't6-c1-b3', 'THỨ TỰ', 'Bài 3 – Thứ tự trong tập hợp các số tự nhiên.'),
  W('w-b4', 't6-c1-b4', 'PHÉP CỘNG', 'Bài 4 – Phép cộng và phép trừ số tự nhiên.'),
  W('w-b5', 't6-c1-b5', 'PHÉP CHIA', 'Bài 5 – Phép nhân và phép chia số tự nhiên.'),
  W('w-b6', 't6-c1-b6', 'LŨY THỪA', 'Bài 6 – Lũy thừa với số mũ tự nhiên.'),
  W('w-b7', 't6-c1-b7', 'THỨ TỰ', 'Bài 7 – Thứ tự thực hiện các phép tính.'),
  W('w-b8', 't6-c2-b8', 'CHIA HẾT', 'Bài 8 – Quan hệ chia hết và tính chất.'),
  W('w-b9', 't6-c2-b9', 'DẤU HIỆU', 'Bài 9 – Dấu hiệu chia hết cho 2, 5, 9, 3.'),
  W('w-b10', 't6-c2-b10', 'NGUYÊN TỐ', 'Bài 10 – Số nguyên tố.'),
  W('w-b11', 't6-c2-b11', 'ƯỚC CHUNG', 'Bài 11 – Ước chung. Ước chung lớn nhất.'),
  W('w-b12', 't6-c2-b12', 'BỘI CHUNG', 'Bài 12 – Bội chung. Bội chung nhỏ nhất.'),
  W('w-b13', 't6-c3-b13', 'SỐ NGUYÊN', 'Bài 13 – Tập hợp các số nguyên.'),
  W('w-b14', 't6-c3-b14', 'PHÉP TRỪ', 'Bài 14 – Phép cộng và phép trừ số nguyên.'),
  W('w-b15', 't6-c3-b15', 'DẤU NGOẶC', 'Bài 15 – Quy tắc dấu ngoặc.'),
  W('w-b16', 't6-c3-b16', 'PHÉP NHÂN', 'Bài 16 – Phép nhân số nguyên.'),
  W('w-b17', 't6-c3-b17', 'ƯỚC VÀ BỘI', 'Bài 17 – Phép chia hết. Ước và bội của một số nguyên.'),
  W('w-b18', 't6-c4-b18', 'LỤC GIÁC', 'Bài 18 – Hình lục giác đều.'),
  W('w-b19', 't6-c4-b19', 'HÌNH THOI', 'Bài 19 – Hình thoi.'),
  W('w-b20', 't6-c4-b20', 'DIỆN TÍCH', 'Bài 20 – Chu vi và diện tích.'),
  W('w-b21', 't6-c5-b21', 'TRỤC ĐỐI XỨNG', 'Bài 21 – Hình có trục đối xứng.'),
  W('w-b22', 't6-c5-b22', 'TÂM ĐỐI XỨNG', 'Bài 22 – Hình có tâm đối xứng.'),
];

/** Chữ cái của từ khóa (bỏ dấu cách), giữ nguyên dấu tiếng Việt. */
export function wordLetters(word: string): string[] {
  return [...word.normalize('NFC').toUpperCase()].filter((ch) => /\p{L}/u.test(ch));
}
