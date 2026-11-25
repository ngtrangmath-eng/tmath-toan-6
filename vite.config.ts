/// <reference types="vitest" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// base './' để chạy được trên GitHub Pages, thư mục con hoặc mở bản dựng tĩnh.
// `vite build --mode xem-truoc` tạo MỘT tệp HTML tự chứa (mở bằng bấm đúp, không cần mạng).
// `vite build --mode gas-site` tạo MỘT tệp HTML dùng máy chủ Apps Script, để chính địa chỉ Web App mở website (npm run site).
export default defineConfig(({ mode }) => {
  const single = mode === 'xem-truoc' || mode === 'gas-site';
  return {
    base: './',
    plugins: [react(), ...(single ? [viteSingleFile({ removeViteModuleLoader: true })] : [])],
    build: single
      ? { outDir: mode === 'gas-site' ? 'dist-site' : 'dist-xem-truoc', target: ['es2019', 'safari13', 'chrome80', 'edge80', 'firefox78'], assetsInlineLimit: 100_000_000, cssCodeSplit: false, chunkSizeWarningLimit: 10_000 }
      : { target: ['es2019', 'safari13', 'chrome80', 'edge80', 'firefox78'], chunkSizeWarningLimit: 1500 },
    test: { environment: 'node', include: ['tests/unit/**/*.test.ts'] },
  };
});
