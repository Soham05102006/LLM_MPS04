import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Header.css';

const Header = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const getPageTitle = () => {
        const path = location.pathname;

        if (path.startsWith('/students/')) {
            return 'Student Profile';
        }

        switch (path) {
            case '/home': return 'Home';
            case '/dashboard': return 'Dashboard';
            case '/attendance': return 'Attendance Management';
            case '/students': return 'Students';
            case '/quiz': return 'Quiz Panel';
            case '/complaints': return 'Anonymous Complaints';
            case '/reports': return 'Reports';
            default: return 'Dashboard';
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <motion.header
            className="header glass-light"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4 }}
        >
            <div className="header-content">
                <motion.h1
                    className="page-title"
                    key={location.pathname}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                >
                    {getPageTitle()}
                </motion.h1>

                <div className="header-actions">
                    <div className="user-info">
                        <div className="user-avatar">
                            <span>👨‍🏫</span>
                        </div>
                        <div className="user-details">
                            <p className="user-name">{user?.name}</p>
                            <p className="user-role">{user?.role}</p>
                        </div>
                    </div>

                    <motion.button
                        className="btn btn-danger logout-btn"
                        onClick={handleLogout}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <span>🚪</span>
                        <span>Logout</span>
                    </motion.button>
                </div>
            </div>
        </motion.header>
    );
};

export default Header;
