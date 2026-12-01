import { IconGamepad } from './Icons';

export const GEOMETRY_DRAWING_LAB_CHAPTER = 'chuong-8';
export const GEOMETRY_DRAWING_LAB_SEARCH = 'TMath Drawing Lab Studio Xưởng vẽ và đo đạc hình học Chương VIII Chương 8 Bài 32 Bài 33 Bài 34 Bài 35 Bài 36 Bài 37 điểm đường thẳng tia đoạn thẳng độ dài trung điểm góc số đo góc thước bút chì đồng hồ';

export function GeometryDrawingLabCard() {
  return (
    <aside className="chapter-lab" aria-labelledby="geometry-drawing-lab-title">
      <div className="chapter-lab-icon" aria-hidden="true"><IconGamepad size={32} /></div>
      <div className="chapter-lab-copy">
        <span className="tag tag-violet">Thực hành tương tác · Bài 32–37 · 12 trạm</span>
        <h4 id="geometry-drawing-lab-title">TMath Drawing Lab – Xưởng vẽ và đo đạc hình học</h4>
        <p>Khám phá điểm, đường thẳng và tia; dùng thước, bút ảo để đo, vẽ đoạn thẳng và dựng trung điểm. Thực hành đo góc, phân loại góc và đọc góc giữa hai kim đồng hồ.</p>
        <small className="muted">Không cần đăng nhập. Tiến độ Drawing Lab lưu riêng trên trình duyệt này.</small>
      </div>
      <a className="btn" href={`${import.meta.env.BASE_URL}xuong-hinh-hoc/`}>Mở xưởng hình học</a>
    </aside>
  );
}
