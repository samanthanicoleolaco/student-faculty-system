import React from 'react';
import ReactDOM from 'react-dom';
import '../../sass/faculty.scss';
import Router from './Router';
import useLastLogin from './hooks/useLastLogin';

const navItemsList = (Router && Router.navItems) ? Router.navItems : [];

function Faculty() {
  var useState = React.useState;
  var useEffect = React.useEffect;
  var lastLogin = useLastLogin();
  var lastLoginAgo = lastLogin.timeAgo;
  var lastLoginExact = lastLogin.exactTime;
  
  
  // State management
  var sidebarState = useState(true);
  var isSidebarOpen = sidebarState[0];
  var setIsSidebarOpen = sidebarState[1];
  
  var facultyState = useState([]);
  var faculty = facultyState[0];
  var setFaculty = facultyState[1];
  
  var loadingState = useState(true);
  var loading = loadingState[0];
  var setLoading = loadingState[1];
  
  var searchState = useState('');
  var searchTerm = searchState[0];
  var setSearchTerm = searchState[1];
  
  var departmentFilterState = useState('all');
  var departmentFilter = departmentFilterState[0];
  var setDepartmentFilter = departmentFilterState[1];
  
  var showModalState = useState(false);
  var showModal = showModalState[0];
  var setShowModal = showModalState[1];
  
  var editModeState = useState(false);
  var editMode = editModeState[0];
  var setEditMode = editModeState[1];
  
  var currentFacultyState = useState(null);
  var currentFaculty = currentFacultyState[0];
  var setCurrentFaculty = currentFacultyState[1];
  
  var statsState = useState({
    total: 0,
    active: 0,
    departments: 0
  });
  var stats = statsState[0];
  var setStats = statsState[1];
  
  // Form state
  var formDataState = useState({
    faculty_id: '',
    first_name: '',
    middle_name: '',
    last_name: '',
    date_of_birth: '',
    sex: '',
    email: '',
    phone: '',
    address: '',
    department: '',
    position: '',
    date_hired: '',
    experience: '',
    profile_photo: null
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
  
  // Fetch faculty data
  function fetchFaculty() {
    setLoading(true);
    
    var params = new URLSearchParams({
      search: searchTerm,
      department: departmentFilter,
      per_page: 100
    });
    
    fetch('/api/faculty?' + params.toString(), {
      headers: {
        'Accept': 'application/json',
        'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').content
      },
      cache: 'no-store'
    })
    .then(function(response) { return response.json(); })
    .then(function(data) {
      setFaculty(data.data || []);
      setLoading(false);
    })
    .catch(function(error) {
      console.error('Error:', error);
      setLoading(false);
    });
  }
  
  // Fetch stats
  function fetchStats() {
    fetch('/api/faculty/stats', {
      headers: {
        'Accept': 'application/json',
        'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').content
      },
      cache: 'no-store'
    })
    .then(function(response) { return response.json(); })
    .then(function(data) {
      setStats({
        total: data.total || 0,
        active: data.active || 0,
        departments: data.departments || 0
      });
    })
    .catch(function(error) {
      console.error('Error:', error);
    });
  }
  
  // Load faculty on mount and when filters change
  useEffect(function() {
    fetchFaculty();
    fetchStats();
  }, [searchTerm, departmentFilter]);
  
  // Handle form input change
  function handleInputChange(e) {
    var name = e.target.name;
    var type = e.target.type;
    var files = e.target.files;
    
    if (type === 'file') {
      setFormData(Object.assign({}, formData, (function() {
        var obj = {};
        obj[name] = files[0]; // Store the file object
        return obj;
      })()));
    } else {
      var value = e.target.value;
      setFormData(Object.assign({}, formData, (function() {
        var obj = {};
        obj[name] = value;
        return obj;
      })()));
    }
  }
  
  // Open add modal
  function openAddModal() {
    setEditMode(false);
    setFormData({
      faculty_id: '',
      first_name: '',
      middle_name: '',
      last_name: '',
      date_of_birth: '',
      sex: '',
      email: '',
      phone: '',
      address: '',
      department: '',
      position: '',
      date_hired: '',
      experience: '',
      profile_photo: null
    });
    setProfilePicture(null);
    setShowModal(true);
  }

  // Open edit modal
  function openEditModal(facultyMember) {
    setEditMode(true);
    setCurrentFaculty(facultyMember);
    var nameParts = facultyMember.name.split(' ');
    setFormData({
      faculty_id: facultyMember.faculty_id,
      first_name: nameParts[0] || '',
      middle_name: nameParts[1] || '',
      last_name: nameParts.slice(2).join(' ') || '',
      date_of_birth: facultyMember.date_of_birth || '',
      sex: facultyMember.sex || '',
      email: facultyMember.email,
      phone: facultyMember.phone,
      address: facultyMember.address || '',
      department: facultyMember.department,
      position: facultyMember.designation || '',
      date_hired: facultyMember.joining_date,
      experience: facultyMember.experience || ''
    });
    setShowModal(true);
  }
  // Handle form submit
  function handleSubmit(e) {
    e.preventDefault();
    
    var url = editMode ? '/api/faculty/' + currentFaculty.id : '/api/faculty';
    var method = editMode ? 'PUT' : 'POST';
    
    // Combine name fields
    var fullName = formData.first_name + ' ' + (formData.middle_name ? formData.middle_name + ' ' : '') + formData.last_name;
    
    var form = new FormData();
    
    // Append all form data
    form.append('faculty_id', formData.faculty_id);
    form.append('name', fullName.trim());
    form.append('email', formData.email);
    form.append('phone', formData.phone);
    form.append('department', formData.department);
    form.append('designation', formData.position);
    form.append('qualification', '');
    form.append('joining_date', formData.date_hired);
    form.append('status', 'active');
    form.append('address', formData.address);
    form.append('experience', formData.experience);
    
    // Append file if present
    if (formData.profile_photo) {
      form.append('profile_photo', formData.profile_photo);
    }
    
    fetch(url, {
      method: method,
      credentials: 'include',
      body: form,
      headers: {
        'Accept': 'application/json',
        'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').content
      }
    })
    .then(function(response) { return response.json(); })
    .then(function(data) {
      if (data.success || data.message) {
        setShowModal(false);
        fetchFaculty();
        fetchStats();
        alert(data.message || 'Faculty saved successfully!');
      } else if (data.errors) {
        alert('Error: ' + JSON.stringify(data.errors));
      }
    })
    .catch(function(error) {
      console.error('Error:', error);
      alert('An error occurred: ' + error.message);
    });
  }
  
  // Handle delete
  function handleDelete(id) {
    if (!confirm('Are you sure you want to delete this faculty member?')) {
      return;
    }
    
    fetch('/api/faculty/' + id, {
      method: 'DELETE',
      headers: {
        'Accept': 'application/json',
        'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').content
      }
    })
    .then(function(response) { return response.json(); })
    .then(function(data) {
      if (data.success) {
        fetchFaculty();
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
        // Remove active class from all nav items
        var navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(function(item) { item.classList.remove('active'); });
        // Add active class to clicked item
        try { e.currentTarget.classList.add('active'); } catch (err) {}
        // Use centralized Router navigation if available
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
        React.createElement('h1', { className: 'header-title' }, 'Faculty')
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
        React.createElement('div', { className: 'profile-container' },
          React.createElement('div', { className: 'profile-avatar' }, 
            createIcon('user-circle', { className: 'user-circle-icon' })
          ),
          React.createElement('div', { className: 'profile-info' },
            React.createElement('div', { className: 'profile-name' }, 'Administrator Account'),
            React.createElement('div', { className: 'profile-email' }, 'admin@edu.gov'),
            React.createElement('div', { className: 'profile-role' }, 'System Administrator'),
            React.createElement('div', { className: 'admin-badge' }, 'Admin')
          )
        ),
        React.createElement('div', { className: 'last-login-section' },
          createIcon('clock', { className: 'last-login-icon' }),
          React.createElement('span', { className: 'last-login-label' }, 'Last login: '),
          React.createElement('span', { className: 'last-login-value', title: lastLoginExact }, lastLoginAgo)
        )
      ),
      React.createElement('nav', { className: 'edu-nav' },
        React.createElement('ul', null,
          navItemsList.map(function(item) {
            return navItem(item.key, item.label, item.icon, item.href);
          })
        )
      ),
      React.createElement('div', { className: 'edu-account' },
        React.createElement('div', { className: 'account-section-title' }, 'User Account'),
        React.createElement('ul', null,
          React.createElement('li', { className: 'account-item' }, 
            createIcon('user', { className: 'account-icon' }), 
            React.createElement('span', null, 'My Profile')
          ),
          React.createElement('li', { className: 'account-item signout' }, 
            createIcon('log-out', { className: 'account-icon logout-icon' }), 
            React.createElement('span', null, 'Sign Out')
          )
        )
      )
    ),
    
    // Main content
    React.createElement('main', { className: 'edu-main' },
      // Stats cards
      React.createElement('div', { className: 'stats-cards' },
        React.createElement('div', { className: 'stat-card' },
          React.createElement('div', { className: 'stat-content' },
            React.createElement('div', { className: 'stat-title' }, 'Total Faculty'),
            React.createElement('div', { className: 'stat-value' }, stats.total)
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
      
      // Faculty Management section
      React.createElement('div', { className: 'faculty-section' },
        React.createElement('div', { className: 'section-header' },
          React.createElement('div', { className: 'section-title-group' },
            createIcon('users', { className: 'section-icon' }),
            React.createElement('div', null,
              React.createElement('h2', { className: 'section-title' }, 'Faculty Management'),
              React.createElement('p', { className: 'section-subtitle' }, 'Manage faculty members and their information')
            )
          ),
          React.createElement('div', { className: 'active-badge' },
            stats.active + ' Active'
          )
        ),
        
        // Search and filter bar
        React.createElement('div', { className: 'controls-bar' },
          React.createElement('div', { className: 'search-box' },
            React.createElement('input', {
              type: 'text',
              placeholder: 'Search Faculty by name or email...',
              value: searchTerm,
              onChange: function(e) { setSearchTerm(e.target.value); },
              className: 'search-input'
            })
          ),
          React.createElement('select', {
            value: departmentFilter,
            onChange: function(e) { setDepartmentFilter(e.target.value); },
            className: 'department-filter'
          },
            React.createElement('option', { value: 'all' }, 'All Departments'),
            React.createElement('option', { value: 'Computer Science' }, 'Computer Science'),
            React.createElement('option', { value: 'Engineering' }, 'Engineering'),
            React.createElement('option', { value: 'Business' }, 'Business'),
            React.createElement('option', { value: 'Arts & Literature' }, 'Arts & Literature'),
            React.createElement('option', { value: 'Nursing' }, 'Nursing')
          ),
          React.createElement('button', { 
            className: 'btn-add-faculty',
            onClick: openAddModal
          },
            createIcon('plus', { className: 'btn-icon' }),
            'Add Faculty'
          )
        ),
        
        // Faculty cards grid
        React.createElement('div', { className: 'faculty-grid' },
          loading ? React.createElement('div', { className: 'loading' }, 'Loading...') :
          faculty.length === 0 ? 
            React.createElement('div', { className: 'no-data' }, 'No faculty members found') :
            faculty.map(function(member) {
              return React.createElement('div', { key: member.id, className: 'faculty-card' },
                React.createElement('div', { className: 'faculty-avatar' },
                  getInitials(member.name)
                ),
                React.createElement('div', { className: 'faculty-info' },
                  React.createElement('h3', { className: 'faculty-name' }, member.name),
                  React.createElement('p', { className: 'faculty-department' }, member.department)
                ),
                React.createElement('div', { className: 'faculty-badge' }, member.designation || 'Instructor'),
                React.createElement('div', { className: 'faculty-contact' },
                  React.createElement('div', { className: 'contact-item' },
                    createIcon('mail', { className: 'contact-icon' }),
                    React.createElement('span', null, member.email)
                  ),
                  React.createElement('div', { className: 'contact-item' },
                    createIcon('phone', { className: 'contact-icon' }),
                    React.createElement('span', null, member.phone)
                  )
                ),
                member.experience && React.createElement('div', { className: 'faculty-experience' },
                  React.createElement('strong', null, 'Experience:'),
                  React.createElement('span', null, ' ' + member.experience)
                ),
                React.createElement('div', { className: 'faculty-actions' },
                  React.createElement('button', {
                    className: 'btn-edit',
                    onClick: function() { openEditModal(member); }
                  },
                    createIcon('edit'),
                    ' Edit'
                  ),
                  React.createElement('button', {
                    className: 'btn-delete',
                    onClick: function() { handleDelete(member.id); }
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
            React.createElement('h2', null, editMode ? 'Edit Faculty Member' : 'Add Faculty Member'),
            React.createElement('p', { className: 'modal-subtitle' }, 'Fill in the details to add a new faculty member to the system.')
          ),
          React.createElement('button', { 
            className: 'modal-close',
            onClick: function() { setShowModal(false); }
          }, createIcon('x'))
        ),
        React.createElement('form', { onSubmit: handleSubmit, className: 'faculty-form' },
          // Profile Picture Section
          React.createElement('div', { className: 'form-section' },
            React.createElement('h3', { className: 'section-heading' }, 'Profile Picture'),
            React.createElement('div', { className: 'form-group' },
              React.createElement('input', {
                type: 'file',
                name: 'profile_photo',
                accept: 'image/*',
                onChange: handleInputChange,
                className: 'form-control'
              }),
              React.createElement('small', { className: 'text-muted d-block mt-2' }, 'Max file size: 5MB. Supported formats: JPG, PNG, GIF')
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
                  React.createElement('option', { value: '' }, 'Select Sex'),
                  React.createElement('option', { value: 'Male' }, 'Male'),
                  React.createElement('option', { value: 'Female' }, 'Female'),
                  React.createElement('option', { value: 'Other' }, 'Other')
                )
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
            )
          ),
          
          // Address Section
          React.createElement('div', { className: 'form-section' },
            React.createElement('h3', { className: 'section-heading' }, 'Address'),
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
          
          // Academic Info Section
          React.createElement('div', { className: 'form-section' },
            React.createElement('h3', { className: 'section-heading' }, 'Academic Info'),
            React.createElement('div', { className: 'form-row' },
              React.createElement('div', { className: 'form-group' },
                React.createElement('label', null, 'Faculty ID'),
                React.createElement('input', {
                  type: 'text',
                  name: 'faculty_id',
                  value: formData.faculty_id,
                  onChange: handleInputChange,
                  placeholder: 'Faculty ID',
                  required: true
                })
              ),
              React.createElement('div', { className: 'form-group' },
                React.createElement('label', null, 'Department'),
                React.createElement('select', {
                  name: 'department',
                  value: formData.department,
                  onChange: handleInputChange,
                  required: true
                },
                  React.createElement('option', { value: '' }, 'Select Department'),
                  React.createElement('option', { value: 'Computer Science' }, 'Computer Science'),
                  React.createElement('option', { value: 'Engineering' }, 'Engineering'),
                  React.createElement('option', { value: 'Business' }, 'Business'),
                  React.createElement('option', { value: 'Arts & Literature' }, 'Arts & Literature'),
                  React.createElement('option', { value: 'Nursing' }, 'Nursing')
                )
              ),
              React.createElement('div', { className: 'form-group' },
                React.createElement('label', null, 'Position'),
                React.createElement('select', {
                  name: 'position',
                  value: formData.position,
                  onChange: handleInputChange,
                  required: true
                },
                  React.createElement('option', { value: '' }, 'Select Position'),
                  React.createElement('option', { value: 'Instructor' }, 'Instructor'),
                  React.createElement('option', { value: 'Assistant Professor' }, 'Assistant Professor'),
                  React.createElement('option', { value: 'Associate Professor' }, 'Associate Professor'),
                  React.createElement('option', { value: 'Professor' }, 'Professor')
                )
              )
            ),
            React.createElement('div', { className: 'form-row' },
              React.createElement('div', { className: 'form-group' },
                React.createElement('label', null, 'Date Hired'),
                React.createElement('input', {
                  type: 'date',
                  name: 'date_hired',
                  value: formData.date_hired,
                  onChange: handleInputChange,
                  required: true
                })
              ),
              React.createElement('div', { className: 'form-group' },
                React.createElement('label', null, 'Experience'),
                React.createElement('input', {
                  type: 'text',
                  name: 'experience',
                  value: formData.experience,
                  onChange: handleInputChange,
                  placeholder: 'e.g., 5 years'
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
            }, editMode ? 'Update Faculty' : 'Add Faculty')
          )
        )
      )
    )
  );
}

if (document.getElementById('faculty-root')) {
  ReactDOM.render(React.createElement(Faculty), document.getElementById('faculty-root'));
}
// ...existing code...
