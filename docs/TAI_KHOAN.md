# TMath – Hệ thống tài khoản: Học sinh tự đăng ký, hệ thống tự cấp mã, tự động khởi tạo hồ sơ

*Cập nhật 29/10/2026*

## 1. Luồng chính

**Đăng ký → Cấp mã TM.HS → Tạo hồ sơ → Bắt đầu tự học → Lưu kết quả → Cập nhật hồ sơ → Tham gia lớp khi cần**

| Bước | Trang / hàm | Ghi chú |
|---|---|---|
| Đăng ký | `/dang-ky` → `api.register` | Không cần mã lớp. Tên hiển thị, khối lớp (6–9), tên đăng nhập, mật khẩu, xác nhận bố mẹ/người giám hộ đồng ý. Mã lớp là tùy chọn. |
| Cấp mã | `createUser` (cục bộ) / trigger `assign_student_code` (máy chủ) | `TM.HS.001`, `TM.HS.002`… quá 999 thành `TM.HS.1000`. Dữ liệu minh họa dùng dãy riêng `TM.MH.xxx`. |
| Tạo hồ sơ | tự động | Mọi dữ liệu học tập gắn với `user.id` (UUID). Mã TM.HS chỉ để hiển thị. |
| Thẻ chào mừng | `/chao-mung` | “Chào mừng em đến với TMath!”, “Mã học sinh của em: TM.HS.xxx”, nút Sao chép mã học sinh / Bắt đầu tự học / Tham gia lớp học; mã khôi phục hiện **một lần**. |
| Tự học, lưu kết quả | các trang hiện có | Tiến độ, bài làm, trò chơi, nhật ký… cập nhật hồ sơ ngay, không nhập lại. |
| Tham gia lớp | `/tham-gia-lop` → `previewClass` → `joinClass` | Xem thông tin lớp (tên, giáo viên, năm học) rồi xác nhận. Không tạo tài khoản hay mã mới. |
| Chuyển lớp | như trên | Đóng lớp cũ (`leftAt`), mở lớp mới; giữ nguyên mã và lịch sử học tập. Giáo viên lớp cũ mất quyền xem. |

## 2. Hồ sơ học sinh

Mã định danh TMath (chỉ đọc), tên hiển thị, khối lớp, lớp đang học + lịch sử lớp, ngày tạo tài khoản, ảnh đại diện (chọn từ bộ hình có sẵn – không tải ảnh thật), bài đã học, tiến độ, kết quả luyện tập, lịch sử kiểm tra, kết quả trò chơi, nhật ký tự học, mục tiêu – kế hoạch, thành tích – huy hiệu, nội dung cần ôn (gợi ý học tiếp).

## 3. An toàn

- **Khóa chính:** UUID không đoán được; mã TM.HS không dùng để xác thực hay phân quyền. Mọi hàm đọc hồ sơ kiểm tra quyền theo `id` (chính mình / giáo viên lớp hiện tại / quản trị viên) → sửa định danh trên URL không xem được hồ sơ người khác.
- **Cấp mã chống trùng:** máy chủ dùng `SEQUENCE` PostgreSQL (nguyên tử, không tái sử dụng). Bộ lưu cục bộ: khóa ghi Web Locks giữa các thẻ trình duyệt + đọc lại dữ liệu mới nhất + đoạn cấp mã–ghi chạy đồng bộ; bộ đếm chỉ tăng, không bao giờ nhỏ hơn mã lớn nhất đã cấp (kể cả sau khi xóa dữ liệu minh họa hay phục hồi bản sao lưu).
- **Mã không sửa được:** API `updateMyProfile` bỏ qua trường mã; máy chủ có trigger `guard_profile_update` chặn đổi mã, đổi vai trò (trừ quản trị viên), đổi lớp trực tiếp (chỉ qua `join_class`).
- **Giáo viên:** không tự đăng ký, không có mã giáo viên công khai. Quản trị viên xác minh (qua nhà trường) rồi cấp tài khoản.
- **Trẻ vị thành niên:** chỉ thu tên hiển thị, khối lớp, tên đăng nhập, mật khẩu; ghi thời điểm xác nhận đồng ý của cha mẹ/người giám hộ. Theo Luật Bảo vệ dữ liệu cá nhân 2025 (số 91/2025/QH15, hiệu lực 01/01/2026), xử lý dữ liệu của trẻ từ đủ 7 tuổi cần sự đồng ý của trẻ và người đại diện theo pháp luật trong các trường hợp luật quy định – nhà trường nên dùng thêm phiếu đồng ý giấy/điện tử khi triển khai chính thức và đối chiếu văn bản hướng dẫn mới nhất.
- **Mật khẩu & khôi phục:** băm PBKDF2-SHA256 (120 000 vòng). Mã khôi phục 12 kí tự chỉ lưu bản băm, hiện một lần; đổi mật khẩu bằng mã khôi phục sẽ đăng xuất mọi phiên cũ và cấp mã mới. Mất mã: giáo viên lớp hoặc quản trị viên đặt lại.
- **Chống lạm dụng:** ô bẫy chống máy tự điền; giới hạn 10 lần đăng ký/10 phút trên một thiết bị; khóa 15 phút sau 5 lần sai mã khôi phục hoặc mã lớp. Khi có máy chủ: bật CAPTCHA và giới hạn tần suất của Supabase Auth.
- **Không công khai:** không có danh sách/bảng xếp hạng công khai; báo cáo CSV ẩn danh không chứa mã học sinh.

## 4. Sao lưu, phục hồi, chuyển đổi dữ liệu cũ

- Khi mở phiên bản mới, dữ liệu cấu trúc cũ (schema 1) được **tự động chuyển đổi**: sao lưu nguyên bản vào `tmath.v1.db.backup-schema1-<thời điểm>` trong trình duyệt → cấp mã TM.HS theo thứ tự ngày tạo tài khoản → tạo lịch sử lớp từ lớp hiện tại. Không xóa bản ghi nào; chạy lại không đổi mã (idempotent). Báo cáo chuyển đổi hiện ở *Khu vực giáo viên → Người dùng*.
- Quản trị viên: *Tải bản sao lưu (.json)* và *Phục hồi từ tệp* (luôn giữ bản hiện tại trước khi phục hồi; giữ bộ đếm mã lớn nhất).
- Chính sách đề xuất: sao lưu thủ công mỗi tuần và trước mỗi lần cập nhật; khi có máy chủ, sao lưu tự động hằng ngày, giữ tối thiểu 30 ngày.

## 5. Máy chủ (Supabase) – bản thiết kế đã chạy thử trên PostgreSQL 16

`supabase/migrations/002_hoc_sinh_tu_dang_ky.sql` + kiểm thử `supabase/tests/run.sh` (mô phỏng `auth.users`/`auth.uid()`):
chuyển đổi dữ liệu bản cũ đúng thứ tự; 600 đăng ký đồng thời từ 4 tiến trình → 600 mã khác nhau; vai trò gửi lên bị bỏ qua; thiếu đồng ý bị từ chối; RLS: học sinh chỉ thấy mình, giáo viên chỉ thấy lớp mình; đổi mã/vai trò/lớp trực tiếp bị chặn; chuyển lớp giữ mã, lịch sử 2 lớp; dò mã lớp bị khóa sau 5 lần.
Hai lỗi phát hiện nhờ chạy thật và đã sửa: `UPDATE … ORDER BY` không bảo đảm thứ tự cấp mã (đổi sang vòng lặp); ghi lần sai trước `raise exception` bị hủy theo giao dịch (đổi sang trả về rỗng/false).

## 6. Kiểm thử

- `npm test`: 53 ca (18 ca mới trong `tests/unit/accounts.test.ts`).
- `npm run e2e`: 47 + 29 + 33 + 24 (bộ mới `run-e2e-accounts.mjs`: đăng ký đồng thời 2 thẻ, thẻ chào mừng, tự học → hồ sơ, đăng nhập lại, tham gia → chuyển lớp, phân quyền giáo viên, đổi định danh trên URL, khôi phục tài khoản, chuyển đổi dữ liệu cũ trong trình duyệt, điện thoại 360px).

## 7. Còn tồn tại

- Bản hiện tại vẫn lưu trên trình duyệt từng thiết bị: chưa đồng bộ nhiều máy, chưa phù hợp dữ liệu học sinh thật. Cần nối Supabase (cô cung cấp Project URL + anon key; không gửi service_role key).
- Khóa ghi giữa các thẻ chỉ áp dụng cho đăng ký; các thao tác khác dựa vào đọc lại khi thẻ khác ghi – máy chủ mới bảo đảm hoàn toàn.
- Edge Function cho đăng ký không email, khôi phục bằng mã, quản trị viên tạo giáo viên: mới có thiết kế trong migration, chưa viết.
- Chưa có quy trình “giáo viên gửi yêu cầu – quản trị viên duyệt” trên web (hiện quản trị viên tạo trực tiếp sau khi xác minh ngoài hệ thống).
