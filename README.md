# TMath – Học Toán 6 cùng Robot T

Bản website được tách từ dự án TMath hiện có để xuất bản lên một địa chỉ Sites mới.

## Chế độ hiện tại

Học liệu, tự học, luyện tập, kiểm tra tự luyện, trò chơi và hồ sơ hoạt động bằng bộ lưu trên trình duyệt. Chưa kết nối máy chủ Google; tài khoản và tiến độ không đồng bộ giữa các thiết bị hoặc học sinh. Trang hiển thị rõ chế độ này. Không kèm dữ liệu hay phiên đăng nhập của học sinh từ thiết bị cũ.

## Dựng lại

Cài Node.js 20 trở lên, chạy `npm ci` rồi `npm run build`. Bản tĩnh ở `dist/`; cấu hình triển khai ở `.openai/hosting.json`.

Mã nguồn gốc và máy chủ Apps Script được giữ trong các thư mục `../tmath-web` và `../tmath-gas` của dự án trên máy. Kiểm thử máy chủ và các công cụ đồng bộ trong bản sao này vẫn cần các thư mục đồng hành đó.
