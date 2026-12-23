
import { Routes, Route, Navigate } from "react-router-dom";

import LoginPage from "../features/auth/pages/LoginPage";
import RegisterPage from "../features/auth/pages/RegisterPage";

import AdminLayout from "../features/admin/layout/AdminLayout";
import AdminDashboard from "../features/admin/dashboard/AdminDashboard";

import StudentLayout from "../features/student/layout/StudentLayout";


import AvailableExams from "../features/student/exams/AvailableExams";

import MyResults from "../features/student/results/MyResults";

import ReviewAnswers from "../features/student/review/ReviewAnswers";

import SubjectsPage from "../features/admin/subjects/SubjectsPage";
import ExamsPage from "../features/admin/exams/ExamsPage";
import QuestionsPage from "../features/admin/questions/QuestionsPage";
import OptionsPage from "../features/admin/questions/OptionsPage";
import StudentsPage from "../features/admin/students/StudentsPage";

function AppRouter() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />

            {/* Authentication Routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Admin Routes */}
            <Route path="/admin" element={<AdminLayout />}>
                <Route
                    index
                    element={<Navigate to="dashboard" replace />}
                />

                <Route
                    path="dashboard"
                    element={<AdminDashboard />}
                />

                <Route path="students" element={<StudentsPage />} />
                <Route path="subjects" element={<SubjectsPage />} />
                <Route path="exams" element={<ExamsPage />} />
               <Route path="questions" element={<QuestionsPage />} />
               <Route path="options" element={<OptionsPage />} />
                <Route path="results" element={<div>Exam Results</div>} />
            </Route>

            {/* Student Routes */}
            <Route path="/student" element={<StudentLayout />}>
    <Route
        index
        element={<Navigate to="dashboard" replace />}
    />


    <Route
        path="exams"
        element={<AvailableExams />}
    />

   <Route 
        path="results" 
        element={<MyResults />} />

    <Route 
        path="review" 
        element={<ReviewAnswers />} />
</Route>

            {/* Unknown Routes */}
            <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
    );
}

export default AppRouter;
