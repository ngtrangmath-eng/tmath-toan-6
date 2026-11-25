// Dựng website học sinh (chế độ máy chủ Apps Script) để đưa lên GitHub Pages bằng cách kéo-thả.
//   npm run pages -- "https://script.google.com/macros/s/…/exec"
// → dist-gas/ (đã dò không có đáp án), mở sẵn trong Finder. Học liệu mới KHÔNG cần dựng lại (website tự lấy từ máy chủ).
import { execSync } from 'node:child_process';
import { readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const url = (process.argv[2] || '').trim();
if (!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(url)) {
  console.error('Cần địa chỉ Web App dạng https://script.google.com/macros/s/…/exec');
  process.exit(1);
}
writeFileSync(join(root, '.env.gas'), `VITE_TMATH_BACKEND=gas\nVITE_GAS_URL=${url}\n`);
execSync('npm run build:gas', { cwd: root, stdio: 'inherit' });
writeFileSync(join(root, 'dist-gas', '.nojekyll'), ''); // GitHub Pages: phục vụ nguyên tệp, không xử lý Jekyll

const files = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else files.push(p);
  }
})(join(root, 'dist-gas'));
const mb = files.reduce((s, f) => s + statSync(f).size, 0) / 1e6;
console.log(`\n✓ dist-gas: ${files.length} tệp, ${mb.toFixed(1)} MB – kéo TẤT CẢ nội dung bên trong thư mục này vào trang "Upload files" của kho GitHub.`);
if (files.length > 100) console.log('  ! Hơn 100 tệp: tải thư mục assets/ thành hai đợt.');
if (process.platform === 'darwin') execSync(`open "${join(root, 'dist-gas')}"`);
