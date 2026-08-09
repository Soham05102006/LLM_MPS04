import React from 'react';
import { Outlet } from 'react-router-dom';
import StudentSidebar from '../components/StudentSidebar';
import StudentHeader from '../components/StudentHeader';

const StudentLayout = () => (
    <div className="sp-layout">
        <StudentSidebar />
        <div style={{ flex: 1 }}>
            <StudentHeader />
            <main className="sp-main">
                <Outlet />
            </main>
        </div>
    </div>
);

export default StudentLayout;
