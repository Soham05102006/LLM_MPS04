import React from 'react';
import { motion } from 'framer-motion';
import { pageVariants } from '../../utils/animations';
import { weeklyAttendanceData } from '../../data/mockData';
import Chart from '../../components/Chart/Chart';
import './Attendance.css';

const Attendance = () => {
    // Weekly line chart data
    const weeklyLineData = {
        labels: weeklyAttendanceData.map(d => new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })),
        datasets: [
            {
                label: 'Attendance %',
                data: weeklyAttendanceData.map(d => Math.round((d.present / d.total) * 100)),
                borderColor: 'rgb(14, 165, 233)',
                backgroundColor: 'rgba(14, 165, 233, 0.1)',
                tension: 0.4,
                fill: true
            }
        ]
    };

    // Daily bar chart data
    const dailyBarData = {
        labels: weeklyAttendanceData.map(d => new Date(d.date).toLocaleDateString('en-US', { weekday: 'short' })),
        datasets: [
            {
                label: 'Present',
                data: weeklyAttendanceData.map(d => d.present),
                backgroundColor: 'rgba(34, 197, 94, 0.8)'
            },
            {
                label: 'Absent',
                data: weeklyAttendanceData.map(d => d.absent),
                backgroundColor: 'rgba(239, 68, 68, 0.8)'
            }
        ]
    };

    return (
        <motion.div
            className="attendance-page"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
        >
            <div className="attendance-stats">
                <motion.div
                    className="stat-card card"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <h3>Average Attendance</h3>
                    <p className="stat-value">90%</p>
                    <p className="stat-label">This Week</p>
                </motion.div>

                <motion.div
                    className="stat-card card"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <h3>Best Day</h3>
                    <p className="stat-value">95%</p>
                    <p className="stat-label">Wednesday</p>
                </motion.div>

                <motion.div
                    className="stat-card card"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                >
                    <h3>Lowest Day</h3>
                    <p className="stat-value">75%</p>
                    <p className="stat-label">Monday</p>
                </motion.div>
            </div>

            <div className="attendance-charts">
                <Chart
                    type="line"
                    data={weeklyLineData}
                    title="Weekly Attendance Percentage Trend"
                />

                <Chart
                    type="bar"
                    data={dailyBarData}
                    title="Daily Attendance Breakdown"
                />
            </div>
        </motion.div>
    );
};

export default Attendance;
