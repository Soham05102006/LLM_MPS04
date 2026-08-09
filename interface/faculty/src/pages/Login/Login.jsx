import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import './Login.css';

const Login = () => {
    const [userType, setUserType] = useState('faculty'); // 'student' or 'faculty'
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        rollNumber: '',
        branch: '',
        year: ''
    });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    const branches = ['Computer Science', 'Electronics', 'Mechanical', 'Civil', 'Electrical'];
    const years = ['1st Year', '2nd Year', '3rd Year', '4th Year'];

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        if (userType === 'faculty') {
            // Faculty login validation
            if (formData.email === 'teacher@school.com' && formData.password === 'teacher123') {
                login({
                    name: 'Dr. Sarah Johnson',
                    email: formData.email,
                    role: 'Teacher',
                    userType: 'faculty'
                });
                navigate('/home');
            } else {
                setError('Invalid faculty credentials');
            }
        } else {
            // Student login validation
            if (!formData.rollNumber || !formData.branch || !formData.year) {
                setError('Please fill in all student details');
                setIsLoading(false);
                return;
            }

            // Demo student login (you can add more validation here)
            if (formData.rollNumber && formData.password === 'student123') {
                login({
                    name: `Student ${formData.rollNumber}`,
                    email: `${formData.rollNumber}@school.com`,
                    role: 'Student',
                    userType: 'student',
                    rollNumber: formData.rollNumber,
                    branch: formData.branch,
                    year: formData.year
                });
                navigate('/home');
            } else {
                setError('Invalid student credentials');
            }
        }

        setIsLoading(false);
    };

    return (
        <div className="login-page">
            <motion.div
                className="login-background"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
            >
                <div className="gradient-orb orb-1"></div>
                <div className="gradient-orb orb-2"></div>
                <div className="gradient-orb orb-3"></div>
            </motion.div>

            <motion.div
                className="login-container"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
            >
                <motion.div
                    className="login-logo"
                    animate={{
                        y: [0, -10, 0],
                        rotate: [0, 5, -5, 0]
                    }}
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                >
                    🎓
                </motion.div>

                <h1 className="login-title">LLM Student Monitoring System</h1>
                <p className="login-subtitle">Sign in to continue</p>

                {/* User Type Selection */}
                <div className="user-type-selector">
                    <motion.button
                        className={`type-btn ${userType === 'faculty' ? 'active' : ''}`}
                        onClick={() => {
                            setUserType('faculty');
                            setFormData({ email: '', password: '', rollNumber: '', branch: '', year: '' });
                            setError('');
                        }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <span className="type-icon">👨‍🏫</span>
                        <span>Faculty</span>
                    </motion.button>
                    <motion.button
                        className={`type-btn ${userType === 'student' ? 'active' : ''}`}
                        onClick={() => {
                            setUserType('student');
                            setFormData({ email: '', password: '', rollNumber: '', branch: '', year: '' });
                            setError('');
                        }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <span className="type-icon">🎓</span>
                        <span>Student</span>
                    </motion.button>
                </div>

                <form onSubmit={handleSubmit} className="login-form">
                    <AnimatePresence mode="wait">
                        {userType === 'faculty' ? (
                            <motion.div
                                key="faculty-form"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                transition={{ duration: 0.3 }}
                            >
                                <div className="form-group">
                                    <label htmlFor="email">Email Address</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        className="input"
                                        placeholder="teacher@school.com"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="faculty-password">Password</label>
                                    <input
                                        type="password"
                                        id="faculty-password"
                                        name="password"
                                        className="input"
                                        placeholder="Enter your password"
                                        value={formData.password}
                                        onChange={handleInputChange}
                                        required
                                        autoComplete="current-password"
                                    />
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="student-form"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                transition={{ duration: 0.3 }}
                            >
                                <div className="form-group">
                                    <label htmlFor="rollNumber">Roll Number</label>
                                    <input
                                        type="text"
                                        id="rollNumber"
                                        name="rollNumber"
                                        className="input"
                                        placeholder="e.g., CS001"
                                        value={formData.rollNumber}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="branch">Branch</label>
                                    <select
                                        id="branch"
                                        name="branch"
                                        className="input select-input"
                                        value={formData.branch}
                                        onChange={handleInputChange}
                                        required
                                    >
                                        <option value="">Select Branch</option>
                                        {branches.map(branch => (
                                            <option key={branch} value={branch}>{branch}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="year">Year</label>
                                    <select
                                        id="year"
                                        name="year"
                                        className="input select-input"
                                        value={formData.year}
                                        onChange={handleInputChange}
                                        required
                                    >
                                        <option value="">Select Year</option>
                                        {years.map(year => (
                                            <option key={year} value={year}>{year}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="student-password">Password</label>
                                    <input
                                        type="password"
                                        id="student-password"
                                        name="password"
                                        className="input"
                                        placeholder="Enter your password"
                                        value={formData.password}
                                        onChange={handleInputChange}
                                        required
                                        autoComplete="current-password"
                                    />
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <AnimatePresence>
                        {error && (
                            <motion.div
                                className="error-message"
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                            >
                                ⚠️ {error}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <motion.button
                        type="submit"
                        className="btn btn-primary login-btn"
                        disabled={isLoading}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        {isLoading ? (
                            <>
                                <span className="spinner-small"></span>
                                Signing in...
                            </>
                        ) : (
                            'Sign In'
                        )}
                    </motion.button>
                </form>

                <div className="demo-credentials">
                    <p className="demo-title">Demo Credentials:</p>
                    <div className="demo-options">
                        <div className="demo-option">
                            <strong>Faculty:</strong>
                            <span>teacher@school.com / teacher123</span>
                        </div>
                        <div className="demo-option">
                            <strong>Student:</strong>
                            <span>Any Roll No. / student123</span>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
