import React from 'react';

const Badge = ({ type = 'info', children }) => {
    return (
        <span className={`sp-badge ${type}`}>
            {children}
        </span>
    );
};

export default Badge;
