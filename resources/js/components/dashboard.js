var React = require('react');
var ReactDOM = require('react-dom');
var PieChart = require('./charts/pieChart');
var BarChart = require('./charts/barChart');
var useLastLogin = require('./hooks/useLastLogin');

require('../../sass/dashboard.scss');

var Router = require('./Router').default;

function Dashboard() {
  var useState = React.useState;
  var useEffect = React.useEffect;
  var lastLogin = useLastLogin();
  var lastLoginExact = lastLogin.exactTime;
  var lastLoginAgo = lastLogin.relativeTime;
  
  // Get navigation items from Router
  var navItemsList = (Router && Router.navItems) ? Router.navItems : [];
  
  // State for dashboard data
  var dashboardDataState = useState(null);
  var dashboardData = dashboardDataState[0];
  var setDashboardData = dashboardDataState[1];
  
  var loadingState = useState(true);
  var isLoading = loadingState[0];
  var setIsLoading = loadingState[1];
  
  var errorState = useState(null);
  var error = errorState[0];
  var setError = errorState[1];
  
  // State for current user
  var currentUserState = useState(null);
  var currentUser = currentUserState[0];
  var setCurrentUser = currentUserState[1];
  
  // Sidebar toggle state
  var sidebarState = useState(true); // true = expanded, false = collapsed
  var isSidebarOpen = sidebarState[0];
  var setIsSidebarOpen = sidebarState[1];
  
  // Fetch current user and dashboard data from API
  useEffect(function() {
    // Fetch current user with credentials for session auth
    fetch('/api/user/current', {
      method: 'GET',
      credentials: 'include', // Include cookies for session auth
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      }
    })
      .then(function(response) {
        if (!response.ok) {
          throw new Error('Failed to fetch current user: ' + response.status);
        }
        return response.json();
      })
      .then(function(data) {
        if (data.success && data.user) {
          setCurrentUser(data.user);
          console.log('User loaded:', data.user);
        } else {
          console.warn('Invalid user data response:', data);
        }
      })
      .catch(function(err) {
        console.error('User API Error:', err);
        // Set a fallback user object so page doesn't show "Loading..."
        setCurrentUser({
          name: 'Administrator Account',
          email: 'admin@edu.gov',
          role: 'System Adminstrator'
        });
      });
    
    // Fetch dashboard data with credentials
    fetch('/api/dashboard/data', {
      method: 'GET',
      credentials: 'include',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      }
    })
      .then(function(response) {
        if (!response.ok) {
          throw new Error('Failed to fetch dashboard data');
        }
        return response.json();
      })
      .then(function(data) {
        setDashboardData(data);
        setIsLoading(false);
      })
      .catch(function(err) {
        console.error('Dashboard API Error:', err);
        setError(err.message);
        setIsLoading(false);
        // Fallback to sample data if API fails
        setDashboardData({
          cards: {
            total_students: 0,
            total_faculty: 0,
            all_courses: 0,
            departments: 0
          },
          charts: {
            students_per_course: { labels: [], data: [] },
            faculty_per_department: { labels: [], data: [] }
          }
        });
      });
  }, []);
  
  // Toggle sidebar function
  function toggleSidebar() {
    setIsSidebarOpen(!isSidebarOpen);
  }
  
  // Use API data or fallback to empty data
  var cards = dashboardData ? dashboardData.cards : { total_students: 0, total_faculty: 0, all_courses: 0, departments: 0 };
  var studentsChartData = dashboardData && dashboardData.charts ? dashboardData.charts.students_per_course : { labels: [], data: [] };
  var facultyChartData = dashboardData && dashboardData.charts ? dashboardData.charts.faculty_per_department : { labels: [], data: [] };
  
  var studentsData = {
    labels: studentsChartData.labels || [],
    datasets: [{ 
      data: studentsChartData.data || [], 
      backgroundColor: studentsChartData.colors || ['#2F80ED', '#27AE60', '#F2994A', '#9B51E0', '#56CCF2'] 
    }]
  };

  var facultyData = {
    labels: facultyChartData.labels || [],
    datasets: [{ 
      label: 'Faculty per Department', 
      data: facultyChartData.data || [], 
      backgroundColor: '#2F80ED' 
    }]
  };

  function createIcon(name, props) {
    // Lucide-style inline SVG icons
    var cls = (props && props.className) || '';
    switch (name) {
      case 'layout-dashboard':
        return React.createElement('svg', { className: 'icon ' + cls, width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
          React.createElement('rect', { width: 7, height: 9, x: 3, y: 3, rx: 1 }),
          React.createElement('rect', { width: 7, height: 5, x: 14, y: 3, rx: 1 }),
          React.createElement('rect', { width: 7, height: 9, x: 14, y: 12, rx: 1 }),
          React.createElement('rect', { width: 7, height: 5, x: 3, y: 16, rx: 1 })
        );
      case 'users':
        return React.createElement('svg', { className: 'icon ' + cls, width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
          React.createElement('path', { d: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2' }),
          React.createElement('circle', { cx: 9, cy: 7, r: 4 }),
          React.createElement('path', { d: 'M22 21v-2a4 4 0 0 0-3-3.87' }),
          React.createElement('path', { d: 'M16 3.13a4 4 0 0 1 0 7.75' })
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
          React.createElement('path', { d: 'm10 12 4 0' })
        );
      case 'file-text':
        return React.createElement('svg', { className: 'icon ' + cls, width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
          React.createElement('path', { d: 'M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z' }),
          React.createElement('path', { d: 'M14 2v4a2 2 0 0 0 2 2h4' }),
          React.createElement('path', { d: 'M10 9H8' }),
          React.createElement('path', { d: 'M16 13H8' }),
          React.createElement('path', { d: 'M16 17H8' })
        );
      case 'settings':
        return React.createElement('svg', { className: 'icon ' + cls, width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
          React.createElement('path', { d: 'M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z' }),
          React.createElement('circle', { cx: 12, cy: 12, r: 3 })
        );
      case 'user-circle':
        return React.createElement('svg', { className: 'icon ' + cls, width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
          React.createElement('circle', { cx: 12, cy: 12, r: 10 }),
          React.createElement('circle', { cx: 12, cy: 10, r: 3 }),
          React.createElement('path', { d: 'M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662' })
        );
      case 'user':
        return React.createElement('svg', { className: 'icon ' + cls, width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
          React.createElement('path', { d: 'M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2' }),
          React.createElement('circle', { cx: 12, cy: 7, r: 4 })
        );
      case 'log-out':
        return React.createElement('svg', { className: 'icon ' + cls, width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
          React.createElement('path', { d: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4' }),
          React.createElement('polyline', { points: '16,17 21,12 16,7' }),
          React.createElement('line', { x1: 21, y1: 12, x2: 9, y2: 12 })
        );
      case 'clock':
        return React.createElement('svg', { className: 'icon ' + cls, width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
          React.createElement('circle', { cx: 12, cy: 12, r: 10 }),
          React.createElement('polyline', { points: '12,6 12,12 16,14' })
        );
      case 'book-open':
        return React.createElement('svg', { className: 'icon ' + cls, width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
          React.createElement('path', { d: 'M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z' }),
          React.createElement('path', { d: 'M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z' })
        );
      case 'building':
        return React.createElement('svg', { className: 'icon ' + cls, width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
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
      case 'pie-chart':
        return React.createElement('svg', { className: 'icon ' + cls, width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
          React.createElement('path', { d: 'M21.21 15.89A10 10 0 1 1 8 2.83' }),
          React.createElement('path', { d: 'M22 12A10 10 0 0 0 12 2v10z' })
        );
      case 'bar-chart-3':
        return React.createElement('svg', { className: 'icon ' + cls, width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
          React.createElement('path', { d: 'M3 3v18h18' }),
          React.createElement('path', { d: 'M18 17V9' }),
          React.createElement('path', { d: 'M13 17V5' }),
          React.createElement('path', { d: 'M8 17v-3' })
        );
      case 'panel-left':
        return React.createElement('svg', { className: 'icon ' + cls, width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
          React.createElement('rect', { width: 18, height: 18, x: 3, y: 3, rx: 2 }),
          React.createElement('path', { d: 'M9 3v18' })
        );
      default:
        return React.createElement('span', null);
    }
  }

  // helper to create nav item with active detection
  function navItem(key, label, iconName, href) {
    var pathname = (window && window.location && window.location.pathname) || '/';
    var isActive = pathname === href || (pathname === '/' && href === '/dashboard') || (pathname === '/dashboard' && href === '/dashboard');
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
    // Top Navbar (fixed at top) - NO LOGO HERE, just Dashboard title + toggle + admin
    React.createElement('header', { className: 'edu-header' },
      React.createElement('div', { className: 'header-left' },
        React.createElement('button', { 
          className: 'sidebar-toggle-btn', 
          onClick: toggleSidebar,
          'aria-label': 'Toggle Sidebar',
          title: 'Toggle Sidebar'
        },
          createIcon('panel-left', { className: 'panel-icon' })
        ),
        React.createElement('h1', { className: 'header-title' }, 'Dashboard')
      ),
      React.createElement('div', { className: 'header-center' },
        React.createElement('a', { href: '/faculty', className: 'header-nav-item' }, 'Faculty'),
        React.createElement('a', { href: '/student', className: 'header-nav-item' }, 'Student')
      ),
      React.createElement('div', { className: 'header-right' },
        React.createElement('div', { className: 'header-user-info' },
          React.createElement('div', { className: 'header-user-avatar' },
            createIcon('user', { className: 'user-icon' })
          ),
          React.createElement('div', { className: 'header-user-details' },
            React.createElement('div', { className: 'header-user-name' }, currentUser ? currentUser.name : 'Loading...'),
            React.createElement('div', { className: 'header-user-role' }, currentUser ? (currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1)) : 'User')
          )
        )
      )
    ),
    
    React.createElement('aside', { className: 'edu-sidebar' + (isSidebarOpen ? '' : ' collapsed') },
      // Logo Section at TOP of sidebar
      React.createElement('div', { className: 'sidebar-logo' },
        React.createElement('img', { src: '/images/logo.png', alt: 'EduOne Logo', className: 'logo-image' }),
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
            React.createElement('div', { className: 'profile-name' }, currentUser ? currentUser.name : 'Loading...'),
            React.createElement('div', { className: 'profile-email' }, currentUser ? currentUser.email : 'Loading...'),
            React.createElement('div', { className: 'profile-role' }, currentUser ? ('System ' + currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1)) : 'Loading...'),
            React.createElement('div', { className: 'admin-badge' }, currentUser ? (currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1)) : 'User')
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
          React.createElement('li', { 
            className: 'account-item signout',
            onClick: Router.handleLogout,
            style: { cursor: 'pointer' }
          }, 
            createIcon('log-out', { className: 'account-icon logout-icon' }), 
            React.createElement('span', null, 'Sign Out')
          )
        )
      )
    ),

    React.createElement('main', { className: 'edu-main' },
      // Welcome Banner Section (no Dashboard title here - it's in navbar)
      React.createElement('section', { className: 'welcome-banner' },
        React.createElement('div', { className: 'welcome-content' },
          React.createElement('h2', { className: 'welcome-title' },
            'Welcome to EduOne Portal ',
            React.createElement('span', { className: 'emoji' }, '🎓')
          ),
          React.createElement('p', { className: 'welcome-subtitle' },
            'Comprehensive overview of your educational institution'
          )
        )
      ),

      // Summary Cards Section
      React.createElement('section', { className: 'summary-cards' },
        // Total Students Card
        React.createElement('div', { className: 'summary-card' },
          React.createElement('div', { className: 'card-header' },
            createIcon('graduation-cap', { className: 'card-icon' }),
            React.createElement('div', { className: 'card-title' }, 'Total Students')
          ),
          React.createElement('div', { className: 'card-value' }, isLoading ? '...' : cards.total_students.toLocaleString()),
          React.createElement('div', { className: 'card-subtitle' }, 'Active students enrolled')
        ),
        
        // Total Faculty Card
        React.createElement('div', { className: 'summary-card' },
          React.createElement('div', { className: 'card-header' },
            createIcon('users', { className: 'card-icon' }),
            React.createElement('div', { className: 'card-title' }, 'Total Faculty')
          ),
          React.createElement('div', { className: 'card-value' }, isLoading ? '...' : cards.total_faculty.toLocaleString()),
          React.createElement('div', { className: 'card-subtitle' }, 'Teaching staff members')
        ),
        
        // All Courses Card
        React.createElement('div', { className: 'summary-card' },
          React.createElement('div', { className: 'card-header' },
            createIcon('book-open', { className: 'card-icon' }),
            React.createElement('div', { className: 'card-title' }, 'All Courses')
          ),
          React.createElement('div', { className: 'card-value' }, isLoading ? '...' : cards.all_courses.toLocaleString()),
          React.createElement('div', { className: 'card-subtitle' }, 'Available programs')
        ),
        
        // Departments Card
        React.createElement('div', { className: 'summary-card' },
          React.createElement('div', { className: 'card-header' },
            createIcon('building', { className: 'card-icon' }),
            React.createElement('div', { className: 'card-title' }, 'Departments')
          ),
          React.createElement('div', { className: 'card-value' }, isLoading ? '...' : cards.departments.toLocaleString()),
          React.createElement('div', { className: 'card-subtitle' }, 'Academic departments')
        )
      ),

      // Charts Section
      React.createElement('section', { className: 'charts-container' },
        // Students per Course Chart
        React.createElement('div', { className: 'chart-card' },
          React.createElement('div', { className: 'chart-header' },
            createIcon('pie-chart', { className: 'chart-icon' }),
            React.createElement('div', { className: 'chart-header-text' },
              React.createElement('h3', { className: 'chart-title' }, 'Students per Course'),
              React.createElement('p', { className: 'chart-description' }, 'Distribution of students across academic programs')
            )
          ),
          React.createElement('div', { className: 'chart-content' },
            React.createElement('div', { className: 'pie-chart-wrapper' },
              React.createElement(PieChart, { data: studentsData })
            )
          ),
          React.createElement('div', { className: 'legend-list' },
            studentsData.labels.map(function(label, index) {
              var value = studentsData.datasets[0].data[index];
              var total = studentsData.datasets[0].data.reduce(function(a, b) { return a + b; }, 0);
              var percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0;
              var colorClass = 'legend-dot color-' + index;
              var bgColor = studentsData.datasets[0].backgroundColor[index] || '#2F80ED';
              
              return React.createElement('div', { className: 'legend-item', key: index },
                React.createElement('div', { className: 'legend-left' },
                  React.createElement('span', { 
                    className: 'legend-dot', 
                    style: { backgroundColor: bgColor }
                  }),
                  React.createElement('div', { className: 'legend-info' },
                    React.createElement('div', { className: 'legend-label' }, label),
                    React.createElement('div', { className: 'legend-percentage' }, percentage + '% of total students')
                  )
                ),
                React.createElement('span', { className: 'legend-value' }, value)
              );
            })
          )
        ),

        // Faculty per Course Chart
        React.createElement('div', { className: 'chart-card' },
          React.createElement('div', { className: 'chart-header' },
            createIcon('bar-chart-3', { className: 'chart-icon' }),
            React.createElement('div', { className: 'chart-header-text' },
              React.createElement('h3', { className: 'chart-title' }, 'Faculty per Department'),
              React.createElement('p', { className: 'chart-description' }, 'Distribution of faculty members across departments')
            )
          ),
          React.createElement('div', { className: 'chart-content' },
            React.createElement('div', { className: 'bar-chart-wrapper' },
              React.createElement(BarChart, { data: facultyData })
            )
          ),
          React.createElement('div', { className: 'legend-list' },
            facultyData.labels.map(function(label, index) {
              var value = facultyData.datasets[0].data[index];
              var total = facultyData.datasets[0].data.reduce(function(a, b) { return a + b; }, 0);
              var percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0;
              var colorClass = 'legend-dot color-' + index;
              
              return React.createElement('div', { className: 'legend-item', key: index },
                React.createElement('div', { className: 'legend-left' },
                  React.createElement('span', { 
                    className: 'legend-dot color-computer-science'
                  }),
                  React.createElement('div', { className: 'legend-info' },
                    React.createElement('div', { className: 'legend-label' }, label),
                    React.createElement('div', { className: 'legend-percentage' }, percentage + '% of total faculty')
                  )
                ),
                React.createElement('span', { className: 'legend-value' }, value)
              );
            })
          )
        )
      )
    ) // Closes edu-main
  ); // Closes edu-dashboard
}

module.exports = Dashboard;

// Only mount if on dashboard page and not already mounted by reports
if (document.getElementById('react-dashboard')) {
  var pathname = (window && window.location && window.location.pathname) || '/';
  var isDashboardPage = pathname === '/dashboard' || pathname === '/';
  
  if (isDashboardPage) {
    var root = document.getElementById('react-dashboard');
    try {
      console.log('[dashboard] mounting dashboard...');
      ReactDOM.render(React.createElement(Dashboard), root);
      console.log('[dashboard] mounted');
    } catch (err) {
      console.error('[dashboard] mount error', err);
      try { root.innerText = 'Dashboard error: ' + (err && err.message ? err.message : err); } catch(e) {}
    }
  }
}
