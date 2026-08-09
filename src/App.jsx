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

// Portal redirect URLs (must match Vite dev server ports)
const PORTAL_URLS = {
    student: 'http://localhost:5174',
    faculty: 'http://localhost:5175',
};

// Redirect to external portal on mount
const PortalRedirect = ({ role }) => {
    React.useEffect(() => {
        window.location.href = PORTAL_URLS[role];
    }, [role]);
    return (
        <div style={{
            display: 'flex', flexDirection: 'column',
            justifyContent: 'center', alignItems: 'center',
            height: '100vh', background: '#070b14', color: '#a5b4fc',
            fontFamily: 'Inter, sans-serif', gap: '14px'
        }}>
            <span style={{ fontSize: 48 }}>{role === 'student' ? '🎓' : '👨‍🏫'}</span>
            <p style={{ fontSize: 18, fontWeight: 600 }}>
                Redirecting to {role.charAt(0).toUpperCase() + role.slice(1)} Portal…
            </p>
        </div>
    );
};

// Protected Route Component
const ProtectedRoute = ({ children }) => {
    const { isAuthenticated, loading } = useAuth();

    if (loading) {
        return (
            <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '100vh',
                color: 'var(--dark-text)'
            }}>
                Loading...
            </div>
        );
    }

    return isAuthenticated ? children : <Navigate to="/login" replace />;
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
            {/* ── Auth ── */}
            <Route path="/login" element={<Login />} />

            {/* ── Role-based portal redirects ── */}
            <Route path="/student" element={<PortalRedirect role="student" />} />
            <Route path="/faculty" element={<PortalRedirect role="faculty" />} />

            {/* ── Faculty (internal) routes ── */}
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

            {/* ── Defaults ── */}
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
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
