import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import data from '../../data/studentPortalData.json';

const pageTitles = {
    '/student/dashboard': { title: 'Dashboard', subtitle: 'Welcome back! Here\'s your academic overview.' },
    '/student/profile': { title: 'My Profile', subtitle: 'Your personal and academic information.' },
    '/student/attendance': { title: 'Attendance', subtitle: 'Track your subject-wise attendance.' },
    '/student/exams': { title: 'Exams & Results', subtitle: 'Internal marks and semester results.' },
    '/student/courses': { title: 'Courses', subtitle: 'Registered subjects and timetable.' },
    '/student/fees': { title: 'Fees', subtitle: 'Fee breakdown and payment history.' },
    '/student/notices': { title: 'Notices', subtitle: 'College announcements and updates.' },
};

const StudentHeader = () => {
    const { logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const student = data.student;

    const pageInfo = pageTitles[location.pathname] || { title: 'Student Portal', subtitle: '' };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <header className="sp-header">
            <div className="sp-header-left">
                <h1>{pageInfo.title}</h1>
                <p>{pageInfo.subtitle}</p>
            </div>

            <div className="sp-header-right">
                <button className="sp-header-btn" title="Notifications">
                    🔔
                    <span className="sp-notif-badge">3</span>
                </button>

                <div className="sp-header-profile">
                    <img
                        src={student.profilePic}
                        alt={student.name}
                        onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${student.name}&background=2563eb&color=fff`; }}
                    />
                    <div className="sp-header-profile-info">
                        <p>{student.name}</p>
                        <span>{student.branch} · {student.year}</span>
                    </div>
                </div>

                <button className="sp-logout-btn" onClick={handleLogout}>
                    🚪 Logout
                </button>
            </div>
        </header>
    );
};

export default StudentHeader;
