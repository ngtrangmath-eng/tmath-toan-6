import { IconGamepad } from './Icons';

export const PRIME_LAB_CHAPTER = 'chuong-2';
export const PRIME_LAB_SEARCH = 'TMath Prime Lab Studio Xưởng khám phá tính chia hết Chương II Chương 2 Bài 8 Bài 9 Bài 10 Bài 11 Bài 12 quan hệ chia hết dấu hiệu chia hết số nguyên tố hợp số phân tích thừa số nguyên tố ước chung ƯCLN bội chung BCNN vườn táo sàng số nguyên tố lát sân xe buýt';

export function PrimeLabCard() {
  return (
    <aside className="chapter-lab" aria-labelledby="prime-lab-title">
      <div className="chapter-lab-icon" aria-hidden="true"><IconGamepad size={32} /></div>
      <div className="chapter-lab-copy">
        <span className="tag tag-violet">Thực hành tương tác · Bài 8–12 · 15 trạm</span>
        <h4 id="prime-lab-title">TMath Prime Lab – Xưởng khám phá tính chia hết</h4>
        <p>Đóng thùng táo, sàng số nguyên tố, phân tích thừa số, chia phần thưởng và tìm nhịp gặp nhau của xe buýt. Thực nghiệm, kiểm chứng kết quả và nhận chứng nhận hoàn thành.</p>
        <small className="muted">Không cần đăng nhập. Tiến độ Prime Lab lưu riêng trên trình duyệt này.</small>
      </div>
      <a className="btn" href={`${import.meta.env.BASE_URL}prime-lab/`}>Mở xưởng tính chia hết</a>
    </aside>
  );
}
