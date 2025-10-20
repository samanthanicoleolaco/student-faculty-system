var React = require('react');
var ReactDOM = require('react-dom');
var useLastLogin = require('./hooks/useLastLogin');

require('../../sass/student.scss');

import Router from './Router';
const navItemsList = (Router && Router.navItems) ? Router.navItems : [];

function StudentManagement() {
    var useState = React.useState;
    var useEffect = React.useEffect;
    
    const lastLogin = useLastLogin();

    // State management
    const [students, setStudents] = useState([]);
    const [stats, setStats] = useState({ total: 0, courses: 0, departments: 0 });
    const [courses, setCourses] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // Filter states
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCourse, setSelectedCourse] = useState('');
    const [selectedDepartment, setSelectedDepartment] = useState('');
    
    // Modal states
    const [showModal, setShowModal] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [currentStudent, setCurrentStudent] = useState(null);
    
    // Form data
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        student_id: '',
        course_id: '',
        department_id: '',
        year_level: '',
        enrollment_date: ''
    });

    // Fetch stats on mount
    useEffect(function() {
        fetchStats();
    }, []);

    // Fetch options on mount
    useEffect(function() {
        fetchOptions();
    }, []);

    // Fetch students when filters change
    useEffect(function() {
        fetchStudents();
    }, [searchTerm, selectedCourse, selectedDepartment]);

    const fetchStats = async function() {
        try {
            const response = await fetch('/api/students/stats');
            if (response.ok) {
                const data = await response.json();
                setStats(data);
            }
        } catch (error) {
            console.error('Error fetching stats:', error);
        }
    };

    const fetchOptions = async function() {
        try {
            const response = await fetch('/api/students/options');
            if (response.ok) {
                const data = await response.json();
                setCourses(data.courses || []);
                setDepartments(data.departments || []);
            }
        } catch (error) {
            console.error('Error fetching options:', error);
        }
    };

    const fetchStudents = async function() {
        setLoading(true);
        try {
            const params = new URLSearchParams();
            if (searchTerm) params.append('search', searchTerm);
            if (selectedCourse) params.append('course', selectedCourse);
            if (selectedDepartment) params.append('department', selectedDepartment);

            const response = await fetch('/api/students?' + params.toString());
            if (response.ok) {
                const data = await response.json();
                setStudents(data);
            }
        } catch (error) {
            console.error('Error fetching students:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddStudent = function() {
        setIsEditMode(false);
        setCurrentStudent(null);
        setFormData({
            first_name: '',
            last_name: '',
            email: '',
            phone: '',
            student_id: '',
            course_id: '',
            department_id: '',
            year_level: '',
            enrollment_date: ''
        });
        setShowModal(true);
    };

    const handleEditStudent = function(student) {
        setIsEditMode(true);
        setCurrentStudent(student);
        setFormData({
            first_name: student.first_name,
            last_name: student.last_name,
            email: student.email,
            phone: student.phone || '',
            student_id: student.student_id,
            course_id: student.course_id || '',
            department_id: student.department_id || '',
            year_level: student.year_level || '',
            enrollment_date: student.enrollment_date || ''
        });
        setShowModal(true);
    };

    const handleDeleteStudent = async function(id) {
        if (!confirm('Are you sure you want to delete this student?')) return;
        
        try {
            const response = await fetch('/api/students/' + id, {
                method: 'DELETE',
                headers: {
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').content
                }
            });
            
            if (response.ok) {
                fetchStudents();
                fetchStats();
                alert('Student deleted successfully!');
            }
        } catch (error) {
            console.error('Error deleting student:', error);
            alert('Error deleting student');
        }
    };

    const handleSubmit = async function(e) {
        e.preventDefault();
        
        const url = isEditMode ? '/api/students/' + currentStudent.id : '/api/students';
        const method = isEditMode ? 'PUT' : 'POST';
        
        try {
            const response = await fetch(url, {
                method: method,
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').content
                },
                body: JSON.stringify(formData)
            });
            
            if (response.ok) {
                setShowModal(false);
                fetchStudents();
                fetchStats();
                alert(isEditMode ? 'Student updated successfully!' : 'Student added successfully!');
            } else {
                const errorData = await response.json();
                alert('Error: ' + (errorData.message || 'Failed to save student'));
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            alert('Error submitting form');
        }
    };

    const handleInputChange = function(e) {
        const name = e.target.name;
        const value = e.target.value;
        setFormData(function(prev) {
            var updated = {};
            for (var key in prev) {
                updated[key] = prev[key];
            }
            updated[name] = value;
            return updated;
        });
    };

    const getInitials = function(firstName, lastName) {
        var first = (firstName && firstName.charAt(0)) || '';
        var last = (lastName && lastName.charAt(0)) || '';
        return (first + last).toUpperCase();
    };

    const getCourseName = function(courseId) {
        var course = courses.find(function(c) { return c.id === courseId; });
        return course ? course.course_name : 'N/A';
    };

    const getDepartmentName = function(deptId) {
        var dept = departments.find(function(d) { return d.id === deptId; });
        return dept ? dept.department_name : 'N/A';
    };

    return React.createElement('div', { className: 'student-page' },
        // Sidebar
        React.createElement('aside', { className: 'sidebar' },
            React.createElement('div', { className: 'sidebar-header' },
                React.createElement('div', { className: 'logo' }, 'SIS'),
                React.createElement('div', { className: 'system-name' }, 'Student Information')
            ),
            
            React.createElement('nav', { className: 'nav-menu' },
                navItemsList.map(function(item) {
                    return React.createElement('a', {
                        key: item.id,
                        href: item.path,
                        className: 'nav-item' + (item.id === 'students' ? ' active' : ''),
                        onClick: function(e) {
                            e.preventDefault();
                            Router.navigateTo(item.path);
                        }
                    },
                        React.createElement('span', { className: 'nav-icon' }, item.icon),
                        React.createElement('span', null, item.label)
                    );
                })
            ),
            
            lastLogin && React.createElement('div', { className: 'last-login' },
                React.createElement('span', null, 'Last login: ' + lastLogin)
            )
        ),

        // Main content
        React.createElement('main', { className: 'main-content' },
            // Stats cards
            React.createElement('div', { className: 'stats-cards' },
                React.createElement('div', { className: 'stat-card' },
                    React.createElement('div', { className: 'stat-content' },
                        React.createElement('div', { className: 'stat-title' }, 'Total Students'),
                        React.createElement('div', { className: 'stat-value' }, stats.total)
                    ),
                    React.createElement('div', { className: 'stat-icon' },
                        React.createElement('svg', { className: 'icon', fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor' },
                            React.createElement('path', {
                                strokeLinecap: 'round',
                                strokeLinejoin: 'round',
                                strokeWidth: 2,
                                d: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z'
                            })
                        )
                    )
                ),
                React.createElement('div', { className: 'stat-card' },
                    React.createElement('div', { className: 'stat-content' },
                        React.createElement('div', { className: 'stat-title' }, 'All Courses'),
                        React.createElement('div', { className: 'stat-value' }, stats.courses)
                    ),
                    React.createElement('div', { className: 'stat-icon' },
                        React.createElement('svg', { className: 'icon', fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor' },
                            React.createElement('path', {
                                strokeLinecap: 'round',
                                strokeLinejoin: 'round',
                                strokeWidth: 2,
                                d: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253'
                            })
                        )
                    )
                ),
                React.createElement('div', { className: 'stat-card' },
                    React.createElement('div', { className: 'stat-content' },
                        React.createElement('div', { className: 'stat-title' }, 'Departments'),
                        React.createElement('div', { className: 'stat-value' }, stats.departments)
                    ),
                    React.createElement('div', { className: 'stat-icon' },
                        React.createElement('svg', { className: 'icon', fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor' },
                            React.createElement('path', {
                                strokeLinecap: 'round',
                                strokeLinejoin: 'round',
                                strokeWidth: 2,
                                d: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4'
                            })
                        )
                    )
                )
            ),

            // Student section
            React.createElement('div', { className: 'student-section' },
                React.createElement('div', { className: 'section-header' },
                    React.createElement('div', { className: 'section-title-group' },
                        React.createElement('svg', { className: 'section-icon', fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor' },
                            React.createElement('path', {
                                strokeLinecap: 'round',
                                strokeLinejoin: 'round',
                                strokeWidth: 2,
                                d: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z'
                            })
                        ),
                        React.createElement('div', null,
                            React.createElement('h2', { className: 'section-title' }, 'Student Management'),
                            React.createElement('p', { className: 'section-subtitle' }, 'Manage student records and academic information')
                        )
                    ),
                    React.createElement('span', { className: 'active-badge' }, students.length + ' Active')
                ),

                // Controls bar
                React.createElement('div', { className: 'controls-bar' },
                    React.createElement('div', { className: 'search-box' },
                        React.createElement('svg', { className: 'search-icon', fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor' },
                            React.createElement('path', {
                                strokeLinecap: 'round',
                                strokeLinejoin: 'round',
                                strokeWidth: 2,
                                d: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'
                            })
                        ),
                        React.createElement('input', {
                            type: 'text',
                            className: 'search-input',
                            placeholder: 'Search students by name, email, or student ID...',
                            value: searchTerm,
                            onChange: function(e) { setSearchTerm(e.target.value); }
                        })
                    ),
                    React.createElement('select', {
                        className: 'course-filter',
                        value: selectedCourse,
                        onChange: function(e) { setSelectedCourse(e.target.value); }
                    },
                        React.createElement('option', { value: '' }, 'All Courses'),
                        courses.map(function(course) {
                            return React.createElement('option', { key: course.id, value: course.id }, course.course_name);
                        })
                    ),
                    React.createElement('select', {
                        className: 'department-filter',
                        value: selectedDepartment,
                        onChange: function(e) { setSelectedDepartment(e.target.value); }
                    },
                        React.createElement('option', { value: '' }, 'All Departments'),
                        departments.map(function(dept) {
                            return React.createElement('option', { key: dept.id, value: dept.id }, dept.department_name);
                        })
                    ),
                    React.createElement('button', {
                        className: 'btn-add-student',
                        onClick: handleAddStudent
                    },
                        React.createElement('svg', { className: 'btn-icon', fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor' },
                            React.createElement('path', {
                                strokeLinecap: 'round',
                                strokeLinejoin: 'round',
                                strokeWidth: 2,
                                d: 'M12 4v16m8-8H4'
                            })
                        ),
                        'Add Students'
                    )
                ),

                // Student grid
                loading ? 
                    React.createElement('div', { className: 'loading' }, 'Loading students...') :
                    students.length === 0 ?
                        React.createElement('div', { className: 'no-data' }, 'No students found. Click "Add Students" to get started.') :
                        React.createElement('div', { className: 'student-grid' },
                            students.map(function(student) {
                                return React.createElement('div', { key: student.id, className: 'student-card' },
                                    React.createElement('div', { className: 'student-avatar' },
                                        getInitials(student.first_name, student.last_name)
                                    ),
                                    React.createElement('div', { className: 'student-info' },
                                        React.createElement('h3', { className: 'student-name' },
                                            student.first_name + ' ' + student.last_name
                                        ),
                                        React.createElement('p', { className: 'student-id' }, 'ID: ' + student.student_id)
                                    ),
                                    React.createElement('div', { className: 'student-badges' },
                                        React.createElement('span', { className: 'badge badge-course' },
                                            getCourseName(student.course_id)
                                        ),
                                        student.year_level && React.createElement('span', { className: 'badge badge-year' },
                                            student.year_level + (student.year_level == '1' ? 'st' : student.year_level == '2' ? 'nd' : student.year_level == '3' ? 'rd' : 'th') + ' Year'
                                        )
                                    ),
                                    React.createElement('div', { className: 'student-contact' },
                                        React.createElement('div', { className: 'contact-item' },
                                            React.createElement('svg', { className: 'contact-icon', fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor' },
                                                React.createElement('path', {
                                                    strokeLinecap: 'round',
                                                    strokeLinejoin: 'round',
                                                    strokeWidth: 2,
                                                    d: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z'
                                                })
                                            ),
                                            React.createElement('span', null, student.email)
                                        ),
                                        student.phone && React.createElement('div', { className: 'contact-item' },
                                            React.createElement('svg', { className: 'contact-icon', fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor' },
                                                React.createElement('path', {
                                                    strokeLinecap: 'round',
                                                    strokeLinejoin: 'round',
                                                    strokeWidth: 2,
                                                    d: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z'
                                                })
                                            ),
                                            React.createElement('span', null, student.phone)
                                        )
                                    ),
                                    React.createElement('div', { className: 'student-department' },
                                        React.createElement('strong', null, 'Department: '),
                                        getDepartmentName(student.department_id)
                                    ),
                                    React.createElement('div', { className: 'student-actions' },
                                        React.createElement('button', {
                                            className: 'btn-edit',
                                            onClick: function() { handleEditStudent(student); },
                                            title: 'Edit Student'
                                        },
                                            React.createElement('svg', { className: 'icon', fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor' },
                                                React.createElement('path', {
                                                    strokeLinecap: 'round',
                                                    strokeLinejoin: 'round',
                                                    strokeWidth: 2,
                                                    d: 'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z'
                                                })
                                            )
                                        ),
                                        React.createElement('button', {
                                            className: 'btn-delete',
                                            onClick: function() { handleDeleteStudent(student.id); },
                                            title: 'Delete Student'
                                        },
                                            React.createElement('svg', { className: 'icon', fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor' },
                                                React.createElement('path', {
                                                    strokeLinecap: 'round',
                                                    strokeLinejoin: 'round',
                                                    strokeWidth: 2,
                                                    d: 'M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16'
                                                })
                                            )
                                        )
                                    )
                                );
                            })
                        )
            )
        ),

        // Modal
        showModal && React.createElement('div', { className: 'modal-overlay', onClick: function() { setShowModal(false); } },
            React.createElement('div', {
                className: 'modal-content',
                onClick: function(e) { e.stopPropagation(); }
            },
                React.createElement('div', { className: 'modal-header' },
                    React.createElement('div', null,
                        React.createElement('h2', null, isEditMode ? 'Edit Student' : 'Add New Student'),
                        React.createElement('p', { className: 'modal-subtitle' },
                            isEditMode ? 'Update student information' : 'Fill in the details to add a new student'
                        )
                    ),
                    React.createElement('button', {
                        className: 'modal-close',
                        onClick: function() { setShowModal(false); }
                    },
                        React.createElement('svg', { className: 'icon', fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor' },
                            React.createElement('path', {
                                strokeLinecap: 'round',
                                strokeLinejoin: 'round',
                                strokeWidth: 2,
                                d: 'M6 18L18 6M6 6l12 12'
                            })
                        )
                    )
                ),
                React.createElement('form', { className: 'student-form', onSubmit: handleSubmit },
                    React.createElement('div', { className: 'form-section' },
                        React.createElement('h3', { className: 'section-heading' }, 'Personal Information'),
                        React.createElement('div', { className: 'form-row' },
                            React.createElement('div', { className: 'form-group' },
                                React.createElement('label', null, 'First Name'),
                                React.createElement('input', {
                                    type: 'text',
                                    name: 'first_name',
                                    value: formData.first_name,
                                    onChange: handleInputChange,
                                    required: true,
                                    placeholder: 'Enter first name'
                                })
                            ),
                            React.createElement('div', { className: 'form-group' },
                                React.createElement('label', null, 'Last Name'),
                                React.createElement('input', {
                                    type: 'text',
                                    name: 'last_name',
                                    value: formData.last_name,
                                    onChange: handleInputChange,
                                    required: true,
                                    placeholder: 'Enter last name'
                                })
                            ),
                            React.createElement('div', { className: 'form-group' },
                                React.createElement('label', null, 'Student ID'),
                                React.createElement('input', {
                                    type: 'text',
                                    name: 'student_id',
                                    value: formData.student_id,
                                    onChange: handleInputChange,
                                    required: true,
                                    placeholder: 'e.g., STU001'
                                })
                            )
                        ),
                        React.createElement('div', { className: 'form-row' },
                            React.createElement('div', { className: 'form-group' },
                                React.createElement('label', null, 'Email Address'),
                                React.createElement('input', {
                                    type: 'email',
                                    name: 'email',
                                    value: formData.email,
                                    onChange: handleInputChange,
                                    required: true,
                                    placeholder: 'student@example.com'
                                })
                            ),
                            React.createElement('div', { className: 'form-group' },
                                React.createElement('label', null, 'Phone Number'),
                                React.createElement('input', {
                                    type: 'tel',
                                    name: 'phone',
                                    value: formData.phone,
                                    onChange: handleInputChange,
                                    placeholder: '+1-555-1234'
                                })
                            )
                        )
                    ),
                    React.createElement('div', { className: 'form-section' },
                        React.createElement('h3', { className: 'section-heading' }, 'Academic Information'),
                        React.createElement('div', { className: 'form-row' },
                            React.createElement('div', { className: 'form-group' },
                                React.createElement('label', null, 'Course'),
                                React.createElement('select', {
                                    name: 'course_id',
                                    value: formData.course_id,
                                    onChange: handleInputChange,
                                    required: true
                                },
                                    React.createElement('option', { value: '' }, 'Select Course'),
                                    courses.map(function(course) {
                                        return React.createElement('option', { key: course.id, value: course.id }, course.course_name);
                                    })
                                )
                            ),
                            React.createElement('div', { className: 'form-group' },
                                React.createElement('label', null, 'Department'),
                                React.createElement('select', {
                                    name: 'department_id',
                                    value: formData.department_id,
                                    onChange: handleInputChange,
                                    required: true
                                },
                                    React.createElement('option', { value: '' }, 'Select Department'),
                                    departments.map(function(dept) {
                                        return React.createElement('option', { key: dept.id, value: dept.id }, dept.department_name);
                                    })
                                )
                            ),
                            React.createElement('div', { className: 'form-group' },
                                React.createElement('label', null, 'Year Level'),
                                React.createElement('select', {
                                    name: 'year_level',
                                    value: formData.year_level,
                                    onChange: handleInputChange
                                },
                                    React.createElement('option', { value: '' }, 'Select Year'),
                                    React.createElement('option', { value: '1' }, '1st Year'),
                                    React.createElement('option', { value: '2' }, '2nd Year'),
                                    React.createElement('option', { value: '3' }, '3rd Year'),
                                    React.createElement('option', { value: '4' }, '4th Year')
                                )
                            )
                        ),
                        React.createElement('div', { className: 'form-row' },
                            React.createElement('div', { className: 'form-group' },
                                React.createElement('label', null, 'Enrollment Date'),
                                React.createElement('input', {
                                    type: 'date',
                                    name: 'enrollment_date',
                                    value: formData.enrollment_date,
                                    onChange: handleInputChange
                                })
                            )
                        )
                    ),
                    React.createElement('div', { className: 'modal-footer' },
                        React.createElement('button', {
                            type: 'button',
                            className: 'btn-secondary',
                            onClick: function() { setShowModal(false); }
                        }, 'Cancel'),
                        React.createElement('button', {
                            type: 'submit',
                            className: 'btn-primary'
                        }, isEditMode ? 'Update Student' : 'Add Student')
                    )
                )
            )
        )
    );
}

if (document.getElementById('student-root')) {
    ReactDOM.render(
        React.createElement(StudentManagement),
        document.getElementById('student-root')
    );
}
