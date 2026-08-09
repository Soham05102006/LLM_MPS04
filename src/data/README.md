# JSON Data Files Structure

This document explains the structure of all JSON data files used in the LLM Student Monitoring System.

---

## 📁 Data Files Overview

All JSON files are located in: `src/data/`

1. **teacherData.json** - Teacher/User information
2. **dashboardStats.json** - Dashboard statistics and trends
3. **studentsData.json** - All student records
4. **quizData.json** - Quiz questions and responses

---

## 1. Teacher Data ([teacherData.json](file:///C:/Users/HP/Desktop/LLM_MPS04/src/data/teacherData.json))

**Purpose**: Store teacher/user authentication and profile information

```json
{
  "teacher": {
    "id": "T001",
    "name": "Dr. Priya Sharma",
    "email": "teacher@school.com",
    "password": "teacher123",
    "subject": "Computer Science",
    "department": "Technology",
    "phone": "+91 98765 43210",
    "joinedDate": "2020-06-15",
    "profilePic": "https://api.dicebear.com/7.x/avataaars/svg?seed=teacher"
  }
}
```

**Fields**:
- `id`: Unique teacher identifier
- `email` & `password`: Login credentials
- `name`, `subject`, `department`: Profile information
- `profilePic`: Avatar URL

---

## 2. Dashboard Statistics ([dashboardStats.json](file:///C:/Users/HP/Desktop/LLM_MPS04/src/data/dashboardStats.json))

**Purpose**: Store real-time dashboard metrics and statistics

### Overview Section
```json
{
  "overview": {
    "totalStudents": 20,
    "presentToday": 18,
    "absentToday": 2,
    "activeInQuiz": 18,
    "atRisk": 4,
    "lastUpdated": "2026-02-07T12:12:50+05:30"
  }
}
```

### Weekly Stats
```json
{
  "weeklyStats": {
    "averageAttendance": 90,
    "bestDay": {
      "day": "Wednesday",
      "percentage": 95
    },
    "lowestDay": {
      "day": "Monday",
      "percentage": 75
    }
  }
}
```

### Recent Activity
```json
{
  "recentActivity": [
    {
      "id": 1,
      "type": "quiz",
      "icon": "📝",
      "title": "Mathematics Quiz completed",
      "timestamp": "2026-02-07T10:12:50+05:30",
      "timeAgo": "2 hours ago"
    }
  ]
}
```

### Attendance Trend (Weekly)
```json
{
  "attendanceTrend": [
    {
      "date": "2026-02-07",
      "day": "Friday",
      "total": 20,
      "present": 18,
      "absent": 2,
      "percentage": 90
    }
  ]
}
```

---

## 3. Students Data ([studentsData.json](file:///C:/Users/HP/Desktop/LLM_MPS04/src/data/studentsData.json))

**Purpose**: Store complete information for all students

### Student Object Structure
```json
{
  "id": "S001",
  "name": "Aarav Kumar",
  "rollNumber": "2024001",
  "class": "10-A",
  "email": "aarav.kumar@school.com",
  "phone": "+91 98765 00001",
  "profilePic": "https://api.dicebear.com/7.x/avataaars/svg?seed=Aarav",
  "attendance": {
    "present": 28,
    "total": 30
  },
  "performance": 85,
  "participation": 90,
  "quizScores": [85, 90, 78, 92, 88],
  "lastActive": "2026-02-07T11:30:00+05:30"
}
```

**Fields**:
- `id`: Unique student identifier (S001-S020)
- `rollNumber`: Student roll number
- `attendance`: Present days out of total classes
- `performance`: Overall performance percentage (0-100)
- `participation`: Participation score (0-100)
- `quizScores`: Array of recent quiz scores
- `lastActive`: Last activity timestamp

### Metadata
```json
{
  "metadata": {
    "totalStudents": 20,
    "class": "10-A",
    "academicYear": "2024-2025",
    "lastUpdated": "2026-02-07T12:12:50+05:30"
  }
}
```

---

## 4. Quiz Data ([quizData.json](file:///C:/Users/HP/Desktop/LLM_MPS04/src/data/quizData.json))

**Purpose**: Store active quiz information and question responses

### Active Quiz Info
```json
{
  "activeQuiz": {
    "id": "Q001",
    "title": "Mathematics - Algebra Quiz",
    "subject": "Mathematics",
    "totalQuestions": 5,
    "activeStudents": 18,
    "timeLimit": 30,
    "startTime": "2026-02-07T11:00:00+05:30",
    "status": "live"
  }
}
```

### Question Structure
```json
{
  "id": 1,
  "question": "What is the value of x in the equation: 2x + 5 = 15?",
  "options": ["x = 3", "x = 5", "x = 7", "x = 10"],
  "correctAnswer": 1,
  "responses": {
    "0": 2,
    "1": 12,
    "2": 3,
    "3": 1
  }
}
```

**Fields**:
- `correctAnswer`: Index of correct option (0-3)
- `responses`: Object mapping option index to number of students who selected it

---

## 📊 How to Use These Files

### Option 1: Import Directly (Current Method)
```javascript
import teacherData from './data/teacherData.json';
import dashboardStats from './data/dashboardStats.json';
import studentsData from './data/studentsData.json';
import quizData from './data/quizData.json';
```

### Option 2: Fetch Dynamically
```javascript
// Fetch teacher data
const response = await fetch('/src/data/teacherData.json');
const teacherData = await response.json();
```

### Option 3: Backend Integration (Future)
When connecting to a real backend:
```javascript
// GET request to API
const response = await fetch('https://api.yourschool.com/students');
const studentsData = await response.json();
```

---

## 🔄 Updating Data

### Manual Update
1. Open the JSON file in your editor
2. Modify the values
3. Save the file
4. The app will automatically reload (Vite hot reload)

### Example: Update Present Students
Edit `dashboardStats.json`:
```json
{
  "overview": {
    "presentToday": 19,  // Changed from 18
    "absentToday": 1     // Changed from 2
  }
}
```

### Example: Add New Student
Edit `studentsData.json`:
```json
{
  "students": [
    // ... existing students
    {
      "id": "S021",
      "name": "New Student",
      "rollNumber": "2024021",
      // ... other fields
    }
  ],
  "metadata": {
    "totalStudents": 21  // Update count
  }
}
```

---

## 🎯 Data Relationships

```
teacherData.json
    ↓
    Used for: Login authentication, Header display

dashboardStats.json
    ↓
    Used for: Dashboard overview cards, Charts, Activity feed

studentsData.json
    ↓
    Used for: Student list, Student profiles, Reports, Charts

quizData.json
    ↓
    Used for: Quiz panel, Live monitoring, Question analytics
```

---

## 📝 Field Descriptions

### Student Risk Calculation
A student is "at risk" if:
- Attendance < 75% OR
- Performance < 70%

### Performance Calculation
Performance is based on:
- Quiz scores average
- Assignment completion
- Class participation

### Attendance Percentage
```
Attendance % = (Present Days / Total Days) × 100
```

---

## 🔐 Security Notes

**Important**: In production:
- ❌ Never store passwords in plain text JSON
- ✅ Use backend authentication with hashed passwords
- ✅ Store sensitive data in secure databases
- ✅ Use environment variables for API keys

---

## 📅 Timestamp Format

All timestamps use ISO 8601 format with timezone:
```
"2026-02-07T12:12:50+05:30"
```

- Date: 2026-02-07
- Time: 12:12:50
- Timezone: +05:30 (IST)

---

## 🎨 Profile Pictures

Using DiceBear API for avatars:
```
https://api.dicebear.com/7.x/avataaars/svg?seed={name}
```

You can replace with:
- Real photo URLs
- Local image paths
- Other avatar services

---

## ✅ Validation Rules

### Student Data
- `id`: Must be unique (S001-S999)
- `attendance.present`: Must be ≤ `attendance.total`
- `performance`: 0-100
- `participation`: 0-100
- `quizScores`: Array of numbers (0-100)

### Quiz Data
- `correctAnswer`: Must be 0-3 (index of options array)
- `responses`: Keys must be "0", "1", "2", "3"

---

## 📦 File Sizes

Current file sizes:
- `teacherData.json`: ~0.3 KB
- `dashboardStats.json`: ~1.5 KB
- `studentsData.json`: ~6 KB
- `quizData.json`: ~1.2 KB

**Total**: ~9 KB of data

---

## 🚀 Next Steps

To connect to a real backend:

1. Create REST API endpoints
2. Replace JSON imports with API calls
3. Add loading states
4. Implement error handling
5. Add data caching

Example API structure:
```
GET  /api/teacher
GET  /api/students
GET  /api/students/:id
GET  /api/dashboard/stats
GET  /api/quiz/active
POST /api/quiz/response
```
