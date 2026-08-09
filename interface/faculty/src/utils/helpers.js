// Helper Functions

// Format date to readable string
export const formatDate = (date) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(date).toLocaleDateString('en-US', options);
};

// Format date to short format (MM/DD)
export const formatShortDate = (date) => {
    const d = new Date(date);
    return `${d.getMonth() + 1}/${d.getDate()}`;
};

// Calculate percentage
export const calculatePercentage = (part, total) => {
    if (total === 0) return 0;
    return Math.round((part / total) * 100);
};

// Calculate attendance percentage
export const calculateAttendance = (present, total) => {
    return calculatePercentage(present, total);
};

// Determine risk level based on attendance and performance
export const calculateRiskLevel = (attendancePercent, performancePercent) => {
    const avgScore = (attendancePercent + performancePercent) / 2;

    if (avgScore >= 75) return 'low';
    if (avgScore >= 50) return 'medium';
    return 'high';
};

// Get risk level color
export const getRiskColor = (level) => {
    switch (level) {
        case 'low':
            return 'var(--success-500)';
        case 'medium':
            return 'var(--warning-500)';
        case 'high':
            return 'var(--danger-500)';
        default:
            return 'var(--gray-500)';
    }
};

// Get risk level text
export const getRiskText = (level) => {
    switch (level) {
        case 'low':
            return 'Good';
        case 'medium':
            return 'Average';
        case 'high':
            return 'Needs Attention';
        default:
            return 'Unknown';
    }
};

// Get health status based on metrics
export const getHealthStatus = (attendance, performance, participation) => {
    const avgScore = (attendance + performance + participation) / 3;

    if (avgScore >= 80) {
        return {
            status: 'Good',
            color: 'var(--success-500)',
            description: 'Regular attendance, consistent performance, active participation'
        };
    } else if (avgScore >= 60) {
        return {
            status: 'Average',
            color: 'var(--warning-500)',
            description: 'Moderate attendance, stable performance, passive participation'
        };
    } else {
        return {
            status: 'Needs Attention',
            color: 'var(--danger-500)',
            description: 'Irregular attendance, declining performance, needs support'
        };
    }
};

// Generate random number in range
export const randomInRange = (min, max) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
};

// Get last N days
export const getLastNDays = (n) => {
    const days = [];
    for (let i = n - 1; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        days.push(date);
    }
    return days;
};

// Get month calendar days
export const getMonthDays = (year, month) => {
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const days = [];

    for (let i = 1; i <= lastDay.getDate(); i++) {
        days.push(new Date(year, month, i));
    }

    return days;
};

// Debounce function
export const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

// Count up animation helper
export const animateCountUp = (start, end, duration, callback) => {
    const startTime = Date.now();
    const range = end - start;

    const timer = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const current = Math.floor(start + range * progress);

        callback(current);

        if (progress === 1) {
            clearInterval(timer);
        }
    }, 16); // ~60fps

    return timer;
};

// Get students at risk (low attendance or performance)
export const getStudentsAtRisk = (students) => {
    return students.filter(student => {
        const attendancePercent = calculateAttendance(student.attendance.present, student.attendance.total);
        return attendancePercent < 75 || student.performance < 70;
    });
};

