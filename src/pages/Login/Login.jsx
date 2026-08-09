import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import loginConfig from '../login/login.json';
import './Login.css';

/* ─────────────────────────────────── */
/*  Config destructuring               */
/* ─────────────────────────────────── */
const { theme, navbar, loginPage } = loginConfig;
const { fields, button, redirect } = loginPage;

/* ─────────────────────────────────── */
/*  Demo credentials                   */
/* ─────────────────────────────────── */
const DEMO_CREDENTIALS = {
    faculty: { email: 'faculty@college.edu', password: 'faculty123' },
    student: { email: 'student@college.edu', password: 'student123' },
};

/* ─────────────────────────────────── */
/*  Portal target URLs                  */
/* ─────────────────────────────────── */
const PORTAL_URLS = {
    student: 'http://localhost:5174',
    faculty: 'http://localhost:5175',
};

/* ═══════════════════════════════════ */
/*  Navbar                             */
/* ═══════════════════════════════════ */
const Navbar = ({ scrolled }) => (
    <motion.nav
        className={`sg-navbar${scrolled ? ' scrolled' : ''}`}
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
    >
        <div className="nav-inner">
            {/* Logo */}
            <a href="#" className="nav-logo">
                <span className="logo-icon">🎓</span>
                <span className="logo-text">{navbar.logo}</span>
            </a>

            {/* Menu */}
            <ul className="nav-menu">
                {navbar.menu.map((item, i) => (
                    <li key={item}>
                        <a href="#" className="nav-link">{item}</a>
                    </li>
                ))}
            </ul>

            {/* CTA */}
            <a href="#" className="nav-cta">Apply Now</a>
        </div>
    </motion.nav>
);

/* ═══════════════════════════════════ */
/*  Main Login Component               */
/* ═══════════════════════════════════ */
const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '', role: 'student' });
    const [error, setError]       = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [showPass, setShowPass]   = useState(false);
    const [scrolled, setScrolled]   = useState(false);

    /* scroll listener for navbar shadow */
    React.useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 10);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const handleChange = (e) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        await new Promise(r => setTimeout(r, 800));

        const { email, password, role } = formData;
        const creds = DEMO_CREDENTIALS[role];

        if (email === creds.email && password === creds.password) {
            const session = {
                email, role,
                name: role === 'faculty' ? 'Dr. Sarah Johnson' : 'Alex Student',
            };
            localStorage.setItem('portal_session', JSON.stringify(session));
            window.location.href = PORTAL_URLS[role];
        } else {
            setError(`Invalid ${role} credentials. Use the demo buttons below to auto-fill.`);
        }

        setIsLoading(false);
    };

    const fillDemo = (role) => {
        const c = DEMO_CREDENTIALS[role];
        setFormData({ email: c.email, password: c.password, role });
        setError('');
    };

    /* ── Render a single field ── */
    const renderField = (field) => {
        if (field.type === 'radio') {
            return (
                <div className="role-selector" key={field.name}>
                    <span className="form-label">{field.label}</span>
                    <div className="role-options">
                        {field.options.map(opt => (
                            <label
                                key={opt.value}
                                className={`role-pill${formData.role === opt.value ? ' active' : ''}`}
                                htmlFor={`role-${opt.value}`}
                            >
                                <input
                                    type="radio"
                                    id={`role-${opt.value}`}
                                    name="role"
                                    value={opt.value}
                                    checked={formData.role === opt.value}
                                    onChange={handleChange}
                                />
                                <span className="pill-icon">
                                    {opt.value === 'student' ? '🎓' : '👨‍🏫'}
                                </span>
                                <span className="pill-label">{opt.label}</span>
                                {formData.role === opt.value && (
                                    <motion.span
                                        className="pill-check"
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ type: 'spring', stiffness: 400 }}
                                    >
                                        ✓
                                    </motion.span>
                                )}
                            </label>
                        ))}
                    </div>
                </div>
            );
        }

        if (field.type === 'password') {
            return (
                <div className="form-group" key={field.name}>
                    <label className="form-label" htmlFor={field.name}>{field.label}</label>
                    <div className="input-wrapper">
                        <input
                            id={field.name}
                            name={field.name}
                            type={showPass ? 'text' : 'password'}
                            className="form-input"
                            placeholder={field.placeholder}
                            value={formData[field.name]}
                            onChange={handleChange}
                            required
                            autoComplete="current-password"
                        />
                        <button
                            type="button"
                            className="toggle-eye"
                            onClick={() => setShowPass(v => !v)}
                            tabIndex={-1}
                            aria-label="Toggle password visibility"
                        >
                            {showPass ? '🙈' : '👁️'}
                        </button>
                    </div>
                </div>
            );
        }

        /* default text / email */
        return (
            <div className="form-group" key={field.name}>
                <label className="form-label" htmlFor={field.name}>{field.label}</label>
                <div className="input-wrapper">
                    <span className="input-icon">✉️</span>
                    <input
                        id={field.name}
                        name={field.name}
                        type={field.type}
                        className="form-input has-icon"
                        placeholder={field.placeholder}
                        value={formData[field.name]}
                        onChange={handleChange}
                        required
                        autoComplete="email"
                    />
                </div>
            </div>
        );
    };

    return (
        <div className="sg-page">
            <Navbar scrolled={scrolled} />

            {/* ── Fullscreen video background ── */}
            <div className="video-bg-wrapper">
                <video
                    className="video-bg"
                    src="/login-bg.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                />
                <div className="video-overlay" />
            </div>

            {/* Hero background */}
            <div className="sg-hero">
                <div className="hero-blob blob-1" />
                <div className="hero-blob blob-2" />
                <div className="hero-blob blob-3" />

                {/* Floating badge strip */}
                <div className="hero-badges">
                    {['10k+ Students', '200+ Faculty', '50+ Programs', 'Ranked #1'].map(b => (
                        <span className="hero-badge" key={b}>{b}</span>
                    ))}
                </div>

                {/* Center card */}
                <div className="sg-hero-content">
                    {/* Text block */}
                    <motion.div
                        className="hero-text"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                    >
                        <h1 className="hero-title">
                            Shaping <span className="highlight">Futures</span><br />
                            Through Excellence
                        </h1>
                        <p className="hero-sub">
                            A world-class education portal for students and faculty.<br />
                            Sign in to your personalised dashboard.
                        </p>
                    </motion.div>

                    {/* Login card */}
                    <motion.div
                        className="login-card"
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.35 }}
                    >
                        {/* Card top stripe */}
                        <div className="card-stripe" />

                        <div className="card-body">
                            <h2 className="card-title">{loginPage.title}</h2>
                            <p className="card-subtitle">{loginPage.subtitle}</p>

                            <form className="login-form" onSubmit={handleSubmit} noValidate>
                                {fields.map(renderField)}

                                <AnimatePresence>
                                    {error && (
                                        <motion.div
                                            className="error-box"
                                            initial={{ opacity: 0, y: -6 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0 }}
                                        >
                                            ⚠️ {error}
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                <motion.button
                                    id="login-submit-btn"
                                    type="submit"
                                    className="login-btn"
                                    disabled={isLoading}
                                    whileHover={{ scale: 1.02, y: -1 }}
                                    whileTap={{ scale: 0.97 }}
                                    style={{
                                        background: button.color,
                                        color: button.textColor,
                                    }}
                                >
                                    {isLoading ? (
                                        <span className="btn-loading">
                                            <span className="spinner" /> Logging in…
                                        </span>
                                    ) : (
                                        <span className="btn-text">
                                            {button.text}
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                                        </span>
                                    )}
                                </motion.button>
                            </form>

                            {/* Demo buttons */}
                            <div className="demo-row">
                                <span className="demo-hint">Quick demo:</span>
                                <button type="button" className="demo-btn demo-student" onClick={() => fillDemo('student')}>
                                    🎓 Student
                                </button>
                                <button type="button" className="demo-btn demo-faculty" onClick={() => fillDemo('faculty')}>
                                    👨‍🏫 Faculty
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Wave divider */}
            <div className="wave-divider">
                <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
                    <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="#f0f4ff"/>
                </svg>
            </div>

            {/* Stats strip */}
            <div className="stats-strip">
                {[
                    { num: '10,000+', label: 'Students Enrolled' },
                    { num: '200+',    label: 'Expert Faculty' },
                    { num: '50+',     label: 'Programs Offered' },
                    { num: '98%',     label: 'Placement Rate' },
                ].map(s => (
                    <div className="stat-item" key={s.label}>
                        <strong>{s.num}</strong>
                        <span>{s.label}</span>
                    </div>
                ))}
            </div>

            {/* ── Footer ── */}
            <footer className="sg-footer">
                <div className="footer-inner">

                    {/* Brand column */}
                    <div className="footer-col footer-brand">
                        <div className="footer-logo">
                            <span className="footer-logo-icon">🎓</span>
                            <span className="footer-logo-text">{navbar.logo}</span>
                        </div>
                        <p className="footer-about">
                            Empowering students and educators with a smart, AI‑driven
                            campus management platform built for the future.
                        </p>
                        <div className="footer-socials">
                            {[
                                { icon: '𝕏', label: 'Twitter',   href: '#' },
                                { icon: 'in', label: 'LinkedIn',  href: '#' },
                                { icon: 'f',  label: 'Facebook',  href: '#' },
                                { icon: '▶',  label: 'YouTube',   href: '#' },
                            ].map(s => (
                                <a key={s.label} href={s.href} className="social-icon" aria-label={s.label}>
                                    {s.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-col">
                        <h4 className="footer-heading">Quick Links</h4>
                        <ul className="footer-links">
                            {['Home', 'Programs', 'About Us', 'Campus Life', 'Testimonials', 'Contact'].map(l => (
                                <li key={l}><a href="#">{l}</a></li>
                            ))}
                        </ul>
                    </div>

                    {/* Portals */}
                    <div className="footer-col">
                        <h4 className="footer-heading">Portals</h4>
                        <ul className="footer-links">
                            <li><a href="http://localhost:5174">🎓 Student Portal</a></li>
                            <li><a href="http://localhost:5175">👨‍🏫 Faculty Portal</a></li>
                            <li><a href="#">📊 Admin Dashboard</a></li>
                            <li><a href="#">📋 Examination Cell</a></li>
                            <li><a href="#">💳 Fee Payment</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="footer-col">
                        <h4 className="footer-heading">Contact Us</h4>
                        <ul className="footer-contact">
                            <li>
                                <span className="contact-icon">📍</span>
                                <span>123 College Road, Knowledge Park,<br/>New Delhi – 110001</span>
                            </li>
                            <li>
                                <span className="contact-icon">📞</span>
                                <span>+91 98765 43210</span>
                            </li>
                            <li>
                                <span className="contact-icon">✉️</span>
                                <span>info@sgeducation.edu.in</span>
                            </li>
                            <li>
                                <span className="contact-icon">🕐</span>
                                <span>Mon – Sat: 8:00 AM – 6:00 PM</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="footer-bottom">
                    <span>© {new Date().getFullYear()} {navbar.logo}. All rights reserved.</span>
                    <div className="footer-bottom-links">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Use</a>
                        <a href="#">Sitemap</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Login;
