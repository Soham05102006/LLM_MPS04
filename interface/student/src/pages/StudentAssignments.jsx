import React, { useState } from 'react';

const ASSIGNMENTS = [
    {
        id: 1,
        subject: 'Mathematics',
        title: 'Matrix Algebra Problem Set',
        description: 'Solve the 20 problems on matrix multiplication, determinants and eigenvalues from Chapter 4.',
        dueDate: '2026-02-10',
        submittedDate: '2026-02-09',
        status: 'submitted',
        grade: '18/20',
        feedback: 'Excellent work! Minor error in Q-15.',
        teacher: 'Prof. Sharma',
        icon: '📐',
        color: '#2563eb',
        bg: '#eff6ff',
    },
    {
        id: 2,
        subject: 'Physics',
        title: 'Optics Lab Report',
        description: 'Write a complete lab report on the lens experiment conducted in the last practical session.',
        dueDate: '2026-02-15',
        submittedDate: '2026-02-14',
        status: 'submitted',
        grade: '16/20',
        feedback: 'Good structure but conclusion needs more detail.',
        teacher: 'Prof. Mehta',
        icon: '🔬',
        color: '#7c3aed',
        bg: '#f5f3ff',
    },
    {
        id: 3,
        subject: 'Computer Science',
        title: 'Sorting Algorithm Analysis',
        description: 'Compare Bubble Sort, Merge Sort and Quick Sort using Big-O notation with code examples in Python.',
        dueDate: '2026-02-25',
        submittedDate: null,
        status: 'pending',
        grade: null,
        feedback: null,
        teacher: 'Prof. Iyer',
        icon: '💻',
        color: '#059669',
        bg: '#ecfdf5',
    },
    {
        id: 4,
        subject: 'Chemistry',
        title: 'Organic Compounds Essay',
        description: 'Write a 1500-word essay on the industrial applications of alkenes and alkynes.',
        dueDate: '2026-02-20',
        submittedDate: null,
        status: 'overdue',
        grade: null,
        feedback: null,
        teacher: 'Prof. Nair',
        icon: '⚗️',
        color: '#dc2626',
        bg: '#fef2f2',
    },
    {
        id: 5,
        subject: 'English',
        title: 'Book Review – To Kill a Mockingbird',
        description: 'Write a critical 1000-word book review analysing the themes of justice and morality.',
        dueDate: '2026-03-01',
        submittedDate: null,
        status: 'pending',
        grade: null,
        feedback: null,
        teacher: 'Prof. D\'Souza',
        icon: '📖',
        color: '#d97706',
        bg: '#fffbeb',
    },
    {
        id: 6,
        subject: 'History',
        title: 'Indian Independence Movement Timeline',
        description: 'Create a detailed annotated timeline of key events from 1857 to 1947.',
        dueDate: '2026-01-28',
        submittedDate: '2026-01-27',
        status: 'submitted',
        grade: '19/20',
        feedback: 'Very thorough research and great presentation.',
        teacher: 'Prof. Krishnan',
        icon: '🏛️',
        color: '#0891b2',
        bg: '#ecfeff',
    },
];

const statusConfig = {
    submitted: { label: 'Submitted', cls: 'success', dot: '#22c55e' },
    pending: { label: 'Pending', cls: 'warning', dot: '#f59e0b' },
    overdue: { label: 'Overdue', cls: 'danger', dot: '#ef4444' },
};

const TABS = ['All', 'Submitted', 'Pending', 'Overdue'];

const StudentAssignments = () => {
    const [activeTab, setActiveTab] = useState('All');
    const [selected, setSelected] = useState(null);

    const filtered = activeTab === 'All'
        ? ASSIGNMENTS
        : ASSIGNMENTS.filter(a => a.status === activeTab.toLowerCase());

    const counts = {
        All: ASSIGNMENTS.length,
        Submitted: ASSIGNMENTS.filter(a => a.status === 'submitted').length,
        Pending: ASSIGNMENTS.filter(a => a.status === 'pending').length,
        Overdue: ASSIGNMENTS.filter(a => a.status === 'overdue').length,
    };

    const daysLeft = (due) => {
        const diff = Math.ceil((new Date(due) - new Date()) / 86400000);
        if (diff < 0) return 'Overdue';
        if (diff === 0) return 'Due today';
        return `${diff}d left`;
    };

    return (
        <div>
            {/* Page header */}
            <div className="sp-page-header">
                <h2>📋 Assignments</h2>
                <p>Track all your assignments — submitted, pending and overdue.</p>
            </div>

            {/* Stat cards */}
            <div className="sp-stat-grid" style={{ gridTemplateColumns: 'repeat(4,1fr)', marginBottom: 22 }}>
                {[
                    { label: 'Total Assignments', value: ASSIGNMENTS.length, icon: '📋', col: 'blue' },
                    { label: 'Submitted', value: counts.Submitted, icon: '✅', col: 'green' },
                    { label: 'Pending', value: counts.Pending, icon: '⏳', col: 'orange' },
                    { label: 'Overdue', value: counts.Overdue, icon: '❌', col: 'red' },
                ].map(s => (
                    <div className="sp-stat-card" key={s.label}>
                        <div className={`sp-stat-icon ${s.col}`}>{s.icon}</div>
                        <div className="sp-stat-info">
                            <p>{s.label}</p>
                            <div className="sp-stat-value">{s.value}</div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Tabs */}
            <div className="asn-tabs">
                {TABS.map(t => (
                    <button
                        key={t}
                        className={`asn-tab ${activeTab === t ? 'asn-tab--active' : ''}`}
                        onClick={() => setActiveTab(t)}
                    >
                        {t}
                        <span className="asn-tab-count">{counts[t]}</span>
                    </button>
                ))}
            </div>

            {/* Assignment cards */}
            <div className="asn-grid">
                {filtered.map(a => {
                    const sc = statusConfig[a.status];
                    return (
                        <div className="asn-card sp-card" key={a.id} onClick={() => setSelected(a)}>
                            <div className="asn-card-top">
                                <div className="asn-subject-icon" style={{ background: a.bg, color: a.color }}>
                                    {a.icon}
                                </div>
                                <span className={`sp-badge ${sc.cls}`}>{sc.label}</span>
                            </div>
                            <div className="asn-card-subject" style={{ color: a.color }}>{a.subject}</div>
                            <h3 className="asn-card-title">{a.title}</h3>
                            <p className="asn-card-desc">{a.description}</p>
                            <div className="asn-card-footer">
                                <span className="asn-meta">📅 Due: {new Date(a.dueDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                                {a.status !== 'submitted' && (
                                    <span className={`asn-days ${a.status === 'overdue' ? 'asn-days--red' : 'asn-days--amber'}`}>
                                        {daysLeft(a.dueDate)}
                                    </span>
                                )}
                                {a.grade && <span className="asn-grade">🏆 {a.grade}</span>}
                            </div>
                            <div className="asn-teacher">👨‍🏫 {a.teacher}</div>
                        </div>
                    );
                })}
            </div>

            {/* Detail Modal */}
            {selected && (
                <div className="asn-modal-overlay" onClick={() => setSelected(null)}>
                    <div className="asn-modal sp-card" onClick={e => e.stopPropagation()}>
                        <div className="asn-modal-header">
                            <div className="asn-subject-icon asn-subject-icon--lg"
                                style={{ background: selected.bg, color: selected.color }}>
                                {selected.icon}
                            </div>
                            <div style={{ flex: 1 }}>
                                <div className="asn-card-subject" style={{ color: selected.color }}>
                                    {selected.subject}
                                </div>
                                <h3 className="asn-modal-title">{selected.title}</h3>
                            </div>
                            <button className="asn-modal-close" onClick={() => setSelected(null)}>✕</button>
                        </div>

                        <p className="asn-modal-desc">{selected.description}</p>

                        <div className="asn-modal-meta-grid">
                            <div className="asn-meta-item">
                                <label>Status</label>
                                <span className={`sp-badge ${statusConfig[selected.status].cls}`}>
                                    {statusConfig[selected.status].label}
                                </span>
                            </div>
                            <div className="asn-meta-item">
                                <label>Due Date</label>
                                <p>{new Date(selected.dueDate).toLocaleDateString('en-IN', { dateStyle: 'long' })}</p>
                            </div>
                            <div className="asn-meta-item">
                                <label>Teacher</label>
                                <p>{selected.teacher}</p>
                            </div>
                            {selected.submittedDate && (
                                <div className="asn-meta-item">
                                    <label>Submitted On</label>
                                    <p>{new Date(selected.submittedDate).toLocaleDateString('en-IN', { dateStyle: 'long' })}</p>
                                </div>
                            )}
                            {selected.grade && (
                                <div className="asn-meta-item">
                                    <label>Grade</label>
                                    <p style={{ fontWeight: 700, color: '#2563eb' }}>{selected.grade}</p>
                                </div>
                            )}
                        </div>

                        {selected.feedback && (
                            <div className="asn-feedback-box">
                                <label>💬 Teacher Feedback</label>
                                <p>{selected.feedback}</p>
                            </div>
                        )}

                        {selected.status !== 'submitted' && (
                            <button className="asn-submit-btn">
                                📤 Submit Assignment
                            </button>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default StudentAssignments;
