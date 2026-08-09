import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
} from 'chart.js';
import Card from '../../components/StudentPortal/Card';
import ProgressBar from '../../components/StudentPortal/ProgressBar';
import Badge from '../../components/StudentPortal/Badge';
import data from '../../data/studentPortalData.json';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const StudentDashboard = () => {
    const { student, attendance, courses } = data;

    const barChartData = {
        labels: attendance.weekly.labels,
        datasets: [
            {
                label: 'Classes Attended',
                data: attendance.weekly.data,
                backgroundColor: 'rgba(37, 99, 235, 0.8)',
                borderRadius: 6,
                borderSkipped: false,
            },
        ],
    };

    const barChartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: {
                callbacks: {
                    label: (ctx) => `${ctx.raw} classes`,
                },
            },
        },
        scales: {
            y: {
                beginAtZero: true,
                max: 8,
                grid: { color: '#f1f5f9' },
                ticks: { stepSize: 2, color: '#94a3b8', font: { size: 11 } },
            },
            x: {
                grid: { display: false },
                ticks: { color: '#94a3b8', font: { size: 11 } },
            },
        },
    };

    const today = new Date().toLocaleDateString('en-IN', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });

    return (
        <div>
            {/* Welcome Banner */}
            <div className="sp-welcome-banner">
                <div className="sp-welcome-text">
                    <h2>Welcome back, {student.name.split(' ')[0]}! 👋</h2>
                    <p>{today} · {student.branch} · {student.semester}</p>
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
                        <div className="sp-stat-value" style={{ fontSize: 20 }}>₹30,000</div>
                        <div className="sp-stat-sub">Due: Feb 28, 2025</div>
                    </div>
                </div>
                <div className="sp-stat-card">
                    <div className="sp-stat-icon purple">📚</div>
                    <div className="sp-stat-info">
                        <p>Current Semester</p>
                        <div className="sp-stat-value" style={{ fontSize: 20 }}>Sem IV</div>
                        <div className="sp-stat-sub">{student.academic.completedCredits}/{student.academic.totalCredits} Credits</div>
                    </div>
                </div>
            </div>

            {/* Charts Row */}
            <div className="sp-grid-2 sp-section">
                <Card title="Weekly Attendance" icon="📊">
                    <div className="sp-chart-container">
                        <Bar data={barChartData} options={barChartOptions} />
                    </div>
                </Card>

                <Card title="Subject-wise Attendance" icon="📈">
                    {attendance.subjects.map((sub) => (
                        <ProgressBar
                            key={sub.code}
                            label={sub.name.length > 28 ? sub.name.substring(0, 28) + '…' : sub.name}
                            value={sub.percentage}
                            max={100}
                        />
                    ))}
                </Card>
            </div>

            {/* Bottom Row */}
            <div className="sp-grid-2 sp-section">
                {/* Upcoming Classes */}
                <Card title="Today's Classes" icon="🕐" subtitle="Monday, February 19">
                    {courses.upcomingClasses.map((cls, i) => (
                        <div className="sp-class-item" key={i}>
                            <div className="sp-class-time">{cls.time}</div>
                            <div className="sp-class-info" style={{ flex: 1 }}>
                                <p>{cls.subject}</p>
                                <span>{cls.room} · {cls.faculty}</span>
                            </div>
                            <Badge type={cls.type === 'Lab' ? 'success' : 'info'}>{cls.type}</Badge>
                        </div>
                    ))}
                </Card>

                {/* Notices */}
                <Card title="Latest Notices" icon="📢">
                    {data.notices.slice(0, 4).map((notice) => (
                        <div key={notice.id} style={{ padding: '10px 0', borderBottom: '1px solid #f1f5f9' }}>
                            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8, marginBottom: 4 }}>
                                <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: '#1e293b', lineHeight: 1.4 }}>
                                    {notice.title}
                                </p>
                                <Badge type={notice.priority === 'High' ? 'danger' : notice.priority === 'Medium' ? 'warning' : 'success'}>
                                    {notice.priority}
                                </Badge>
                            </div>
                            <span style={{ fontSize: 11, color: '#94a3b8' }}>{notice.date} · {notice.category}</span>
                        </div>
                    ))}
                </Card>
            </div>
        </div>
    );
};

export default StudentDashboard;
