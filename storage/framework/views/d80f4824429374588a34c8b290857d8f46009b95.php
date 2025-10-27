<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="<?php echo e(csrf_token()); ?>">
    <title><?php echo e(config('app.name', 'EduOne')); ?> - Login</title>
    <link rel="stylesheet" href="<?php echo e(mix('css/app.css')); ?>">
    <link rel="stylesheet" href="<?php echo e(mix('css/login.css')); ?>">
    <?php if($errors->any()): ?>
        <script>
            window.__LOGIN_ERRORS__ = <?php echo json_encode($errors->all(), 15, 512) ?>;
        </script>
    <?php endif; ?>
</head>
<body>
    <div id="login"></div>

    <script src="<?php echo e(mix('js/app.js')); ?>"></script>
</body>
</html>
<?php /**PATH C:\Users\iamsa\Student-Faculty-Management-System\resources\views/auth/login.blade.php ENDPATH**/ ?>