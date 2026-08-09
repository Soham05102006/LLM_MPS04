import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { pageVariants, staggerContainer, staggerItem } from '../../utils/animations';
import './Home.css';

const Home = () => {
    const navigate = useNavigate();
    const { user } = useAuth();

    const features = [
        {
            icon: '📊',
            title: 'Dashboard',
            description: 'View overall statistics and analytics',
            path: '/dashboard',
            color: 'var(--primary-500)'
        },
        {
            icon: '📅',
            title: 'Attendance',
            description: 'Manage student attendance records',
            path: '/attendance',
            color: 'var(--success-500)'
        },
        {
            icon: '👥',
            title: 'Students',
            description: 'View and manage student profiles',
            path: '/students',
            color: 'var(--secondary-500)'
        },
        {
            icon: '📝',
            title: 'Quiz Panel',
            description: 'Create and monitor quizzes',
            path: '/quiz',
            color: 'var(--accent-500)'
        },
        {
            icon: '💬',
            title: 'Complaints',
            description: 'Review student complaints',
            path: '/complaints',
            color: 'var(--warning-500)'
        },
        {
            icon: '📈',
            title: 'Reports',
            description: 'Generate and view reports',
            path: '/reports',
            color: 'var(--danger-500)'
        }
    ];

    return (
        <motion.div
            className="home-page"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
        >
            {/* Hero Section */}
            <div className="home-hero">
                <motion.div
                    className="hero-content"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h1 className="hero-title">
                        Welcome back, <span className="hero-name">{user?.name}</span>! 👋
                    </h1>
                    <p className="hero-subtitle">
                        Manage your students, track attendance, and monitor academic progress all in one place.
                    </p>
                </motion.div>

                <motion.div
                    className="hero-stats"
                    variants={staggerContainer}
                    initial="initial"
                    animate="animate"
                >
                    <motion.div className="stat-card" variants={staggerItem}>
                        <div className="stat-icon">🎓</div>
                        <div className="stat-info">
                            <h3>20</h3>
                            <p>Total Students</p>
                        </div>
                    </motion.div>
                    <motion.div className="stat-card" variants={staggerItem}>
                        <div className="stat-icon">✅</div>
                        <div className="stat-info">
                            <h3>18</h3>
                            <p>Present Today</p>
                        </div>
                    </motion.div>
                    <motion.div className="stat-card" variants={staggerItem}>
                        <div className="stat-icon">📝</div>
                        <div className="stat-info">
                            <h3>5</h3>
                            <p>Active Quizzes</p>
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Features Grid */}
            <div className="home-features">
                <h2 className="features-title">Quick Access</h2>
                <motion.div
                    className="features-grid"
                    variants={staggerContainer}
                    initial="initial"
                    animate="animate"
                >
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.path}
                            className="feature-card"
                            variants={staggerItem}
                            whileHover={{ scale: 1.05, y: -5 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => navigate(feature.path)}
                        >
                            <div className="feature-icon" style={{ color: feature.color }}>
                                {feature.icon}
                            </div>
                            <h3 className="feature-title">{feature.title}</h3>
                            <p className="feature-description">{feature.description}</p>
                            <div className="feature-arrow" style={{ color: feature.color }}>
                                →
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            {/* Quick Actions */}
            <div className="home-actions">
                <h2 className="actions-title">Quick Actions</h2>
                <div className="actions-grid">
                    <motion.button
                        className="action-btn primary"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => navigate('/attendance')}
                    >
                        <span className="action-icon">📅</span>
                        <span>Mark Attendance</span>
                    </motion.button>
                    <motion.button
                        className="action-btn secondary"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => navigate('/quiz')}
                    >
                        <span className="action-icon">📝</span>
                        <span>Create Quiz</span>
                    </motion.button>
                    <motion.button
                        className="action-btn accent"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => navigate('/reports')}
                    >
                        <span className="action-icon">📊</span>
                        <span>View Reports</span>
                    </motion.button>
                </div>
            </div>
        </motion.div>
    );
};

export default Home;
