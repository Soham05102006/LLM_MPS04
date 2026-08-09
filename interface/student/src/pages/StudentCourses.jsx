import React from 'react';
import data from '../data/studentData.json';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const times = ['9:00 - 10:00', '10:00 - 11:00', '11:00 - 12:00', '12:00 - 1:00', '2:00 - 3:00', '3:00 - 5:00'];

const StudentCourses = () => {
    const { courses } = data;

    // Build timetable map
    const ttMap = {};
    courses.current.forEach((course) => {
        course.schedule.forEach((s) => {
            const key = `${s.day}|${s.time}`;
            ttMap[key] = { name: course.name, code: course.code, room: s.room, type: course.type };
        });
    });

    return (
        <div>
            <div className="sp-page-header">
                <h2>Courses</h2>
                <p>Registered subjects and weekly timetable for Semester IV</p>
            </div>

            {/* Summary */}
            <div className="sp-grid-3 sp-section">
                {[
                    { label: 'Total Subjects', value: courses.current.length, icon: '📚', color: 'blue' },
                    { label: 'Theory Subjects', value: courses.current.filter(c => c.type === 'Theory').length, icon: '📖', color: 'blue' },
                    { label: 'Lab Subjects', value: courses.current.filter(c => c.type === 'Lab').length, icon: '🔬', color: 'green' },
                ].map(item => (
                    <div key={item.label} className="sp-stat-card">
                        <div className={`sp-stat-icon ${item.color}`}>{item.icon}</div>
                        <div className="sp-stat-info">
                            <p>{item.label}</p>
                            <div className="sp-stat-value">{item.value}</div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Course Cards */}
            <div className="sp-card sp-section">
                <div className="sp-card-header"><h3 className="sp-card-title">📚 Registered Subjects</h3></div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 14 }}>
                    {courses.current.map((course) => (
                        <div key={course.code} className="sp-course-card">
                            <div className="sp-course-code">{course.code}</div>
                            <div className="sp-course-name">{course.name}</div>
                            <div className="sp-course-faculty">👨‍🏫 {course.faculty}</div>
                            <div className="sp-course-meta">
                                <span className="sp-badge info">{course.credits} Credits</span>
                                <span className={`sp-badge ${course.type === 'Lab' ? 'success' : 'purple'}`}>{course.type}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Timetable */}
            <div className="sp-card">
                <div className="sp-card-header"><h3 className="sp-card-title">🗓️ Weekly Timetable</h3><p className="sp-card-subtitle">Semester IV Schedule</p></div>
                <div className="sp-table-wrap">
                    <table className="sp-timetable">
                        <thead>
                            <tr>
                                <th style={{ background: '#1e293b' }}>Time</th>
                                {days.map(d => <th key={d}>{d}</th>)}
                            </tr>
                        </thead>
                        <tbody>
                            {times.map((time) => (
                                <tr key={time}>
                                    <td style={{ background: '#f8fafc', fontWeight: 700, fontSize: 11, color: '#475569', whiteSpace: 'nowrap' }}>{time}</td>
                                    {days.map((day) => {
                                        const cell = ttMap[`${day}|${time}`];
                                        return (
                                            <td key={day}>
                                                {cell ? (
                                                    <div className={`sp-tt-cell ${cell.type === 'Lab' ? 'lab' : ''}`}>
                                                        <div style={{ fontWeight: 700 }}>{cell.code}</div>
                                                        <div style={{ fontSize: 10, opacity: 0.8 }}>{cell.room}</div>
                                                    </div>
                                                ) : (
                                                    <span style={{ color: '#cbd5e1', fontSize: 11 }}>—</span>
                                                )}
                                            </td>
                                        );
                                    })}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default StudentCourses;
