// Nạp MathLive (khung soạn công thức trực quan, giấy phép MIT) khi học sinh mở khung công thức lần đầu.
// Không tải phông/âm thanh từ mạng: dùng phông KaTeX trang web đã có, tắt âm thanh, tắt bàn phím ảo và menu
// riêng của MathLive (TMath có bảng kí hiệu tiếng Việt riêng).
import type { MathfieldElement } from 'mathlive';

let loading: Promise<typeof MathfieldElement> | null = null;

export function loadMathLive(): Promise<typeof MathfieldElement> {
  if (!loading) {
    const restore = () => {};
    loading = import('mathlive').then((m) => {
      restore();
      const MFE = m.MathfieldElement;
      MFE.fontsDirectory = null;
      MFE.soundsDirectory = null;
      MFE.plonkSound = null;
      MFE.keypressSound = null;
      return MFE;
    }).catch((e) => { restore(); loading = null; throw e; });
  }
  return loading;
}

export type MathField = MathfieldElement;
