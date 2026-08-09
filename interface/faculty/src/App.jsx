import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AuthProvider, useAuth } from './context/AuthContext';

// Pages
import Login from './pages/Login/Login';
import Home from './pages/Home/Home';
import Dashboard from './pages/Dashboard/Dashboard';
import Attendance from './pages/Attendance/Attendance';
import Students from './pages/Students/Students';
import StudentProfile from './pages/StudentProfile/StudentProfile';
import QuizPanel from './pages/QuizPanel/QuizPanel';
import Reports from './pages/Reports/Reports';
import Complaints from './pages/Complaints/Complaints';

// Components
import Sidebar from './components/Sidebar/Sidebar';
import Header from './components/Header/Header';

// Protected Route Component
// LOGIN DISABLED - bypassing auth until re-enabled
const ProtectedRoute = ({ children }) => {
    return children;
};

// Layout Component
const Layout = ({ children }) => {
    return (
        <div style={{ display: 'flex', minHeight: '100vh' }}>
            <Sidebar />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                <Header />
                <main style={{ flex: 1, padding: 'var(--spacing-xl)', overflowY: 'auto' }}>
                    {children}
                </main>
            </div>
        </div>
    );
};

// App Routes Component
const AppRoutes = () => {
    const { isAuthenticated } = useAuth();

    return (
        <Routes>
            {/* LOGIN DISABLED */}
            <Route path="/login" element={<Navigate to="/home" replace />} />
            <Route
                path="/home"
                element={
                    <ProtectedRoute>
                        <Layout>
                            <Home />
                        </Layout>
                    </ProtectedRoute>
                }
            />
            <Route
                path="/dashboard"
                element={
                    <ProtectedRoute>
                        <Layout>
                            <Dashboard />
                        </Layout>
                    </ProtectedRoute>
                }
            />
            <Route
                path="/attendance"
                element={
                    <ProtectedRoute>
                        <Layout>
                            <Attendance />
                        </Layout>
                    </ProtectedRoute>
                }
            />
            <Route
                path="/students"
                element={
                    <ProtectedRoute>
                        <Layout>
                            <Students />
                        </Layout>
                    </ProtectedRoute>
                }
            />
            <Route
                path="/students/:id"
                element={
                    <ProtectedRoute>
                        <Layout>
                            <StudentProfile />
                        </Layout>
                    </ProtectedRoute>
                }
            />
            <Route
                path="/quiz"
                element={
                    <ProtectedRoute>
                        <Layout>
                            <QuizPanel />
                        </Layout>
                    </ProtectedRoute>
                }
            />
            <Route
                path="/reports"
                element={
                    <ProtectedRoute>
                        <Layout>
                            <Reports />
                        </Layout>
                    </ProtectedRoute>
                }
            />
            <Route
                path="/complaints"
                element={
                    <ProtectedRoute>
                        <Layout>
                            <Complaints />
                        </Layout>
                    </ProtectedRoute>
                }
            />
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
    );
};

// Main App Component
function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <AppRoutes />
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
