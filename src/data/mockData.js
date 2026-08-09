import { randomInRange, getLastNDays } from '../utils/helpers.js';

// Mock Students Data
export const studentsData = [
    {
        id: 1,
        name: 'Aarav Sharma',
        rollNumber: 'CS001',
        email: 'aarav@school.com',
        class: '10-A',
        profilePic: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aarav',
        attendance: { present: 88, total: 100 },
        performance: 92,
        participation: 85,
        quizScores: [85, 90, 88, 92, 87]
    },
    {
        id: 2,
        name: 'Diya Patel',
        rollNumber: 'CS002',
        email: 'diya@school.com',
        class: '10-A',
        profilePic: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Diya',
        attendance: { present: 95, total: 100 },
        performance: 95,
        participation: 90,
        quizScores: [92, 95, 93, 96, 94]
    },
    {
        id: 3,
        name: 'Arjun Kumar',
        rollNumber: 'CS003',
        email: 'arjun@school.com',
        class: '10-A',
        profilePic: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Arjun',
        attendance: { present: 72, total: 100 },
        performance: 68,
        participation: 60,
        quizScores: [65, 70, 68, 72, 66]
    },
    {
        id: 4,
        name: 'Ananya Singh',
        rollNumber: 'CS004',
        email: 'ananya@school.com',
        class: '10-A',
        profilePic: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ananya',
        attendance: { present: 90, total: 100 },
        performance: 88,
        participation: 92,
        quizScores: [88, 90, 85, 92, 89]
    },
    {
        id: 5,
        name: 'Vihaan Reddy',
        rollNumber: 'CS005',
        email: 'vihaan@school.com',
        class: '10-A',
        profilePic: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Vihaan',
        attendance: { present: 85, total: 100 },
        performance: 82,
        participation: 78,
        quizScores: [80, 85, 82, 84, 79]
    },
    {
        id: 6,
        name: 'Saanvi Gupta',
        rollNumber: 'CS006',
        email: 'saanvi@school.com',
        class: '10-A',
        profilePic: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Saanvi',
        attendance: { present: 92, total: 100 },
        performance: 94,
        participation: 88,
        quizScores: [90, 95, 92, 96, 93]
    },
    {
        id: 7,
        name: 'Aditya Verma',
        rollNumber: 'CS007',
        email: 'aditya@school.com',
        class: '10-A',
        profilePic: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aditya',
        attendance: { present: 65, total: 100 },
        performance: 58,
        participation: 55,
        quizScores: [55, 60, 58, 62, 56]
    },
    {
        id: 8,
        name: 'Isha Mehta',
        rollNumber: 'CS008',
        email: 'isha@school.com',
        class: '10-A',
        profilePic: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Isha',
        attendance: { present: 88, total: 100 },
        performance: 90,
        participation: 86,
        quizScores: [88, 92, 89, 91, 87]
    },
    {
        id: 9,
        name: 'Kabir Joshi',
        rollNumber: 'CS009',
        email: 'kabir@school.com',
        class: '10-A',
        profilePic: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kabir',
        attendance: { present: 78, total: 100 },
        performance: 75,
        participation: 70,
        quizScores: [72, 78, 75, 77, 73]
    },
    {
        id: 10,
        name: 'Myra Nair',
        rollNumber: 'CS010',
        email: 'myra@school.com',
        class: '10-A',
        profilePic: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Myra',
        attendance: { present: 94, total: 100 },
        performance: 96,
        participation: 94,
        quizScores: [94, 97, 95, 98, 96]
    },
    {
        id: 11,
        name: 'Reyansh Desai',
        rollNumber: 'CS011',
        email: 'reyansh@school.com',
        class: '10-B',
        profilePic: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Reyansh',
        attendance: { present: 82, total: 100 },
        performance: 80,
        participation: 76,
        quizScores: [78, 82, 80, 83, 79]
    },
    {
        id: 12,
        name: 'Kiara Shah',
        rollNumber: 'CS012',
        email: 'kiara@school.com',
        class: '10-B',
        profilePic: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kiara',
        attendance: { present: 90, total: 100 },
        performance: 92,
        participation: 89,
        quizScores: [90, 93, 91, 94, 92]
    },
    {
        id: 13,
        name: 'Vivaan Iyer',
        rollNumber: 'CS013',
        email: 'vivaan@school.com',
        class: '10-B',
        profilePic: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Vivaan',
        attendance: { present: 70, total: 100 },
        performance: 65,
        participation: 62,
        quizScores: [62, 68, 65, 70, 64]
    },
    {
        id: 14,
        name: 'Aanya Pillai',
        rollNumber: 'CS014',
        email: 'aanya@school.com',
        class: '10-B',
        profilePic: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aanya',
        attendance: { present: 96, total: 100 },
        performance: 98,
        participation: 95,
        quizScores: [96, 99, 97, 100, 98]
    },
    {
        id: 15,
        name: 'Ishaan Rao',
        rollNumber: 'CS015',
        email: 'ishaan@school.com',
        class: '10-B',
        profilePic: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ishaan',
        attendance: { present: 86, total: 100 },
        performance: 84,
        participation: 82,
        quizScores: [82, 86, 84, 87, 83]
    },
    {
        id: 16,
        name: 'Navya Krishnan',
        rollNumber: 'CS016',
        email: 'navya@school.com',
        class: '10-B',
        profilePic: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Navya',
        attendance: { present: 92, total: 100 },
        performance: 90,
        participation: 88,
        quizScores: [88, 92, 90, 93, 89]
    },
    {
        id: 17,
        name: 'Atharv Menon',
        rollNumber: 'CS017',
        email: 'atharv@school.com',
        class: '10-B',
        profilePic: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Atharv',
        attendance: { present: 68, total: 100 },
        performance: 62,
        participation: 58,
        quizScores: [60, 65, 62, 66, 61]
    },
    {
        id: 18,
        name: 'Pari Bhat',
        rollNumber: 'CS018',
        email: 'pari@school.com',
        class: '10-B',
        profilePic: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Pari',
        attendance: { present: 88, total: 100 },
        performance: 86,
        participation: 84,
        quizScores: [84, 88, 86, 89, 85]
    },
    {
        id: 19,
        name: 'Shaurya Nambiar',
        rollNumber: 'CS019',
        email: 'shaurya@school.com',
        class: '10-B',
        profilePic: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Shaurya',
        attendance: { present: 80, total: 100 },
        performance: 78,
        participation: 74,
        quizScores: [76, 80, 78, 81, 77]
    },
    {
        id: 20,
        name: 'Riya Srinivasan',
        rollNumber: 'CS020',
        email: 'riya@school.com',
        class: '10-B',
        profilePic: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Riya',
        attendance: { present: 94, total: 100 },
        performance: 93,
        participation: 91,
        quizScores: [91, 95, 93, 96, 94]
    }
];

// Generate attendance records for last 7 days
export const generateWeeklyAttendance = () => {
    const days = getLastNDays(7);
    return days.map(date => ({
        date: date.toISOString(),
        present: randomInRange(15, 20),
        absent: randomInRange(0, 5),
        total: 20
    }));
};

// Generate monthly attendance for a student
export const generateMonthlyAttendance = (studentId) => {
    const days = getLastNDays(30);
    return days.map(date => ({
        date: date.toISOString(),
        status: Math.random() > 0.15 ? 'present' : 'absent' // 85% attendance rate
    }));
};

// Mock Quiz Data
export const quizData = {
    id: 1,
    title: 'Mathematics Quiz - Chapter 5',
    totalQuestions: 5,
    activeStudents: 18,
    questions: [
        {
            id: 1,
            question: 'What is the derivative of x²?',
            options: ['x', '2x', 'x²', '2'],
            correctAnswer: 1,
            responses: {
                0: 2,  // 2 students chose option A
                1: 12, // 12 students chose option B (correct)
                2: 3,  // 3 students chose option C
                3: 1   // 1 student chose option D
            }
        },
        {
            id: 2,
            question: 'Solve: 2x + 5 = 15',
            options: ['x = 5', 'x = 10', 'x = 7.5', 'x = 20'],
            correctAnswer: 0,
            responses: {
                0: 14,
                1: 2,
                2: 1,
                3: 1
            }
        },
        {
            id: 3,
            question: 'What is the value of π (pi) approximately?',
            options: ['3.14', '2.71', '1.41', '1.73'],
            correctAnswer: 0,
            responses: {
                0: 16,
                1: 1,
                2: 0,
                3: 1
            }
        },
        {
            id: 4,
            question: 'What is the area of a circle with radius 5?',
            options: ['25π', '10π', '5π', '15π'],
            correctAnswer: 0,
            responses: {
                0: 10,
                1: 5,
                2: 2,
                3: 1
            }
        },
        {
            id: 5,
            question: 'Simplify: (x + 2)(x - 2)',
            options: ['x² - 4', 'x² + 4', 'x² - 2', 'x² + 2'],
            correctAnswer: 0,
            responses: {
                0: 13,
                1: 3,
                2: 1,
                3: 1
            }
        }
    ]
};

// Dashboard Statistics
export const dashboardStats = {
    totalStudents: 20,
    presentToday: 18,
    absentToday: 2,
    activeInQuiz: 18,
    atRisk: 4
};

// Weekly attendance data for charts
export const weeklyAttendanceData = generateWeeklyAttendance();

// Get student by ID
export const getStudentById = (id) => {
    return studentsData.find(student => student.id === parseInt(id));
};

// Get students at risk
export const getStudentsAtRisk = () => {
    return studentsData.filter(student => {
        const attendancePercent = (student.attendance.present / student.attendance.total) * 100;
        return attendancePercent < 75 || student.performance < 70;
    });
};

// Get present students today
export const getPresentStudents = () => {
    // Simulate: randomly select students as present
    return studentsData.filter(() => Math.random() > 0.1); // 90% present
};
