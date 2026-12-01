import { IconGamepad } from './Icons';

export const NUMBER_LAB_CHAPTER = 'chuong-1';
export const NUMBER_LAB_SEARCH = 'TMath Number Lab Studio Xưởng khám phá số tự nhiên Chương I Chương 1 Bài 1 Bài 2 Bài 3 Bài 4 Bài 5 Bài 6 Bài 7 tập hợp cách ghi số tự nhiên La Mã thứ tự cộng trừ nhân chia lũy thừa số mũ thứ tự thực hiện phép tính giỏ trái cây đóng thùng táo xe đưa đón';

export function NumberLabCard() {
  return (
    <aside className="chapter-lab" aria-labelledby="number-lab-title">
      <div className="chapter-lab-icon" aria-hidden="true"><IconGamepad size={32} /></div>
      <div className="chapter-lab-copy">
        <span className="tag tag-violet">Thực hành tương tác · Bài 1–7 · 21 trạm</span>
        <h4 id="number-lab-title">TMath Number Lab – Xưởng khám phá số tự nhiên</h4>
        <p>Lập tập hợp, biểu diễn số theo hàng, xếp thứ tự và thực hành cộng, trừ, nhân, chia qua các tình huống thực tế. Khám phá lũy thừa, thứ tự phép tính và nhận chứng nhận hoàn thành.</p>
        <small className="muted">Không cần đăng nhập. Tiến độ Number Lab lưu riêng trên trình duyệt này.</small>
      </div>
      <a className="btn" href={`${import.meta.env.BASE_URL}number-lab/`}>Mở xưởng số tự nhiên</a>
    </aside>
  );
}
