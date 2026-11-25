# TMath – Học Toán 6 cùng Robot T

Bản website được tách từ dự án TMath hiện có để xuất bản lên một địa chỉ Sites mới.

## Chế độ hiện tại

Học liệu, tự học, luyện tập, kiểm tra tự luyện, trò chơi và hồ sơ hoạt động bằng bộ lưu trên trình duyệt. Chưa kết nối máy chủ Google; tài khoản và tiến độ không đồng bộ giữa các thiết bị hoặc học sinh. Trang hiển thị rõ chế độ này. Không kèm dữ liệu hay phiên đăng nhập của học sinh từ thiết bị cũ.

## Dựng lại

Cài Node.js 20 trở lên, chạy `npm ci` rồi `npm run build`. Bản tĩnh ở `dist/`; cấu hình triển khai ở `.openai/hosting.json`.

Mã nguồn gốc và máy chủ Apps Script được giữ trong các thư mục `../tmath-web` và `../tmath-gas` của dự án trên máy. Kiểm thử máy chủ và các công cụ đồng bộ trong bản sao này vẫn cần các thư mục đồng hành đó.

## ShapeLab – Chương IV

Tự học → Chương IV có hoạt động **ShapeLab – Xưởng sáng tạo hình học**, cũng tìm được bằng tên hoặc từ khóa không dấu. Hoạt động chạy trực tiếp ở `/shapelab/`, có đường quay lại đúng Chương IV.

Tệp `public/shapelab/index.html` được tích hợp từ học liệu HTML v2.1 mới của giáo viên, gồm 6 cấp độ và 37 nhiệm vụ. Cấp độ Họa sĩ hình học bổ sung bảng thực hành Thước & Compa và hướng dẫn dựng 7 hình theo từng bước. Giữ nguyên mã hoạt động của tệp mới và khóa lưu tiến độ `tmath-shapelab-v1`, tương thích điểm/nhiệm vụ của bản cũ; bổ sung điều hướng quay lại và hỗ trợ thiết lập giảm chuyển động. Điểm ShapeLab lưu riêng trên trình duyệt, chưa ghép vào hồ sơ tài khoản. Giao diện của học liệu dùng Tailwind CDN và Google Fonts như bản giáo viên gửi.

Tệp cập nhật tiếp theo bổ sung mở khóa cấp độ tuần tự: cần hoàn thành cấp trước để vào cấp sau; cấp dựng hình cần ít nhất 3 nhiệm vụ, cấp lắp ghép cần ít nhất 3 thử thách. Điểm và nhiệm vụ cũ vẫn được giữ; đặt lại tiến độ đưa người học về cấp 1.

Kiểm chứng bản hiện tại: 147 ca kiểm thử; TypeScript và bản dựng; kiểm tra khôi phục tiến độ cũ, dụng cụ dựng hình, chấm diện tích, mở khóa sau 7 câu nhận biết, ngưỡng chuyển cấp dựng hình/lắp ghép và đặt lại tiến độ. Thử trong trình duyệt xác nhận cấp 2 mở sau khi hoàn thành đủ 7 câu ở cấp 1.
