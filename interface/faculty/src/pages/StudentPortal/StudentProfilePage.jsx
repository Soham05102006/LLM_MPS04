import React from 'react';
import Card from '../../components/StudentPortal/Card';
import Badge from '../../components/StudentPortal/Badge';
import data from '../../data/studentPortalData.json';

const StudentProfilePage = () => {
    const { student } = data;

    return (
        <div>
            {/* Profile Hero */}
            <div className="sp-profile-hero">
                <img
                    className="sp-profile-avatar"
                    src={student.profilePic}
                    alt={student.name}
                    onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${student.name}&background=ffffff&color=2563eb&size=90`; }}
                />
                <div className="sp-profile-hero-info">
                    <h2>{student.name}</h2>
                    <p>PRN: {student.prn} · Roll No: {student.rollNo}</p>
                    <div className="sp-profile-hero-badges">
                        <span className="sp-profile-hero-badge">{student.branch}</span>
                        <span className="sp-profile-hero-badge">{student.year}</span>
                        <span className="sp-profile-hero-badge">Section {student.section}</span>
                        <span className="sp-profile-hero-badge">CGPA: {student.academic.cgpa}</span>
                    </div>
                </div>
            </div>

            <div className="sp-grid-2 sp-section">
                {/* Personal Details */}
                <Card title="Personal Information" icon="👤">
                    <div className="sp-info-grid">
                        <div className="sp-info-item">
                            <label>Full Name</label>
                            <p>{student.name}</p>
                        </div>
                        <div className="sp-info-item">
                            <label>PRN Number</label>
                            <p>{student.prn}</p>
                        </div>
                        <div className="sp-info-item">
                            <label>Date of Birth</label>
                            <p>{new Date(student.dob).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                        </div>
                        <div className="sp-info-item">
                            <label>Blood Group</label>
                            <p>{student.bloodGroup}</p>
                        </div>
                        <div className="sp-info-item">
                            <label>Category</label>
                            <p>{student.category}</p>
                        </div>
                        <div className="sp-info-item">
                            <label>Admission Year</label>
                            <p>{student.admissionYear}</p>
                        </div>
                    </div>
                    <div className="sp-info-item" style={{ marginTop: 12 }}>
                        <label>Address</label>
                        <p>{student.address}</p>
                    </div>
                </Card>

                {/* Contact Details */}
                <Card title="Contact Details" icon="📞">
                    <div className="sp-info-grid">
                        <div className="sp-info-item">
                            <label>Email Address</label>
                            <p>{student.email}</p>
                        </div>
                        <div className="sp-info-item">
                            <label>Phone Number</label>
                            <p>{student.phone}</p>
                        </div>
                    </div>

                    <div style={{ marginTop: 20 }}>
                        <h4 style={{ fontSize: 13, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', margin: '0 0 12px' }}>
                            Parent / Guardian Details
                        </h4>
                        <div className="sp-info-grid">
                            <div className="sp-info-item">
                                <label>Father's Name</label>
                                <p>{student.parent.fatherName}</p>
                            </div>
                            <div className="sp-info-item">
                                <label>Father's Phone</label>
                                <p>{student.parent.fatherPhone}</p>
                            </div>
                            <div className="sp-info-item">
                                <label>Father's Occupation</label>
                                <p>{student.parent.fatherOccupation}</p>
                            </div>
                            <div className="sp-info-item">
                                <label>Mother's Name</label>
                                <p>{student.parent.motherName}</p>
                            </div>
                            <div className="sp-info-item">
                                <label>Mother's Phone</label>
                                <p>{student.parent.motherPhone}</p>
                            </div>
                            <div className="sp-info-item">
                                <label>Mother's Occupation</label>
                                <p>{student.parent.motherOccupation}</p>
                            </div>
                            <div className="sp-info-item">
                                <label>Guardian Email</label>
                                <p>{student.parent.guardianEmail}</p>
                            </div>
                            <div className="sp-info-item">
                                <label>Annual Income</label>
                                <p>{student.parent.annualIncome}</p>
                            </div>
                        </div>
                    </div>
                </Card>
            </div>

            {/* Academic Information */}
            <Card title="Academic Information" icon="🎓">
                <div className="sp-table-wrap">
                    <table className="sp-table">
                        <thead>
                            <tr>
                                <th>Field</th>
                                <th>Details</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr><td>Branch / Programme</td><td><strong>{student.branch}</strong></td></tr>
                            <tr><td>Current Year</td><td>{student.year}</td></tr>
                            <tr><td>Current Semester</td><td>{student.semester}</td></tr>
                            <tr><td>Division / Section</td><td>{student.division} · Section {student.section}</td></tr>
                            <tr><td>Roll Number</td><td>{student.rollNo}</td></tr>
                            <tr><td>CGPA</td><td><strong style={{ color: '#16a34a' }}>{student.academic.cgpa}</strong></td></tr>
                            <tr><td>Current SGPA</td><td><strong style={{ color: '#2563eb' }}>{student.academic.sgpa}</strong></td></tr>
                            <tr><td>Credits Completed</td><td>{student.academic.completedCredits} / {student.academic.totalCredits}</td></tr>
                            <tr><td>Active Backlogs</td><td><Badge type={student.academic.backlogs === 0 ? 'success' : 'danger'}>{student.academic.backlogs === 0 ? 'No Backlogs' : `${student.academic.backlogs} Backlog(s)`}</Badge></td></tr>
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};

export default StudentProfilePage;
