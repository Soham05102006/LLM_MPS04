import React from 'react';
import { motion } from 'framer-motion';
import { pageVariants } from '../../utils/animations';
import { studentsData, weeklyAttendanceData } from '../../data/mockData';
import { calculateAttendance, getStudentsAtRisk } from '../../utils/helpers';
import Chart from '../../components/Chart/Chart';
import './Reports.css';

const Reports = () => {
    const atRiskStudents = getStudentsAtRisk(studentsData);
    const avgAttendance = Math.round(
        studentsData.reduce((sum, s) => sum + calculateAttendance(s.attendance.present, s.attendance.total), 0) / studentsData.length
    );
    const avgPerformance = Math.round(
        studentsData.reduce((sum, s) => sum + s.performance, 0) / studentsData.length
    );

    // Performance distribution
    const performanceDistribution = {
        labels: ['90-100%', '80-89%', '70-79%', '60-69%', 'Below 60%'],
        datasets: [
            {
                label: 'Number of Students',
                data: [
                    studentsData.filter(s => s.performance >= 90).length,
                    studentsData.filter(s => s.performance >= 80 && s.performance < 90).length,
                    studentsData.filter(s => s.performance >= 70 && s.performance < 80).length,
                    studentsData.filter(s => s.performance >= 60 && s.performance < 70).length,
                    studentsData.filter(s => s.performance < 60).length
                ],
                backgroundColor: [
                    'rgba(34, 197, 94, 0.8)',
                    'rgba(59, 130, 246, 0.8)',
                    'rgba(251, 191, 36, 0.8)',
                    'rgba(249, 115, 22, 0.8)',
                    'rgba(239, 68, 68, 0.8)'
                ]
            }
        ]
    };

    return (
        <motion.div
            className="reports-page"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
        >
            <div className="reports-header">
                <h2>Class Analytics & Reports</h2>
                <button className="btn btn-primary">
                    📥 Export Report
                </button>
            </div>

            <div className="reports-overview">
                <div className="report-card card">
                    <h4>Average Attendance</h4>
                    <p className="report-value">{avgAttendance}%</p>
                    <p className="report-label">Class Average</p>
                </div>

                <div className="report-card card">
                    <h4>Average Performance</h4>
                    <p className="report-value">{avgPerformance}%</p>
                    <p className="report-label">Class Average</p>
                </div>

                <div className="report-card card">
                    <h4>At-Risk Students</h4>
                    <p className="report-value" style={{ color: 'var(--danger-500)' }}>
                        {atRiskStudents.length}
                    </p>
                    <p className="report-label">Need Attention</p>
                </div>

                <div className="report-card card">
                    <h4>Total Students</h4>
                    <p className="report-value">{studentsData.length}</p>
                    <p className="report-label">Enrolled</p>
                </div>
            </div>

            <div className="reports-charts">
                <Chart
                    type="bar"
                    data={performanceDistribution}
                    title="Performance Distribution"
                />
            </div>

            <div className="at-risk-section card">
                <h3>Students Requiring Attention</h3>
                <div className="at-risk-list">
                    {atRiskStudents.map(student => {
                        const attendancePercent = calculateAttendance(student.attendance.present, student.attendance.total);
                        return (
                            <div key={student.id} className="at-risk-item">
                                <img src={student.profilePic} alt={student.name} className="risk-avatar" />
                                <div className="risk-info">
                                    <p className="risk-name">{student.name}</p>
                                    <p className="risk-details">
                                        Attendance: {attendancePercent}% • Performance: {student.performance}%
                                    </p>
                                </div>
                                <span className="risk-badge">At Risk</span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </motion.div>
    );
};

export default Reports;
