import React from 'react';
import { NavLink } from 'react-router-dom';
import data from '../data/studentData.json';

const navItems = [
    { path: '/dashboard', icon: '🏠', label: 'Dashboard' },
    { path: '/profile', icon: '👤', label: 'My Profile' },
    { path: '/attendance', icon: '📅', label: 'Attendance' },
    { path: '/exams', icon: '📝', label: 'Exams & Results' },
    { path: '/assignments', icon: '📋', label: 'Assignments' },
    { path: '/quiz', icon: '🧠', label: 'Quizzes' },
    { path: '/courses', icon: '📚', label: 'Courses' },
    { path: '/fees', icon: '💳', label: 'Fees' },
    { path: '/notices', icon: '🔔', label: 'Notices' },
];

const StudentSidebar = () => {
    const { student } = data;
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
                <div className="sp-nav-label">Main Menu</div>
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
                <img
                    src={student.profilePic}
                    alt={student.name}
                    onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(student.name)}&background=2563eb&color=fff`; }}
                />
                <div className="sp-sidebar-footer-info">
                    <p>{student.name.split(' ')[0]}</p>
                    <span>{student.prn}</span>
                </div>
            </div>
        </aside>
    );
};

export default StudentSidebar;
