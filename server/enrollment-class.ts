import type { ClassRoom, User } from '../src/domain/types';

/** Server-owned enrollment configuration; never accepts a class owner from a visitor. */
export function ensureEnrollmentClass(state: Record<string, unknown>, config?: string) {
  if (!config) return;
  const value = JSON.parse(config) as { id: string; ownerUsername: string; name: string; schoolYear: string; joinCode: string };
  if (!/^c-[a-z0-9-]{3,60}$/.test(value.id) || !/^[a-zA-Z0-9]{3,30}$/.test(value.joinCode) || !value.name?.trim() || !value.schoolYear?.trim()) throw new Error('Invalid enrollment configuration');
  const users = (state.users ?? []) as User[], classes = (state.classes ?? []) as ClassRoom[];
  const owner = users.find(u => u.username === value.ownerUsername && u.role === 'admin' && u.status === 'active');
  if (!owner || classes.some(c => c.id === value.id)) return;
  const sameCode = classes.find(c => c.joinCode.trim().toLowerCase() === value.joinCode.toLowerCase());
  if (sameCode) throw new Error('Enrollment code already belongs to a different class');
  const cls: ClassRoom = {
    id: value.id, name: value.name.trim(), schoolYear: value.schoolYear.trim(), teacherId: owner.id,
    joinCode: value.joinCode, joinCodePermanent: true, joinCodeExpiresAt: '9999-12-31T23:59:59.999Z',
    createdAt: new Date().toISOString(), isDemo: false,
  };
  state.classes = [...classes, cls];
}
