import React, { useState, useEffect, useCallback } from 'react';

/* ── Mock Quiz data ── */
const QUIZZES = [
    {
        id: 1,
        subject: 'Mathematics',
        title: 'Calculus – Derivatives & Integrals',
        teacher: 'Prof. Sharma',
        totalQ: 5,
        duration: 300, // seconds
        dueDate: '2026-02-25',
        status: 'pending',
        icon: '📐',
        color: '#2563eb',
        bg: '#eff6ff',
        questions: [
            {
                q: 'What is the derivative of sin(x)?',
                options: ['cos(x)', '-cos(x)', 'tan(x)', '-sin(x)'],
                ans: 0,
            },
            {
                q: 'Integrate ∫2x dx',
                options: ['x²', '2x²', 'x² + C', '2'],
                ans: 2,
            },
            {
                q: 'What is d/dx (eˣ)?',
                options: ['eˣ⁻¹', 'xeˣ', 'eˣ', '1'],
                ans: 2,
            },
            {
                q: 'The second derivative of f(x) = x³ is?',
                options: ['3x²', '6x', 'x²', '3x'],
                ans: 1,
            },
            {
                q: '∫cos(x)dx =',
                options: ['-sin(x) + C', 'sin(x) + C', 'tan(x) + C', '-cos(x) + C'],
                ans: 1,
            },
        ],
    },
    {
        id: 2,
        subject: 'Physics',
        title: "Newton's Laws – Quick Test",
        teacher: 'Prof. Mehta',
        totalQ: 4,
        duration: 240,
        dueDate: '2026-02-22',
        status: 'pending',
        icon: '🔬',
        color: '#7c3aed',
        bg: '#f5f3ff',
        questions: [
            {
                q: "Newton's 1st law is also called?",
                options: ['Law of Acceleration', 'Law of Inertia', 'Law of Action-Reaction', 'Law of Gravity'],
                ans: 1,
            },
            {
                q: 'F = ma represents which law?',
                options: ['1st', '2nd', '3rd', 'Law of Gravitation'],
                ans: 1,
            },
            {
                q: 'Unit of force is?',
                options: ['Joule', 'Watt', 'Newton', 'Pascal'],
                ans: 2,
            },
            {
                q: 'A body at rest has which type of inertia?',
                options: ['Inertia of motion', 'Inertia of direction', 'Inertia of rest', 'No inertia'],
                ans: 2,
            },
        ],
    },
    {
        id: 3,
        subject: 'Computer Science',
        title: 'Data Structures Basics',
        teacher: 'Prof. Iyer',
        totalQ: 5,
        duration: 300,
        dueDate: '2026-02-28',
        status: 'pending',
        icon: '💻',
        color: '#059669',
        bg: '#ecfdf5',
        questions: [
            {
                q: 'Which data structure uses LIFO?',
                options: ['Queue', 'Stack', 'Tree', 'Graph'],
                ans: 1,
            },
            {
                q: 'Time complexity of Binary Search is?',
                options: ['O(n)', 'O(n²)', 'O(log n)', 'O(1)'],
                ans: 2,
            },
            {
                q: 'A linked list node contains?',
                options: ['Data only', 'Pointer only', 'Data + Pointer', 'Index only'],
                ans: 2,
            },
            {
                q: 'Which traversal visits root first?',
                options: ['In-order', 'Post-order', 'Pre-order', 'Level-order'],
                ans: 2,
            },
            {
                q: 'Hash table gives average O(?) lookup',
                options: ['O(n)', 'O(log n)', 'O(1)', 'O(n log n)'],
                ans: 2,
            },
        ],
    },
    {
        id: 101,
        subject: 'Chemistry',
        title: 'Periodic Table Quiz',
        teacher: 'Prof. Nair',
        totalQ: 4,
        duration: 180,
        dueDate: '2026-01-30',
        status: 'completed',
        score: 3,
        icon: '⚗️',
        color: '#dc2626',
        bg: '#fef2f2',
        questions: [],
    },
];

/* ──────────────────────────────────────────── */

const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

/* Quiz Solver sub-component */
const QuizSolver = ({ quiz, onFinish, onExit }) => {
    const [current, setCurrent] = useState(0);
    const [answers, setAnswers] = useState(Array(quiz.questions.length).fill(null));
    const [timeLeft, setTimeLeft] = useState(quiz.duration);
    const [done, setDone] = useState(false);
    const [score, setScore] = useState(0);

    const submit = useCallback(() => {
        const sc = answers.reduce((acc, a, i) => acc + (a === quiz.questions[i].ans ? 1 : 0), 0);
        setScore(sc);
        setDone(true);
        onFinish(quiz.id, sc);
    }, [answers, quiz, onFinish]);

    useEffect(() => {
        if (done) return;
        if (timeLeft <= 0) { submit(); return; }
        const t = setInterval(() => setTimeLeft(v => v - 1), 1000);
        return () => clearInterval(t);
    }, [timeLeft, done, submit]);

    const pct = Math.round((timeLeft / quiz.duration) * 100);
    const danger = timeLeft < 60;

    if (done) {
        const pctScore = Math.round((score / quiz.questions.length) * 100);
        return (
            <div className="quiz-result">
                <div className="quiz-result-icon">{pctScore >= 60 ? '🎉' : '📚'}</div>
                <h2 className="quiz-result-title">
                    {pctScore >= 80 ? 'Excellent!' : pctScore >= 60 ? 'Good Job!' : 'Keep Practising!'}
                </h2>
                <div className="quiz-score-ring" style={{ '--pct': pctScore }}>
                    <span>{score}/{quiz.questions.length}</span>
                    <small>{pctScore}%</small>
                </div>
                <p className="quiz-result-sub">{quiz.title}</p>

                <div className="quiz-result-breakdown">
                    {quiz.questions.map((q, i) => {
                        const correct = answers[i] === q.ans;
                        return (
                            <div key={i} className={`qrb-item ${correct ? 'qrb-item--ok' : 'qrb-item--err'}`}>
                                <span>{correct ? '✅' : '❌'}</span>
                                <div>
                                    <p className="qrb-q">{q.q}</p>
                                    {!correct && (
                                        <p className="qrb-correct">Correct: {q.options[q.ans]}</p>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>

                <button className="quiz-exit-btn" onClick={onExit}>← Back to Quizzes</button>
            </div>
        );
    }

    const q = quiz.questions[current];
    const answered = answers.filter(a => a !== null).length;

    return (
        <div className="quiz-solver">
            {/* Header */}
            <div className="qs-header">
                <div>
                    <h3 className="qs-title">{quiz.title}</h3>
                    <p className="qs-subject">{quiz.subject} · {quiz.teacher}</p>
                </div>
                <div className="qs-timer" style={{ color: danger ? '#ef4444' : '#1e293b' }}>
                    <span className="qs-timer-icon">{danger ? '⚡' : '⏱'}</span>
                    {fmt(timeLeft)}
                </div>
            </div>

            {/* Time progress bar */}
            <div className="qs-timebar">
                <div className="qs-timebar-fill" style={{
                    width: `${pct}%`,
                    background: danger ? 'linear-gradient(90deg,#ef4444,#dc2626)' : 'linear-gradient(90deg,#2563eb,#7c3aed)'
                }} />
            </div>

            {/* Question bubbles */}
            <div className="qs-bubbles">
                {quiz.questions.map((_, i) => (
                    <button
                        key={i}
                        className={`qsb ${i === current ? 'qsb--active' : ''} ${answers[i] !== null ? 'qsb--done' : ''}`}
                        onClick={() => setCurrent(i)}
                    >
                        {i + 1}
                    </button>
                ))}
            </div>

            {/* Question */}
            <div className="qs-question-card sp-card">
                <div className="qs-qnum">Question {current + 1} of {quiz.questions.length}</div>
                <h3 className="qs-qtext">{q.q}</h3>
                <div className="qs-options">
                    {q.options.map((opt, oi) => (
                        <button
                            key={oi}
                            className={`qs-option ${answers[current] === oi ? 'qs-option--selected' : ''}`}
                            onClick={() => {
                                const next = [...answers];
                                next[current] = oi;
                                setAnswers(next);
                            }}
                        >
                            <span className="qs-opt-letter">{String.fromCharCode(65 + oi)}</span>
                            {opt}
                        </button>
                    ))}
                </div>
            </div>

            {/* Navigation */}
            <div className="qs-nav">
                <button className="qs-nav-btn" disabled={current === 0}
                    onClick={() => setCurrent(c => c - 1)}>← Prev</button>
                <span className="qs-progress">{answered}/{quiz.questions.length} answered</span>
                {current < quiz.questions.length - 1
                    ? <button className="qs-nav-btn qs-nav-btn--primary"
                        onClick={() => setCurrent(c => c + 1)}>Next →</button>
                    : <button className="qs-nav-btn qs-nav-btn--submit" onClick={submit}>
                        Submit Quiz ✔
                    </button>
                }
            </div>
        </div>
    );
};

/* ── Main Page ── */
const StudentQuiz = () => {
    const [quizzes, setQuizzes] = useState(QUIZZES);
    const [activeQuiz, setActiveQuiz] = useState(null);
    const [activeTab, setActiveTab] = useState('Pending');

    const handleFinish = (id, score) => {
        setQuizzes(prev => prev.map(q =>
            q.id === id ? { ...q, status: 'completed', score } : q
        ));
    };

    const pending = quizzes.filter(q => q.status === 'pending');
    const completed = quizzes.filter(q => q.status === 'completed');
    const shown = activeTab === 'Pending' ? pending : completed;

    if (activeQuiz) {
        return (
            <QuizSolver
                quiz={activeQuiz}
                onFinish={handleFinish}
                onExit={() => setActiveQuiz(null)}
            />
        );
    }

    return (
        <div>
            <div className="sp-page-header">
                <h2>🧠 Quizzes</h2>
                <p>Solve quizzes uploaded by your faculty and track your scores.</p>
            </div>

            {/* Stat cards */}
            <div className="sp-stat-grid" style={{ gridTemplateColumns: 'repeat(3,1fr)', marginBottom: 22 }}>
                {[
                    { label: 'Total Quizzes', value: quizzes.length, icon: '📝', col: 'blue' },
                    { label: 'Pending', value: pending.length, icon: '⏳', col: 'orange' },
                    { label: 'Completed', value: completed.length, icon: '✅', col: 'green' },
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
            <div className="asn-tabs" style={{ marginBottom: 20 }}>
                {['Pending', 'Completed'].map(t => (
                    <button
                        key={t}
                        className={`asn-tab ${activeTab === t ? 'asn-tab--active' : ''}`}
                        onClick={() => setActiveTab(t)}
                    >
                        {t}
                        <span className="asn-tab-count">
                            {t === 'Pending' ? pending.length : completed.length}
                        </span>
                    </button>
                ))}
            </div>

            {/* Quiz cards */}
            <div className="quiz-grid">
                {shown.map(quiz => (
                    <div className="quiz-card sp-card" key={quiz.id}>
                        <div className="asn-card-top">
                            <div className="asn-subject-icon" style={{ background: quiz.bg, color: quiz.color }}>
                                {quiz.icon}
                            </div>
                            {quiz.status === 'completed'
                                ? <span className="sp-badge success">Completed</span>
                                : <span className="sp-badge warning">Pending</span>}
                        </div>
                        <div className="asn-card-subject" style={{ color: quiz.color }}>{quiz.subject}</div>
                        <h3 className="asn-card-title">{quiz.title}</h3>
                        <div className="quiz-card-meta">
                            <span>👨‍🏫 {quiz.teacher}</span>
                            <span>❓ {quiz.totalQ} Questions</span>
                            <span>⏱ {fmt(quiz.duration)}</span>
                        </div>
                        <div className="asn-card-footer" style={{ marginTop: 12 }}>
                            <span className="asn-meta">
                                📅 Due: {new Date(quiz.dueDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                            </span>
                            {quiz.status === 'completed' && quiz.score != null && (
                                <span className="asn-grade">
                                    🏆 {quiz.score}/{quiz.totalQ} ({Math.round(quiz.score / quiz.totalQ * 100)}%)
                                </span>
                            )}
                        </div>
                        {quiz.status === 'pending' && (
                            <button
                                className="quiz-start-btn"
                                onClick={() => setActiveQuiz(quiz)}
                            >
                                Start Quiz →
                            </button>
                        )}
                        {quiz.status === 'completed' && (
                            <div className="quiz-completed-bar">
                                <div className="quiz-completed-fill"
                                    style={{ width: `${Math.round(quiz.score / quiz.totalQ * 100)}%` }} />
                                <span>{Math.round(quiz.score / quiz.totalQ * 100)}% Score</span>
                            </div>
                        )}
                    </div>
                ))}
                {shown.length === 0 && (
                    <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '40px', color: '#94a3b8' }}>
                        {activeTab === 'Pending'
                            ? '🎉 No pending quizzes! You\'re all caught up.'
                            : '📝 No completed quizzes yet. Start one above!'}
                    </div>
                )}
            </div>
        </div>
    );
};

export default StudentQuiz;
