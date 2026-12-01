import { IconChart } from './Icons';

export const DATA_LAB_CHAPTER = 'chuong-9';
export const DATA_LAB_SEARCH = 'TMath Studio Thành phố Nghiên cứu Dữ liệu và Xác suất thực nghiệm Chương IX Chương 9 Bài 38 Bài 39 Bài 40 Bài 41 Bài 42 Bài 43 khảo sát thống kê biểu đồ tranh biểu đồ cột kép đồng xu xúc xắc thí nghiệm';

export function DataProbabilityLabCard() {
  return (
    <aside className="chapter-lab" aria-labelledby="data-probability-title">
      <div className="chapter-lab-icon" aria-hidden="true"><IconChart size={32} /></div>
      <div className="chapter-lab-copy">
        <span className="tag tag-violet">Thực hành tương tác · Bài 38–43 · 12 trạm</span>
        <h4 id="data-probability-title">Thành phố Nghiên cứu Dữ liệu và Xác suất</h4>
        <p>Khảo sát, lập bảng thống kê, dựng biểu đồ tranh và biểu đồ cột kép. Tung đồng xu, gieo xúc xắc 3D để khám phá xác suất thực nghiệm và nhận chứng nhận hoàn thành.</p>
        <small className="muted">Không cần đăng nhập. Tiến độ thí nghiệm lưu riêng trên trình duyệt này.</small>
      </div>
      <a className="btn" href={`${import.meta.env.BASE_URL}du-lieu-xac-suat/`}>Mở phòng thí nghiệm</a>
    </aside>
  );
}
