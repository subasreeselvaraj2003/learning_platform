// src/App.jsx
import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

import PublicLayout from "./layouts/PublicLayout";
import StudentLayout from "./layouts/StudentLayout";
import InstructorLayout from "./layouts/InstructorLayout";
import AdminLayout from "./layouts/AdminLayout";

import RoleRoute from "./routes/RoleRoute";

// auth pages
import StudentRegister from "./pages/auth/StudentRegister";
import LoginPage from "./pages/auth/LoginPage";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ResetPassword from "./pages/auth/ResetPassword";

// student pages
import CourseCatalog from "./pages/student/CourseCatalog";
import CourseDetail from "./pages/student/CourseDetail";
import LessonPlayer from "./pages/student/LessonPlayer";
import QuizPage from "./pages/student/QuizPage";
import CertificatePage from "./pages/student/CertificatePage";
import CertificatesList from "./pages/student/CertificatesList";
import DiscussionPage from "./pages/student/DiscussionPage";
import NotificationPage from "./pages/common/NotificationPage";
import StudentDashboard from "./pages/student/StudentDashboard";

// instructor pages
import InstructorDashboard from "./pages/instructor/InstructorDashboard";
import CourseCreate from "./pages/instructor/CourseCreate";
import ModuleManage from "./pages/instructor/ModuleManage";
import LessonManage from "./pages/instructor/LessonManage";
import QuizManage from "./pages/instructor/QuizManage";

// admin pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminCourses from "./pages/admin/AdminCourses";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminCourseProgress from "./pages/admin/AdminCourseProgress";
import AdminModuleManage from "./pages/admin/AdminModuleManage";
import AdminLessonManage from "./pages/admin/AdminLessonManage";
import AdminQuizManage from "./pages/admin/AdminQuizManage";

function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* PUBLIC */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<CourseCatalog />} />
          {/* single register + login */}
          <Route path="/register" element={<StudentRegister />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          {/* public course detail */}
          <Route path="/courses/:courseId" element={<CourseDetail />} />
        </Route>

        {/* STUDENT */}
        <Route
          path="/student"
          element={
            <RoleRoute allowedRoles={["STUDENT"]}>
              <StudentLayout />
            </RoleRoute>
          }
        >
          <Route index element={<StudentDashboard />} />
          <Route path="courses/:courseId" element={<CourseDetail />} />
          <Route
            path="courses/:courseId/lessons/:lessonId"
            element={<LessonPlayer />}
          />
          <Route path="courses/:courseId/quiz" element={<QuizPage />} />
          <Route
            path="courses/:courseId/certificate"
            element={<CertificatePage />}
          />
          <Route
            path="courses/:courseId/discussion"
            element={<DiscussionPage />}
          />
          <Route path="notifications" element={<NotificationPage />} />
          <Route path="certificates" element={<CertificatesList />} />
        </Route>

        {/* INSTRUCTOR */}
        <Route
          path="/instructor"
          element={
            <RoleRoute allowedRoles={["INSTRUCTOR", "ADMIN"]}>
              <InstructorLayout />
            </RoleRoute>
          }
        >
          <Route index element={<InstructorDashboard />} />
          <Route path="courses/new" element={<CourseCreate />} />
          <Route path="courses/:courseId/modules" element={<ModuleManage />} />
          <Route path="courses/:courseId/lessons" element={<LessonManage />} />
          <Route path="courses/:courseId/quizzes" element={<QuizManage />} />
          <Route path="courses/:courseId/discussion" element={<DiscussionPage />} />
          <Route path="notifications" element={<NotificationPage />} />
        </Route>

        {/* ADMIN */}
        <Route
          path="/admin"
          element={
            <RoleRoute allowedRoles={["ADMIN"]}>
              <AdminLayout />
            </RoleRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="courses" element={<AdminCourses />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="modules" element={<AdminModuleManage />} />
          <Route path="lessons" element={<AdminLessonManage />} />
          <Route path="quizzes" element={<AdminQuizManage />} />
          <Route
            path="courses/:courseId/progress"
            element={<AdminCourseProgress />}
          />
          <Route path="courses/:courseId/discussion" element={<DiscussionPage />} />
          <Route path="notifications" element={<NotificationPage />} />
        </Route>

        {/* FALLBACK */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;
