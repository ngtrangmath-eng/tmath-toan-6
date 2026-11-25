import type { ReactNode } from 'react';
import { RobotTAssistant, type RobotMood } from './RobotT';

/** Tiêu đề phân hệ: chữ bên trái; bên phải là Robot T đồng hành (lời hướng dẫn) hoặc hình minh họa. */
export function PageHero({ title, lead, art, tone = 'violet', kicker, children, robot }: {
  title: ReactNode; lead?: ReactNode; art?: ReactNode; tone?: 'violet' | 'sky' | 'mint' | 'amber'; kicker?: string; children?: ReactNode;
  robot?: { mood: RobotMood; title?: ReactNode; text: ReactNode };
}) {
  return (
    <header className={`page-hero ph-${tone}${robot ? ' has-robot' : ''}`}>
      <div>
        {kicker && <p className="kicker">{kicker}</p>}
        <h1>{title}</h1>
        {lead && <p>{lead}</p>}
        {children && <div className="ph-actions">{children}</div>}
      </div>
      {robot ? (
        <div className="ph-robot"><RobotTAssistant mood={robot.mood} title={robot.title} size="md">{robot.text}</RobotTAssistant></div>
      ) : art ? <div className="ph-art" aria-hidden="true">{art}</div> : null}
    </header>
  );
}
