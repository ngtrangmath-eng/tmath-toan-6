import { IconGamepad } from './Icons';

export const FRACTION_LAB_CHAPTER = 'chuong-6';
export const FRACTION_LAB_SEARCH = 'TMath Fraction Lab Studio Xưởng thực nghiệm phân số Chương VI Chương 6 Bài 23 Bài 24 Bài 25 Bài 26 Bài 27 pizza nhiệt kế phân số bằng nhau so sánh hỗn số cộng trừ nhân chia hai bài toán chia nhóm';

export function FractionLabCard() {
  return (
    <aside className="chapter-lab" aria-labelledby="fraction-lab-title">
      <div className="chapter-lab-icon" aria-hidden="true"><IconGamepad size={32} /></div>
      <div className="chapter-lab-copy">
        <span className="tag tag-violet">Thực hành tương tác · Bài 23–27 · 15 trạm</span>
        <h4 id="fraction-lab-title">TMath Fraction Lab – Xưởng thực nghiệm phân số</h4>
        <p>Điều khiển mô hình pizza, nhiệt kế, pha chế, khu vườn và chia nhóm để khám phá phân số. Kiểm chứng kết quả, mở khóa trạm tiếp theo và nhận chứng nhận hoàn thành.</p>
        <small className="muted">Không cần đăng nhập. Tiến độ Fraction Lab lưu riêng trên trình duyệt này.</small>
      </div>
      <a className="btn" href={`${import.meta.env.BASE_URL}xuong-phan-so/`}>Mở xưởng phân số</a>
    </aside>
  );
}
