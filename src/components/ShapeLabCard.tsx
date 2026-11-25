import { IconArrowRight, IconCompass } from './Icons';

export const SHAPELAB_CHAPTER = 'chuong-4';
export const SHAPELAB_SEARCH = 'ShapeLab Xưởng sáng tạo hình học thực hành nhận biết tính chất dựng hình thước compa họa sĩ lắp ghép chu vi diện tích STEM';

/** Hoạt động thực hành riêng của Chương IV, dùng được ngay cả khi chưa đăng nhập. */
export function ShapeLabCard() {
  return (
    <aside className="chapter-lab" aria-labelledby="shapelab-title">
      <div className="chapter-lab-icon" aria-hidden="true"><IconCompass size={32} /></div>
      <div className="chapter-lab-copy">
        <span className="tag tag-violet">Thực hành tương tác · 6 cấp độ · 37 nhiệm vụ</span>
        <h4 id="shapelab-title">ShapeLab – Xưởng sáng tạo hình học</h4>
        <p>Khám phá 7 hình phẳng, dựng hình bằng Thước &amp; Compa, lắp ghép, tính chu vi – diện tích và thiết kế khu vườn STEM.</p>
        <small className="muted">Không cần đăng nhập. Tiến độ ShapeLab lưu riêng trên trình duyệt này.</small>
      </div>
      <a className="btn" href={`${import.meta.env.BASE_URL}shapelab/`}>Mở ShapeLab <IconArrowRight size={18} /></a>
    </aside>
  );
}
