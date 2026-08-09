import React from 'react';
import StudentSidebar from '../../components/StudentPortal/StudentSidebar';
import StudentHeader from '../../components/StudentPortal/StudentHeader';
import '../../styles/student-portal.css';

const StudentLayout = ({ children }) => {
    return (
        <div className="sp-layout">
            <StudentSidebar />
            <div style={{ flex: 1 }}>
                <StudentHeader />
                <main className="sp-main">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default StudentLayout;
