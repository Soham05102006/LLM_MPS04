import React from 'react';

const ProgressBar = ({ label, value, max = 100, showPercent = true }) => {
    const pct = Math.min(100, Math.round((value / max) * 100));
    const colorClass = pct >= 75 ? 'good' : pct >= 60 ? 'warning' : 'danger';

    return (
        <div className="sp-progress-wrap">
            <div className="sp-progress-label">
                <span>{label}</span>
                {showPercent && (
                    <span style={{ color: pct < 75 ? '#dc2626' : '#1e293b' }}>
                        {pct}%
                    </span>
                )}
            </div>
            <div className="sp-progress-bar">
                <div
                    className={`sp-progress-fill ${colorClass}`}
                    style={{ width: `${pct}%` }}
                />
            </div>
        </div>
    );
};

export default ProgressBar;
