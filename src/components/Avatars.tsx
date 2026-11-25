// Ảnh đại diện chọn từ bộ hình minh họa có sẵn – không tải ảnh lên, không dùng ảnh thật của học sinh.
import type { ReactNode } from 'react';
import { Cube3D, Pyramid3D, Sphere3D, Star3D, Tile3D } from './Illustrations';
import { RobotTHead } from './RobotT';

export const AVATARS: { id: string; label: string; render: (size: number) => ReactNode }[] = [
  { id: 'robot', label: 'Robot T', render: (s) => <RobotTHead size={s} /> },
  { id: 'cube', label: 'Khối lập phương', render: (s) => <Cube3D size={s * 0.8} tone="sky" /> },
  { id: 'sphere', label: 'Quả cầu', render: (s) => <Sphere3D size={s * 0.72} tone="violet" /> },
  { id: 'pyramid', label: 'Hình chóp', render: (s) => <Pyramid3D size={s * 0.8} /> },
  { id: 'star', label: 'Ngôi sao', render: (s) => <Star3D size={s * 0.78} /> },
  { id: 'pi', label: 'Số pi', render: (s) => <Tile3D label="π" size={s * 0.78} tone="amber" /> },
  { id: 'plus', label: 'Dấu cộng', render: (s) => <Tile3D label="+" size={s * 0.78} tone="indigo" /> },
  { id: 'mint', label: 'Khối xanh bạc hà', render: (s) => <Cube3D size={s * 0.8} tone="mint" /> },
];

export function Avatar({ id, size = 64 }: { id: string | null | undefined; size?: number }) {
  const a = AVATARS.find((x) => x.id === id) ?? AVATARS[0];
  return <span className="avatar" style={{ width: size, height: size }} aria-hidden="true">{a.render(size)}</span>;
}

export function AvatarPicker({ value, onChange }: { value: string | null; onChange: (id: string) => void }) {
  return (
    <div className="avatar-picker" role="radiogroup" aria-label="Chọn ảnh đại diện">
      {AVATARS.map((a) => (
        <button key={a.id} type="button" role="radio" aria-checked={(value ?? 'robot') === a.id} aria-label={a.label} title={a.label} onClick={() => onChange(a.id)}>
          <Avatar id={a.id} size={48} />
        </button>
      ))}
    </div>
  );
}
