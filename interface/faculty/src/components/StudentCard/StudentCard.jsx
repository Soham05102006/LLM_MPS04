import React from 'react';
import { motion } from 'framer-motion';
import { scaleIn } from '../../utils/animations';
import { calculateAttendance } from '../../utils/helpers';
import './StudentCard.css';

const StudentCard = ({ student, onClick }) => {
    const attendancePercent = calculateAttendance(student.attendance.present, student.attendance.total);

    return (
        <motion.div
            className="student-card card"
            variants={scaleIn}
            whileHover={{ scale: 1.03, rotateY: 5 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onClick && onClick(student.id)}
        >
            <div className="student-card-header">
                <motion.img
                    src={student.profilePic}
                    alt={student.name}
                    className="student-card-avatar"
                    whileHover={{ scale: 1.1 }}
                />
                <div className="student-card-info">
                    <h4 className="student-card-name">{student.name}</h4>
                    <p className="student-card-roll">{student.rollNumber}</p>
                </div>
            </div>

            <div className="student-card-stats">
                <div className="stat-item">
                    <span className="stat-icon">📊</span>
                    <div className="stat-content">
                        <p className="stat-label">Attendance</p>
                        <p className="stat-value">{attendancePercent}%</p>
                    </div>
                </div>

                <div className="stat-item">
                    <span className="stat-icon">🎯</span>
                    <div className="stat-content">
                        <p className="stat-label">Performance</p>
                        <p className="stat-value">{student.performance}%</p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default StudentCard;
