import { api } from '../data';
import { SHARED_SCHOOL } from '../lib/runtime';
import { useTitle } from '../lib/hooks';
import { IntroVideo } from '../components/IntroVideo';

export function About() {
  useTitle('Giới thiệu');
  return (
    <div className="page page-narrow content">
      <h1>Giới thiệu TMath</h1>
      <p><strong>Giáo viên thực hiện:</strong> Nguyễn Thị Huyền Trang · <strong>Đơn vị:</strong> THCS Tân An Hội.</p>
      <p>
        TMath là website hỗ trợ học sinh lớp 6 tự học môn Toán theo Chương trình GDPT 2018, bám nội dung sách
        <em> Kết nối tri thức với cuộc sống</em>. Website phục vụ sáng kiến
        “Xây dựng và vận dụng website học tập TMath nhằm phát triển năng lực tự học môn Toán cho học sinh lớp 6”.
      </p>
      <IntroVideo className="iv-about" />
      <h2>Cách học với TMath</h2>
      <ol>
        <li><strong>Đặt mục tiêu</strong> cho tuần và cho từng bài.</li>
        <li><strong>Tự học</strong> theo 5 mục: Mục tiêu, Kiến thức trọng tâm, Ví dụ minh họa, Mở rộng kiến thức (tự chọn), Tổng kết.</li>
        <li><strong>Luyện tập</strong> với phản hồi, gợi ý từng bước và lời giải.</li>
        <li><strong>Tự đánh giá</strong> mức hiểu bài và viết nhật ký tự học.</li>
        <li><strong>Điều chỉnh</strong>: làm lại câu sai, ôn phần còn yếu, đặt mục tiêu mới.</li>
      </ol>
      <p>Điểm luyện tập, kiểm tra và trò chơi trên TMath là kết quả <strong>tự luyện</strong>, không phải điểm kiểm tra chính thức của nhà trường.</p>

      <h2 id="thu-nghiem">{api.mode === 'local' ? 'Chế độ thử nghiệm' : 'Dữ liệu được lưu ở đâu'}</h2>
      {api.mode === 'local' ? (
        <>
          <p>
            Phiên bản hiện tại lưu tài khoản và dữ liệu học tập <strong>ngay trong trình duyệt của thiết bị đang dùng</strong>.
            Vì vậy: dữ liệu không tự đồng bộ sang máy khác, sẽ mất nếu xóa dữ liệu trình duyệt, và giáo viên chỉ thấy học sinh đã đăng kí trên cùng thiết bị.
          </p>
          <p>Chế độ này dùng để thầy cô và học sinh dùng thử, góp ý giao diện và nội dung. Chưa dùng để lưu dữ liệu học sinh thật cho đến khi website được nối với máy chủ có bảo mật.</p>
        </>
      ) : SHARED_SCHOOL ? (
        <p>Tài khoản, lớp học và tiến độ được lưu trên máy chủ dùng chung của TMath. Đăng nhập cùng tài khoản trên thiết bị khác để học tiếp. Học sinh xem hồ sơ của mình; giáo viên xem lớp được giao; quản trị viên quản lý toàn hệ thống. Cần kết nối mạng để tải và lưu kết quả; theo dõi trạng thái lưu trước khi đóng bài đang làm.</p>
      ) : (
        <p>
          Tài khoản và dữ liệu học tập lưu trên máy chủ TMath (Google Drive do nhà trường quản lý, không chia sẻ với ai). Em đăng nhập trên máy nào cũng
          thấy cùng tiến độ. Khi mất mạng, tiến độ và nhật ký vẫn được giữ trên máy và tự gửi lại khi có mạng.
        </p>
      )}

      <h2>Quyền riêng tư của học sinh</h2>
      <ul>
        <li>TMath chỉ cần tên đăng nhập, tên hiển thị, khối lớp và mật khẩu. Không hỏi email, số điện thoại, ngày sinh, địa chỉ hay ảnh thật của học sinh (ảnh đại diện chọn từ bộ hình có sẵn).</li>
        <li>Học sinh tự đăng ký khi bố mẹ hoặc người giám hộ đã biết và đồng ý; thời điểm xác nhận được ghi lại. Nhà trường có thể yêu cầu thêm phiếu đồng ý theo quy định của trường.</li>
        <li>Mỗi học sinh có <strong>mã học sinh TM.HS</strong> do hệ thống cấp, không đổi và không cấp lại cho người khác. Mã chỉ để nhận diện, không thay được mật khẩu.</li>
        <li>Mật khẩu và mã khôi phục được băm một chiều trước khi lưu. Quên mật khẩu: dùng mã khôi phục hoặc nhờ giáo viên lớp đặt lại.</li>
        <li>Tham gia lớp là tùy chọn. Khi em tham gia, giáo viên lớp đó xem được tiến độ và kết quả của em; khi em chuyển lớp, giáo viên lớp cũ không xem được nữa.</li>
        <li>Học sinh chỉ xem được dữ liệu của chính mình. Giáo viên chỉ xem học sinh trong lớp mình phụ trách.</li>
        <li>Không có bảng xếp hạng công khai điểm của học sinh.</li>
        <li>Gia sư TMath hiện là hướng dẫn theo kịch bản (chưa kết nối AI), không gửi dữ liệu ra ngoài.</li>
        <li>Học thử không cần tài khoản: tiến độ học thử chỉ lưu trên thiết bị và chỉ chuyển vào tài khoản khi em đồng ý lúc đăng ký.</li>
      </ul>
    </div>
  );
}
