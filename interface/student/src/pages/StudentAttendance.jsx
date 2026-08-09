import React from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import data from '../data/studentData.json';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const colorClass = (v) => v >= 75 ? 'good' : v >= 60 ? 'warning' : 'danger';

const StudentAttendance = () => {
    const { attendance } = data;

    const lineData = {
        labels: attendance.monthly.labels,
        datasets: [{
            label: 'Attendance %',
            data: attendance.monthly.data,
            borderColor: '#2563eb',
            backgroundColor: 'rgba(37,99,235,0.08)',
            borderWidth: 2.5,
            pointBackgroundColor: '#2563eb',
            pointRadius: 5,
            tension: 0.4,
            fill: true,
        }],
    };

    const lineOpts = {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
            y: { min: 60, max: 100, grid: { color: '#f1f5f9' }, ticks: { color: '#94a3b8', font: { size: 11 } } },
            x: { grid: { display: false }, ticks: { color: '#94a3b8', font: { size: 11 } } },
        },
    };

    const overall = attendance.overall;

    return (
        <div>
            <div className="sp-page-header">
                <h2>Attendance Overview</h2>
                <p>Subject-wise attendance and monthly trend</p>
            </div>

            {/* Summary */}
            <div className="sp-grid-3 sp-section">
                {[
                    { label: 'Overall Attendance', value: `${overall}%`, icon: '📅', color: overall >= 75 ? '#16a34a' : '#dc2626' },
                    { label: 'Total Classes Held', value: attendance.subjects.reduce((a, s) => a + s.totalClasses, 0), icon: '📋', color: '#2563eb' },
                    { label: 'Total Classes Attended', value: attendance.subjects.reduce((a, s) => a + s.attended, 0), icon: '✅', color: '#16a34a' },
                ].map((item) => (
                    <div key={item.label} className="sp-stat-card">
                        <div className="sp-stat-icon blue" style={{ fontSize: 22 }}>{item.icon}</div>
                        <div className="sp-stat-info">
                            <p>{item.label}</p>
                            <div className="sp-stat-value" style={{ color: item.color, fontSize: 20 }}>{item.value}</div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Table + Chart */}
            <div className="sp-grid-2 sp-section">
                <div className="sp-card">
                    <div className="sp-card-header"><h3 className="sp-card-title">📋 Subject-wise Attendance</h3></div>
                    <div className="sp-table-wrap">
                        <table className="sp-table">
                            <thead>
                                <tr>
                                    <th>Subject</th>
                                    <th>Faculty</th>
                                    <th>Held</th>
                                    <th>Attended</th>
                                    <th>%</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {attendance.subjects.map((s) => (
                                    <tr key={s.code} className={s.percentage < 75 ? 'low-att' : ''}>
                                        <td>
                                            <div style={{ fontWeight: 600, color: '#1e293b' }}>{s.name}</div>
                                            <div style={{ fontSize: 11, color: '#94a3b8' }}>{s.code}</div>
                                        </td>
                                        <td>{s.faculty}</td>
                                        <td>{s.totalClasses}</td>
                                        <td>{s.attended}</td>
                                        <td style={{ fontWeight: 700, color: s.percentage < 75 ? '#dc2626' : '#16a34a' }}>{s.percentage}%</td>
                                        <td>
                                            <span className={`sp-badge ${s.percentage >= 75 ? 'success' : 'danger'}`}>
                                                {s.percentage >= 75 ? 'Good' : 'Low'}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="sp-card">
                    <div className="sp-card-header"><h3 className="sp-card-title">📈 Monthly Trend</h3><p className="sp-card-subtitle">Aug 2024 – Jan 2025</p></div>
                    <div className="sp-chart-wrap tall">
                        <Line data={lineData} options={lineOpts} />
                    </div>
                    <div style={{ marginTop: 16 }}>
                        <p style={{ fontSize: 12, color: '#64748b', marginBottom: 10 }}>Subject Progress</p>
                        {attendance.subjects.map((s) => (
                            <div className="sp-progress-wrap" key={s.code}>
                                <div className="sp-progress-label">
                                    <span style={{ fontSize: 12 }}>{s.name.length > 24 ? s.name.slice(0, 24) + '…' : s.name}</span>
                                    <span style={{ color: s.percentage < 75 ? '#dc2626' : '#1e293b' }}>{s.percentage}%</span>
                                </div>
                                <div className="sp-progress-bar">
                                    <div className={`sp-progress-fill ${colorClass(s.percentage)}`} style={{ width: `${s.percentage}%` }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Warning */}
            {attendance.subjects.some(s => s.percentage < 75) && (
                <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 10, padding: '14px 18px', display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                    <span style={{ fontSize: 20 }}>⚠️</span>
                    <div>
                        <p style={{ fontWeight: 700, color: '#dc2626', margin: '0 0 4px' }}>Low Attendance Warning</p>
                        <p style={{ fontSize: 13, color: '#b91c1c', margin: 0 }}>
                            You have low attendance in {attendance.subjects.filter(s => s.percentage < 75).map(s => s.name).join(', ')}. Minimum 75% attendance is required to appear in examinations.
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default StudentAttendance;
