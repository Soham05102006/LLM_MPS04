import React from 'react';
import { useLocation } from 'react-router-dom';
import data from '../data/studentData.json';

const titles = {
    '/dashboard': { title: 'Dashboard', sub: "Welcome back! Here's your academic overview." },
    '/profile': { title: 'My Profile', sub: 'Your personal and academic information.' },
    '/attendance': { title: 'Attendance', sub: 'Track your subject-wise attendance.' },
    '/exams': { title: 'Exams & Results', sub: 'Internal marks and semester results.' },
    '/courses': { title: 'Courses', sub: 'Registered subjects and timetable.' },
    '/fees': { title: 'Fees', sub: 'Fee breakdown and payment history.' },
    '/notices': { title: 'Notices', sub: 'College announcements and updates.' },
};

const StudentHeader = () => {
    const { pathname } = useLocation();
    const { student } = data;
    const info = titles[pathname] || { title: 'Student Portal', sub: '' };

    return (
        <header className="sp-header">
            <div className="sp-header-left">
                <h1>{info.title}</h1>
                <p>{info.sub}</p>
            </div>
            <div className="sp-header-right">
                <button className="sp-header-btn" title="Notifications">
                    🔔
                    <span className="sp-notif-dot">3</span>
                </button>
                <div className="sp-header-profile">
                    <img
                        src={student.profilePic}
                        alt={student.name}
                        onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(student.name)}&background=2563eb&color=fff`; }}
                    />
                    <div className="sp-header-profile-info">
                        <p>{student.name}</p>
                        <span>{student.branch}</span>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default StudentHeader;
