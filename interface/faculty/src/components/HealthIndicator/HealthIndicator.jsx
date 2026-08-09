import React from 'react';
import { motion } from 'framer-motion';
import { scaleIn } from '../../utils/animations';
import { getHealthStatus } from '../../utils/helpers';
import './HealthIndicator.css';

const HealthIndicator = ({ attendance, performance, participation }) => {
    const health = getHealthStatus(attendance, performance, participation);
    const avgScore = Math.round((attendance + performance + participation) / 3);

    return (
        <motion.div
            className="health-indicator card"
            variants={scaleIn}
            initial="initial"
            animate="animate"
        >
            <h3 className="health-title">Learning Health Status</h3>

            <div className="health-ring-container">
                <svg className="health-ring" viewBox="0 0 120 120">
                    <circle
                        className="ring-background"
                        cx="60"
                        cy="60"
                        r="50"
                        fill="none"
                        stroke="rgba(255, 255, 255, 0.1)"
                        strokeWidth="10"
                    />
                    <motion.circle
                        className="ring-progress"
                        cx="60"
                        cy="60"
                        r="50"
                        fill="none"
                        stroke={health.color}
                        strokeWidth="10"
                        strokeLinecap="round"
                        strokeDasharray={`${2 * Math.PI * 50}`}
                        initial={{ strokeDashoffset: 2 * Math.PI * 50 }}
                        animate={{ strokeDashoffset: 2 * Math.PI * 50 * (1 - avgScore / 100) }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                    />
                </svg>
                <div className="health-score">
                    <motion.span
                        className="score-value"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.5, type: "spring" }}
                    >
                        {avgScore}%
                    </motion.span>
                </div>
            </div>

            <div className="health-status" style={{ color: health.color }}>
                <span className="status-icon">
                    {health.status === 'Good' ? '✅' : health.status === 'Average' ? '⚠️' : '❌'}
                </span>
                <span className="status-text">{health.status}</span>
            </div>

            <p className="health-description">{health.description}</p>

            <div className="health-metrics">
                <div className="metric">
                    <span className="metric-label">Attendance</span>
                    <span className="metric-value">{attendance}%</span>
                </div>
                <div className="metric">
                    <span className="metric-label">Performance</span>
                    <span className="metric-value">{performance}%</span>
                </div>
                <div className="metric">
                    <span className="metric-label">Participation</span>
                    <span className="metric-value">{participation}%</span>
                </div>
            </div>
        </motion.div>
    );
};

export default HealthIndicator;
