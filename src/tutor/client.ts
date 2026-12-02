import { api } from '../data';
import { buildTutorKnowledge, type KnowledgeItem, type TutorMode } from './knowledge';
import type { FigureSpec } from '../games/engine/types';

export interface TutorMessage { role: 'user' | 'assistant'; text: string; sources?: KnowledgeItem[]; origin?: 'ai' | 'knowledge'; supplemental?: boolean; figure?: FigureSpec; practice?: { answer: string; explanation: string }; }
export interface TutorStatus { configured: boolean; connected: boolean; }
const endpoint = (name: string) => `${import.meta.env.BASE_URL}api/tutor/${name}?request=${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
export async function loadTutorKnowledge() {
  const cur = await api.getCurriculum();
  const [q, a] = await Promise.allSettled([api.listQuestions(), api.listAssessments()]);
  return buildTutorKnowledge(cur, q.status === 'fulfilled' ? q.value : [], a.status === 'fulfilled' ? a.value : []);
}
export async function tutorStatus(signal?: AbortSignal): Promise<TutorStatus> {
  if (import.meta.env.VITE_TMATH_STATIC_HOST === 'github-pages') return { configured: false, connected: false };
  try {
    const res = await fetch(endpoint('status'), { signal, credentials: 'same-origin', cache: 'no-store' });
    if (!res.ok || !res.headers.get('content-type')?.includes('application/json')) return { configured: false, connected: false };
    const data = await res.json();
    return { configured: data.configured === true, connected: false };
  } catch { return { configured: false, connected: false }; }
}
export async function askTutor(input: { message: string; mode: TutorMode; lessonId?: string; questionId?: string; history: TutorMessage[]; locked?: boolean }, signal: AbortSignal) {
  const res = await fetch(endpoint('chat'), {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin', cache: 'no-store', signal,
    body: JSON.stringify({ ...input, history: input.history.slice(-10).map(m => ({ role: m.role, content: m.text.slice(0, 4000) })) }),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || typeof data?.text !== 'string' || !data.text.trim() || data?.origin !== 'ai') throw new Error(data?.code === 'rate_limited' ? 'Đã đạt giới hạn hỏi AI. Em vẫn có thể tra cứu học liệu.' : 'Kết nối AI tạm gián đoạn. Đang chuyển sang tra cứu học liệu.');
  const sources = Array.isArray(data.sources) ? data.sources.filter((s: unknown) => !!s && typeof s === 'object' && typeof (s as { id?: unknown }).id === 'string').slice(0, 5) : [];
  return { role: 'assistant', text: data.text.slice(0, 16000), sources, origin: 'ai', supplemental: data.supplemental === true } as TutorMessage;
}

export function readTutorHistory(scope: string): TutorMessage[] {
  try {
    const raw = JSON.parse(sessionStorage.getItem(`tmath.tutor.v2:${scope}`) || 'null');
    if (!raw || !Array.isArray(raw.messages) || !Number.isFinite(raw.at) || Date.now() - raw.at > 24 * 60 * 60_000) return [];
    return raw.messages.filter((m: TutorMessage) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.text === 'string').slice(-30).map((m: TutorMessage) => ({ ...m, text: m.text.slice(0, 16000), sources: Array.isArray(m.sources) ? m.sources.filter(s => s && typeof s.id === 'string').slice(0, 5) : [], figure: m.figure && typeof m.figure === 'object' && typeof m.figure.type === 'string' ? m.figure : undefined, practice: m.practice && typeof m.practice.answer === 'string' && typeof m.practice.explanation === 'string' ? m.practice : undefined }));
  } catch { return []; }
}
export function saveTutorHistory(scope: string, messages: TutorMessage[]) {
  try { sessionStorage.setItem(`tmath.tutor.v2:${scope}`, JSON.stringify({ at: Date.now(), messages: messages.slice(-30) })); } catch { /* private browser still supports the current conversation in memory */ }
}
