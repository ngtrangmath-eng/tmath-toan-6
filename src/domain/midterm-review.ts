import type { Block } from './types';
export const MIDTERM_REVIEW_PATH = '/on-tap/giua-ki-1';
export const MIDTERM_TOPICS: { number: number; id: string; title: string; count: number; description: string; notes: Block[] }[] = [
  { number: 1, id: 'on-gk1-2026-cd1', title: 'Thực hiện phép tính', count: 26, description: 'Cộng số nguyên khác dấu, tính hợp lí và kết hợp lũy thừa.', notes: [
    { t: 'p', text: 'Cộng hai số nguyên khác dấu: lấy giá trị tuyệt đối lớn trừ giá trị tuyệt đối nhỏ, rồi lấy dấu của số có giá trị tuyệt đối lớn hơn.' },
    { t: 'math', tex: 'a\\cdot b+a\\cdot c=a\\cdot(b+c)' },
    { t: 'p', text: 'Thực hiện lũy thừa trước nhân, chia; nhân, chia trước cộng, trừ. Ưu tiên tìm thừa số chung để tính nhanh.' },
  ] },
  { number: 2, id: 'on-gk1-2026-cd2', title: 'Tìm x', count: 28, description: 'Tìm số nguyên, số tự nhiên qua một hoặc hai phép tính.', notes: [
    { t: 'p', text: 'Xác định thành phần chưa biết và dùng phép tính ngược. Với biểu thức có ngoặc, gỡ phép tính bên ngoài trước.' },
    { t: 'p', text: 'Khi x là số chia, cần kiểm tra x khác 0. Thay kết quả vào đề và kiểm tra đúng tập số mà đề yêu cầu.' },
  ] },
  { number: 3, id: 'on-gk1-2026-cd3', title: 'Toán thực tế về ước và bội', count: 12, description: 'Chia nhóm, chia quà, lát nền và tìm thời điểm trùng nhau.', notes: [
    { t: 'p', text: 'ƯCLN thường dùng để chia đều thành nhiều nhóm nhất hoặc cắt đoạn dài nhất; BCNN thường dùng để tìm thời điểm trùng nhau sớm nhất.' },
    { t: 'p', text: 'Nếu đề cho một khoảng số lượng, tìm các bội của BCNN trong khoảng đó rồi chọn giá trị thỏa mãn.' },
  ] },
  { number: 4, id: 'on-gk1-2026-cd4', title: 'Hình học thực tiễn', count: 6, description: '6 hình minh họa: tính diện tích, chu vi, vật liệu và chi phí.', notes: [
    { t: 'table', rows: [
      [{ text: 'Hình' }, { text: 'Chu vi' }, { text: 'Diện tích' }],
      [{ text: 'Chữ nhật' }, { text: '$2(a+b)$' }, { text: '$ab$' }],
      [{ text: 'Vuông' }, { text: '$4a$' }, { text: '$a^2$' }],
      [{ text: 'Bình hành' }, { text: '$2(a+b)$' }, { text: '$ah$' }],
      [{ text: 'Thoi' }, { text: '$4a$' }, { text: '$mn:2$' }],
      [{ text: 'Thang' }, { text: '$a+b+c+d$' }, { text: '$(a+b)h:2$' }],
    ] },
    { t: 'p', text: 'Với hình thang, a và b là hai đáy; h là chiều cao. Với hình thoi, m và n là hai đường chéo. Hình ghép được tách thành những hình quen thuộc để tính diện tích; chu vi chỉ gồm các cạnh ở đường bao ngoài.' },
  ] },
  { number: 5, id: 'on-gk1-2026-cd5', title: 'Nâng cao – Tính chia hết', count: 18, description: 'Nhóm tổng các lũy thừa và đặt nhân tử chung để chứng minh.', notes: [
    { t: 'p', text: 'Ví dụ: Cho $A=2+2^2+\\cdots+2^{2026}$. Chứng minh A chia hết cho 6.' },
    { t: 'math', tex: 'A=(2+2^2)+(2^3+2^4)+\\cdots+(2^{2025}+2^{2026})=6(1+2^2+\\cdots+2^{2024})' },
    { t: 'p', text: 'Vậy A chia hết cho 6. Khi nhóm số hạng, luôn kiểm tra số lượng số hạng có chia hết cho số phần tử mỗi nhóm hay không.' },
  ] },
];
export const midtermTopicForSet = (id: string) => MIDTERM_TOPICS.find(t => t.id === id);
