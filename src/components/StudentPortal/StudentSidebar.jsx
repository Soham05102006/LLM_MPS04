import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import data from '../../data/studentPortalData.json';

const navItems = [
    { path: '/student/dashboard', icon: '🏠', label: 'Dashboard' },
    { path: '/student/profile', icon: '👤', label: 'My Profile' },
    { path: '/student/attendance', icon: '📅', label: 'Attendance' },
    { path: '/student/exams', icon: '📝', label: 'Exams & Results' },
    { path: '/student/courses', icon: '📚', label: 'Courses' },
    { path: '/student/fees', icon: '💳', label: 'Fees' },
    { path: '/student/notices', icon: '🔔', label: 'Notices' },
];

const StudentSidebar = () => {
    const { logout } = useAuth();
    const navigate = useNavigate();
    const student = data.student;

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <aside className="sp-sidebar">
            <div className="sp-sidebar-logo">
                <div className="sp-sidebar-logo-icon">🎓</div>
                <div className="sp-sidebar-logo-text">
                    <h2>College ERP</h2>
                    <span>Student Portal</span>
                </div>
            </div>

            <nav className="sp-sidebar-nav">
                <div className="sp-nav-section-label">Main Menu</div>
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `sp-nav-item ${isActive ? 'active' : ''}`}
                    >
                        <span className="sp-nav-icon">{item.icon}</span>
                        <span>{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="sp-sidebar-footer">
                <div className="sp-sidebar-user">
                    <img
                        src={student.profilePic}
                        alt={student.name}
                        onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${student.name}&background=2563eb&color=fff`; }}
                    />
                    <div className="sp-sidebar-user-info">
                        <p>{student.name.split(' ')[0]}</p>
                        <span>{student.prn}</span>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default StudentSidebar;
