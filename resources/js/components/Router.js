// Centralized navigation definitions and helpers
// Exported as CommonJS module for compatibility with existing files

const navItems = [
  {
    id: 'dashboard',
    key: 'dashboard',
    label: 'Dashboard',
    icon: 'layout-dashboard',
    path: '/dashboard',
    href: '/dashboard',
    group: 'main'
  },
  {
    id: 'faculty',
    key: 'faculty',
    label: 'Faculty',
    icon: 'users',
    path: '/faculty',
    href: '/faculty',
    group: 'main'
  },
  {
    id: 'student',
    key: 'student',
    label: 'Student',
    icon: 'graduation-cap',
    path: '/student',
    href: '/student',
    group: 'main'
  },
  {
    id: 'archive',
    key: 'archive',
    label: 'Archive',
    icon: 'archive',
    path: '/archive',
    href: '/archive',
    group: 'main'
  },
  {
    id: 'reports',
    key: 'reports',
    label: 'Reports',
    icon: 'file-text',
    path: '/reports',
    href: '/reports',
    group: 'main'
  },
  {
    id: 'setting',
    key: 'setting',
    label: 'Setting',
    icon: 'settings',
    path: '/setting',
    href: '/setting',
    group: 'main'
  }
];

const userAccountItems = [
  {
    id: 'profile',
    key: 'profile',
    label: 'My Profile',
    icon: 'user',
    path: '/profile',
    href: '/profile',
    group: 'account'
  },
  {
    id: 'logout',
    key: 'logout',
    label: 'Sign Out',
    icon: 'log-out',
    path: '/logout',
    href: '/logout',
    group: 'account',
    action: 'logout'
  }
];

export function navigateTo(path) {
  if (!path) return;
  
  try {
    // Check if it's a logout action
    if (path === '/logout') {
      handleLogout();
    } else {
      // Always keep same origin to avoid host mismatch (localhost vs 127.0.0.1)
      const origin = window.location.origin;
      window.location.href = origin.replace(/\/$/, '') + path;
    }
  } catch (e) {
    console.warn('navigateTo failed', e);
  }
}

export function handleLogout() {
  // Create a form to submit POST request for logout
  const form = document.createElement('form');
  form.method = 'POST';
  form.action = '/logout';
  
  // Add CSRF token
  const csrfToken = document.querySelector('meta[name="csrf-token"]');
  if (csrfToken) {
    const input = document.createElement('input');
    input.type = 'hidden';
    input.name = '_token';
    input.value = csrfToken.content;
    form.appendChild(input);
  }
  
  document.body.appendChild(form);
  form.submit();
}

export function getCurrentPath() {
  return window.location.pathname;
}

export function isActive(path) {
  const currentPath = getCurrentPath();
  return currentPath === path || currentPath.startsWith(path + '/');
}

export default {
  navItems: navItems,
  userAccountItems: userAccountItems,
  allItems: [...navItems, ...userAccountItems],
  navigateTo: navigateTo,
  handleLogout: handleLogout,
  getCurrentPath: getCurrentPath,
  isActive: isActive
};
