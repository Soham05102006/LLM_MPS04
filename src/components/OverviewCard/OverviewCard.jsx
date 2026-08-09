import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { countUpVariants } from '../../utils/animations';
import { animateCountUp } from '../../utils/helpers';
import './OverviewCard.css';

const OverviewCard = ({ icon, title, value, trend, color, delay = 0 }) => {
    const [displayValue, setDisplayValue] = useState(0);

    useEffect(() => {
        const timer = animateCountUp(0, value, 1000, setDisplayValue);
        return () => clearInterval(timer);
    }, [value]);

    return (
        <motion.div
            className="overview-card card"
            initial="initial"
            animate="animate"
            variants={countUpVariants}
            transition={{ delay }}
            whileHover={{ scale: 1.05, y: -5 }}
            style={{ borderLeft: `4px solid ${color}` }}
        >
            <div className="card-icon" style={{ background: `${color}20` }}>
                <span style={{ fontSize: '2rem' }}>{icon}</span>
            </div>

            <div className="card-content">
                <h3 className="card-title">{title}</h3>
                <motion.p
                    className="card-value"
                    key={displayValue}
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                >
                    {displayValue}
                </motion.p>

                {trend && (
                    <div className="card-trend" style={{ color: trend > 0 ? 'var(--success-400)' : 'var(--danger-400)' }}>
                        <span>{trend > 0 ? '↑' : '↓'}</span>
                        <span>{Math.abs(trend)}%</span>
                    </div>
                )}
            </div>
        </motion.div>
    );
};

export default OverviewCard;
