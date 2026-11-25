// Robot T – linh vật chính thức của TMath. Ảnh gốc do cô Trang cung cấp (2 ảnh tham chiếu), chỉ tách nền,
// KHÔNG vẽ lại, không đổi màu, khuôn mặt hay tỉ lệ. Hiện có 2 tư thế thật:
//   - "chao":     vẫy tay chào, tay kia đưa ra giới thiệu (ảnh tham chiếu 1)
//   - "gioi-thieu": tay chỉ vào ngực, tay kia đưa ra giới thiệu (ảnh tham chiếu 2)
// Các trạng thái chưa có ảnh riêng (suy nghĩ, chúc mừng, động viên) dùng tư thế gốc gần nhất + hiệu ứng/lời thoại,
// không tự tạo phiên bản robot khác.
import type { ReactNode } from 'react';
import chao400Avif from '../assets/robot-t/robot-t-chao-400.avif';
import chao400Webp from '../assets/robot-t/robot-t-chao-400.webp';
import chao768Avif from '../assets/robot-t/robot-t-chao-768.avif';
import chao768Webp from '../assets/robot-t/robot-t-chao-768.webp';
import gt320Avif from '../assets/robot-t/robot-t-huong-dan-320.avif';
import gt320Webp from '../assets/robot-t/robot-t-huong-dan-320.webp';
import gt556Avif from '../assets/robot-t/robot-t-huong-dan-556.avif';
import gt556Webp from '../assets/robot-t/robot-t-huong-dan-556.webp';
import matAvif from '../assets/robot-t/robot-t-mat-192.avif';
import matWebp from '../assets/robot-t/robot-t-mat-192.webp';

export type RobotPose = 'chao' | 'gioi-thieu';
export type RobotMood = 'chao' | 'huong-dan' | 'suy-nghi' | 'chuc-mung' | 'dong-vien';

const POSES: Record<RobotPose, { avif: string; webp: string; w: number; h: number; alt: string }> = {
  chao: {
    avif: `${chao400Avif} 400w, ${chao768Avif} 768w`, webp: `${chao400Webp} 400w, ${chao768Webp} 768w`, w: 768, h: 722,
    alt: 'Robot T – linh vật TMath – vẫy tay chào',
  },
  'gioi-thieu': {
    avif: `${gt320Avif} 320w, ${gt556Avif} 556w`, webp: `${gt320Webp} 320w, ${gt556Webp} 556w`, w: 556, h: 642,
    alt: 'Robot T – linh vật TMath – đang giới thiệu',
  },
};

/** Tư thế dùng cho từng trạng thái (chỉ dùng ảnh gốc). */
export const MOOD_POSE: Record<RobotMood, RobotPose> = {
  chao: 'chao',
  'chuc-mung': 'chao',
  'huong-dan': 'gioi-thieu',
  'dong-vien': 'gioi-thieu',
  'suy-nghi': 'gioi-thieu',
};

/** Ảnh Robot T (AVIF, dự phòng WebP), chọn kích thước theo màn hình – nét trên màn hình Retina. */
export function RobotTImage({ pose = 'chao', width, alt, priority = false, className }: { pose?: RobotPose; width: number; alt?: string; priority?: boolean; className?: string }) {
  const p = POSES[pose];
  const sizes = `${width}px`;
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={p.avif} sizes={sizes} />
      <source type="image/webp" srcSet={p.webp} sizes={sizes} />
      <img src={p.webp.split(' ')[0]} srcSet={p.webp} sizes={sizes} width={width} height={Math.round((width * p.h) / p.w)}
        alt={alt ?? ''} loading={priority ? 'eager' : 'lazy'} decoding="async" draggable={false} />
    </picture>
  );
}

/** Khuôn mặt Robot T (ảnh đại diện, nút Gia sư). */
export function RobotTHead({ size = 40, alt = '' }: { size?: number; alt?: string }) {
  return (
    <picture className="robot-head">
      <source type="image/avif" srcSet={matAvif} />
      <img src={matWebp} width={size} height={size} alt={alt} loading="lazy" decoding="async" draggable={false} />
    </picture>
  );
}

/**
 * Robot T đồng hành: ảnh + bong bóng lời thoại. Dùng ở Trang chủ, Tự học, Luyện tập, Kiểm tra (trước/sau bài),
 * Trò chơi, Hồ sơ. `still` tắt chuyển động (dùng gần nội dung cần tập trung).
 */
export function RobotTAssistant({ mood = 'chao', title, children, size = 'md', still = false, className = '' }: {
  mood?: RobotMood; title?: ReactNode; children?: ReactNode; size?: 'sm' | 'md' | 'lg'; still?: boolean; className?: string;
}) {
  const width = size === 'sm' ? 96 : size === 'lg' ? 220 : 140;
  return (
    <aside className={`robot-assistant ra-${size} mood-${mood}${still ? ' still' : ''} ${className}`} aria-label="Robot T">
      <div className="ra-figure" aria-hidden="true">
        {mood === 'chuc-mung' && <span className="ra-sparkles"><i /><i /><i /><i /><i /></span>}
        <RobotTImage pose={MOOD_POSE[mood]} width={width} />
        <span className="ra-glow" />
      </div>
      {(title || children) && (
        <div className="ra-bubble">
          {title && <strong className="ra-title">{title}</strong>}
          {mood === 'suy-nghi' && <span className="ra-dots" aria-hidden="true"><i /><i /><i /></span>}
          {children && <div className="ra-text">{children}</div>}
        </div>
      )}
    </aside>
  );
}
