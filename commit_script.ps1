git init
git add .gitignore package.json package-lock.json vite.config.js index.html .agent public
git commit -m "Initialize project structure and config files"
git branch -M main

git add src/main.jsx src/App.jsx src/styles
git commit -m "Setup main entry point and global styles"

git add src/utils
git commit -m "Setup utils"

git add src/data/mockData.js src/data/dashboardStats.json src/data/studentsData.json src/data/teacherData.json src/data/README.md
git commit -m "Add mock data for dashboard and users"

git add src/data/studentPortalData.json src/data/quizData.json src/data/enhancedStudentsData.json src/data/complaintsData.json
git commit -m "Add mock data for student portal and complaints"

git add src/context
git commit -m "Setup authentication context"

git add src/components/Header src/components/Sidebar
git commit -m "Add Header and Sidebar components"

git add src/components/OverviewCard src/components/HealthIndicator src/components/Chart
git commit -m "Add dashboard overview and chart components"

git add src/components/StudentCard src/components/StudentList src/components/AttendanceCalendar
git commit -m "Add student and attendance components"

git add src/components/QuizMonitor src/components/StudentPortal
git commit -m "Add quiz monitor and student portal components"

git add src/pages/Login
git commit -m "Login completed"

git add src/pages/Dashboard
git commit -m "Dashboard completed"

git add src/pages/Students src/pages/StudentProfile
git commit -m "Students and Student Profile pages completed"

git add src/pages/Attendance src/pages/Reports src/pages/Home src/pages/QuizPanel src/pages/Complaints
git commit -m "Other faculty pages completed"

git add src/pages/StudentPortal
git commit -m "Student portal views completed"

git add interface/student/package.json interface/student/package-lock.json interface/student/vite.config.js interface/student/index.html interface/student/public
git commit -m "Initialize student interface project structure"

git add interface/student/src/main.jsx interface/student/src/App.jsx interface/student/src/index.css interface/student/src/App.css interface/student/src/styles
git commit -m "Student interface main entry and styles"

git add interface/student/src/components interface/student/src/data
git commit -m "Student interface components and data"

git add interface/student/src/pages/StudentDashboard.jsx interface/student/src/pages/StudentLayout.jsx interface/student/src/pages/StudentProfilePage.jsx
git commit -m "Student interface dashboard and layout"

git add interface/student/src/pages
git commit -m "Student interface other pages completed"

git add interface/faculty
git commit -m "Faculty interface completed"

git add COMPLAINTS_FEATURE.md
git commit -m "Add complaints feature documentation"

# Catch anything else missed
git add .
git commit -m "Final polish and minor tweaks"

git remote add origin https://github.com/Soham05102006/LLM_MPS04.git
git push -u origin main --force
