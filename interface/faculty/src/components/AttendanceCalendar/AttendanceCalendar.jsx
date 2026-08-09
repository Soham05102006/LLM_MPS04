import React from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, staggerItem } from '../../utils/animations';
import { formatShortDate } from '../../utils/helpers';
import './AttendanceCalendar.css';

const AttendanceCalendar = ({ attendanceData }) => {
    const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    // Get current month data
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();

    // Get first day of month and total days
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

    // Create calendar grid
    const calendarDays = [];

    // Add empty cells for days before month starts
    for (let i = 0; i < firstDay; i++) {
        calendarDays.push(null);
    }

    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
        const dateStr = new Date(currentYear, currentMonth, day).toISOString();
        const attendance = attendanceData.find(a =>
            new Date(a.date).getDate() === day &&
            new Date(a.date).getMonth() === currentMonth
        );

        calendarDays.push({
            day,
            status: attendance?.status || 'future',
            date: dateStr
        });
    }

    const getStatusColor = (status) => {
        switch (status) {
            case 'present':
                return 'var(--success-500)';
            case 'absent':
                return 'var(--danger-500)';
            default:
                return 'transparent';
        }
    };

    return (
        <div className="attendance-calendar card">
            <h3 className="calendar-title">
                {today.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </h3>

            <div className="calendar-grid">
                {/* Day headers */}
                {daysOfWeek.map(day => (
                    <div key={day} className="calendar-header">
                        {day}
                    </div>
                ))}

                {/* Calendar days */}
                <motion.div
                    className="calendar-days"
                    variants={staggerContainer}
                    initial="initial"
                    animate="animate"
                >
                    {calendarDays.map((dayData, index) => (
                        <motion.div
                            key={index}
                            className={`calendar-day ${dayData ? dayData.status : 'empty'}`}
                            variants={staggerItem}
                            whileHover={dayData ? { scale: 1.1 } : {}}
                            style={{
                                backgroundColor: dayData ? getStatusColor(dayData.status) : 'transparent'
                            }}
                        >
                            {dayData && (
                                <>
                                    <span className="day-number">{dayData.day}</span>
                                    {dayData.status !== 'future' && (
                                        <span className="day-indicator">
                                            {dayData.status === 'present' ? '✓' : '✗'}
                                        </span>
                                    )}
                                </>
                            )}
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            <div className="calendar-legend">
                <div className="legend-item">
                    <span className="legend-color" style={{ backgroundColor: 'var(--success-500)' }} />
                    <span>Present</span>
                </div>
                <div className="legend-item">
                    <span className="legend-color" style={{ backgroundColor: 'var(--danger-500)' }} />
                    <span>Absent</span>
                </div>
            </div>
        </div>
    );
};

export default AttendanceCalendar;
