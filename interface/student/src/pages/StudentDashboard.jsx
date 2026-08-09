import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import data from '../data/studentData.json';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const pct = (v) => Math.min(100, Math.round(v));
const colorClass = (v) => v >= 75 ? 'good' : v >= 60 ? 'warning' : 'danger';

const StudentDashboard = () => {
    const { student, attendance, courses } = data;

    const barData = {
        labels: attendance.weekly.labels,
        datasets: [{
            label: 'Classes Attended',
            data: attendance.weekly.data,
            backgroundColor: 'rgba(37,99,235,0.8)',
            borderRadius: 6,
            borderSkipped: false,
        }],
    };

    const barOpts = {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
            y: { beginAtZero: true, max: 8, grid: { color: '#f1f5f9' }, ticks: { stepSize: 2, color: '#94a3b8', font: { size: 11 } } },
            x: { grid: { display: false }, ticks: { color: '#94a3b8', font: { size: 11 } } },
        },
    };

    return (
        <div>
            {/* Welcome */}
            <div className="sp-welcome">
                <div className="sp-welcome-text">
                    <h2>Welcome back, {student.name.split(' ')[0]}! 👋</h2>
                    <p>{student.branch} · {student.semester} · Section {student.section}</p>
                </div>
                <div className="sp-welcome-emoji">🎓</div>
            </div>

            {/* Stat Cards */}
            <div className="sp-stat-grid">
                <div className="sp-stat-card">
                    <div className="sp-stat-icon blue">📅</div>
                    <div className="sp-stat-info">
                        <p>Total Attendance</p>
                        <div className="sp-stat-value">{attendance.overall}%</div>
                        <div className="sp-stat-sub">This semester</div>
                    </div>
                </div>
                <div className="sp-stat-card">
                    <div className="sp-stat-icon green">🏆</div>
                    <div className="sp-stat-info">
                        <p>CGPA</p>
                        <div className="sp-stat-value">{student.academic.cgpa}</div>
                        <div className="sp-stat-sub">SGPA: {student.academic.sgpa}</div>
                    </div>
                </div>
                <div className="sp-stat-card">
                    <div className="sp-stat-icon red">💳</div>
                    <div className="sp-stat-info">
                        <p>Pending Fees</p>
                        <div className="sp-stat-value" style={{ fontSize: 18 }}>₹30,000</div>
                        <div className="sp-stat-sub">Due: Feb 28, 2025</div>
                    </div>
                </div>
                <div className="sp-stat-card">
                    <div className="sp-stat-icon purple">📚</div>
                    <div className="sp-stat-info">
                        <p>Current Semester</p>
                        <div className="sp-stat-value" style={{ fontSize: 18 }}>Sem IV</div>
                        <div className="sp-stat-sub">{student.academic.completedCredits}/{student.academic.totalCredits} Credits</div>
                    </div>
                </div>
            </div>

            {/* Charts Row */}
            <div className="sp-grid-2 sp-section">
                <div className="sp-card">
                    <div className="sp-card-header">
                        <div><h3 className="sp-card-title">📊 Weekly Attendance</h3><p className="sp-card-subtitle">Classes attended this week</p></div>
                    </div>
                    <div className="sp-chart-wrap">
                        <Bar data={barData} options={barOpts} />
                    </div>
                </div>

                <div className="sp-card">
                    <div className="sp-card-header">
                        <div><h3 className="sp-card-title">📈 Subject-wise Attendance</h3></div>
                    </div>
                    {attendance.subjects.map((s) => (
                        <div className="sp-progress-wrap" key={s.code}>
                            <div className="sp-progress-label">
                                <span>{s.name.length > 26 ? s.name.slice(0, 26) + '…' : s.name}</span>
                                <span style={{ color: s.percentage < 75 ? '#dc2626' : '#1e293b' }}>{s.percentage}%</span>
                            </div>
                            <div className="sp-progress-bar">
                                <div className={`sp-progress-fill ${colorClass(s.percentage)}`} style={{ width: `${pct(s.percentage)}%` }} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom Row */}
            <div className="sp-grid-2 sp-section">
                <div className="sp-card">
                    <div className="sp-card-header">
                        <div><h3 className="sp-card-title">🕐 Today's Classes</h3><p className="sp-card-subtitle">Monday, February 19</p></div>
                    </div>
                    {courses.upcomingClasses.map((c, i) => (
                        <div className="sp-class-item" key={i}>
                            <div className="sp-class-time">{c.time}</div>
                            <div className="sp-class-info">
                                <p>{c.subject}</p>
                                <span>{c.room} · {c.faculty}</span>
                            </div>
                            <span className={`sp-badge ${c.type === 'Lab' ? 'success' : 'info'}`}>{c.type}</span>
                        </div>
                    ))}
                </div>

                <div className="sp-card">
                    <div className="sp-card-header">
                        <div><h3 className="sp-card-title">📢 Latest Notices</h3></div>
                    </div>
                    {data.notices.slice(0, 4).map((n) => (
                        <div key={n.id} style={{ padding: '9px 0', borderBottom: '1px solid #f1f5f9' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: 3 }}>
                                <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: '#1e293b', lineHeight: 1.4 }}>{n.title}</p>
                                <span className={`sp-badge ${n.priority === 'High' ? 'danger' : n.priority === 'Medium' ? 'warning' : 'success'}`}>{n.priority}</span>
                            </div>
                            <span style={{ fontSize: 11, color: '#94a3b8' }}>{n.date} · {n.category}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
