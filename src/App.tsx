import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { RequireAuth, RequireStaff } from './components/States';
import { TutorProvider } from './components/Tutor';
import { AuthProvider, ToastProvider } from './lib/hooks';
import { Home } from './pages/Home';
import { Studio } from './pages/Studio';
import { AITutor } from './pages/AITutor';
import { About } from './pages/About';
import { LearnIndex } from './pages/LearnIndex';
import { LessonPage } from './pages/Lesson';
import { PracticeIndex } from './pages/PracticeIndex';
import { PracticeSession } from './pages/PracticeSession';
import { TestsIndex } from './pages/TestsIndex';
import { MidtermReview } from './pages/MidtermReview';
import { TestTake } from './pages/TestTake';
import { TestResult } from './pages/TestResult';
import { GamesIndex } from './pages/GamesIndex';
import { GamePage } from './pages/GamePage';
import { SecretChestPage } from './pages/SecretChest';
import { Profile } from './pages/Profile';
import { Login, Register, Forgot, Setup } from './pages/Auth';
import { ChangePassword } from './pages/ChangePassword';
import { JoinClass, Welcome } from './pages/Onboarding';
import { QuickQuizResult, QuickQuizTake } from './pages/QuickQuiz';
import { AdminQuickQuiz } from './pages/admin/QuickQuizAdmin';
import { AdminLayout } from './pages/admin/AdminLayout';
import { AdminDashboard } from './pages/admin/Dashboard';
import { AdminClasses } from './pages/admin/Classes';
import { AdminStudent } from './pages/admin/Student';
import { AdminStudents } from './pages/admin/Students';
import { AdminAssignments } from './pages/admin/Assignments';
import { AdminLessons, AdminLessonEdit, AdminLessonNew } from './pages/admin/Lessons';
import { AdminQuestions, AdminQuestionEdit } from './pages/admin/Questions';
import { AdminAssessments } from './pages/admin/Assessments';
import { AdminReports } from './pages/admin/Reports';
import { AdminUsers } from './pages/admin/Users';
import { AdminGames } from './pages/admin/Games';
import { NotFound } from './pages/NotFound';
import { TrialPage, TrialQuizPage } from './pages/Trial';

// Bản dùng máy chủ Apps Script: không có khu vực giáo viên trên website (giáo viên dùng ứng dụng TMath trên máy tính).
const WEB_ADMIN = import.meta.env.VITE_TMATH_BACKEND !== 'gas';

// HashRouter: chạy được trên hosting tĩnh (GitHub Pages) mà không cần cấu hình chuyển hướng.
export function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <TutorProvider>
          <HashRouter>
            <Routes>
              <Route element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="gioi-thieu" element={<About />} />
                <Route path="hoc-thu" element={<TrialPage />} />
                <Route path="hoc-thu/kiem-tra" element={<TrialQuizPage />} />
                <Route path="demo" element={<Navigate to="/hoc-thu" replace />} />
                <Route path="tu-hoc" element={<LearnIndex />} />
                <Route path="studio" element={<Studio />} />
                <Route path="gia-su" element={<AITutor />} />
                <Route path="tu-hoc/:lessonId" element={<LessonPage />} />
                <Route path="luyen-tap" element={<PracticeIndex />} />
                <Route path="luyen-tap/lam" element={<PracticeSession />} />
                <Route path="kiem-tra" element={<TestsIndex />} />
                <Route path="on-tap/giua-ki-1" element={<MidtermReview />} />
                <Route path="kiem-tra/ket-qua/:attemptId" element={<RequireAuth><TestResult /></RequireAuth>} />
                <Route path="kiem-tra/:assessmentId" element={<RequireAuth><TestTake /></RequireAuth>} />
                <Route path="kiem-tra-nhanh/ket-qua/:attemptId" element={<RequireAuth><QuickQuizResult /></RequireAuth>} />
                <Route path="kiem-tra-nhanh/:lessonId" element={<RequireAuth><QuickQuizTake /></RequireAuth>} />
                <Route path="tro-choi" element={<GamesIndex />} />
                <Route path="tro-choi/ruong-bi-mat" element={<SecretChestPage />} />
                <Route path="tro-choi/kho-bau" element={<SecretChestPage />} />
                <Route path="tro-choi/:gameId" element={<GamePage />} />
                <Route path="ho-so" element={<RequireAuth><Profile /></RequireAuth>} />
                <Route path="doi-mat-khau" element={<RequireAuth><ChangePassword /></RequireAuth>} />
                <Route path="dang-nhap" element={<Login />} />
                <Route path="dang-ky" element={<Register />} />
                <Route path="quen-mat-khau" element={<Forgot />} />
                {WEB_ADMIN && <Route path="thiet-lap" element={<Setup />} />}
                <Route path="chao-mung" element={<RequireAuth><Welcome /></RequireAuth>} />
                <Route path="tham-gia-lop" element={<JoinClass />} />
                {WEB_ADMIN && <Route path="quan-tri" element={<RequireStaff><AdminLayout /></RequireStaff>}>
                  <Route index element={<AdminDashboard />} />
                  <Route path="lop-hoc" element={<AdminClasses />} />
                  <Route path="hoc-sinh" element={<AdminStudents />} />
                  <Route path="nhiem-vu" element={<AdminAssignments />} />
                  <Route path="ket-qua" element={<AdminStudents results />} />
                  <Route path="hoc-sinh/:userId" element={<AdminStudent />} />
                  <Route path="bai-hoc" element={<AdminLessons />} />
                  <Route path="bai-hoc/moi" element={<AdminLessonNew />} />
                  <Route path="bai-hoc/:lessonId" element={<AdminLessonEdit />} />
                  <Route path="cau-hoi" element={<AdminQuestions />} />
                  <Route path="cau-hoi/:questionId" element={<AdminQuestionEdit />} />
                  <Route path="de-kiem-tra" element={<AdminAssessments />} />
                  <Route path="tro-choi" element={<AdminGames />} />
                  <Route path="bao-cao" element={<AdminReports />} />
                  <Route path="nguoi-dung" element={<AdminUsers />} />
                  <Route path="kiem-tra-nhanh" element={<AdminQuickQuiz />} />
                </Route>}
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </HashRouter>
        </TutorProvider>
      </AuthProvider>
    </ToastProvider>
  );
}
