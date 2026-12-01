// Bộ biểu tượng TMath: nét tròn 1.8px, có lớp tô nhạt (duotone) dùng currentColor. Không dùng emoji.
import type { SVGProps } from 'react';

type P = SVGProps<SVGSVGElement> & { size?: number; title?: string };

function Svg({ size = 22, title, children, ...rest }: P & { children: React.ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"
      role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} focusable="false" {...rest}>
      {title && <title>{title}</title>}
      {children}
    </svg>
  );
}
const soft = { fill: 'currentColor', fillOpacity: 0.14, stroke: 'none' } as const;

export const IconFlask = (p: P) => <Svg {...p}><path {...soft} d="M9 3h6v6l5.2 8.7A2.2 2.2 0 0 1 18.3 21H5.7a2.2 2.2 0 0 1-1.9-3.3L9 9z" /><path d="M8 3h8M9 3v6l-5.2 8.7A2.2 2.2 0 0 0 5.7 21h12.6a2.2 2.2 0 0 0 1.9-3.3L15 9V3M6.5 14h11" /><circle cx="10" cy="17" r=".7" fill="currentColor" /><circle cx="14" cy="18" r=".7" fill="currentColor" /></Svg>;

export const IconBook = (p: P) => <Svg {...p}><path {...soft} d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" /><path d="M4 19.5v-14A2.5 2.5 0 0 1 6.5 3H20v18H6.5a2.5 2.5 0 0 1 0-5H20" /><path d="M9 7.5h7M9 11h5" /></Svg>;
export const IconPencil = (p: P) => <Svg {...p}><path {...soft} d="M15 5l4 4L8 20H4v-4z" /><path d="M4 20h4L19.5 8.5a2.8 2.8 0 0 0-4-4L4 16z" /><path d="M14 6l4 4" /></Svg>;
export const IconClipboard = (p: P) => <Svg {...p}><rect {...soft} x="5" y="4" width="14" height="17" rx="2.5" /><rect x="5" y="4" width="14" height="17" rx="2.5" /><path d="M9 4.5V3.5h6v1" /><path d="M9 12.5l2 2 4-4.5" /></Svg>;
export const IconGamepad = (p: P) => <Svg {...p}><path {...soft} d="M7 7h10a5 5 0 0 1 4.8 6.4l-1 3.4a2.5 2.5 0 0 1-4.1 1.1L14.5 16h-5l-2.2 1.9a2.5 2.5 0 0 1-4.1-1.1l-1-3.4A5 5 0 0 1 7 7z" /><path d="M7 7h10a5 5 0 0 1 4.8 6.4l-1 3.4a2.5 2.5 0 0 1-4.1 1.1L14.5 16h-5l-2.2 1.9a2.5 2.5 0 0 1-4.1-1.1l-1-3.4A5 5 0 0 1 7 7z" /><path d="M8 10v3M6.5 11.5h3" /><circle cx="15.5" cy="10.5" r=".6" fill="currentColor" /><circle cx="17.5" cy="12.5" r=".6" fill="currentColor" /></Svg>;
export const IconSpark = (p: P) => <Svg {...p}><path {...soft} d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" /><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" /><path d="M19 16l.7 1.8 1.8.7-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7z" /></Svg>;
export const IconUser = (p: P) => <Svg {...p}><circle {...soft} cx="12" cy="8" r="4" /><circle cx="12" cy="8" r="4" /><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0" /></Svg>;
export const IconChart = (p: P) => <Svg {...p}><rect {...soft} x="3" y="3" width="18" height="18" rx="3" /><path d="M7 16v-3M12 16V8M17 16v-6" /></Svg>;
export const IconTrophy = (p: P) => <Svg {...p}><path {...soft} d="M7 4h10v5a5 5 0 0 1-10 0z" /><path d="M7 4h10v5a5 5 0 0 1-10 0z" /><path d="M7 6H4.5a2.5 2.5 0 0 0 2.5 4M17 6h2.5a2.5 2.5 0 0 1-2.5 4M12 14v3M8.5 20.5h7M10 17h4l.5 3.5h-5z" /></Svg>;
export const IconStar = (p: P) => <Svg {...p}><path {...soft} d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8L3.5 9.7l5.9-.9z" /><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8L3.5 9.7l5.9-.9z" /></Svg>;
export const IconCheck = (p: P) => <Svg {...p}><path d="M5 12.5l4.5 4.5L19 7.5" /></Svg>;
export const IconLock = (p: P) => <Svg {...p}><rect {...soft} x="5" y="10.5" width="14" height="10" rx="2.5" /><rect x="5" y="10.5" width="14" height="10" rx="2.5" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" /></Svg>;
export const IconMapPin = (p: P) => <Svg {...p}><path {...soft} d="M12 21s7-5.6 7-11.5a7 7 0 0 0-14 0C5 15.4 12 21 12 21z" /><path d="M12 21s7-5.6 7-11.5a7 7 0 0 0-14 0C5 15.4 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></Svg>;
export const IconCalendar = (p: P) => <Svg {...p}><rect {...soft} x="3.5" y="5" width="17" height="15.5" rx="2.5" /><rect x="3.5" y="5" width="17" height="15.5" rx="2.5" /><path d="M3.5 10h17M8 3v4M16 3v4" /></Svg>;
export const IconLandmark = (p: P) => <Svg {...p}><path {...soft} d="M3 9l9-5 9 5z" /><path d="M3 9l9-5 9 5zM5 9v8M9.5 9v8M14.5 9v8M19 9v8M3 20.5h18M4 17h16" /></Svg>;
export const IconVolume = (p: P) => <Svg {...p}><path {...soft} d="M4 9.5h3.5L12 5v14l-4.5-4.5H4z" /><path d="M4 9.5h3.5L12 5v14l-4.5-4.5H4z" /><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" /></Svg>;
export const IconMute = (p: P) => <Svg {...p}><path {...soft} d="M4 9.5h3.5L12 5v14l-4.5-4.5H4z" /><path d="M4 9.5h3.5L12 5v14l-4.5-4.5H4z" /><path d="M16 10l4 4M20 10l-4 4" /></Svg>;
export const IconArrowRight = (p: P) => <Svg {...p}><path d="M5 12h14M13 6l6 6-6 6" /></Svg>;
export const IconPlay = (p: P) => <Svg {...p}><circle {...soft} cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="9" /><path d="M10 8.5l5.5 3.5-5.5 3.5z" fill="currentColor" /></Svg>;
export const IconTarget = (p: P) => <Svg {...p}><circle {...soft} cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.3" fill="currentColor" /></Svg>;
export const IconBulb = (p: P) => <Svg {...p}><path {...soft} d="M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z" /><path d="M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3zM9.5 19h5M10.5 21.5h3" /></Svg>;
export const IconClock = (p: P) => <Svg {...p}><circle {...soft} cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Svg>;
export const IconShield = (p: P) => <Svg {...p}><path {...soft} d="M12 3l7.5 3v6c0 4.5-3.2 7.7-7.5 9-4.3-1.3-7.5-4.5-7.5-9V6z" /><path d="M12 3l7.5 3v6c0 4.5-3.2 7.7-7.5 9-4.3-1.3-7.5-4.5-7.5-9V6z" /><path d="M9 12l2 2 4-4" /></Svg>;
export const IconChest = (p: P) => <Svg {...p}><path {...soft} d="M3.5 11h17v8.5a1.5 1.5 0 0 1-1.5 1.5H5a1.5 1.5 0 0 1-1.5-1.5z" /><path d="M3.5 11V9a5 5 0 0 1 5-5h7a5 5 0 0 1 5 5v2M3.5 11h17v8.5a1.5 1.5 0 0 1-1.5 1.5H5a1.5 1.5 0 0 1-1.5-1.5z" /><rect x="10" y="9.5" width="4" height="4.5" rx="1" /></Svg>;
export const IconRoute = (p: P) => <Svg {...p}><circle cx="6" cy="18" r="2.5" /><circle cx="18" cy="6" r="2.5" /><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5" /></Svg>;
export const IconCompass = (p: P) => <Svg {...p}><circle cx="12" cy="4.5" r="1.5" /><path d="M12 6l-6 15M12 6l6 15M8 15.5h8" /></Svg>;
export const IconRuler = (p: P) => <Svg {...p}><path {...soft} d="M3 15.5L15.5 3 21 8.5 8.5 21z" /><path d="M3 15.5L15.5 3 21 8.5 8.5 21zM7 11.5l2 2M10 8.5l2 2M13 5.5l2 2" /></Svg>;
export const IconKey = (p: P) => <Svg {...p}><circle {...soft} cx="8" cy="15" r="4.5" /><circle cx="8" cy="15" r="4.5" /><path d="M11.2 11.8L20 3M16.5 6.5l2 2M14.5 8.5l1.5 1.5" /></Svg>;
export const IconLogin = (p: P) => <Svg {...p}><path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M10 16l4-4-4-4M14 12H4" /></Svg>;
export const IconHome = (p: P) => <Svg {...p}><path {...soft} d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z" /><path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z" /></Svg>;
export const IconQuestion = (p: P) => <Svg {...p}><path {...soft} d="M12 3a8.5 8.5 0 0 0-7.4 12.7L3.5 20.5l4.9-1.1A8.5 8.5 0 1 0 12 3z" /><path d="M12 3a8.5 8.5 0 0 0-7.4 12.7L3.5 20.5l4.9-1.1A8.5 8.5 0 1 0 12 3z" /><path d="M9.6 9.4a2.5 2.5 0 1 1 3.3 2.4c-.6.2-.9.7-.9 1.3v.6M12 16.4v.1" /></Svg>;
export const IconCheckSquare = (p: P) => <Svg {...p}><rect {...soft} x="4" y="4" width="16" height="16" rx="3" /><rect x="4" y="4" width="16" height="16" rx="3" /><path d="M8.5 12.3l2.4 2.4 4.8-5" /></Svg>;
