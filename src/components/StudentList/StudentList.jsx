import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { staggerContainer, staggerItem } from '../../utils/animations';
import { calculateAttendance, calculateRiskLevel, getRiskColor } from '../../utils/helpers';
import './StudentList.css';

const StudentList = ({ students, showSearch = true }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [sortBy, setSortBy] = useState('name');
    const [sortOrder, setSortOrder] = useState('asc');
    const navigate = useNavigate();

    const filteredAndSortedStudents = useMemo(() => {
        let filtered = students.filter(student =>
            student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            student.rollNumber.toLowerCase().includes(searchTerm.toLowerCase())
        );

        filtered.sort((a, b) => {
            let aValue, bValue;

            switch (sortBy) {
                case 'name':
                    aValue = a.name;
                    bValue = b.name;
                    break;
                case 'attendance':
                    aValue = calculateAttendance(a.attendance.present, a.attendance.total);
                    bValue = calculateAttendance(b.attendance.present, b.attendance.total);
                    break;
                case 'performance':
                    aValue = a.performance;
                    bValue = b.performance;
                    break;
                default:
                    aValue = a.name;
                    bValue = b.name;
            }

            if (sortOrder === 'asc') {
                return aValue > bValue ? 1 : -1;
            } else {
                return aValue < bValue ? 1 : -1;
            }
        });

        return filtered;
    }, [students, searchTerm, sortBy, sortOrder]);

    const handleSort = (field) => {
        if (sortBy === field) {
            setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
        } else {
            setSortBy(field);
            setSortOrder('asc');
        }
    };

    const handleRowClick = (studentId) => {
        navigate(`/students/${studentId}`);
    };

    return (
        <div className="student-list-container">
            {showSearch && (
                <motion.div
                    className="search-bar"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <span className="search-icon">🔍</span>
                    <input
                        type="text"
                        className="input search-input"
                        placeholder="Search by name or roll number..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </motion.div>
            )}

            <motion.div
                className="table-container card"
                variants={staggerContainer}
                initial="initial"
                animate="animate"
            >
                <table className="student-table">
                    <thead>
                        <tr>
                            <th>Profile</th>
                            <th onClick={() => handleSort('name')} className="sortable">
                                Name {sortBy === 'name' && (sortOrder === 'asc' ? '↑' : '↓')}
                            </th>
                            <th>Roll Number</th>
                            <th onClick={() => handleSort('attendance')} className="sortable">
                                Attendance {sortBy === 'attendance' && (sortOrder === 'asc' ? '↑' : '↓')}
                            </th>
                            <th onClick={() => handleSort('performance')} className="sortable">
                                Performance {sortBy === 'performance' && (sortOrder === 'asc' ? '↑' : '↓')}
                            </th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredAndSortedStudents.map((student, index) => {
                            const attendancePercent = calculateAttendance(student.attendance.present, student.attendance.total);
                            const riskLevel = calculateRiskLevel(attendancePercent, student.performance);
                            const riskColor = getRiskColor(riskLevel);

                            return (
                                <motion.tr
                                    key={student.id}
                                    variants={staggerItem}
                                    className="student-row"
                                    onClick={() => handleRowClick(student.id)}
                                    whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
                                >
                                    <td>
                                        <img src={student.profilePic} alt={student.name} className="student-avatar" />
                                    </td>
                                    <td className="student-name">{student.name}</td>
                                    <td>{student.rollNumber}</td>
                                    <td>
                                        <div className="progress-bar-container">
                                            <div className="progress-bar" style={{ width: `${attendancePercent}%`, backgroundColor: riskColor }} />
                                            <span className="progress-text">{attendancePercent}%</span>
                                        </div>
                                    </td>
                                    <td>{student.performance}%</td>
                                    <td>
                                        <span className="status-badge" style={{ backgroundColor: `${riskColor}30`, color: riskColor }}>
                                            {riskLevel}
                                        </span>
                                    </td>
                                </motion.tr>
                            );
                        })}
                    </tbody>
                </table>

                {filteredAndSortedStudents.length === 0 && (
                    <div className="no-results">
                        <p>No students found</p>
                    </div>
                )}
            </motion.div>
        </div>
    );
};

export default StudentList;
