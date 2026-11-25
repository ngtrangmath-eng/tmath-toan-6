// Vùng nhập lời giải có bảng kí hiệu Toán kiểu MathType (dùng chung cho Kiểm tra và Kiểm tra nhanh).
// Giữ tên MathInput để các trang đang dùng không phải đổi.
import { MathAnswer } from './math/MathAnswer';

export function MathInput(props: {
  id: string; label: string; value: string; onChange: (v: string) => void; disabled?: boolean; rows?: number; hint?: string;
}) {
  return <MathAnswer {...props} placeholder="Ví dụ: B = {6; 7; 8; 9; 10} vì các số lớn hơn 5 và không vượt quá 10 là …" />;
}
