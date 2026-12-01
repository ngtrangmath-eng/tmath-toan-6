import { IconGamepad } from './Icons';

export const SMART_MARKET_CHAPTER = 'chuong-7';
export const SMART_MARKET_SEARCH = 'TMath Smart Market Studio Siêu thị thông minh Chương VII Chương 7 Bài 28 Bài 29 Bài 30 Bài 31 số thập phân tính toán làm tròn ước lượng tỉ số tỉ số phần trăm cân táo nhiệt độ pha nước thu ngân giảm giá tiết kiệm sổ tay';

export function SmartMarketCard() {
  return (
    <aside className="chapter-lab" aria-labelledby="smart-market-title">
      <div className="chapter-lab-icon" aria-hidden="true"><IconGamepad size={32} /></div>
      <div className="chapter-lab-copy">
        <span className="tag tag-violet">Thực hành tương tác · Bài 28–31 · 13 trạm</span>
        <h4 id="smart-market-title">TMath Smart Market – Siêu thị thông minh</h4>
        <p>Cân hàng, pha nước, tính tiền thừa, làm tròn giá và khám phá tỉ số phần trăm qua mua sắm. Thao tác trực tiếp, kiểm chứng kết quả và lưu quy tắc đã khám phá vào sổ tay kiến thức.</p>
        <small className="muted">Không cần đăng nhập. Tiến độ Smart Market lưu riêng trên trình duyệt này.</small>
      </div>
      <a className="btn" href={`${import.meta.env.BASE_URL}sieu-thi-thong-minh/`}>Mở siêu thị thông minh</a>
    </aside>
  );
}
