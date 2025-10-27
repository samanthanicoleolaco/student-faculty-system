var React = require('react');
var ReactDOM = require('react-dom');
var useLastLogin = require('./hooks/useLastLogin');

require('../../sass/student.scss');

var Router = require('./Router').default;
var navItemsList = (Router && Router.navItems) ? Router.navItems : [];

function Student() {
  var useState = React.useState;
  var useEffect = React.useEffect;
  var lastLogin = useLastLogin();
  var lastLoginAgo = lastLogin.timeAgo;
  var lastLoginExact = lastLogin.exactTime;

  // State management
  var sidebarState = useState(true);
  var isSidebarOpen = sidebarState[0];
  var setIsSidebarOpen = sidebarState[1];

  var studentState = useState([]);
  var students = studentState[0];
  var setStudents = studentState[1];

  var loadingState = useState(true);
  var loading = loadingState[0];
  var setLoading = loadingState[1];

  var searchState = useState('');
  var searchTerm = searchState[0];
  var setSearchTerm = searchState[1];

  var courseFilterState = useState('all');
  var courseFilter = courseFilterState[0];
  var setCourseFilter = courseFilterState[1];

  var departmentFilterState = useState('all');
  var departmentFilter = departmentFilterState[0];
  var setDepartmentFilter = departmentFilterState[1];

  var showModalState = useState(false);
  var showModal = showModalState[0];
  var setShowModal = showModalState[1];

  var editModeState = useState(false);
  var editMode = editModeState[0];
  var setEditMode = editModeState[1];

  var currentStudentState = useState(null);
  var currentStudent = currentStudentState[0];
  var setCurrentStudent = currentStudentState[1];

  var statsState = useState({
    total: 0,
    courses: 0,
    departments: 0
  });
  var stats = statsState[0];
  var setStats = statsState[1];

  // Form state
  var formDataState = useState({
    student_id: '',
    first_name: '',
    middle_name: '',
    last_name: '',
    date_of_birth: '',
    sex: '',
    email: '',
    phone: '',
    address: '',
    course: '',
    department: '',
    year_level: '',
    date_enrolled: ''
  });
  var formData = formDataState[0];
  var setFormData = formDataState[1];

  var profilePictureState = useState(null);
  var profilePicture = profilePictureState[0];
  var setProfilePicture = profilePictureState[1];

  // Toggle sidebar
  function toggleSidebar() {
    setIsSidebarOpen(!isSidebarOpen);
  }

  // Fetch students data
  function fetchStudents() {
    setLoading(true);

    var params = new URLSearchParams({
      search: searchTerm,
      course_id: courseFilter,
      department_id: departmentFilter
    });

    fetch('/students?' + params.toString(), {
      headers: {
        'Accept': 'application/json',
        'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').content
      },
      cache: 'no-store',
      credentials: 'same-origin'
    })
    .then(function(response) { return response.json(); })
    .then(function(data) {
      setStudents(data.data || []);
      setLoading(false);
    })
    .catch(function(error) {
      console.error('Error:', error);
      setLoading(false);
    });
  }

  // Fetch stats
  function fetchStats() {
    fetch('/students/stats', {
      headers: {
        'Accept': 'application/json',
        'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').content
      },
      cache: 'no-store',
      credentials: 'same-origin'
    })
    .then(function(response) { return response.json(); })
    .then(function(data) {
      setStats({
        total: data.total || 0,
        courses: data.courses || 0,
        departments: data.departments || 0
      });
    })
    .catch(function(error) {
      console.error('Error:', error);
    });
  }

  // Load students on mount and when filters change
  useEffect(function() {
    fetchStudents();
    fetchStats();
  }, [searchTerm, courseFilter, departmentFilter]);

  // Handle form input change
  function handleInputChange(e) {
    var name = e.target.name;
    var value = e.target.value;
    setFormData(Object.assign({}, formData, (function() {
      var obj = {};
      obj[name] = value;
      return obj;
    })()));
  }

  // Open add modal
  function openAddModal() {
    setEditMode(false);
    setFormData({
      student_id: '',
      first_name: '',
      middle_name: '',
      last_name: '',
      date_of_birth: '',
      sex: '',
      email: '',
      phone: '',
      address: '',
      course: '',
      department: '',
      year_level: '',
      date_enrolled: ''
    });
    setProfilePicture(null);
    setShowModal(true);
  }

  // Open edit modal
  function openEditModal(student) {
    setEditMode(true);
    setCurrentStudent(student);
    var nameParts = student.name.split(' ');
    setFormData({
      student_id: student.student_id,
      first_name: nameParts[0] || '',
      middle_name: nameParts[1] || '',
      last_name: nameParts.slice(2).join(' ') || '',
      date_of_birth: student.date_of_birth || '',
      sex: student.sex || '',
      email: student.email,
      phone: student.phone,
      address: student.address || '',
      course: student.course,
      department: student.department,
      year_level: student.year_level || '',
      date_enrolled: student.date_enrolled || ''
    });
    setShowModal(true);
  }

  // Handle form submit
  function handleSubmit(e) {
    e.preventDefault();

  var url = editMode ? '/students/' + currentStudent.id : '/students';
    var method = editMode ? 'PUT' : 'POST';

    // Combine name fields like faculty.js does
    var fullName = formData.first_name + ' ' + (formData.middle_name ? formData.middle_name + ' ' : '') + formData.last_name;

    var submitData = {
      student_id: formData.student_id,
      name: fullName.trim(),
      email: formData.email,
      phone: formData.phone,
      course: formData.course,
      department: formData.department,
      year_level: formData.year_level,
      date_of_birth: formData.date_of_birth,
      sex: formData.sex,
      date_enrolled: formData.date_enrolled,
      address: formData.address,
      status: 'active'
    };

    fetch(url, {
      method: method,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').content
      },
      body: JSON.stringify(submitData),
      credentials: 'same-origin'
    })
    .then(function(response) { return response.json(); })
    .then(function(data) {
      if (data.success) {
        setShowModal(false);
        fetchStudents();
        fetchStats();
      } else {
        alert('Error: ' + JSON.stringify(data.errors));
      }
    })
    .catch(function(error) {
      console.error('Error:', error);
      alert('An error occurred');
    });
  }

  // Handle delete
  function handleDelete(id) {
    if (!confirm('Are you sure you want to delete this student?')) {
      return;
    }

    fetch('/students/' + id, {
      method: 'DELETE',
      headers: {
        'Accept': 'application/json',
        'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').content
      },
      credentials: 'same-origin'
    })
    .then(function(response) { return response.json(); })
    .then(function(data) {
      if (data.success) {
        fetchStudents();
        fetchStats();
        alert(data.message);
      }
    })
    .catch(function(error) {
      console.error('Error:', error);
    });
  }

  // Get initials from name
  function getInitials(name) {
    var parts = name.split(' ');
    if (parts.length >= 2) {
      return parts[0].charAt(0) + parts[1].charAt(0);
    }
    return name.charAt(0) + (name.charAt(1) || '');
  }

  // Create icons
  function createIcon(name, props) {
    var cls = (props && props.className) || '';
    switch (name) {
      case 'panel-left':
        return React.createElement('svg', { className: 'icon ' + cls, width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
          React.createElement('rect', { width: 18, height: 18, x: 3, y: 3, rx: 2, ry: 2 }),
          React.createElement('line', { x1: 9, y1: 3, x2: 9, y2: 21 })
        );
      case 'users':
        return React.createElement('svg', { className: 'icon ' + cls, width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
          React.createElement('path', { d: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2' }),
          React.createElement('circle', { cx: 9, cy: 7, r: 4 }),
          React.createElement('path', { d: 'M22 21v-2a4 4 0 0 0-3-3.87' }),
          React.createElement('path', { d: 'M16 3.13a4 4 0 0 1 0 7.75' })
        );
      case 'building':
        return React.createElement('svg', { className: 'icon ' + cls, width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
          React.createElement('rect', { width: 16, height: 20, x: 4, y: 2, rx: 2, ry: 2 }),
          React.createElement('path', { d: 'M9 22v-4h6v4' }),
          React.createElement('path', { d: 'M8 6h.01' }),
          React.createElement('path', { d: 'M16 6h.01' }),
          React.createElement('path', { d: 'M12 6h.01' }),
          React.createElement('path', { d: 'M12 10h.01' }),
          React.createElement('path', { d: 'M12 14h.01' }),
          React.createElement('path', { d: 'M16 10h.01' }),
          React.createElement('path', { d: 'M16 14h.01' }),
          React.createElement('path', { d: 'M8 10h.01' }),
          React.createElement('path', { d: 'M8 14h.01' })
        );
      case 'search':
        return React.createElement('svg', { className: 'icon ' + cls, width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
          React.createElement('circle', { cx: 11, cy: 11, r: 8 }),
          React.createElement('path', { d: 'm21 21-4.35-4.35' })
        );
      case 'plus':
        return React.createElement('svg', { className: 'icon ' + cls, width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
          React.createElement('line', { x1: 12, y1: 5, x2: 12, y2: 19 }),
          React.createElement('line', { x1: 5, y1: 12, x2: 19, y2: 12 })
        );
      case 'edit':
        return React.createElement('svg', { className: 'icon ' + cls, width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
          React.createElement('path', { d: 'M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z' })
        );
      case 'trash':
        return React.createElement('svg', { className: 'icon ' + cls, width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
          React.createElement('polyline', { points: '3 6 5 6 21 6' }),
          React.createElement('path', { d: 'M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0  1 2-2h4a2 2 0 0 1 2 2v2' })
        );
      case 'mail':
        return React.createElement('svg', { className: 'icon ' + cls, width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
          React.createElement('rect', { width: 20, height: 16, x: 2, y: 4, rx: 2 }),
          React.createElement('path', { d: 'm22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7' })
        );
      case 'phone':
        return React.createElement('svg', { className: 'icon ' + cls, width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
          React.createElement('path', { d: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z' })
        );
      case 'user-circle':
        return React.createElement('svg', { className: 'icon ' + cls, width: 32, height: 32, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
          React.createElement('circle', { cx: 12, cy: 12, r: 10 }),
          React.createElement('circle', { cx: 12, cy: 10, r: 3 }),
          React.createElement('path', { d: 'M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662' })
        );
      case 'layout-dashboard':
        return React.createElement('svg', { className: 'icon ' + cls, width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
          React.createElement('rect', { width: 7, height: 9, x: 3, y: 3, rx: 1 }),
          React.createElement('rect', { width: 7, height: 5, x: 14, y: 3, rx: 1 }),
          React.createElement('rect', { width: 7, height: 9, x: 14, y: 12, rx: 1 }),
          React.createElement('rect', { width: 7, height: 5, x: 3, y: 16, rx: 1 })
        );
      case 'graduation-cap':
        return React.createElement('svg', { className: 'icon ' + cls, width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
          React.createElement('path', { d: 'M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z' }),
          React.createElement('path', { d: 'M22 10v6' }),
          React.createElement('path', { d: 'M6 12.5V16a6 3 0 0 0 12 0v-3.5' })
        );
      case 'archive':
        return React.createElement('svg', { className: 'icon ' + cls, width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
          React.createElement('rect', { width: 20, height: 5, x: 2, y: 3, rx: 1 }),
          React.createElement('path', { d: 'm4 8 16 0v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8Z' }),
          React.createElement('path', { d: 'M10 13h4' })
        );
      case 'file-text':
        return React.createElement('svg', { className: 'icon ' + cls, width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
          React.createElement('path', { d: 'M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z' }),
          React.createElement('polyline', { points: '14 2 14 8 20 8' }),
          React.createElement('line', { x1: 16, y1: 13, x2: 8, y2: 13 }),
          React.createElement('line', { x1: 16, y1: 17, x2: 8, y2: 17 }),
          React.createElement('line', { x1: 10, y1: 9, x2: 8, y2: 9 })
        );
      case 'settings':
        return React.createElement('svg', { className: 'icon ' + cls, width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
          React.createElement('path', { d: 'M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z' }),
          React.createElement('circle', { cx: 12, cy: 12, r: 3 })
        );
      case 'log-out':
        return React.createElement('svg', { className: 'icon ' + cls, width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
          React.createElement('path', { d: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4' }),
          React.createElement('polyline', { points: '16 17 21 12 16 7' }),
          React.createElement('line', { x1: 21, y1: 12, x2: 9, y2: 12 })
        );
      case 'clock':
        return React.createElement('svg', { className: 'icon ' + cls, width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
          React.createElement('circle', { cx: 12, cy: 12, r: 10 }),
          React.createElement('polyline', { points: '12,6 12,12 16,14' })
        );
      case 'user':
        return React.createElement('svg', { className: 'icon ' + cls, width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
          React.createElement('path', { d: 'M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2' }),
          React.createElement('circle', { cx: 12, cy: 7, r: 4 })
        );
      case 'x':
        return React.createElement('svg', { className: 'icon ' + cls, width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
          React.createElement('line', { x1: 18, y1: 6, x2: 6, y2: 18 }),
          React.createElement('line', { x1: 6, y1: 6, x2: 18, y2: 18 })
        );
      case 'calendar':
        return React.createElement('svg', { className: 'icon ' + cls, width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
          React.createElement('rect', { width: 18, height: 18, x: 3, y: 4, rx: 2, ry: 2 }),
          React.createElement('line', { x1: 16, y1: 2, x2: 16, y2: 6 }),
          React.createElement('line', { x1: 8, y1: 2, x2: 8, y2: 6 }),
          React.createElement('line', { x1: 3, y1: 10, x2: 21, y2: 10 })
        );
      case 'upload':
        return React.createElement('svg', { className: 'icon ' + cls, width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
          React.createElement('path', { d: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4' }),
          React.createElement('polyline', { points: '7 10 12 15 17 10' }),
          React.createElement('line', { x1: 12, y1: 15, x2: 12, y2: 3 })
        );
      default:
        return React.createElement('span', null);
    }
  }

  // Nav item helper
  function navItem(key, label, iconName, href) {
    var pathname = (window && window.location && window.location.pathname) || '/';
    var isActive = pathname === href || (pathname === '/' && href === '/dashboard');
    return React.createElement('li', {
      className: isActive ? 'nav-item active' : 'nav-item',
      'data-nav': key,
      onClick: function(e) {
        e && e.preventDefault && e.preventDefault();
        var navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(function(item) { item.classList.remove('active'); });
        try { e.currentTarget.classList.add('active'); } catch (err) {}
        if (href && Router && Router.navigateTo) {
          Router.navigateTo(href);
        } else if (href) {
          window.location.href = href;
        }
      }
    },
      createIcon(iconName, { className: isActive ? 'icon-active' : '' }),
      React.createElement('span', { className: 'nav-label' }, label)
    );
  }

  return React.createElement('div', { className: 'edu-dashboard' + (isSidebarOpen ? '' : ' sidebar-collapsed') },
    // Header
    React.createElement('header', { className: 'edu-header' },
      React.createElement('div', { className: 'header-left' },
        React.createElement('button', {
          className: 'sidebar-toggle-btn',
          onClick: toggleSidebar
        },
          createIcon('panel-left', { className: 'panel-icon' })
        ),
        React.createElement('h1', { className: 'header-title' }, 'Student')
      ),
      React.createElement('div', { className: 'header-right' },
        React.createElement('div', { className: 'header-user-info' },
          React.createElement('div', { className: 'header-user-avatar' },
            createIcon('user', { className: 'user-icon' })
          ),
          React.createElement('div', { className: 'header-user-details' },
            React.createElement('div', { className: 'header-user-name' }, 'Administrator Account'),
            React.createElement('div', { className: 'header-user-role' }, 'Admin')
        )
      )
    ),

    // Sidebar
    React.createElement('aside', { className: 'edu-sidebar' + (isSidebarOpen ? '' : ' collapsed') },
      React.createElement('div', { className: 'sidebar-logo' },
        React.createElement('img', { src: '/images/logo.png', alt: 'EduOne', className: 'logo-image' }),
        React.createElement('div', { className: 'logo-text' },
          React.createElement('div', { className: 'logo-brand' }, 'EduOne'),
          React.createElement('div', { className: 'logo-sub' }, 'Management System')
        )
      ),
      React.createElement('div', { className: 'admin-profile-card' },
        React.createElement('div', { className: 'controls-bar' },
          React.createElement('div', { className: 'search-box' },
            createIcon('search', { className: 'search-icon' }),
            React.createElement('input', {
              type: 'text',
              placeholder: 'Search students by name, email, or student ID...',
              value: searchTerm,
              onChange: function(e) { setSearchTerm(e.target.value); },
              className: 'search-input'
            })
          ),
          React.createElement('select', {
            value: courseFilter,
            onChange: function(e) { setCourseFilter(e.target.value); },
            className: 'course-filter'
          },
            React.createElement('option', { key: 'all-courses', value: 'all' }, 'All Courses'),
            React.createElement('option', { key: 'computer-science', value: 'Computer Science' }, 'Computer Science'),
            React.createElement('option', { key: 'engineering', value: 'Engineering' }, 'Engineering'),
            React.createElement('option', { key: 'business-admin', value: 'Business Administration' }, 'Business Administration'),
            React.createElement('option', { key: 'arts-literature', value: 'Arts & Literature' }, 'Arts & Literature'),
            React.createElement('option', { key: 'nursing', value: 'Nursing' }, 'Nursing')
          ),
          React.createElement('select', {
            value: departmentFilter,
            onChange: function(e) { setDepartmentFilter(e.target.value); },
            className: 'department-filter',
            style: { marginRight: '16px' }
          },
            React.createElement('option', { key: 'all-departments', value: 'all' }, 'All Departments'),
            React.createElement('option', { key: 'dept-computer-science', value: 'Computer Science' }, 'Computer Science'),
            React.createElement('option', { key: 'dept-engineering', value: 'Engineering' }, 'Engineering'),
            React.createElement('option', { key: 'dept-business', value: 'Business' }, 'Business'),
            React.createElement('option', { key: 'dept-liberal-arts', value: 'Liberal Arts' }, 'Liberal Arts'),
            React.createElement('option', { key: 'dept-nursing', value: 'Nursing' }, 'Nursing')
          ),
          React.createElement('button', {
            className: 'btn-add-student',
            onClick: openAddModal
          },
            createIcon('plus', { className: 'btn-icon' }),
            'Add Student'
          )
        ),
          React.createElement('div', { className: 'stat-content' },
            React.createElement('div', { className: 'stat-title' }, 'Total Students'),
            React.createElement('div', { className: 'stat-value' }, stats.total)
          ),
          React.createElement('div', { className: 'stat-icon' },
            createIcon('graduation-cap')
          )
        ),
        React.createElement('div', { className: 'stat-card' },
          React.createElement('div', { className: 'stat-content' },
            React.createElement('div', { className: 'stat-title' }, 'All Courses'),
            React.createElement('div', { className: 'stat-value' }, stats.courses)
          ),
          React.createElement('div', { className: 'stat-icon' },
            createIcon('users')
          )
        ),
        React.createElement('div', { className: 'stat-card' },
          React.createElement('div', { className: 'stat-content' },
            React.createElement('div', { className: 'stat-title' }, 'Departments'),
            React.createElement('div', { className: 'stat-value' }, stats.departments)
          ),
          React.createElement('div', { className: 'stat-icon' },
            createIcon('building')
          )
        )
      ),

      // Student Management section
      React.createElement('div', { className: 'student-section' },
        React.createElement('div', { className: 'section-header' },
          React.createElement('div', { className: 'section-title-group' },
            createIcon('graduation-cap', { className: 'section-icon' }),
            React.createElement('div', null,
              React.createElement('h2', { className: 'section-title' }, 'Student Management'),
              React.createElement('p', { className: 'section-subtitle' }, 'Manage student records and academic information')
            )
          ),
          React.createElement('div', { className: 'active-badge' },
            stats.total + ' Students'
          )
        ),

        // Student Management toolbar (flat structure)
        React.createElement('div', { className: 'student-toolbar' },
          React.createElement('input', {
            type: 'text',
            className: 'search-input',
            placeholder: 'Search students by name, email, or student ID...',
            value: searchTerm,
            onChange: function(e) { setSearchTerm(e.target.value); }
          }),
          React.createElement('select', {
            className: 'filter-dropdown course-filter',
            value: courseFilter,
            onChange: function(e) { setCourseFilter(e.target.value); }
          },
            React.createElement('option', { key: 'all-courses', value: 'all' }, 'All Courses'),
            React.createElement('option', { key: 'computer-science', value: 'Computer Science' }, 'Computer Science'),
            React.createElement('option', { key: 'engineering', value: 'Engineering' }, 'Engineering'),
            React.createElement('option', { key: 'business-admin', value: 'Business Administration' }, 'Business Administration'),
            React.createElement('option', { key: 'arts-literature', value: 'Arts & Literature' }, 'Arts & Literature'),
            React.createElement('option', { key: 'nursing', value: 'Nursing' }, 'Nursing')
          ),
          React.createElement('select', {
            className: 'filter-dropdown dept-filter',
            value: departmentFilter,
            onChange: function(e) { setDepartmentFilter(e.target.value); }
          },
            React.createElement('option', { key: 'all-departments', value: 'all' }, 'All Departments'),
            React.createElement('option', { key: 'dept-computer-science', value: 'Computer Science' }, 'Computer Science'),
            React.createElement('option', { key: 'dept-engineering', value: 'Engineering' }, 'Engineering'),
            React.createElement('option', { key: 'dept-business', value: 'Business' }, 'Business'),
            React.createElement('option', { key: 'dept-liberal-arts', value: 'Liberal Arts' }, 'Liberal Arts'),
            React.createElement('option', { key: 'dept-nursing', value: 'Nursing' }, 'Nursing')
          ),
          React.createElement('button', {
            className: 'add-student-btn',
            onClick: openAddModal
          },
            '+ Add Student'
          )
        ),

        // Student cards grid
        React.createElement('div', { className: 'student-grid' },
          loading ? React.createElement('div', { className: 'loading' }, 'Loading...') :
          students.length === 0 ?
            React.createElement('div', { className: 'no-data' }, 'No students found') :
            students.map(function(student) {
              return React.createElement('div', { key: student.id, className: 'student-card new-template' },
                React.createElement('div', { className: 'student-avatar' },
                  getInitials(student.name)
                ),
                React.createElement('div', { className: 'student-main-info' },
                  React.createElement('div', { className: 'student-name-row' },
                    React.createElement('span', { className: 'student-name' }, student.name)
                  ),
                  React.createElement('div', { className: 'student-tags-row' },
                    React.createElement('span', { className: 'student-course-tag' }, student.course || ''),
                    React.createElement('span', { className: 'student-year-tag' }, student.year_level)
                  ),
                  React.createElement('div', { className: 'student-contact-row' },
                    React.createElement('span', { className: 'student-email' }, student.email),
                    React.createElement('span', { className: 'student-phone' }, student.phone)
                  )
                ),
                React.createElement('div', { className: 'student-actions-row' },
                  React.createElement('button', {
                    className: 'btn-edit',
                    title: 'Edit',
                    onClick: function() { openEditModal(student); }
                  },
                    createIcon('edit')
                  ),
                  React.createElement('button', {
                    className: 'btn-delete',
                    title: 'Delete',
                    onClick: function() { handleDelete(student.id); }
                  },
                    createIcon('trash')
                  )
                )
              );
            })
        )
      )
    ),

    // Modal
    showModal && React.createElement('div', { className: 'modal-overlay', onClick: function() { setShowModal(false); } },
      React.createElement('div', { className: 'modal-content', onClick: function(e) { e.stopPropagation(); } },
        React.createElement('div', { className: 'modal-header' },
          React.createElement('div', null,
            React.createElement('h2', null, editMode ? 'Edit Student' : 'Add New Student'),
            React.createElement('p', { className: 'modal-subtitle' }, 'Fill in the details to add a new student to the system.')
          ),
          React.createElement('button', {
            className: 'modal-close',
            onClick: function() { setShowModal(false); }
          }, createIcon('x'))
        ),
        React.createElement('form', { onSubmit: handleSubmit, className: 'student-form' },
          // Profile Picture Section
          React.createElement('div', { className: 'form-section' },
            React.createElement('h3', { className: 'section-heading' }, 'Profile Picture'),
            React.createElement('div', { className: 'upload-picture-group' },
              React.createElement('button', { type: 'button', className: 'btn-upload-picture' }, 'Upload Picture')
            )
          ),

          // Personal Info Section
          React.createElement('div', { className: 'form-section' },
            React.createElement('h3', { className: 'section-heading' }, 'Personal Info'),
            React.createElement('div', { className: 'form-row' },
              React.createElement('div', { className: 'form-group' },
                React.createElement('label', null, 'First Name'),
                React.createElement('input', {
                  type: 'text',
                  name: 'first_name',
                  value: formData.first_name,
                  onChange: handleInputChange,
                  placeholder: 'First Name',
                  required: true
                })
              ),
              React.createElement('div', { className: 'form-group' },
                React.createElement('label', null, 'Middle Name'),
                React.createElement('input', {
                  type: 'text',
                  name: 'middle_name',
                  value: formData.middle_name,
                  onChange: handleInputChange,
                  placeholder: 'Middle Name'
                })
              ),
              React.createElement('div', { className: 'form-group' },
                React.createElement('label', null, 'Last Name'),
                React.createElement('input', {
                  type: 'text',
                  name: 'last_name',
                  value: formData.last_name,
                  onChange: handleInputChange,
                  placeholder: 'Last Name',
                  required: true
                })
              )
            ),
            React.createElement('div', { className: 'form-row' },
              React.createElement('div', { className: 'form-group' },
                React.createElement('label', null, 'Date of Birth'),
                React.createElement('input', {
                  type: 'date',
                  name: 'date_of_birth',
                  value: formData.date_of_birth,
                  onChange: handleInputChange
                })
              ),
              React.createElement('div', { className: 'form-group' },
                React.createElement('label', null, 'Sex'),
                React.createElement('select', {
                  name: 'sex',
                  value: formData.sex,
                  onChange: handleInputChange
                },
                  React.createElement('option', { key: 'select-sex', value: '' }, 'Select Sex'),
                  React.createElement('option', { key: 'male', value: 'Male' }, 'Male'),
                  React.createElement('option', { key: 'female', value: 'Female' }, 'Female'),
                  React.createElement('option', { key: 'prefer-not', value: 'Prefer not to say' }, 'Prefer not to say')
                )
              )
            )
          ),

          // Academic Info Section
          React.createElement('div', { className: 'form-section' },
            React.createElement('h3', { className: 'section-heading' }, 'Academic Info'),
            React.createElement('div', { className: 'form-row' },
              React.createElement('div', { className: 'form-group' },
                React.createElement('label', null, 'Student ID'),
                React.createElement('input', {
                  type: 'text',
                  name: 'student_id',
                  value: formData.student_id,
                  onChange: handleInputChange,
                  placeholder: 'Student ID',
                  required: true
                })
              ),
              React.createElement('div', { className: 'form-group' },
                React.createElement('label', null, 'Course'),
                React.createElement('select', {
                  name: 'course',
                  value: formData.course,
                  onChange: handleInputChange,
                  required: true
                },
                  React.createElement('option', { key: 'select-course', value: '' }, 'Select Course'),
                  React.createElement('option', { key: 'modal-computer-science', value: 'Computer Science' }, 'Computer Science'),
                  React.createElement('option', { key: 'modal-engineering', value: 'Engineering' }, 'Engineering'),
                  React.createElement('option', { key: 'modal-business-admin', value: 'Business Administration' }, 'Business Administration'),
                  React.createElement('option', { key: 'modal-arts-literature', value: 'Arts & Literature' }, 'Arts & Literature'),
                  React.createElement('option', { key: 'modal-nursing', value: 'Nursing' }, 'Nursing')
                )
              ),
              React.createElement('div', { className: 'form-group' },
                React.createElement('label', null, 'Department'),
                React.createElement('select', {
                  name: 'department',
                  value: formData.department,
                  onChange: handleInputChange,
                  required: true
                },
                  React.createElement('option', { key: 'select-department', value: '' }, 'Select Department'),
                  React.createElement('option', { key: 'modal-dept-computer-science', value: 'Computer Science' }, 'Computer Science'),
                  React.createElement('option', { key: 'modal-dept-engineering', value: 'Engineering' }, 'Engineering'),
                  React.createElement('option', { key: 'modal-dept-business', value: 'Business' }, 'Business'),
                  React.createElement('option', { key: 'modal-dept-liberal-arts', value: 'Liberal Arts' }, 'Liberal Arts'),
                  React.createElement('option', { key: 'modal-dept-nursing', value: 'Nursing' }, 'Nursing')
                )
              )
            ),
            React.createElement('div', { className: 'form-row' },
              React.createElement('div', { className: 'form-group' },
                React.createElement('label', null, 'Year Level'),
                React.createElement('select', {
                  name: 'year_level',
                  value: formData.year_level,
                  onChange: handleInputChange,
                  required: true
                },
                  React.createElement('option', { key: 'select-year-level', value: '' }, 'Select Year Level'),
                  React.createElement('option', { key: '1st-year', value: '1st Year' }, '1st Year'),
                  React.createElement('option', { key: '2nd-year', value: '2nd Year' }, '2nd Year'),
                  React.createElement('option', { key: '3rd-year', value: '3rd Year' }, '3rd Year'),
                  React.createElement('option', { key: '4th-year', value: '4th Year' }, '4th Year'),
                  React.createElement('option', { key: '5th-year', value: '5th Year' }, '5th Year')
                )
              ),
              React.createElement('div', { className: 'form-group' },
                React.createElement('label', null, 'Date Enrolled'),
                React.createElement('input', {
                  type: 'date',
                  name: 'date_enrolled',
                  value: formData.date_enrolled,
                  onChange: handleInputChange,
                  required: true
                })
              )
            )
          ),

          // Contact Info Section
          React.createElement('div', { className: 'form-section' },
            React.createElement('h3', { className: 'section-heading' }, 'Contact Info'),
            React.createElement('div', { className: 'form-row' },
              React.createElement('div', { className: 'form-group' },
                React.createElement('label', null, 'Email Address'),
                React.createElement('input', {
                  type: 'email',
                  name: 'email',
                  value: formData.email,
                  onChange: handleInputChange,
                  placeholder: 'Email Address',
                  required: true
                })
              ),
              React.createElement('div', { className: 'form-group' },
                React.createElement('label', null, 'Phone Number'),
                React.createElement('input', {
                  type: 'tel',
                  name: 'phone',
                  value: formData.phone,
                  onChange: handleInputChange,
                  placeholder: 'Phone Number',
                  required: true
                })
              )
            ),
            React.createElement('div', { className: 'form-group' },
              React.createElement('label', null, 'Address'),
              React.createElement('input', {
                type: 'text',
                name: 'address',
                value: formData.address,
                onChange: handleInputChange,
                placeholder: 'Address'
              })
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
            }, editMode ? 'Update Student' : 'Add Student')
          )
        )
      )
    )
  );
}

if (document.getElementById('student-root')) {
  ReactDOM.render(React.createElement(Student), document.getElementById('student-root'));
}
