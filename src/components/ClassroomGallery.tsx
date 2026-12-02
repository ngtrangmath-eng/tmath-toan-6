import registration from '../assets/classroom/dang-ky.webp';
import interaction from '../assets/classroom/tuong-tac.webp';
import summary from '../assets/classroom/tong-ket.webp';
import studio from '../assets/classroom/studio.webp';

const PHOTOS = [
  { src: studio, title: 'Khám phá TMath Studio', text: 'Giáo viên giới thiệu các xưởng thực nghiệm và hoạt động tương tác Toán 6.', alt: 'Giáo viên giới thiệu trang TMath Studio trên màn hình lớp học.' },
  { src: interaction, title: 'Cùng tham gia, cùng tìm lời giải', text: 'Học sinh giơ tay tham gia hoạt động giải mật mã cùng giáo viên.', alt: 'Học sinh giơ tay trong hoạt động giải mật mã trên TMath.' },
  { src: summary, title: 'Hệ thống kiến thức sau mỗi bài', text: 'Phần tổng kết giúp giáo viên cùng học sinh nhắc lại kiến thức về tâm đối xứng.', alt: 'Màn hình tổng kết bài học về hình có tâm đối xứng trong giờ Toán.' },
  { src: registration, title: 'Bắt đầu hành trình tự học', text: 'Hướng dẫn tạo tài khoản để học sinh lưu tiến độ và kết quả trên trình duyệt đang dùng.', alt: 'Giáo viên hướng dẫn màn hình tạo tài khoản học sinh TMath.' },
];

export function ClassroomGallery() {
  return (
    <section className="h-section classroom-gallery" aria-labelledby="tmath-trong-lop-hoc">
      <p className="kicker">Hình ảnh thực tế</p>
      <h2 id="tmath-trong-lop-hoc">TMath trong lớp học</h2>
      <p className="classroom-lead">Từ khám phá trên màn hình đến trao đổi trong lớp, TMath đồng hành cùng giáo viên tổ chức hoạt động học Toán.</p>
      <div className="classroom-grid">
        {PHOTOS.map((photo) => (
          <figure key={photo.src} className="classroom-photo">
            <a href={photo.src} target="_blank" rel="noopener noreferrer" aria-label={`Xem ảnh: ${photo.title} (mở thẻ mới)`}>
              <img src={photo.src} alt={photo.alt} width={1200} height={900} loading="lazy" decoding="async" />
            </a>
            <figcaption><h3>{photo.title}</h3><p>{photo.text}</p></figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
