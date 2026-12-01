import { IconGamepad } from './Icons';

export const INTEGER_STUDIO_CHAPTER = 'chuong-3';
export const INTEGER_STUDIO_SEARCH = 'TMath Studio Thành phố Số nguyên pastel thực hành Chương III Chương 3 Bài 13 Bài 14 Bài 15 Bài 16 Bài 17 thang máy trục số cộng trừ nhân chia quy tắc dấu ngoặc ước bội';

export function IntegerStudioCard() {
  return (
    <aside className="chapter-lab" aria-labelledby="integer-studio-title">
      <div className="chapter-lab-icon" aria-hidden="true"><IconGamepad size={32} /></div>
      <div className="chapter-lab-copy">
        <span className="tag tag-violet">Thực hành tương tác · Bài 13–17 · 26 trạm</span>
        <h4 id="integer-studio-title">TMath Studio – Thành phố Số nguyên</h4>
        <p>Khám phá số nguyên qua thang máy, trục số, thẻ năng lượng và các tình huống thực tế. Thực nghiệm mô hình, kiểm tra kết quả và nhận chứng nhận hoàn thành.</p>
        <small className="muted">Không cần đăng nhập. Tiến độ Studio lưu riêng trên trình duyệt này.</small>
      </div>
      <a className="btn" href={`${import.meta.env.BASE_URL}studio-so-nguyen/`}>Mở TMath Studio</a>
    </aside>
  );
}
