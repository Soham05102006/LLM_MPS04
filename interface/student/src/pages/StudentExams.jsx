import React, { useState } from 'react';
import data from '../data/studentData.json';

const StudentExams = () => {
    const { exams } = data;
    const [activeSem, setActiveSem] = useState(exams.semesterResults.length - 1);

    const semResult = exams.semesterResults[activeSem];

    return (
        <div>
            <div className="sp-page-header">
                <h2>Exams & Results</h2>
                <p>Internal marks, semester results, and CGPA</p>
            </div>

            {/* CGPA Summary */}
            <div className="sp-grid-3 sp-section">
                <div className="sp-stat-card">
                    <div className="sp-stat-icon green">🏆</div>
                    <div className="sp-stat-info">
                        <p>Overall CGPA</p>
                        <div className="sp-stat-value">{exams.cgpa}</div>
                        <div className="sp-stat-sub">All semesters</div>
                    </div>
                </div>
                <div className="sp-stat-card">
                    <div className="sp-stat-icon blue">📊</div>
                    <div className="sp-stat-info">
                        <p>Current SGPA (Sem IV)</p>
                        <div className="sp-stat-value">8.72</div>
                        <div className="sp-stat-sub">Semester IV</div>
                    </div>
                </div>
                <div className="sp-stat-card">
                    <div className="sp-stat-icon purple">📝</div>
                    <div className="sp-stat-info">
                        <p>Result Status</p>
                        <div className="sp-stat-value" style={{ fontSize: 16, marginTop: 6 }}>
                            <span className="sp-badge success" style={{ fontSize: 13 }}>✅ All Clear</span>
                        </div>
                        <div className="sp-stat-sub">No backlogs</div>
                    </div>
                </div>
            </div>

            {/* Internal Marks */}
            <div className="sp-card sp-section">
                <div className="sp-card-header">
                    <h3 className="sp-card-title">📝 Internal Marks — Semester IV</h3>
                    <button className="sp-btn outline" onClick={() => alert('Marksheet download feature coming soon!')}>
                        ⬇️ Download Marksheet
                    </button>
                </div>
                <div className="sp-table-wrap">
                    <table className="sp-table">
                        <thead>
                            <tr>
                                <th>Subject</th>
                                <th>Code</th>
                                <th>UT-1 (20)</th>
                                <th>UT-2 (20)</th>
                                <th>Assignment (10)</th>
                                <th>Total (50)</th>
                                <th>%</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {exams.internal.map((row) => {
                                const pct = Math.round((row.total / row.maxTotal) * 100);
                                return (
                                    <tr key={row.code}>
                                        <td style={{ fontWeight: 600 }}>{row.subject}</td>
                                        <td><span className="sp-badge info">{row.code}</span></td>
                                        <td>{row.ut1}</td>
                                        <td>{row.ut2}</td>
                                        <td>{row.assignment}</td>
                                        <td><strong>{row.total}</strong></td>
                                        <td style={{ fontWeight: 700, color: pct >= 60 ? '#16a34a' : '#dc2626' }}>{pct}%</td>
                                        <td><span className={`sp-badge ${pct >= 40 ? 'success' : 'danger'}`}>{pct >= 40 ? 'Pass' : 'Fail'}</span></td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Semester Results */}
            <div className="sp-card">
                <div className="sp-card-header">
                    <h3 className="sp-card-title">🎓 Semester Results</h3>
                    <div style={{ display: 'flex', gap: 6 }}>
                        {exams.semesterResults.map((sem, i) => (
                            <button
                                key={i}
                                className={`sp-btn ${activeSem === i ? 'primary' : 'outline'}`}
                                style={{ padding: '5px 12px', fontSize: 12 }}
                                onClick={() => setActiveSem(i)}
                            >
                                Sem {i + 1}
                            </button>
                        ))}
                    </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 14, padding: '10px 14px', background: '#f8fafc', borderRadius: 8 }}>
                    <div>
                        <span style={{ fontSize: 12, color: '#64748b' }}>SGPA</span>
                        <div style={{ fontSize: 22, fontWeight: 800, color: '#2563eb' }}>{semResult.sgpa}</div>
                    </div>
                    <div style={{ width: 1, height: 40, background: '#e2e8f0' }} />
                    <div>
                        <span style={{ fontSize: 12, color: '#64748b' }}>{semResult.semester}</span>
                        <div style={{ fontSize: 14, fontWeight: 600, color: '#1e293b' }}>{semResult.subjects.length} Subjects</div>
                    </div>
                    <div style={{ marginLeft: 'auto' }}>
                        <button className="sp-btn success" onClick={() => alert('Marksheet download feature coming soon!')}>
                            ⬇️ Download Marksheet
                        </button>
                    </div>
                </div>

                <div className="sp-table-wrap">
                    <table className="sp-table">
                        <thead>
                            <tr>
                                <th>Code</th>
                                <th>Subject</th>
                                <th>Credits</th>
                                <th>Grade</th>
                                <th>Grade Points</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {semResult.subjects.map((sub) => (
                                <tr key={sub.code}>
                                    <td><span className="sp-badge info">{sub.code}</span></td>
                                    <td style={{ fontWeight: 600 }}>{sub.name}</td>
                                    <td>{sub.credits}</td>
                                    <td><strong style={{ color: sub.gradePoints >= 9 ? '#16a34a' : sub.gradePoints >= 7 ? '#2563eb' : '#f59e0b' }}>{sub.grade}</strong></td>
                                    <td>{sub.gradePoints}</td>
                                    <td><span className={`sp-badge ${sub.status === 'Pass' ? 'success' : 'danger'}`}>{sub.status}</span></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default StudentExams;
