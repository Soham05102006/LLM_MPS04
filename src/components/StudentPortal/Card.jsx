import React from 'react';

const Card = ({ title, subtitle, icon, children, className = '', headerAction }) => {
    return (
        <div className={`sp-card ${className}`}>
            {(title || icon) && (
                <div className="sp-card-header">
                    <div>
                        {title && <h3 className="sp-card-title">{icon && <span style={{ marginRight: 8 }}>{icon}</span>}{title}</h3>}
                        {subtitle && <p className="sp-card-subtitle">{subtitle}</p>}
                    </div>
                    {headerAction && <div>{headerAction}</div>}
                </div>
            )}
            {children}
        </div>
    );
};

export default Card;
