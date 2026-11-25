// Video giới thiệu TMath (Robot T, có lời thuyết minh).
// Không tự phát có tiếng: học sinh bấm nút Phát. Tải video khi bấm (preload="none") để trang chủ nhẹ.
// Bản xem trước một tệp nhúng video dạng data: – đổi sang blob: để Safari phát được và tua được.
import { useEffect, useRef, useState } from 'react';
import videoSrc from '../assets/video/tmath-gioi-thieu.mp4';
import posterSrc from '../assets/video/tmath-gioi-thieu-poster.webp';

export const INTRO_VIDEO_SECONDS = 18;
// Bản xem trước đăng kèm tệp video rời: dùng khi nơi lưu trữ chặn video nhúng (data:/blob:).
const INLINE = videoSrc.startsWith('data:');
const FALLBACK = 'video/tmath-gioi-thieu.mp4';

export function IntroVideo({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(INLINE ? null : videoSrc);
  const [started, setStarted] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!INLINE) return;
    let url = '';
    let alive = true;
    fetch(videoSrc)
      .then((r) => r.blob())
      .then((b) => { if (alive) { url = URL.createObjectURL(b); setSrc(url); } })
      .catch(() => { if (alive) setSrc(videoSrc); });
    return () => { alive = false; if (url) URL.revokeObjectURL(url); };
  }, []);

  function start() {
    const v = ref.current;
    if (!v) return;
    setStarted(true);
    v.play().catch(() => { /* trình duyệt chặn: người dùng bấm nút phát trên thanh điều khiển */ });
  }

  return (
    <figure className={`intro-video ${className}`}>
      <div className="iv-frame">
        <video
          ref={ref}
          src={src ?? undefined}
          poster={posterSrc}
          preload="none"
          playsInline
          controls={started}
          width={1280}
          height={720}
          aria-label="Video giới thiệu TMath: Robot T chào và giới thiệu website (có lời thuyết minh)"
          onPlay={() => setStarted(true)}
          onError={() => {
            if (INLINE && src !== FALLBACK) { setSrc(FALLBACK); if (started) setTimeout(() => ref.current?.play().catch(() => {}), 0); }
            else setError(true);
          }}
        />
      </div>
      {!started && (
        <button type="button" className="iv-play" onClick={start} disabled={!src}>
          <span className="iv-play-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="30" height="30"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg></span>
          <span className="iv-play-txt"><strong>Xem video giới thiệu</strong><span>{INTRO_VIDEO_SECONDS} giây · bật loa để nghe Robot T</span></span>
        </button>
      )}
      {error && <figcaption className="iv-err" role="alert">Không phát được video trên trình duyệt này. Em thử mở bằng Chrome, Edge hoặc Safari bản mới.</figcaption>}
    </figure>
  );
}
