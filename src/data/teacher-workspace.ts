import { api } from './index';
import { learningPath, studyStreak } from '../domain/learning-journey';
export async function loadTeacherWorkspace() {
  const actor = await api.getSession();
  const [classes, cur, assessments, notices] = await Promise.all([api.listClasses(), api.getCurriculum(), api.listAssessments(), api.listMyNotices()]);
  const unassigned = actor?.role === 'admin' ? (await api.listUsers()).filter(u => u.role === 'student' && !classes.some(c => c.id === u.classId)) : [];
  const groupsToLoad = [...classes.map(classRoom => ({ classRoom, users: api.listStudents(classRoom.id) })), ...(unassigned.length ? [{ classRoom: { id: '__unassigned__', name: 'Tự học / chưa phân lớp', schoolYear: '', teacherId: actor!.id, joinCode: '', joinCodeExpiresAt: '', createdAt: '', isDemo: false }, users: Promise.resolve(unassigned) }] : [])];
  const groups = await Promise.all(groupsToLoad.map(async ({ classRoom, users: pending }) => {
    const users = await pending;
    return Promise.all(users.map(async user => {
      const data = await api.getStudentData(user.id);
      const times = [...data.progress.map(p => p.lastOpenedAt), ...data.attempts.map(a => a.submittedAt), ...data.journals.map(j => j.updatedAt), ...data.games.map(g => g.finishedAt), ...(data.gameRuns ?? []).map(g => g.finishedAt)].filter((t): t is string => !!t).sort();
      return { user, classRoom, data, path: learningPath(cur, data.progress), streak: studyStreak(data), lastActiveAt: times.at(-1) ?? null };
    }));
  }));
  return { classes, cur, assessments, notices, students: groups.flat() };
}
export type TeacherWorkspace = Awaited<ReturnType<typeof loadTeacherWorkspace>>;
