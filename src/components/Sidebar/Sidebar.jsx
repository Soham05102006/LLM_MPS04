import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Sidebar.css';

const Sidebar = () => {
    const menuItems = [
        { path: '/home', icon: '🏠', label: 'Home' },
        { path: '/dashboard', icon: '📊', label: 'Dashboard' },
        { path: '/attendance', icon: '📅', label: 'Attendance' },
        { path: '/students', icon: '👥', label: 'Students' },
        { path: '/quiz', icon: '📝', label: 'Quiz Panel' },
        { path: '/complaints', icon: '💬', label: 'Complaints' },
        { path: '/reports', icon: '📈', label: 'Reports' }
    ];

    return (
        <motion.aside
            className="sidebar glass"
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            <div className="sidebar-header">
                <motion.div
                    className="logo"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <span className="logo-icon">🎓</span>
                    <span className="logo-text">LLM SMS</span>
                </motion.div>
            </div>

            <nav className="sidebar-nav">
                {menuItems.map((item, index) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                        {({ isActive }) => (
                            <motion.div
                                className="nav-item-content"
                                initial={{ x: -20, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ x: 5 }}
                            >
                                <span className="nav-icon">{item.icon}</span>
                                <span className="nav-label">{item.label}</span>
                                {isActive && (
                                    <motion.div
                                        className="active-indicator"
                                        layoutId="activeIndicator"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                    />
                                )}
                            </motion.div>
                        )}
                    </NavLink>
                ))}
            </nav>

            <div className="sidebar-footer">
                <p className="footer-text">© 2026 LLM SMS</p>
            </div>
        </motion.aside>
    );
};

export default Sidebar;
