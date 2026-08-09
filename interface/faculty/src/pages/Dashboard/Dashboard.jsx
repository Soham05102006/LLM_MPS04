import React from 'react';
import { motion } from 'framer-motion';
import { pageVariants, staggerContainer } from '../../utils/animations';
import { dashboardStats, weeklyAttendanceData } from '../../data/mockData';
import OverviewCard from '../../components/OverviewCard/OverviewCard';
import Chart from '../../components/Chart/Chart';
import './Dashboard.css';

const Dashboard = () => {
    // Prepare chart data for weekly attendance
    const chartData = {
        labels: weeklyAttendanceData.map(d => new Date(d.date).toLocaleDateString('en-US', { weekday: 'short' })),
        datasets: [
            {
                label: 'Present',
                data: weeklyAttendanceData.map(d => d.present),
                borderColor: 'rgb(34, 197, 94)',
                backgroundColor: 'rgba(34, 197, 94, 0.1)',
                tension: 0.4,
                fill: true
            },
            {
                label: 'Absent',
                data: weeklyAttendanceData.map(d => d.absent),
                borderColor: 'rgb(239, 68, 68)',
                backgroundColor: 'rgba(239, 68, 68, 0.1)',
                tension: 0.4,
                fill: true
            }
        ]
    };

    return (
        <motion.div
            className="dashboard-page"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
        >
            <motion.div
                className="overview-cards"
                variants={staggerContainer}
                initial="initial"
                animate="animate"
            >
                <OverviewCard
                    icon="👥"
                    title="Total Students"
                    value={dashboardStats.totalStudents}
                    color="var(--primary-500)"
                    delay={0}
                />
                <OverviewCard
                    icon="✅"
                    title="Present Today"
                    value={dashboardStats.presentToday}
                    trend={5}
                    color="var(--success-500)"
                    delay={0.1}
                />
                <OverviewCard
                    icon="❌"
                    title="Absent Today"
                    value={dashboardStats.absentToday}
                    trend={-2}
                    color="var(--danger-500)"
                    delay={0.2}
                />
                <OverviewCard
                    icon="🎯"
                    title="Active in Quiz"
                    value={dashboardStats.activeInQuiz}
                    color="var(--secondary-500)"
                    delay={0.3}
                />
                <OverviewCard
                    icon="⚠️"
                    title="Students At Risk"
                    value={dashboardStats.atRisk}
                    color="var(--warning-500)"
                    delay={0.4}
                />
            </motion.div>

            <div className="dashboard-charts">
                <Chart
                    type="line"
                    data={chartData}
                    title="Weekly Attendance Trend"
                />
            </div>

            <motion.div
                className="recent-activity card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
            >
                <h3>Recent Activity</h3>
                <div className="activity-list">
                    <div className="activity-item">
                        <span className="activity-icon">📝</span>
                        <div className="activity-content">
                            <p className="activity-title">Mathematics Quiz completed</p>
                            <p className="activity-time">2 hours ago</p>
                        </div>
                    </div>
                    <div className="activity-item">
                        <span className="activity-icon">✅</span>
                        <div className="activity-content">
                            <p className="activity-title">Attendance marked for today</p>
                            <p className="activity-time">5 hours ago</p>
                        </div>
                    </div>
                    <div className="activity-item">
                        <span className="activity-icon">⚠️</span>
                        <div className="activity-content">
                            <p className="activity-title">4 students flagged as at-risk</p>
                            <p className="activity-time">1 day ago</p>
                        </div>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default Dashboard;
