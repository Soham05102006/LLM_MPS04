import React from 'react';
import data from '../data/studentData.json';

const StudentProfilePage = () => {
    const { student } = data;

    return (
        <div>
            {/* Hero */}
            <div className="sp-profile-hero">
                <img
                    className="sp-profile-avatar"
                    src={student.profilePic}
                    alt={student.name}
                    onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(student.name)}&background=ffffff&color=2563eb&size=84`; }}
                />
                <div className="sp-profile-hero-info">
                    <h2>{student.name}</h2>
                    <p>PRN: {student.prn} · Roll No: {student.rollNo}</p>
                    <div className="sp-profile-hero-tags">
                        {[student.branch, student.year, `Section ${student.section}`, `CGPA: ${student.academic.cgpa}`].map(t => (
                            <span key={t} className="sp-profile-tag">{t}</span>
                        ))}
                    </div>
                </div>
            </div>

            <div className="sp-grid-2 sp-section">
                {/* Personal Info */}
                <div className="sp-card">
                    <div className="sp-card-header"><h3 className="sp-card-title">👤 Personal Information</h3></div>
                    <div className="sp-info-grid">
                        {[
                            ['Full Name', student.name],
                            ['PRN Number', student.prn],
                            ['Date of Birth', new Date(student.dob).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })],
                            ['Blood Group', student.bloodGroup],
                            ['Category', student.category],
                            ['Admission Year', student.admissionYear],
                        ].map(([label, val]) => (
                            <div key={label} className="sp-info-item"><label>{label}</label><p>{val}</p></div>
                        ))}
                    </div>
                    <div className="sp-info-item" style={{ marginTop: 10 }}>
                        <label>Address</label><p>{student.address}</p>
                    </div>
                </div>

                {/* Contact & Parent */}
                <div className="sp-card">
                    <div className="sp-card-header"><h3 className="sp-card-title">📞 Contact Details</h3></div>
                    <div className="sp-info-grid">
                        <div className="sp-info-item"><label>Email</label><p>{student.email}</p></div>
                        <div className="sp-info-item"><label>Phone</label><p>{student.phone}</p></div>
                    </div>

                    <div className="sp-section-label" style={{ marginTop: 16 }}>Parent / Guardian Details</div>
                    <div className="sp-info-grid">
                        {[
                            ["Father's Name", student.parent.fatherName],
                            ["Father's Phone", student.parent.fatherPhone],
                            ["Father's Occupation", student.parent.fatherOccupation],
                            ["Mother's Name", student.parent.motherName],
                            ["Mother's Phone", student.parent.motherPhone],
                            ["Mother's Occupation", student.parent.motherOccupation],
                            ["Guardian Email", student.parent.guardianEmail],
                            ["Annual Income", student.parent.annualIncome],
                        ].map(([label, val]) => (
                            <div key={label} className="sp-info-item"><label>{label}</label><p>{val}</p></div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Academic Table */}
            <div className="sp-card">
                <div className="sp-card-header"><h3 className="sp-card-title">🎓 Academic Information</h3></div>
                <div className="sp-table-wrap">
                    <table className="sp-table">
                        <thead><tr><th>Field</th><th>Details</th></tr></thead>
                        <tbody>
                            {[
                                ['Branch / Programme', student.branch],
                                ['Current Year', student.year],
                                ['Current Semester', student.semester],
                                ['Division / Section', `${student.division} · Section ${student.section}`],
                                ['Roll Number', student.rollNo],
                            ].map(([f, v]) => <tr key={f}><td>{f}</td><td><strong>{v}</strong></td></tr>)}
                            <tr><td>CGPA</td><td><strong style={{ color: '#16a34a' }}>{student.academic.cgpa}</strong></td></tr>
                            <tr><td>Current SGPA</td><td><strong style={{ color: '#2563eb' }}>{student.academic.sgpa}</strong></td></tr>
                            <tr><td>Credits Completed</td><td>{student.academic.completedCredits} / {student.academic.totalCredits}</td></tr>
                            <tr>
                                <td>Active Backlogs</td>
                                <td>
                                    <span className={`sp-badge ${student.academic.backlogs === 0 ? 'success' : 'danger'}`}>
                                        {student.academic.backlogs === 0 ? 'No Backlogs' : `${student.academic.backlogs} Backlog(s)`}
                                    </span>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default StudentProfilePage;
