import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { pageVariants, staggerContainer, staggerItem } from '../../utils/animations';
import enhancedStudentsData from '../../data/enhancedStudentsData.json';
import { studentsData } from '../../data/mockData';
import { calculateAttendance } from '../../utils/helpers';
import Chart from '../../components/Chart/Chart';
import HealthIndicator from '../../components/HealthIndicator/HealthIndicator';
import './StudentProfile.css';

const StudentProfile = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    // Try to find student in enhanced data first, then fall back to mockData
    // Handle both string IDs (from enhancedData) and numeric IDs (from mockData)
    let student = enhancedStudentsData.students.find(s => s.id === id || s.id === `S${String(id).padStart(3, '0')}`);

    if (!student) {
        // Fall back to mockData - mockData uses numeric IDs
        const mockStudent = studentsData.find(s => s.id === parseInt(id) || s.id === id);
        if (mockStudent) {
            // Create enhanced data structure with defaults
            student = {
                ...mockStudent,
                quizHistory: mockStudent.quizScores.map((score, index) => ({
                    id: `Q00${index + 1}`,
                    title: `Quiz ${index + 1}`,
                    date: new Date(Date.now() - (5 - index) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                    score: score,
                    totalMarks: 100,
                    status: 'attended'
                })),
                missedQuizzes: [],
                fees: {
                    totalFees: 50000,
                    paidAmount: 50000,
                    pendingAmount: 0,
                    lastPaymentDate: new Date().toISOString().split('T')[0],
                    status: 'paid'
                },
                overallProgress: {
                    academicScore: mockStudent.performance,
                    attendanceScore: calculateAttendance(mockStudent.attendance.present, mockStudent.attendance.total),
                    participationScore: mockStudent.participation,
                    behaviorScore: 90,
                    overallGrade: mockStudent.performance >= 90 ? 'A+' : mockStudent.performance >= 80 ? 'A' : mockStudent.performance >= 70 ? 'B' : 'C'
                }
            };
        }
    }

    const [activeTab, setActiveTab] = useState('overview');

    if (!student) {
        return (
            <div className="not-found">
                <h2>Student not found</h2>
                <button className="btn btn-primary" onClick={() => navigate('/students')}>
                    Back to Students
                </button>
            </div>
        );
    }

    const attendancePercent = calculateAttendance(student.attendance.present, student.attendance.total);
    const avgQuizScore = Math.round(student.quizScores.reduce((a, b) => a + b, 0) / student.quizScores.length);

    // Quiz performance chart
    const quizChartData = {
        labels: student.quizHistory.map(q => q.title.split(' - ')[0]),
        datasets: [
            {
                label: 'Score',
                data: student.quizHistory.map(q => q.score),
                backgroundColor: student.quizHistory.map(q =>
                    q.status === 'missed' ? 'rgba(239, 68, 68, 0.8)' : 'rgba(168, 85, 247, 0.8)'
                ),
                borderColor: student.quizHistory.map(q =>
                    q.status === 'missed' ? 'rgb(239, 68, 68)' : 'rgb(168, 85, 247)'
                ),
                borderWidth: 2
            }
        ]
    };

    // Overall progress chart
    const progressChartData = {
        labels: ['Academic', 'Attendance', 'Participation', 'Behavior'],
        datasets: [
            {
                label: 'Score',
                data: [
                    student.overallProgress.academicScore,
                    student.overallProgress.attendanceScore,
                    student.overallProgress.participationScore,
                    student.overallProgress.behaviorScore
                ],
                backgroundColor: [
                    'rgba(14, 165, 233, 0.8)',
                    'rgba(34, 197, 94, 0.8)',
                    'rgba(251, 191, 36, 0.8)',
                    'rgba(168, 85, 247, 0.8)'
                ]
            }
        ]
    };

    return (
        <motion.div
            className="student-profile-page"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
        >
            <button className="btn btn-secondary back-btn" onClick={() => navigate('/students')}>
                ← Back to Students
            </button>

            {/* Profile Header */}
            <div className="profile-header card">
                <img src={student.profilePic} alt={student.name} className="profile-avatar-large" />
                <div className="profile-info-header">
                    <h2>{student.name}</h2>
                    <div className="profile-meta">
                        <span className="meta-item">📋 {student.rollNumber}</span>
                        <span className="meta-item">🎓 Class {student.class}</span>
                        <span className="meta-item">📧 {student.email}</span>
                        <span className="meta-item">📞 {student.phone}</span>
                    </div>
                    <div className="profile-grade">
                        <span className="grade-label">Overall Grade:</span>
                        <span className={`grade-badge grade-${student.overallProgress.overallGrade.replace('+', 'plus')}`}>
                            {student.overallProgress.overallGrade}
                        </span>
                    </div>
                </div>
            </div>

            {/* Tab Navigation */}
            <div className="profile-tabs">
                <button
                    className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
                    onClick={() => setActiveTab('overview')}
                >
                    📊 Overview
                </button>
                <button
                    className={`tab-btn ${activeTab === 'quizzes' ? 'active' : ''}`}
                    onClick={() => setActiveTab('quizzes')}
                >
                    📝 Quizzes
                </button>
                <button
                    className={`tab-btn ${activeTab === 'fees' ? 'active' : ''}`}
                    onClick={() => setActiveTab('fees')}
                >
                    💰 Fees
                </button>
            </div>

            {/* Tab Content */}
            {activeTab === 'overview' && (
                <motion.div
                    className="tab-content"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    {/* Quick Stats */}
                    <div className="quick-stats">
                        <motion.div className="stat-box card" variants={staggerItem}>
                            <div className="stat-icon">📅</div>
                            <div className="stat-details">
                                <h4>Attendance</h4>
                                <p className="stat-value">{attendancePercent}%</p>
                                <p className="stat-label">{student.attendance.present}/{student.attendance.total} days</p>
                            </div>
                        </motion.div>

                        <motion.div className="stat-box card" variants={staggerItem}>
                            <div className="stat-icon">📝</div>
                            <div className="stat-details">
                                <h4>Quiz Average</h4>
                                <p className="stat-value">{avgQuizScore}%</p>
                                <p className="stat-label">{student.quizHistory.length} quizzes taken</p>
                            </div>
                        </motion.div>

                        <motion.div className="stat-box card" variants={staggerItem}>
                            <div className="stat-icon">🎯</div>
                            <div className="stat-details">
                                <h4>Performance</h4>
                                <p className="stat-value">{student.performance}%</p>
                                <p className="stat-label">Overall score</p>
                            </div>
                        </motion.div>

                        <motion.div className="stat-box card" variants={staggerItem}>
                            <div className="stat-icon">💬</div>
                            <div className="stat-details">
                                <h4>Participation</h4>
                                <p className="stat-value">{student.participation}%</p>
                                <p className="stat-label">Class engagement</p>
                            </div>
                        </motion.div>
                    </div>

                    {/* Charts and Health */}
                    <div className="overview-grid">
                        <div className="overview-section">
                            <Chart
                                type="bar"
                                data={progressChartData}
                                title="Overall Progress Breakdown"
                            />

                            <Chart
                                type="line"
                                data={quizChartData}
                                title="Quiz Performance Trend"
                            />
                        </div>

                        <div className="overview-sidebar">
                            <HealthIndicator
                                attendance={attendancePercent}
                                performance={student.performance}
                                participation={student.participation}
                            />
                        </div>
                    </div>
                </motion.div>
            )}

            {activeTab === 'quizzes' && (
                <motion.div
                    className="tab-content"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div className="quiz-summary card">
                        <h3>Quiz Summary</h3>
                        <div className="quiz-stats">
                            <div className="quiz-stat-item">
                                <span className="quiz-stat-label">Total Quizzes:</span>
                                <span className="quiz-stat-value">{student.quizHistory.length}</span>
                            </div>
                            <div className="quiz-stat-item">
                                <span className="quiz-stat-label">Attended:</span>
                                <span className="quiz-stat-value success">{student.quizHistory.filter(q => q.status === 'attended').length}</span>
                            </div>
                            <div className="quiz-stat-item">
                                <span className="quiz-stat-label">Missed:</span>
                                <span className="quiz-stat-value danger">{student.missedQuizzes.length}</span>
                            </div>
                            <div className="quiz-stat-item">
                                <span className="quiz-stat-label">Average Score:</span>
                                <span className="quiz-stat-value">{avgQuizScore}%</span>
                            </div>
                        </div>
                    </div>

                    {/* Attended Quizzes */}
                    <div className="quiz-section">
                        <h3>✅ Attended Quizzes</h3>
                        <div className="quiz-list">
                            {student.quizHistory.filter(q => q.status === 'attended').map((quiz, index) => (
                                <motion.div
                                    key={quiz.id}
                                    className="quiz-card card"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <div className="quiz-card-header">
                                        <h4>{quiz.title}</h4>
                                        <span className="quiz-date">{new Date(quiz.date).toLocaleDateString()}</span>
                                    </div>
                                    <div className="quiz-card-body">
                                        <div className="quiz-score-display">
                                            <div className="score-circle" style={{
                                                background: `conic-gradient(var(--primary-500) ${quiz.score}%, rgba(255,255,255,0.1) ${quiz.score}%)`
                                            }}>
                                                <span className="score-text">{quiz.score}%</span>
                                            </div>
                                            <div className="score-details">
                                                <p>Score: {quiz.score}/{quiz.totalMarks}</p>
                                                <span className={`performance-badge ${quiz.score >= 90 ? 'excellent' : quiz.score >= 75 ? 'good' : 'average'}`}>
                                                    {quiz.score >= 90 ? 'Excellent' : quiz.score >= 75 ? 'Good' : 'Average'}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Missed Quizzes */}
                    {student.missedQuizzes.length > 0 && (
                        <div className="quiz-section">
                            <h3>❌ Missed Quizzes</h3>
                            <div className="quiz-list">
                                {student.missedQuizzes.map((quiz, index) => (
                                    <motion.div
                                        key={quiz.id}
                                        className="quiz-card card missed-quiz"
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                    >
                                        <div className="quiz-card-header">
                                            <h4>{quiz.title}</h4>
                                            <span className="quiz-date">{new Date(quiz.date).toLocaleDateString()}</span>
                                        </div>
                                        <div className="quiz-card-body">
                                            <p className="missed-reason">Reason: {quiz.reason}</p>
                                            <span className="missed-badge">Not Attended</span>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    )}
                </motion.div>
            )}

            {activeTab === 'fees' && (
                <motion.div
                    className="tab-content"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div className="fees-overview card">
                        <h3>Fee Status</h3>
                        <div className="fees-summary">
                            <div className="fee-item">
                                <span className="fee-label">Total Fees:</span>
                                <span className="fee-value">₹{student.fees.totalFees.toLocaleString()}</span>
                            </div>
                            <div className="fee-item">
                                <span className="fee-label">Paid Amount:</span>
                                <span className="fee-value success">₹{student.fees.paidAmount.toLocaleString()}</span>
                            </div>
                            <div className="fee-item">
                                <span className="fee-label">Pending Amount:</span>
                                <span className={`fee-value ${student.fees.pendingAmount > 0 ? 'danger' : 'success'}`}>
                                    ₹{student.fees.pendingAmount.toLocaleString()}
                                </span>
                            </div>
                            <div className="fee-item">
                                <span className="fee-label">Last Payment:</span>
                                <span className="fee-value">{new Date(student.fees.lastPaymentDate).toLocaleDateString()}</span>
                            </div>
                        </div>

                        <div className="fee-status-badge">
                            <span className={`status-indicator ${student.fees.status}`}>
                                {student.fees.status === 'paid' ? '✓ Fully Paid' :
                                    student.fees.status === 'partial' ? '⚠ Partial Payment' : '❌ Pending'}
                            </span>
                        </div>

                        <div className="fee-progress">
                            <div className="fee-progress-bar">
                                <motion.div
                                    className="fee-progress-fill"
                                    initial={{ width: 0 }}
                                    animate={{ width: `${(student.fees.paidAmount / student.fees.totalFees) * 100}%` }}
                                    transition={{ duration: 1, delay: 0.3 }}
                                />
                            </div>
                            <p className="fee-progress-text">
                                {Math.round((student.fees.paidAmount / student.fees.totalFees) * 100)}% Paid
                            </p>
                        </div>
                    </div>
                </motion.div>
            )}
        </motion.div>
    );
};

export default StudentProfile;
