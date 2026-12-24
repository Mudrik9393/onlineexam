
import { Routes, Route, Navigate } from "react-router-dom";

import LoginPage from "../features/auth/pages/LoginPage";
import RegisterPage from "../features/auth/pages/RegisterPage";

import ProtectedRoute from "./ProtectedRoute";

import AdminLayout from "../features/admin/layout/AdminLayout";
import AdminDashboard from "../features/admin/dashboard/AdminDashboard";
import StudentsPage from "../features/admin/students/StudentsPage";
import SubjectsPage from "../features/admin/subjects/SubjectsPage";
import ExamsPage from "../features/admin/exams/ExamsPage";
import QuestionsPage from "../features/admin/questions/QuestionsPage";
import OptionsPage from "../features/admin/questions/OptionsPage";

import StudentLayout from "../features/student/layout/StudentLayout";
import StudentDashboard from "../features/student/dashboard/StudentDashboard";
import AvailableExams from "../features/student/exams/AvailableExams";
import MyResults from "../features/student/results/MyResults";
import ReviewAnswers from "../features/student/review/ReviewAnswers";
import StudentExamPage from "../features/student/exams/StudentExamPage";
import ResultsPage from "../features/admin/results/ResultsPage";
import ChangePasswordPage from "../features/auth/pages/ChangePasswordPage";

function AppRouter() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />

            {/* Authentication Routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Protected Admin Routes */}
            <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
                <Route path="/admin" element={<AdminLayout />}>
                    <Route
                        index
                        element={<Navigate to="dashboard" replace />}
                    />

                    <Route path="dashboard" element={<AdminDashboard />} />
                    <Route path="students" element={<StudentsPage />} />
                    <Route path="subjects" element={<SubjectsPage />} />
                    <Route path="exams" element={<ExamsPage />} />
                    <Route path="questions" element={<QuestionsPage />} />
                    <Route path="options" element={<OptionsPage />} />
                    <Route path="results" element={<ResultsPage />} />
                    <Route path="change-password" element={<ChangePasswordPage />} />
                    <Route path="results" element={<div>Exam Results</div>} />
                </Route>
            </Route>

            {/* Protected Student Routes */}
            <Route element={<ProtectedRoute allowedRoles={["STUDENT"]} />}>
                <Route path="/student" element={<StudentLayout />}>
                    <Route
                        index
                        element={<Navigate to="dashboard" replace />}
                    />

                    <Route path="dashboard" element={<StudentDashboard />} />
                    <Route path="exams" element={<AvailableExams />} />
                    <Route path="results" element={<MyResults />} />
                    <Route path="review" element={<ReviewAnswers />} />
                    <Route path="change-password" element={<ChangePasswordPage />} />

                    <Route
                        path="exam/:attemptId/:examId"
                        element={<StudentExamPage />}
                    />
                </Route>
            </Route>

            {/* Unknown Routes */}
            <Route
                path="*"
                element={<Navigate to="/login" replace />}
            />
        </Routes>
    );
}

export default AppRouter;
