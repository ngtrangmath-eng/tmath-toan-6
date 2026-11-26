import { IconArrowRight, IconCompass } from './Icons';

export const SYMMETRYLAB_CHAPTER = 'chuong-5';
export const SYMMETRYLAB_SEARCH = 'SymmetryLab Xưởng sáng tạo đối xứng thực hành Chương V Bài 21 Bài 22 trục đối xứng tâm đối xứng soi gương xoay hình phục chế hoa văn STEAM';

export function SymmetryLabCard() {
  return (
    <aside className="chapter-lab" aria-labelledby="symmetrylab-title">
      <div className="chapter-lab-icon" aria-hidden="true"><IconCompass size={32} /></div>
      <div className="chapter-lab-copy">
        <span className="tag tag-violet">Thực hành tương tác · 5 cấp độ · 32 nhiệm vụ</span>
        <h4 id="symmetrylab-title">SymmetryLab – Xưởng sáng tạo đối xứng</h4>
        <p>Nhận biết trục và tâm đối xứng, soi gương, xoay hình, phục chế mảnh ghép và thiết kế hoa văn. Tích lũy huy hiệu và xuất thiết kế thành ảnh PNG.</p>
        <small className="muted">Không cần đăng nhập. Tiến độ SymmetryLab lưu riêng trên trình duyệt này.</small>
      </div>
      <a className="btn" href={`${import.meta.env.BASE_URL}symmetrylab/`}>Mở SymmetryLab <IconArrowRight size={18} /></a>
    </aside>
  );
}
