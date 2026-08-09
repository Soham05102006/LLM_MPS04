import React, { useState } from 'react';
import data from '../data/studentData.json';

const priorityConfig = {
    High: { badge: 'danger', label: '🔴 High' },
    Medium: { badge: 'warning', label: '🟡 Medium' },
    Low: { badge: 'success', label: '🟢 Low' },
};

const categories = ['All', ...new Set(data.notices.map(n => n.category))];

const CATEGORIES = ['Academic', 'Facilities', 'Staff / Faculty', 'Hostel', 'Library', 'Other'];

const StudentNotices = () => {
    const [filter, setFilter] = useState('All');

    // Complaint box state
    const [submitted, setSubmitted] = useState(false);
    const [category, setCategory] = useState('');
    const [complaint, setComplaint] = useState('');
    const [charWarn, setCharWarn] = useState(false);

    const filtered = filter === 'All'
        ? data.notices
        : data.notices.filter(n => n.category === filter);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!complaint.trim() || !category) return;
        // In a real app we'd POST to a backend here.
        setSubmitted(true);
    };

    const handleChange = (val) => {
        if (val.length > 500) { setCharWarn(true); return; }
        setCharWarn(false);
        setComplaint(val);
    };

    return (
        <div>
            <div className="sp-page-header">
                <h2>Notices &amp; Announcements</h2>
                <p>College announcements, events, and updates</p>
            </div>

            {/* Summary */}
            <div className="sp-grid-3 sp-section">
                {[
                    { label: 'Total Notices', value: data.notices.length, icon: '📢', color: 'blue' },
                    { label: 'High Priority', value: data.notices.filter(n => n.priority === 'High').length, icon: '🔴', color: 'red' },
                    { label: 'This Week', value: data.notices.filter(n => new Date(n.date) >= new Date('2026-02-12')).length, icon: '📅', color: 'green' },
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

            {/* Filter Tabs */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 18, flexWrap: 'wrap' }}>
                {categories.map(cat => (
                    <button
                        key={cat}
                        className={`sp-btn ${filter === cat ? 'primary' : 'outline'}`}
                        style={{ padding: '6px 14px', fontSize: 12 }}
                        onClick={() => setFilter(cat)}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Notice Cards */}
            {filtered.map((notice) => {
                const cfg = priorityConfig[notice.priority];
                return (
                    <div key={notice.id} className={`sp-notice ${notice.priority.toLowerCase()}`}>
                        <div className="sp-notice-top">
                            <h3 className="sp-notice-title">{notice.title}</h3>
                            <span className={`sp-badge ${cfg.badge}`}>{cfg.label}</span>
                        </div>
                        <p className="sp-notice-body">{notice.content}</p>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                            <span className="sp-notice-meta">📅 {notice.date}</span>
                            <span className="sp-badge gray">{notice.category}</span>
                            <span className="sp-notice-meta">Posted by: {notice.postedBy}</span>
                        </div>
                    </div>
                );
            })}

            {filtered.length === 0 && (
                <div style={{ textAlign: 'center', padding: '40px', color: '#94a3b8' }}>
                    <div style={{ fontSize: 40, marginBottom: 10 }}>📭</div>
                    <p>No notices found for this category.</p>
                </div>
            )}

            {/* ── Anonymous Complaint Box ── */}
            <div style={{ marginTop: 36 }}>
                <div className="cb-section-label">
                    <span className="cb-lock-icon">🔒</span>
                    <div>
                        <h3 className="cb-section-title">Anonymous Complaint Box</h3>
                        <p className="cb-section-sub">Your identity is never recorded. Speak freely.</p>
                    </div>
                </div>

                {submitted ? (
                    /* Success state — form disappears, replaced by thank-you banner */
                    <div className="cb-success">
                        <div className="cb-success-icon">✅</div>
                        <h4 className="cb-success-title">Complaint Submitted</h4>
                        <p className="cb-success-msg">
                            Thank you for your feedback. Your complaint has been recorded
                            anonymously and will be reviewed by the administration.
                        </p>
                    </div>
                ) : (
                    <form className="cb-form sp-card" onSubmit={handleSubmit}>
                        {/* Anonymous badge */}
                        <div className="cb-anon-badge">
                            <span>🕵️</span> You are submitting anonymously — your name will not be attached.
                        </div>

                        {/* Category */}
                        <div className="cb-field">
                            <label className="cb-label" htmlFor="cb-category">
                                Category <span style={{ color: '#ef4444' }}>*</span>
                            </label>
                            <select
                                id="cb-category"
                                className="cb-select"
                                value={category}
                                onChange={e => setCategory(e.target.value)}
                                required
                            >
                                <option value="">Select a category…</option>
                                {CATEGORIES.map(c => (
                                    <option key={c} value={c}>{c}</option>
                                ))}
                            </select>
                        </div>

                        {/* Complaint textarea */}
                        <div className="cb-field">
                            <label className="cb-label" htmlFor="cb-text">
                                Your Complaint <span style={{ color: '#ef4444' }}>*</span>
                            </label>
                            <textarea
                                id="cb-text"
                                className={`cb-textarea ${charWarn ? 'cb-textarea--warn' : ''}`}
                                placeholder="Describe your concern clearly and honestly. This is completely anonymous."
                                rows={5}
                                value={complaint}
                                onChange={e => handleChange(e.target.value)}
                                required
                            />
                            <div className="cb-char-row">
                                {charWarn && <span className="cb-char-warn">Maximum 500 characters reached.</span>}
                                <span className="cb-char-count" style={{ marginLeft: 'auto' }}>
                                    {complaint.length}/500
                                </span>
                            </div>
                        </div>

                        {/* Privacy note */}
                        <div className="cb-privacy-note">
                            🛡️ <strong>Privacy guarantee:</strong> No IP address, device info, or personal data
                            is stored alongside your complaint. Only the category and text are recorded.
                        </div>

                        <button
                            type="submit"
                            className="cb-submit-btn"
                            disabled={!complaint.trim() || !category}
                        >
                            Submit Complaint Anonymously 🔒
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default StudentNotices;
