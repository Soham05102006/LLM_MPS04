import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check if user is already logged in (from localStorage)
        const storedUser = localStorage.getItem('portal_session');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    /**
     * login(userData) — accepts any user object.
     * Also accepts the legacy (email, password) signature for backwards compat.
     */
    const login = (emailOrUserData, password) => {
        // Legacy two-arg call: login(email, password)
        if (typeof emailOrUserData === 'string') {
            const email = emailOrUserData;
            if (email === 'faculty@college.edu' && password === 'faculty123') {
                const userData = { email, name: 'Dr. Sarah Johnson', role: 'faculty' };
                setUser(userData);
                localStorage.setItem('portal_session', JSON.stringify(userData));
                return { success: true };
            }
            if (email === 'student@college.edu' && password === 'student123') {
                const userData = { email, name: 'Alex Student', role: 'student' };
                setUser(userData);
                localStorage.setItem('portal_session', JSON.stringify(userData));
                return { success: true };
            }
            return { success: false, error: 'Invalid credentials' };
        }

        // Object call: login({ email, role, name, … })
        setUser(emailOrUserData);
        localStorage.setItem('portal_session', JSON.stringify(emailOrUserData));
        return { success: true };
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('portal_session');
    };

    const value = {
        user,
        login,
        logout,
        loading,
        isAuthenticated: !!user,
        isFaculty: user?.role === 'faculty',
        isStudent: user?.role === 'student',
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
