import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom';
import '../../sass/reports.scss';
import Router from './Router';

function Reports() {
  const [currentUser, setCurrentUser] = useState({
    name: 'Loading...',
    email: 'Loading...',
    role: 'admin'
  });

  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [selectedReport, setSelectedReport] = useState('overview');
  
  // Get navigation items from Router
  const navItemsList = (Router && Router.navItems) ? Router.navItems : [];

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
      .catch(err => console.error('User API Error:', err));
  }, []);

  function toggleSidebar() {
    setIsSidebarOpen(!isSidebarOpen);
  }

  function createIcon(name, props = {}) {
    const cls = props.className || '';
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
      case 'file-text':
        return React.createElement('svg', { className: 'icon ' + cls, width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
          React.createElement('path', { d: 'M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z' }),
          React.createElement('path', { d: 'M14 2v4a2 2 0 0 0 2 2h4' }),
          React.createElement('path', { d: 'M10 9H8' }),
          React.createElement('path', { d: 'M16 13H8' }),
          React.createElement('path', { d: 'M16 17H8' })
        );
      case 'archive':
        return React.createElement('svg', { className: 'icon ' + cls, width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
          React.createElement('rect', { width: 20, height: 5, x: 2, y: 3, rx: 1 }),
          React.createElement('path', { d: 'm4 8 16 0v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8Z' }),
          React.createElement('path', { d: 'm10 12 4 0' })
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
      case 'panel-left':
        return React.createElement('svg', { className: 'icon ' + cls, width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
          React.createElement('rect', { width: 18, height: 18, x: 3, y: 3, rx: 2 }),
          React.createElement('path', { d: 'M9 3v18' })
        );
      case 'bar-chart':
        return React.createElement('svg', { className: 'icon ' + cls, width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
          React.createElement('line', { x1: 12, y1: 2, x2: 12, y2: 20 }),
          React.createElement('line', { x1: 2, y1: 20, x2: 20, y2: 20 }),
          React.createElement('rect', { x: 2, y: 14, width: 4, height: 6 }),
          React.createElement('rect', { x: 10, y: 9, width: 4, height: 11 }),
          React.createElement('rect', { x: 18, y: 5, width: 4, height: 15 })
        );
      default:
        return React.createElement('span', null);
    }
  }

  function navItem(key, label, iconName, href) {
    const pathname = (window && window.location && window.location.pathname) || '/';
    const isActive = pathname === href;
    return React.createElement('li', {
      className: isActive ? 'nav-item active' : 'nav-item',
      'data-nav': key,
      onClick: function(e) {
        e && e.preventDefault && e.preventDefault();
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
    // Top Navbar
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
        React.createElement('h1', { className: 'header-title' }, 'Reports')
      ),
      React.createElement('div', { className: 'header-right' },
        React.createElement('div', { className: 'header-user-info' },
          React.createElement('div', { className: 'header-user-avatar' },
            createIcon('user', { className: 'user-icon' })
          ),
          React.createElement('div', { className: 'header-user-details' },
            React.createElement('div', { className: 'header-user-name' }, currentUser.name),
            React.createElement('div', { className: 'header-user-role' }, currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1))
          )
        )
      )
    ),

    // Sidebar
    React.createElement('aside', { className: 'edu-sidebar' + (isSidebarOpen ? '' : ' collapsed') },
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
            React.createElement('div', { className: 'profile-name' }, currentUser.name),
            React.createElement('div', { className: 'profile-email' }, currentUser.email),
            React.createElement('div', { className: 'profile-role' }, 'System ' + (currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1))),
            React.createElement('div', { className: 'admin-badge' }, currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1))
          )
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
          React.createElement('li', { className: 'account-item', onClick: function() { window.location.href = '/profile'; } }, 
            createIcon('user', { className: 'account-icon' }), 
            React.createElement('span', null, 'My Profile')
          ),
          React.createElement('li', { 
            className: 'account-item signout',
            onClick: function() { 
              fetch('/logout', { method: 'POST', credentials: 'include' }).then(() => { window.location.href = '/login'; });
            },
            style: { cursor: 'pointer' }
          }, 
            createIcon('log-out', { className: 'account-icon logout-icon' }), 
            React.createElement('span', null, 'Sign Out')
          )
        )
      )
    ),

    // Main Content
    React.createElement('main', { className: 'edu-main' },
      React.createElement('section', { className: 'reports-container' },
        React.createElement('div', { className: 'reports-header' },
          React.createElement('h2', { className: 'reports-title' }, 'System Reports'),
          React.createElement('p', { className: 'reports-subtitle' }, 'View comprehensive reports and analytics')
        ),

        React.createElement('div', { className: 'report-tabs' },
          React.createElement('button', {
            className: 'report-tab ' + (selectedReport === 'overview' ? 'active' : ''),
            onClick: () => setSelectedReport('overview')
          }, React.createElement('span', null, createIcon('layout-dashboard', { className: 'tab-icon' })), 'Overview'),
          React.createElement('button', {
            className: 'report-tab ' + (selectedReport === 'students' ? 'active' : ''),
            onClick: () => setSelectedReport('students')
          }, React.createElement('span', null, createIcon('graduation-cap', { className: 'tab-icon' })), 'Student Report'),
          React.createElement('button', {
            className: 'report-tab ' + (selectedReport === 'faculty' ? 'active' : ''),
            onClick: () => setSelectedReport('faculty')
          }, React.createElement('span', null, createIcon('users', { className: 'tab-icon' })), 'Faculty Report'),
          React.createElement('button', {
            className: 'report-tab ' + (selectedReport === 'analytics' ? 'active' : ''),
            onClick: () => setSelectedReport('analytics')
          }, React.createElement('span', null, createIcon('bar-chart', { className: 'tab-icon' })), 'Analytics')
        ),

        React.createElement('div', { className: 'report-content' },
          selectedReport === 'overview' ? React.createElement('div', { className: 'report-section' },
            React.createElement('div', { className: 'report-card large' },
              React.createElement('h3', null, 'System Overview'),
              React.createElement('p', null, 'Welcome to the Reports section. Select a report type from the tabs above to view detailed statistics and analytics about your institution.')
            )
          ) :
          selectedReport === 'students' ? React.createElement('div', { className: 'report-section' },
            React.createElement('div', { className: 'report-card' },
              React.createElement('h3', null, 'Student Report'),
              React.createElement('p', null, 'Total Students: Coming Soon')
            ),
            React.createElement('div', { className: 'report-card' },
              React.createElement('h3', null, 'Enrollment Status'),
              React.createElement('p', null, 'Active / Inactive: Coming Soon')
            )
          ) :
          selectedReport === 'faculty' ? React.createElement('div', { className: 'report-section' },
            React.createElement('div', { className: 'report-card' },
              React.createElement('h3', null, 'Faculty Report'),
              React.createElement('p', null, 'Total Faculty: Coming Soon')
            ),
            React.createElement('div', { className: 'report-card' },
              React.createElement('h3', null, 'Department Distribution'),
              React.createElement('p', null, 'Faculty by Department: Coming Soon')
            )
          ) :
          React.createElement('div', { className: 'report-section' },
            React.createElement('div', { className: 'report-card large' },
              React.createElement('h3', null, 'Analytics Dashboard'),
              React.createElement('p', null, 'Advanced analytics and insights coming soon.')
            )
          )
        )
      )
    )
  );
}

// Mount the component - only on reports page
if (document.getElementById('react-dashboard')) {
  var pathname = (window && window.location && window.location.pathname) || '/';
  var isReportsPage = pathname === '/reports';
  
  if (isReportsPage) {
    ReactDOM.render(React.createElement(Reports), document.getElementById('react-dashboard'));
  }
}

export default Reports;
