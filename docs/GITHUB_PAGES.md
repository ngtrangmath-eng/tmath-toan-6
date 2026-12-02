# Xuất bản TMath trên GitHub Pages

Kho nguồn: `ngtrangmath-eng/tmath-toan-6`, nhánh `main`.
Nhánh xuất bản: `gh-pages`, thư mục `/`.

Chạy `npm ci`, sau đó `npm run build:github-pages`. Thư mục `dist-github/`
chứa bản website hoàn chỉnh để xuất bản, với đường dẫn gốc `/tmath-toan-6/`
và `.nojekyll`. Không đưa `node_modules`, tệp môi trường hoặc mã máy chủ vào nhánh xuất bản.

Sau khi cập nhật nguồn, dựng lại và đẩy nội dung mới của `dist-github/`
lên `gh-pages`. GitHub Pages sẽ tự triển khai khi nhánh này thay đổi.

Bản GitHub Pages dùng học liệu trong trình duyệt, giữ các bài học, video,
trò chơi và 9 xưởng Studio. Gia sư hoạt động ở chế độ tra cứu học liệu.
Máy chủ OpenAI/D1 của bản Sites không chạy trên GitHub Pages; không đặt API key
trong bản dựng tĩnh. Lệnh `npm run build` vẫn dành cho bản Sites có máy chủ.
