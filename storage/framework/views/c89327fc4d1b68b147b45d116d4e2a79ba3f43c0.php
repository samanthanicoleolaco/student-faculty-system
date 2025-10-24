<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="<?php echo e(csrf_token()); ?>">
    <title>Settings Management - EduOne</title>
    <link rel="stylesheet" href="<?php echo e(mix('css/app.css')); ?>?v=<?php echo e(time()); ?>">
    <link rel="stylesheet" href="<?php echo e(mix('css/dashboard.css')); ?>?v=<?php echo e(time()); ?>">
</head>
<body>
    <div id="settings-root"></div>
    <script>
        window.settingsData = {
            departments: <?php echo json_encode($departments ?? [], 15, 512) ?>,
            courses: <?php echo json_encode($courses ?? [], 15, 512) ?>,
            academicYears: <?php echo json_encode($academicYears ?? [], 15, 512) ?>,
            user: <?php echo json_encode(Auth::user() ?? null, 15, 512) ?>
        };
    </script>
    <script src="<?php echo e(mix('js/app.js')); ?>?v=<?php echo e(time()); ?>"></script>
</body>
</html><?php /**PATH C:\Student-Faculty-Management-System\resources\views/setting.blade.php ENDPATH**/ ?>