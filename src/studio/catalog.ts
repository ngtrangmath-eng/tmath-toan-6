export const STUDIO_GROUPS = [
  { id: 'so', label: 'Số và phép tính' },
  { id: 'hinh', label: 'Hình học' },
  { id: 'du-lieu', label: 'Dữ liệu và xác suất' },
] as const;
export type StudioGroup = typeof STUDIO_GROUPS[number]['id'];

export interface StudioWorkshop {
  chapter: number;
  roman: string;
  semester: 1 | 2;
  group: StudioGroup;
  name: string;
  title: string;
  description: string;
  path: string;
  count: number;
  unit: 'trạm' | 'nhiệm vụ';
  scope: string;
  lessons: number[];
  keywords: string;
}

export const STUDIO_WORKSHOPS: StudioWorkshop[] = [
  { chapter: 1, roman: 'I', semester: 1, group: 'so', name: 'Number Lab', title: 'Xưởng khám phá số tự nhiên', description: 'Lập tập hợp, ghép số La Mã, đóng thùng táo và khám phá lũy thừa qua mô hình.', path: 'number-lab/', count: 21, unit: 'trạm', scope: 'Bài 1–7', lessons: [1, 2, 3, 4, 5, 6, 7], keywords: 'tập hợp cách ghi số tự nhiên thứ tự cộng trừ nhân chia số mũ' },
  { chapter: 2, roman: 'II', semester: 1, group: 'so', name: 'Prime Lab', title: 'Xưởng khám phá tính chia hết', description: 'Sàng số nguyên tố, chia phần thưởng, lát sân và tìm nhịp gặp nhau của xe buýt.', path: 'prime-lab/', count: 15, unit: 'trạm', scope: 'Bài 8–12', lessons: [8, 9, 10, 11, 12], keywords: 'chia hết số nguyên tố hợp số ước chung bội chung ƯCLN BCNN' },
  { chapter: 3, roman: 'III', semester: 1, group: 'so', name: 'Integer Studio', title: 'Thành phố Số nguyên', description: 'Đi thang máy, khám phá trục số và dùng thẻ năng lượng để tính toán với số nguyên.', path: 'studio-so-nguyen/', count: 26, unit: 'trạm', scope: 'Bài 13–17', lessons: [13, 14, 15, 16, 17], keywords: 'số nguyên âm dương cộng trừ nhân chia dấu ngoặc' },
  { chapter: 4, roman: 'IV', semester: 1, group: 'hinh', name: 'ShapeLab', title: 'Xưởng sáng tạo hình học', description: 'Dựng hình bằng thước và compa, lắp ghép hình phẳng và thiết kế khu vườn STEM.', path: 'shapelab/', count: 37, unit: 'nhiệm vụ', scope: '6 cấp độ', lessons: [18, 19, 20], keywords: 'tam giác hình vuông lục giác chữ nhật thoi bình hành thang cân chu vi diện tích' },
  { chapter: 5, roman: 'V', semester: 1, group: 'hinh', name: 'SymmetryLab', title: 'Xưởng sáng tạo đối xứng', description: 'Soi gương, xoay hình, phục chế mảnh ghép và tự thiết kế hoa văn đối xứng.', path: 'symmetrylab/', count: 32, unit: 'nhiệm vụ', scope: '5 cấp độ', lessons: [21, 22], keywords: 'trục đối xứng tâm đối xứng hoa văn STEAM' },
  { chapter: 6, roman: 'VI', semester: 2, group: 'so', name: 'Fraction Lab', title: 'Xưởng thực nghiệm phân số', description: 'Chia pizza, pha chế, điều khiển nhiệt kế và chia nhóm để hiểu các phép tính phân số.', path: 'xuong-phan-so/', count: 15, unit: 'trạm', scope: 'Bài 23–27', lessons: [23, 24, 25, 26, 27], keywords: 'phân số bằng nhau so sánh hỗn số cộng trừ nhân chia hai bài toán' },
  { chapter: 7, roman: 'VII', semester: 2, group: 'so', name: 'Smart Market', title: 'Siêu thị thông minh', description: 'Cân hàng, pha nước, tính tiền thừa, làm tròn giá và khám phá giảm giá, tiết kiệm.', path: 'sieu-thi-thong-minh/', count: 13, unit: 'trạm', scope: 'Bài 28–31', lessons: [28, 29, 30, 31], keywords: 'số thập phân tính toán làm tròn ước lượng tỉ số phần trăm sổ tay' },
  { chapter: 8, roman: 'VIII', semester: 2, group: 'hinh', name: 'Drawing Lab', title: 'Xưởng vẽ và đo đạc hình học', description: 'Dùng thước và bút ảo để vẽ đoạn thẳng, dựng trung điểm, đo góc và đọc đồng hồ.', path: 'xuong-hinh-hoc/', count: 12, unit: 'trạm', scope: 'Bài 32–37', lessons: [32, 33, 34, 35, 36, 37], keywords: 'điểm đường thẳng tia độ dài trung điểm góc số đo góc' },
  { chapter: 9, roman: 'IX', semester: 2, group: 'du-lieu', name: 'Data & Probability Lab', title: 'Thành phố Nghiên cứu Dữ liệu', description: 'Khảo sát, dựng biểu đồ, tung đồng xu và gieo xúc xắc để khám phá xác suất thực nghiệm.', path: 'du-lieu-xac-suat/', count: 12, unit: 'trạm', scope: 'Bài 38–43', lessons: [38, 39, 40, 41, 42, 43], keywords: 'dữ liệu thống kê bảng biểu đồ tranh cột kép xác suất thực nghiệm' },
];

export const STUDIO_ACTIVITY_COUNT = STUDIO_WORKSHOPS.reduce((sum, lab) => sum + lab.count, 0);
const normalize = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/\s+/g, ' ').trim();

export function findStudioWorkshops(query: string, group: StudioGroup | '') {
  const term = normalize(query);
  const chapter = term.match(/^chuong\s+([ivx]+|\d+)$/);
  const lesson = term.match(/^bai\s*(\d+)$/);
  return STUDIO_WORKSHOPS.filter(lab => (!group || lab.group === group) && (
    chapter ? chapter[1] === lab.roman.toLowerCase() || chapter[1] === String(lab.chapter)
      : lesson ? lab.lessons.includes(Number(lesson[1]))
      : normalize(`${lab.name} ${lab.title} ${lab.description} ${lab.keywords} ${lab.lessons.map(n => `Bài ${n}`).join(' ')}`).includes(term)
  ));
}
