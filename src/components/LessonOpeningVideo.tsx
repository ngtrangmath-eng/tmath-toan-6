import { useState } from 'react';
import { lessonOpeningVideos } from '../content/lesson-videos';

export function LessonOpeningVideo({ lessonId, title }: { lessonId: string; title: string }) {
  const [error, setError] = useState(false);
  const video = lessonOpeningVideos[lessonId];
  if (!video) return null;
  const duration = `${Math.floor(video.seconds / 60)}:${String(video.seconds % 60).padStart(2, '0')}`;
  const captionId = `${lessonId}-video-caption`;
  return (
    <section className="lesson-opening-video" aria-label="Video mở đầu bài học">
      <div className="lesson-video-heading">
        <h3>Video mở đầu</h3>
        <span className="tag tag-violet">Bài {video.number} · {duration}</span>
      </div>
      <figure>
        <video controls playsInline preload="none" width={1280} height={720}
          src={video.src} poster={video.poster}
          aria-label={`Video mở đầu Bài ${video.number}: ${title}`} aria-describedby={captionId}
          onError={() => setError(true)}>
          Trình duyệt chưa hỗ trợ video. Em có thể mở video bằng liên kết bên dưới.
        </video>
        <figcaption id={captionId}>Xem video để khởi động trước khi đặt mục tiêu bài học.</figcaption>
      </figure>
      {error && <p className="small" role="alert">Chưa phát được video. Em thử tải lại trang hoặc mở video riêng bằng liên kết bên dưới.</p>}
      <a className="small" href={video.src} target="_blank" rel="noopener noreferrer">Mở video riêng ↗</a>
    </section>
  );
}
