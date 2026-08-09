import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import StudentLayout from './pages/StudentLayout';
import StudentDashboard from './pages/StudentDashboard';
import StudentProfilePage from './pages/StudentProfilePage';
import StudentAttendance from './pages/StudentAttendance';
import StudentExams from './pages/StudentExams';
import StudentCourses from './pages/StudentCourses';
import StudentFees from './pages/StudentFees';
import StudentNotices from './pages/StudentNotices';
import StudentAssignments from './pages/StudentAssignments';
import StudentQuiz from './pages/StudentQuiz';
import './styles/student-portal.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StudentLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<StudentDashboard />} />
          <Route path="profile" element={<StudentProfilePage />} />
          <Route path="attendance" element={<StudentAttendance />} />
          <Route path="exams" element={<StudentExams />} />
          <Route path="assignments" element={<StudentAssignments />} />
          <Route path="quiz" element={<StudentQuiz />} />
          <Route path="courses" element={<StudentCourses />} />
          <Route path="fees" element={<StudentFees />} />
          <Route path="notices" element={<StudentNotices />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
