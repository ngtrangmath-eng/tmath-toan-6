// Sau khi dựng bản xem trước 1 tệp: chuyển mã từ <script type="module"> sang <script> thường ở cuối trang,
// để tệp mở được cả trên trình duyệt chặn module khi mở trực tiếp từ ổ đĩa (file://).
import fs from 'node:fs';
import vm from 'node:vm';
const file = new URL(`../${process.argv[2] || 'dist-xem-truoc'}/index.html`, import.meta.url);
let html = fs.readFileSync(file, 'utf8');
const open = html.indexOf('<script type="module" crossorigin>');
if (open === -1) { console.log('Không thấy script module – bỏ qua'); process.exit(0); }
const start = open + '<script type="module" crossorigin>'.length;
const end = html.indexOf('</script>', start);
// Bộ nạp động của Vite (__vitePreload(fn, void 0, import.meta.url)) chỉ dùng địa chỉ để tìm tệp phụ – bản 1 tệp không có tệp phụ,
// nên thay bằng địa chỉ trang (hợp lệ trong script thường).
const code = html.slice(start, end).replace(/\bimport\.meta\.url\b/g, 'document.baseURI');
// Câu lệnh import/export thật sẽ làm vm.Script bên dưới báo lỗi cú pháp (chuỗi chữ có chữ "import" thì không sao).
if (/\bimport\.meta\b/.test(code)) throw new Error('Mã còn import.meta – không chuyển được sang script thường');
html = html.slice(0, open) + html.slice(end + '</script>'.length);
// Dùng hàm thay thế: mã đã rút gọn có thể chứa "$&", "$'"… – là kí hiệu đặc biệt nếu truyền chuỗi thay thế.
const at = html.lastIndexOf('</body>');
html = html.slice(0, at) + `<script>(function(){\n${code}\n})();</script>\n` + html.slice(at);
// Tự kiểm tra: đoạn mã chèn vào phải hợp lệ cú pháp (chặn lỗi trang trắng khi mở tệp).
const inserted = html.slice(html.lastIndexOf('<script>(function(){') + 8, html.lastIndexOf('})();</script>') + 5);
new vm.Script(inserted, { filename: 'TMath_xem_truoc.html' });
fs.writeFileSync(file, html);
console.log('Đã chuyển sang script thường:', (html.length / 1024 / 1024).toFixed(2), 'MB');
