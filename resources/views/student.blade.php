<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>Student Management - SIS</title>
    <link rel="stylesheet" href="{{ mix('css/student.css') }}?v={{ time() }}&cb={{ rand() }}">
</head>
<body>
    <div id="student-root"></div>
    
    <script src="{{ mix('js/student_app.js') }}?v={{ time() }}&cb={{ rand() }}"></script>
</body>
</html>
