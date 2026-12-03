import { api } from './index';
import { learningPath, studyStreak } from '../domain/learning-journey';
export async function loadTeacherWorkspace() {
  const [classes, cur, assessments, notices] = await Promise.all([api.listClasses(), api.getCurriculum(), api.listAssessments(), api.listMyNotices()]);
  const groups = await Promise.all(classes.map(async classRoom => {
    const users = await api.listStudents(classRoom.id);
    return Promise.all(users.map(async user => {
      const data = await api.getStudentData(user.id);
      const times = [...data.progress.map(p => p.lastOpenedAt), ...data.attempts.map(a => a.submittedAt), ...data.journals.map(j => j.updatedAt), ...data.games.map(g => g.finishedAt), ...(data.gameRuns ?? []).map(g => g.finishedAt)].filter((t): t is string => !!t).sort();
      return { user, classRoom, data, path: learningPath(cur, data.progress), streak: studyStreak(data), lastActiveAt: times.at(-1) ?? null };
    }));
  }));
  return { classes, cur, assessments, notices, students: groups.flat() };
}
export type TeacherWorkspace = Awaited<ReturnType<typeof loadTeacherWorkspace>>;
