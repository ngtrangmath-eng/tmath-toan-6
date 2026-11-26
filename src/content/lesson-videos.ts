/** Video mở đầu do giáo viên cung cấp, đóng gói cùng website để học sinh xem trực tiếp. */
export const lessonOpeningVideos: Record<string, { number: number; seconds: number; src: string; poster: string }> = Object.fromEntries(
  [23, 40, 50, 66, 60, 60, 50].map((seconds, index) => {
    const number = index + 1;
    return [`t6-c1-b${number}`, {
      number, seconds,
      src: `${import.meta.env.BASE_URL}video/chuong-1/bai-${number}.mp4`,
      poster: `${import.meta.env.BASE_URL}video/chuong-1/bai-${number}-poster.webp`,
    }];
  }),
);
