import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom';
import '../../sass/student.scss';

function StudentManagement() {
  const [currentUser, setCurrentUser] = useState({
    name: 'Loading...',
    email: 'Loading...',
    role: 'student'
  });

  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('All Courses');
  const [selectedDepartment, setSelectedDepartment] = useState('All Departments');
  const [courses, setCourses] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const [formData, setFormData] = useState({
    first_name: '',
    middle_name: '',
    last_name: '',
    sex: '',
    date_of_birth: '',
    student_id: '',
    course_id: '',
    year_level: '',
    date_enrolled: '',
    department_id: '',
    email: '',
    phone: '',
    address: ''
  });

  // Fetch current user
  useEffect(() => {
    fetch('/api/user/current', {
      method: 'GET',
      credentials: 'include',
      headers: { 'Accept': 'application/json' }
    })
      .then(response => response.json())
      .then(data => {
        if (data.user) {
          setCurrentUser(data.user);
        }
      })
      .catch(err => {
        console.error('User API Error:', err);
        setCurrentUser({
          name: 'User',
          email: 'user@example.com',
          role: 'student'
        });
      });
  }, []);

  // Fetch students, courses, and departments
  useEffect(() => {
    fetchStudents();
    fetchCourses();
    fetchDepartments();
  }, [searchTerm, selectedCourse, selectedDepartment]);

  const fetchStudents = () => {
    setLoading(true);
    const params = new URLSearchParams({
      search: searchTerm,
      course: selectedCourse !== 'All Courses' ? selectedCourse : '',
      department: selectedDepartment !== 'All Departments' ? selectedDepartment : ''
    });

    fetch(`/api/students?${params}`, {
      credentials: 'include',
      headers: { 'Accept': 'application/json' }
    })
      .then(response => response.json())
      .then(data => {
        setStudents(Array.isArray(data) ? data : data.students || []);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching students:', err);
        setStudents([]);
        setLoading(false);
      });
  };

  const fetchCourses = () => {
    fetch('/api/courses', {
      credentials: 'include',
      headers: { 'Accept': 'application/json' }
    })
      .then(response => response.json())
      .then(data => {
        setCourses(Array.isArray(data) ? data : data.courses || []);
      })
      .catch(err => console.error('Error fetching courses:', err));
  };

  const fetchDepartments = () => {
    fetch('/api/departments', {
      credentials: 'include',
      headers: { 'Accept': 'application/json' }
    })
      .then(response => response.json())
      .then(data => {
        setDepartments(Array.isArray(data) ? data : data.departments || []);
      })
      .catch(err => console.error('Error fetching departments:', err));
  };

  const handleAddStudent = (e) => {
    e.preventDefault();
    setShowAddModal(true);
  };

  const handleEditStudent = (student) => {
    setEditingStudent(student);
    setFormData(student);
    setShowEditModal(true);
  };

  const handleCloseModal = () => {
    setShowAddModal(false);
    setShowEditModal(false);
    setEditingStudent(null);
    setFormData({
      first_name: '',
      middle_name: '',
      last_name: '',
      sex: '',
      date_of_birth: '',
      student_id: '',
      course_id: '',
      year_level: '',
      date_enrolled: '',
      department_id: '',
      email: '',
      phone: '',
      address: ''
    });
  };

  const handleFormChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === 'file') {
      setFormData(prev => ({
        ...prev,
        [name]: files[0] // Store the file object
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmitForm = (e) => {
    e.preventDefault();
    
    // Create FormData for multipart/form-data submission (needed for file uploads)
    const form = new FormData();
    
    // Add all form fields
    Object.keys(formData).forEach(key => {
      if (formData[key]) {
        form.append(key, formData[key]);
      }
    });

    // Determine the URL and method based on edit mode
    const url = editingStudent ? `/api/student/${editingStudent.id}` : '/api/student';
    const method = editingStudent ? 'PUT' : 'POST';

    fetch(url, {
      method: method,
      credentials: 'include',
      body: form,
      headers: {
        'Accept': 'application/json',
        'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content || ''
      }
    })
      .then(response => response.json())
      .then(data => {
        if (data.data || data.message) {
          alert(data.message || 'Student saved successfully!');
          handleCloseModal();
          fetchStudents();
        } else if (data.errors) {
          alert('Error: ' + JSON.stringify(data.errors));
        }
      })
      .catch(err => {
        console.error('Error:', err);
        alert('Error saving student: ' + err.message);
      });
  };

  const handleLogout = () => {
    fetch('/logout', { method: 'POST', credentials: 'include' })
      .then(() => {
        window.location.href = '/';
      })
      .catch(err => console.error('Logout error:', err));
  };

  const getInitials = (firstName, lastName) => {
    return ((firstName || 'U')[0] + (lastName || 'U')[0]).toUpperCase();
  };

  return (
    <div className="student-management">
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="logo-section">
          <img src="/images/school-logo.png" alt="EduOne" className="logo" />
          <h2>EduOne</h2>
        </div>

        <div className="user-profile">
          <div className="avatar" style={{ background: '#016690' }}>
            {getInitials(currentUser.name || 'U', '')}
          </div>
          <div className="user-info">
            <h4>{currentUser.name}</h4>
            <p>{currentUser.email}</p>
            <span className="role-badge">{currentUser.role}</span>
          </div>
        </div>

        <nav className="nav-menu">
          <ul>
            <li><a href="/dashboard">Dashboard</a></li>
            <li><a href="/faculty">Faculty</a></li>
            <li className="active"><a href="/student">Student</a></li>
            <li><a href="/archive">Archive</a></li>
            <li><a href="/reports">Reports</a></li>
            <li><a href="/setting">Setting</a></li>
            <li><a href="/profile">My Profile</a></li>
          </ul>
        </nav>

        <button className="sign-out" onClick={handleLogout}>
          Sign Out
        </button>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Header */}
        <header className="header">
          <div className="header-left">
            <button className="toggle-sidebar" onClick={() => setSidebarOpen(!sidebarOpen)}>
              ☰
            </button>
            <h1>Student</h1>
          </div>
          <div className="header-right">
            <div className="user-badge">
              <div className="avatar-small" style={{ background: '#3D566E' }}>
                {getInitials(currentUser.name || 'U', '')}
              </div>
              <span>{currentUser.name}</span>
              <span className="role">{currentUser.role}</span>
            </div>
          </div>
        </header>

        {/* Content */}
        <section className="content">
          {/* Stats - ABOVE the title, outside the box */}
          <div className="stats-grid">
            <div className="stat-card">
              <div>
                <h3>Total Students</h3>
                <p className="stat-number">{students.length}</p>
              </div>
              <div className="stat-icon">👥</div>
            </div>
            <div className="stat-card">
              <div>
                <h3>All Courses</h3>
                <p className="stat-number">{courses.length}</p>
              </div>
              <div className="stat-icon">📚</div>
            </div>
            <div className="stat-card">
              <div>
                <h3>Departments</h3>
                <p className="stat-number">{departments.length}</p>
              </div>
              <div className="stat-icon">🏢</div>
            </div>
          </div>

          {/* Title Section */}
          <div className="title-section">
            <div>
              <h2>Student Management</h2>
              <p>Manage student records and academic information</p>
            </div>
            <div className="active-badge">{students.length} Active</div>
          </div>

          {/* Controls */}
          <div className="controls">
            <div className="search-box">
              <input
                type="text"
                placeholder="Search students by name, email, or student ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <select
              className="filter-select"
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
            >
              <option>All Courses</option>
              <option>Arts & Literature</option>
              <option>Business Administration</option>    
              <option>Computer Science</option>
              <option>Engineering</option>
              <option>Nursing</option>
              {courses.map(course => (
                <option key={course.id} value={course.name}>{course.name}</option>
              ))}
            </select>

            <select
              className="filter-select"
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
            >
              <option>All Departments</option>
              <option>Arts & Literature</option>
              <option>Business</option>
              <option>Computer Science</option>
              <option>Engineering</option>
              <option>Nursing</option>
              {departments.map(dept => (
                <option key={dept.id} value={dept.name}>{dept.name}</option>
              ))}
            </select>

            <button className="btn-add-student" onClick={handleAddStudent}>
              + Add Students
            </button>
          </div>

          {/* Students Grid */}
          <div className="students-grid">
            {loading ? (
              <p>Loading students...</p>
            ) : students.length === 0 ? (
              <p>No students found</p>
            ) : (
              students.map(student => (
                <div key={student.id} className="student-card">
                  <div className="card-avatar">
                    {getInitials(student.first_name, student.last_name)}
                  </div>
                  <h3>{student.first_name} {student.last_name}</h3>
                  <p className="student-id">ID: {student.student_id}</p>
                  <p className="email">{student.email}</p>
                  <div className="badges">
                    <span className="badge-course">{student.course_name || 'N/A'}</span>
                    <span className="badge-year">{student.year_level || 'N/A'}</span>
                  </div>
                  <p className="dept-label">Department:</p>
                  <p className="dept-value">{student.department_name || 'N/A'}</p>
                  <div className="card-actions">
                    <button className="btn-edit" onClick={() => handleEditStudent(student)}>
                      Edit
                    </button>
                    <button className="btn-archive">Archive</button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </main>

      {/* Add/Edit Modal */}
      {(showAddModal || showEditModal) && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{showEditModal ? 'Edit Student' : 'Add New Student'}</h2>
              <p>{showEditModal ? 'Update the student information below.' : 'Fill in the details to add a new student to the system.'}</p>
              <button className="close-btn" onClick={handleCloseModal}>×</button>
            </div>

            <form onSubmit={handleSubmitForm} className="modal-form">
              {/* Profile Picture */}
              <div className="form-section">
                <label>Profile Picture</label>
                <input
                  type="file"
                  name="profile_photo"
                  accept="image/*"
                  onChange={handleFormChange}
                  className="form-control"
                />
                <small className="text-muted d-block mt-2">Max file size: 5MB. Supported formats: JPG, PNG, GIF</small>
              </div>

              {/* Personal Info */}
              <div className="form-section">
                <h3>Personal Info</h3>
                <div className="form-row">
                  <input
                    type="text"
                    name="first_name"
                    placeholder="First Name"
                    value={formData.first_name}
                    onChange={handleFormChange}
                  />
                  <input
                    type="text"
                    name="middle_name"
                    placeholder="Middle Name"
                    value={formData.middle_name}
                    onChange={handleFormChange}
                  />
                  <input
                    type="text"
                    name="last_name"
                    placeholder="Last Name"
                    value={formData.last_name}
                    onChange={handleFormChange}
                  />
                </div>
                <div className="form-row">
                  <input
                    type="date"
                    name="date_of_birth"
                    placeholder="Date of Birth"
                    value={formData.date_of_birth}
                    onChange={handleFormChange}
                  />
                  <select
                    name="sex"
                    value={formData.sex}
                    onChange={handleFormChange}
                  >
                    <option value="">Sex</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
              </div>

              {/* Academic Info */}
              <div className="form-section">
                <h3>Academic Info</h3>
                <div className="form-row">
                  <input
                    type="text"
                    name="student_id"
                    placeholder="Student ID"
                    value={formData.student_id}
                    onChange={handleFormChange}
                  />
                  <select
                    name="course_id"
                    value={formData.course_id}
                    onChange={handleFormChange}
                  >
                    <option value="">Course</option>
                    {courses.map(course => (
                      <option key={course.id} value={course.id}>{course.name}</option>
                    ))}
                  </select>
                </div>
                <div className="form-row">
                  <select
                    name="year_level"
                    value={formData.year_level}
                    onChange={handleFormChange}
                  >
                    <option value="">Year Level</option>
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                    <option value="4th Year">4th Year</option>
                  </select>
                  <select
                    name="department_id"
                    value={formData.department_id}
                    onChange={handleFormChange}
                  >
                    <option value="">Department</option>
                    {departments.map(dept => (
                      <option key={dept.id} value={dept.id}>{dept.name}</option>
                    ))}
                  </select>
                </div>
                <input
                  type="date"
                  name="date_enrolled"
                  placeholder="Date Enrolled"
                  value={formData.date_enrolled}
                  onChange={handleFormChange}
                />
              </div>

              {/* Contact Info */}
              <div className="form-section">
                <h3>Contact Info</h3>
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleFormChange}
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleFormChange}
                />
              </div>

              {/* Address */}
              <div className="form-section">
                <h3>Address</h3>
                <input
                  type="text"
                  name="address"
                  placeholder="Address"
                  value={formData.address}
                  onChange={handleFormChange}
                />
              </div>

              {/* Buttons */}
              <div className="form-actions">
                <button type="button" className="btn-cancel" onClick={handleCloseModal}>
                  Cancel
                </button>
                <button type="submit" className="btn-submit">
                  {showEditModal ? 'Update Student' : 'Add Student'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// Mount the component
const root = document.getElementById('student-root');
if (root) {
  ReactDOM.render(<StudentManagement />, root);
}

export default StudentManagement;
