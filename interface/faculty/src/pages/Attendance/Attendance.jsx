import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { pageVariants } from '../../utils/animations';
import { studentsData } from '../../data/mockData';
import './Attendance.css';

// ─── Deterministic per-day attendance seed ───────────────────────────────────
const dateKey = (y, m, d) => `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

const getDayAttendance = (year, month, day) => {
    const key = dateKey(year, month, day);
    // Use a simple hash of the date string so data is consistent across renders
    let hash = 0;
    for (let i = 0; i < key.length; i++) hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
    return studentsData.map((s, idx) => ({
        ...s,
        status: ((hash ^ (idx * 2654435761)) >>> 0) % 10 > 1 ? 'present' : 'absent',
    }));
};

// Summary stats per month cell (for colour coding)
const getCellStats = (year, month, day) => {
    const records = getDayAttendance(year, month, day);
    const present = records.filter(r => r.status === 'present').length;
    const pct = Math.round((present / records.length) * 100);
    return { present, absent: records.length - present, pct };
};

const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];
const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// ─── Component ────────────────────────────────────────────────────────────────
const Attendance = () => {
    const today = new Date();
    const [viewYear, setViewYear] = useState(today.getFullYear());
    const [viewMonth, setViewMonth] = useState(today.getMonth());
    const [selected, setSelected] = useState(null); // {year, month, day}

    // Build calendar grid
    const firstDow = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

    const prevMonth = () => {
        if (viewMonth === 0) { setViewYear(y => y - 1); setViewMonth(11); }
        else setViewMonth(m => m - 1);
        setSelected(null);
    };
    const nextMonth = () => {
        if (viewMonth === 11) { setViewYear(y => y + 1); setViewMonth(0); }
        else setViewMonth(m => m + 1);
        setSelected(null);
    };

    const isFuture = (day) => {
        const d = new Date(viewYear, viewMonth, day);
        d.setHours(0, 0, 0, 0);
        const t = new Date(); t.setHours(0, 0, 0, 0);
        return d > t;
    };

    const isToday = (day) =>
        viewYear === today.getFullYear() &&
        viewMonth === today.getMonth() &&
        day === today.getDate();

    // Monthly overview stats
    const monthStats = useMemo(() => {
        let totalPresent = 0, totalAbsent = 0, days = 0;
        const past = Math.min(daysInMonth,
            viewYear < today.getFullYear() ||
                (viewYear === today.getFullYear() && viewMonth < today.getMonth())
                ? daysInMonth
                : viewYear === today.getFullYear() && viewMonth === today.getMonth()
                    ? today.getDate() : 0);
        for (let d = 1; d <= past; d++) {
            const s = getCellStats(viewYear, viewMonth, d);
            totalPresent += s.present; totalAbsent += s.absent; days++;
        }
        const avg = days ? Math.round(totalPresent / (days * studentsData.length) * 100) : 0;
        return { avg, days };
    }, [viewYear, viewMonth, daysInMonth]);

    // Selected day detail
    const dayRecords = useMemo(() =>
        selected ? getDayAttendance(selected.year, selected.month, selected.day) : [],
        [selected]);
    const presented = dayRecords.filter(r => r.status === 'present');
    const absented = dayRecords.filter(r => r.status === 'absent');

    const selectedLabel = selected
        ? `${MONTH_NAMES[selected.month]} ${selected.day}, ${selected.year}`
        : null;

    return (
        <motion.div
            className="attendance-page"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
        >
            {/* ── Top stat cards ── */}
            <div className="attendance-stats">
                <motion.div className="stat-card card" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
                    <h3>Monthly Avg</h3>
                    <p className="stat-value">{monthStats.avg}%</p>
                    <p className="stat-label">{MONTH_NAMES[viewMonth]} {viewYear}</p>
                </motion.div>
                <motion.div className="stat-card card" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
                    <h3>Total Students</h3>
                    <p className="stat-value">{studentsData.length}</p>
                    <p className="stat-label">Enrolled</p>
                </motion.div>
                <motion.div className="stat-card card" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
                    <h3>At Risk</h3>
                    <p className="stat-value stat-value--danger">
                        {studentsData.filter(s => (s.attendance.present / s.attendance.total) * 100 < 75).length}
                    </p>
                    <p className="stat-label">Below 75 %</p>
                </motion.div>
            </div>

            {/* ── Calendar + Detail layout ── */}
            <div className="cal-layout">
                {/* Calendar card */}
                <div className="card cal-card">
                    <div className="cal-header">
                        <button className="cal-nav-btn" onClick={prevMonth}>&#8249;</button>
                        <h2 className="cal-title">{MONTH_NAMES[viewMonth]} {viewYear}</h2>
                        <button className="cal-nav-btn" onClick={nextMonth}>&#8250;</button>
                    </div>

                    {/* Day-of-week labels */}
                    <div className="cal-grid cal-grid--header">
                        {DAY_NAMES.map(d => <span key={d} className="cal-dow">{d}</span>)}
                    </div>

                    {/* Date cells */}
                    <div className="cal-grid">
                        {/* Empty cells before month starts */}
                        {Array.from({ length: firstDow }).map((_, i) =>
                            <span key={`e${i}`} className="cal-cell cal-cell--empty" />)}

                        {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(day => {
                            const future = isFuture(day);
                            const stats = future ? null : getCellStats(viewYear, viewMonth, day);
                            const isSelected = selected &&
                                selected.year === viewYear &&
                                selected.month === viewMonth &&
                                selected.day === day;

                            let pctClass = '';
                            if (stats) {
                                if (stats.pct >= 90) pctClass = 'cal-cell--high';
                                else if (stats.pct >= 75) pctClass = 'cal-cell--mid';
                                else pctClass = 'cal-cell--low';
                            }

                            return (
                                <button
                                    key={day}
                                    className={[
                                        'cal-cell',
                                        future ? 'cal-cell--future' : '',
                                        isToday(day) ? 'cal-cell--today' : '',
                                        isSelected ? 'cal-cell--selected' : '',
                                        pctClass
                                    ].filter(Boolean).join(' ')}
                                    onClick={() => !future && setSelected({ year: viewYear, month: viewMonth, day })}
                                    disabled={future}
                                    title={stats ? `${stats.pct}% present` : 'Future date'}
                                >
                                    <span className="cal-day-num">{day}</span>
                                    {stats && <span className="cal-pct">{stats.pct}%</span>}
                                </button>
                            );
                        })}
                    </div>

                    {/* Legend */}
                    <div className="cal-legend">
                        <span className="legend-dot legend-dot--high" /> ≥ 90%
                        <span className="legend-dot legend-dot--mid" /> 75–89%
                        <span className="legend-dot legend-dot--low" /> &lt; 75%
                        <span className="legend-dot legend-dot--future" /> Future
                    </div>
                </div>

                {/* Detail panel */}
                <AnimatePresence mode="wait">
                    {selected ? (
                        <motion.div
                            key={selectedLabel}
                            className="card detail-card"
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 30 }}
                            transition={{ duration: 0.25 }}
                        >
                            <div className="detail-header">
                                <h3 className="detail-title">📅 {selectedLabel}</h3>
                                <button className="detail-close" onClick={() => setSelected(null)}>✕</button>
                            </div>

                            <div className="detail-summary">
                                <div className="ds-pill ds-pill--green">✅ Present — {presented.length}</div>
                                <div className="ds-pill ds-pill--red">❌ Absent — {absented.length}</div>
                                <div className="ds-pill ds-pill--blue">
                                    {Math.round(presented.length / dayRecords.length * 100)}% Rate
                                </div>
                            </div>

                            <div className="detail-sections">
                                <div className="detail-section">
                                    <h4 className="ds-heading ds-heading--green">Present ({presented.length})</h4>
                                    <div className="student-list">
                                        {presented.map(s => (
                                            <div key={s.id} className="student-row student-row--present">
                                                <img src={s.profilePic} alt={s.name} className="student-avatar" />
                                                <div>
                                                    <p className="student-name">{s.name}</p>
                                                    <p className="student-roll">{s.rollNumber} · {s.class}</p>
                                                </div>
                                                <span className="status-badge status-badge--present">P</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {absented.length > 0 && (
                                    <div className="detail-section">
                                        <h4 className="ds-heading ds-heading--red">Absent ({absented.length})</h4>
                                        <div className="student-list">
                                            {absented.map(s => (
                                                <div key={s.id} className="student-row student-row--absent">
                                                    <img src={s.profilePic} alt={s.name} className="student-avatar" />
                                                    <div>
                                                        <p className="student-name">{s.name}</p>
                                                        <p className="student-roll">{s.rollNumber} · {s.class}</p>
                                                    </div>
                                                    <span className="status-badge status-badge--absent">A</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="placeholder"
                            className="card detail-card detail-card--empty"
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        >
                            <div className="empty-hint">
                                <span className="empty-icon">📆</span>
                                <p>Click any past date on the calendar<br />to view that day's attendance.</p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
};

export default Attendance;
