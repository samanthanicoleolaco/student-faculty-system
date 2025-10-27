var React = require('react');
var Router = require('../Router').default;
var useLastLogin = require('../hooks/useLastLogin');

function createIcon(name, props) {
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
    default:
      return React.createElement('span', null);
  }
}

function Sidebar(props) {
  var isOpen = typeof props.isOpen === 'boolean' ? props.isOpen : true;
  var lastLogin = useLastLogin();
  var lastLoginExact = lastLogin.exactTime;
  var lastLoginAgo = lastLogin.relativeTime;
  var navItemsList = (Router && Router.navItems) ? Router.navItems : [];

  function navItem(key, label, iconName, href) {
    var pathname = (window && window.location && window.location.pathname) || '/';
    var isActive = pathname === href || (pathname === '/' && href === '/dashboard') || (pathname === '/dashboard' && href === '/dashboard');
    return React.createElement('li', {
      className: isActive ? 'nav-item active' : 'nav-item',
      'data-nav': key,
      onClick: function(e) {
        e && e.preventDefault && e.preventDefault();
        var items = document.querySelectorAll('.nav-item');
        items.forEach(function(item) { item.classList.remove('active'); });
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

  return React.createElement('aside', { className: 'edu-sidebar' + (isOpen ? '' : ' collapsed') },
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
  );
}

module.exports = Sidebar;
