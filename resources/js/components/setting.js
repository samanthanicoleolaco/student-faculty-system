import React, { useState } from 'react';
import '../../sass/setting.scss';

const courses = [
  { name: 'Computer Science', code: 'CS', duration: '4 years', credits: 120, status: 'Active' },
  { name: 'Business Administration', code: 'BA', duration: '4 years', credits: 128, status: 'Active' },
  { name: 'Engineering', code: 'ENG', duration: '4 years', credits: 124, status: 'Active' },
  { name: 'Arts & Literature', code: 'AL', duration: '4 years', credits: 90, status: 'Active' },
  { name: 'Nursing', code: 'NP', duration: '4 years', credits: 120, status: 'Active' },
];

import { createRoot } from 'react-dom/client';

function Setting() {
  const [activeTab, setActiveTab] = useState('course');

  return (
    <div className="setting-page">
      <div className="settings-header">
        <div className="settings-title">
          <span>System Settings <span className="settings-icon">⚙️</span></span>
          <span className="settings-desc">Manage courses, departments, and academic years</span>
        </div>
        <div className="settings-stats">
          <div className="stat-card">
            <span className="stat-label">Active Courses</span>
            <span className="stat-value">4</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Departments</span>
            <span className="stat-value">5</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Current Year</span>
            <span className="stat-value">2024-2025</span>
          </div>
        </div>
      </div>
      <div className="settings-tabs">
        <button className={activeTab === 'course' ? 'active' : ''} onClick={() => setActiveTab('course')}>Course Information</button>
        <button className={activeTab === 'department' ? 'active' : ''} onClick={() => setActiveTab('department')}>Department Information</button>
        <button className={activeTab === 'year' ? 'active' : ''} onClick={() => setActiveTab('year')}>Academic Year Information</button>
      </div>
      <div className="settings-content">
        {activeTab === 'course' && (
          <div className="course-management">
            <div className="course-header">
              <span className="course-title">Course Management</span>
              <span className="course-desc">Add, edit, and archive academic courses</span>
              <button className="add-course-btn">+ Add Course</button>
            </div>
            <table className="course-table">
              <thead>
                <tr>
                  <th>Course Name</th>
                  <th>Code</th>
                  <th>Duration</th>
                  <th>Credits</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {courses.map((course, idx) => (
                  <tr key={idx}>
                    <td>{course.name}</td>
                    <td><span className="course-code">{course.code}</span></td>
                    <td>{course.duration}</td>
                    <td>{course.credits}</td>
                    <td><span className="course-status active">{course.status}</span></td>
                    <td>
                      <span className="action-icon edit" title="Edit"></span>
                      <span className="action-icon archive" title="Archive"></span>
                      <span className="action-icon delete" title="Delete"></span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {activeTab === 'department' && (
          <div className="department-management">
            <span className="coming-soon">Department Information (Coming Soon)</span>
          </div>
        )}
        {activeTab === 'year' && (
          <div className="year-management">
            <span className="coming-soon">Academic Year Information (Coming Soon)</span>
          </div>
        )}
      </div>
    </div>
  );

}

if (document.getElementById('setting-root')) {
  const root = createRoot(document.getElementById('setting-root'));
  root.render(<Setting />);
}
