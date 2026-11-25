# TMath – Học Toán 6 cùng Robot T

Bản website được tách từ dự án TMath hiện có để xuất bản lên một địa chỉ Sites mới.

## Chế độ hiện tại

Học liệu, tự học, luyện tập, kiểm tra tự luyện, trò chơi và hồ sơ hoạt động bằng bộ lưu trên trình duyệt. Chưa kết nối máy chủ Google; tài khoản và tiến độ không đồng bộ giữa các thiết bị hoặc học sinh. Trang hiển thị rõ chế độ này. Không kèm dữ liệu hay phiên đăng nhập của học sinh từ thiết bị cũ.

## Dựng lại

Cài Node.js 20 trở lên, chạy `npm ci` rồi `npm run build`. Bản tĩnh ở `dist/`; cấu hình triển khai ở `.openai/hosting.json`.

Mã nguồn gốc và máy chủ Apps Script được giữ trong các thư mục `../tmath-web` và `../tmath-gas` của dự án trên máy. Kiểm thử máy chủ và các công cụ đồng bộ trong bản sao này vẫn cần các thư mục đồng hành đó.

## ShapeLab – Chương IV

Tự học → Chương IV có hoạt động **ShapeLab – Xưởng sáng tạo hình học**, cũng tìm được bằng tên hoặc từ khóa không dấu. Hoạt động chạy trực tiếp ở `/shapelab/`, có đường quay lại đúng Chương IV.

Tệp `public/shapelab/index.html` được tích hợp từ học liệu HTML của giáo viên. Giữ nguyên mã 5 cấp độ và khóa lưu tiến độ `tmath-shapelab-v1`; bổ sung điều hướng quay lại và hỗ trợ thiết lập giảm chuyển động. Điểm ShapeLab lưu riêng trên trình duyệt, chưa ghép vào hồ sơ tài khoản. Giao diện của học liệu dùng Tailwind CDN và Google Fonts như bản giáo viên gửi.

Kiểm chứng đợt tích hợp: 139 ca kiểm thử đạt; TypeScript và bản dựng đạt; thử trong trình duyệt các cấp độ nhận biết, phòng thí nghiệm, thêm/xoay hình, tính diện tích và phương án STEM; kiểm tra màn hình 360px và điều hướng quay lại Chương IV.
