<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>My Profile</title>
    <link rel="stylesheet" href="<?php echo e(mix('css/dashboard.css')); ?>">
  </head>
  <body>
  <div id="react-dashboard"></div>

  
  <?php
    $lastLoginIso = null;
    if (auth()->check() && optional(auth()->user()->profile)->last_login_at) {
      try {
        $lastLoginIso = auth()->user()->profile->last_login_at->toIso8601String();
      } catch (\Throwable $e) {
        $lastLoginIso = auth()->user()->profile->last_login_at->toDateTimeString();
      }
    }
  ?>

  <script>
    window.__APP_CONTEXT__ = window.__APP_CONTEXT__ || {};
    window.__APP_CONTEXT__.lastLoginAt = <?php echo json_encode($lastLoginIso); ?>;
    // Also persist to localStorage so the hook can synchronize across tabs
    try {
      if (window.__APP_CONTEXT__.lastLoginAt) {
        var ts = Date.parse(window.__APP_CONTEXT__.lastLoginAt);
        if (!Number.isNaN(ts)) {
          window.localStorage.setItem('lastLoginTime', String(ts));
        }
      }
    } catch (err) {
      // ignore storage failures
    }
  </script>

  <script src="<?php echo e(mix('js/app.js')); ?>"></script>
  </body>
</html>
<?php /**PATH C:\Student-Faculty-Management-System\resources\views/profile.blade.php ENDPATH**/ ?>