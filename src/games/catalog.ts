// Thư viện TMath Game World: 8 trò chơi, mỗi trò một cơ chế riêng.
import type { GameId } from './engine/types';

export interface GameInfo {
  id: GameId;
  title: string;
  tagline: string;
  /** Cơ chế chơi riêng (không chỉ là trắc nghiệm đổi nền). */
  mechanic: string;
  howTo: string[];
  controls: string;
  topics: string;
  /** Bài học dùng được (null: mọi bài Toán 6 có câu hỏi phù hợp). */
  lessons: string[] | null;
  grades: number[];
  tone: 'violet' | 'sky' | 'mint' | 'amber' | 'indigo' | 'rose' | 'cyan' | 'orange';
  route: string;
}

const ALL_LESSONS = null;
const GEO = ['t6-c4-b18', 't6-c4-b19', 't6-c4-b20'];

export const GAMES: GameInfo[] = [
  {
    id: 'ruong-bi-mat', title: 'Cái rương bí mật', tagline: 'Giải Toán – mở ô chữ – đoán từ khóa lịch sử',
    mechanic: 'Mỗi câu Toán đúng mở thêm chữ của từ khóa bị khóa trong rương; đoán đúng từ khóa để mở rương và khám phá câu chuyện lịch sử.',
    howTo: ['Chọn bài/chương.', 'Trả lời câu Toán để mở chữ.', 'Đoán từ khóa bất cứ lúc nào (3 lần).', 'Mở rương, đọc câu chuyện, trả lời câu củng cố.'],
    controls: 'Chạm / chuột / bàn phím (gõ từ khóa).', topics: 'Mọi bài có câu hỏi trắc nghiệm', lessons: ALL_LESSONS, grades: [6, 7, 8, 9], tone: 'amber', route: '/tro-choi/ruong-bi-mat',
  },
  {
    id: 'du-hanh-vu-tru', title: 'Du hành vũ trụ Toán học', tagline: 'Lái phi thuyền qua các hành tinh',
    mechanic: 'Phi thuyền bay qua từng hành tinh. Ba luồng bay mang ba đáp án: em lái phi thuyền sang luồng đúng rồi phóng. Sai thì hao một bình nhiên liệu.',
    howTo: ['Đọc câu hỏi ở hành tinh phía trước.', 'Dùng ← → (hoặc chạm luồng bay) để chọn luồng mang đáp án đúng.', 'Bấm Phóng (phím cách / Enter).', 'Đến hành tinh cuối với ít nhất 1 bình nhiên liệu.'],
    controls: '← → và phím cách, hoặc chạm.', topics: 'Mọi bài Toán 6 đã có', lessons: ALL_LESSONS, grades: [6, 7, 8, 9], tone: 'indigo', route: '/tro-choi/du-hanh-vu-tru',
  },
  {
    id: 'me-cung', title: 'Mê cung trí tuệ', tagline: 'Giải toán để chọn cửa và thoát mê cung',
    mechanic: 'Mê cung chỉ sáng quanh ngọn đuốc. Mỗi ngã rẽ là một câu hỏi: các cửa mang các đáp án, chỉ cửa đúng dẫn ra lối thoát. Đi nhầm cửa thì mất một ngọn đuốc.',
    howTo: ['Di chuyển bằng phím mũi tên / W A S D hoặc nút điều hướng.', 'Tới ngã rẽ, đọc câu hỏi và đi vào cửa mang đáp án đúng.', 'Tìm đường tới cửa ra trước khi hết 3 ngọn đuốc.'],
    controls: 'Phím mũi tên, W A S D, nút điều hướng, hoặc chạm ô kề bên.', topics: 'Mọi bài Toán 6 đã có', lessons: ALL_LESSONS, grades: [6, 7, 8, 9], tone: 'violet', route: '/tro-choi/me-cung',
  },
  {
    id: 'kien-truc-su', title: 'Kiến trúc sư nhí', tagline: 'Kéo thả, ghép hình, tính chu vi – diện tích',
    mechanic: 'Ba công đoạn xây dựng: kéo hình vào đúng ô tên gọi; tính chu vi, diện tích theo bản vẽ; ghép các ô vuông 1 cm thành công trình đúng yêu cầu.',
    howTo: ['Kéo hình vào ô tên đúng (hoặc chọn hình rồi chạm ô).', 'Đọc bản vẽ, nhập chu vi / diện tích.', 'Tô các ô trên lưới để ghép hình theo yêu cầu, bấm Kiểm tra.'],
    controls: 'Kéo thả bằng chuột / ngón tay; bàn phím: mũi tên + phím cách trên lưới.', topics: 'Chương IV: Bài 18, 19, 20', lessons: GEO, grades: [6, 7, 8, 9], tone: 'mint', route: '/tro-choi/kien-truc-su',
  },
  {
    id: 'duong-dua', title: 'Đường đua Toán học', tagline: 'Tính đúng để tăng tốc, vượt 3 chặng',
    mechanic: 'Xe của em đua với “xe bóng mờ” – kết quả lần trước của chính em. Mỗi phép tính đúng là một lần tăng tốc. Mỗi chặng cần đúng ít nhất 2/4 phép tính để qua chặng.',
    howTo: ['Nhập kết quả phép tính (bàn phím số trên màn hình hoặc bàn phím máy).', 'Đúng: xe tăng tốc. Sai: xe chững lại, xem lời giải.', 'Qua đủ 3 chặng để về đích.'],
    controls: 'Bàn phím số, Enter; hoặc chạm bàn phím số trên màn hình.', topics: 'Các bài có phép tính: Chương I, II, IV', lessons: ALL_LESSONS, grades: [6, 7, 8, 9], tone: 'orange', route: '/tro-choi/duong-dua',
  },
  {
    id: 'thap-thu-thach', title: 'Tháp thử thách TMath', tagline: 'Chinh phục từng tầng, khó dần',
    mechanic: 'Tháp 9 tầng: tầng 1–3 Cơ bản, 4–6 Vận dụng, 7–9 Thử thách. Trả lời đúng để leo lên tầng mới; sai mất một trái tim và nhận câu khác cùng tầng.',
    howTo: ['Trả lời câu hỏi của tầng hiện tại.', 'Có 3 trái tim.', 'Lên tới đỉnh tháp để chinh phục.'],
    controls: 'Chạm / chuột; phím 1–4 chọn đáp án, Enter để trả lời.', topics: 'Mọi bài Toán 6 đã có', lessons: ALL_LESSONS, grades: [6, 7, 8, 9], tone: 'sky', route: '/tro-choi/thap-thu-thach',
  },
  {
    id: 'ghep-doi', title: 'Ghép đôi thần tốc', tagline: 'Ghép khái niệm, phép tính, hình ảnh và kết quả',
    mechanic: 'Mỗi vòng có các thẻ bên trái (khái niệm, phép tính, hình vẽ) và thẻ kết quả bên phải. Kéo thẻ trái thả vào thẻ phải tương ứng, hoặc chạm lần lượt hai thẻ.',
    howTo: ['Chạm một thẻ bên trái, rồi chạm thẻ kết quả khớp với nó (hoặc kéo thả).', 'Ghép hết thẻ để qua vòng; có 3 vòng.', 'Đồng hồ chỉ để em tự so với chính mình – không tính điểm theo tốc độ.'],
    controls: 'Kéo thả, chạm hai thẻ, hoặc Tab + Enter.', topics: 'Mọi bài Toán 6 đã có', lessons: ALL_LESSONS, grades: [6, 7, 8, 9], tone: 'rose', route: '/tro-choi/ghep-doi',
  },
  {
    id: 'tham-tu', title: 'Thám tử mật mã', tagline: 'Giải Toán thu thập chữ cái, suy luận từ khóa bí mật',
    mechanic: 'Từ khóa bí mật gồm các ô chữ “?”. Mỗi câu hỏi Toán mở đúng một ô: trả lời đúng thì lộ chữ cái; trả lời sai hoặc bỏ qua thì ô đó mất chữ. Làm hết các câu mới được giải mật mã cuối cùng.',
    howTo: ['Mở từng manh mối (theo thứ tự nào cũng được), giải câu hỏi rồi bấm Kiểm tra.', 'Đúng: mở chữ cái. Sai: mất ô chữ và mất 1 tim. Bỏ qua: mất ô chữ, không mất tim. Không làm lại được.', 'Hết câu hỏi: dựa vào các chữ đã mở để đoán từ khóa. Đoán sai mất 1 tim; có 5 tim.'],
    controls: 'Bàn phím, Enter; chạm.', topics: 'Mọi bài Toán 6 đã có', lessons: ALL_LESSONS, grades: [6, 7, 8, 9], tone: 'cyan', route: '/tro-choi/tham-tu',
  },
];

export const gameInfo = (id: string) => GAMES.find((g) => g.id === id) ?? null;

/** Gợi ý trò chơi mặc định cho từng bài (giáo viên đổi được trong Khu vực giáo viên). */
export function defaultLessonGames(lessonId: string): GameId[] {
  if (GEO.includes(lessonId)) return ['kien-truc-su', 'ghep-doi', 'thap-thu-thach'];
  if (['t6-c1-b4', 't6-c1-b5', 't6-c1-b6', 't6-c1-b7'].includes(lessonId)) return ['duong-dua', 'tham-tu', 'ruong-bi-mat'];
  if (['t6-c2-b11', 't6-c2-b12', 't6-c2-b10'].includes(lessonId)) return ['me-cung', 'ghep-doi', 'duong-dua'];
  if (lessonId.startsWith('t6-c3-')) return ['duong-dua', 'tham-tu', 'thap-thu-thach'];
  if (lessonId.startsWith('t6-c5-')) return ['ghep-doi', 'du-hanh-vu-tru', 'thap-thu-thach'];
  return ['me-cung', 'du-hanh-vu-tru', 'ruong-bi-mat'];
}
