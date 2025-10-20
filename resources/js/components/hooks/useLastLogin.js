var React = require('react');

function readStoredTimestamp() {
  var fallback = Date.now();
  if (typeof window === 'undefined') {
    return fallback;
  }

  try {
    var storage = window.localStorage;
    if (storage) {
      var stored = storage.getItem('lastLoginTime');
      if (stored) {
        var parsed = parseInt(stored, 10);
        if (!isNaN(parsed)) {
          return parsed;
        }
      }
    }
  } catch (err) {
    // Ignore storage access issues and use fallback
  }

  if (window.__APP_CONTEXT__ && window.__APP_CONTEXT__.lastLoginAt) {
    var contextValue = Date.parse(window.__APP_CONTEXT__.lastLoginAt);
    if (!Number.isNaN(contextValue)) {
      return contextValue;
    }
  }

  return fallback;
}

function calculateTimeAgo(timestamp) {
  var now = Date.now();
  var diff = now - timestamp;
  var minute = 60000;
  var hour = 3600000;
  var day = 86400000;

  if (diff < minute) {
    return 'Just now';
  }

  if (diff < hour) {
    var minutes = Math.floor(diff / minute);
    return minutes + ' min' + (minutes === 1 ? '' : 's') + ' ago';
  }

  if (diff < day) {
    var hours = Math.floor(diff / hour);
    return hours + ' hour' + (hours === 1 ? '' : 's') + ' ago';
  }

  var days = Math.floor(diff / day);
  return days + ' day' + (days === 1 ? '' : 's') + ' ago';
}

function formatExactTime(timestamp) {
  var date = new Date(timestamp);
  if (isNaN(date.getTime())) {
    return '';
  }

  try {
    return date.toLocaleString(undefined, {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  } catch (err) {
    return date.toISOString();
  }
}

function useLastLogin() {
  var useState = React.useState;
  var useEffect = React.useEffect;

  var timestampState = useState(function() {
    return readStoredTimestamp();
  });
  var loginTimestamp = timestampState[0];
  var setLoginTimestamp = timestampState[1];

  var timeAgoState = useState('Just now');
  var timeAgo = timeAgoState[0];
  var setTimeAgo = timeAgoState[1];

  var exactState = useState('');
  var exactTime = exactState[0];
  var setExactTime = exactState[1];

  useEffect(function() {
    function updateDisplay(ts) {
      setTimeAgo(calculateTimeAgo(ts));
      setExactTime(formatExactTime(ts));
    }

    updateDisplay(loginTimestamp);

    if (typeof window === 'undefined') {
      return function() {};
    }

    var interval = window.setInterval(function() {
      updateDisplay(loginTimestamp);
    }, 60000);

    return function() {
      window.clearInterval(interval);
    };
  }, [loginTimestamp]);

  useEffect(function() {
    if (typeof window === 'undefined') {
      return function() {};
    }

    function syncFromStorage(event) {
      if (event && event.key && event.key !== 'lastLoginTime') {
        return;
      }
      setLoginTimestamp(readStoredTimestamp());
    }

    function syncFromCustom(event) {
      var detail = event && event.detail;
      if (typeof detail === 'number' && !isNaN(detail)) {
        setLoginTimestamp(detail);
        return;
      }
      setLoginTimestamp(readStoredTimestamp());
    }

    window.addEventListener('storage', syncFromStorage);
    window.addEventListener('last-login-updated', syncFromCustom);

    return function() {
      window.removeEventListener('storage', syncFromStorage);
      window.removeEventListener('last-login-updated', syncFromCustom);
    };
  }, []);

  return {
    timestamp: loginTimestamp,
    timeAgo: timeAgo,
    exactTime: exactTime
  };
}

module.exports = useLastLogin;
