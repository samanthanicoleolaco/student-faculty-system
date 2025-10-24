<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>Student Management - EduOne</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="{{ mix('css/student.css') }}?v={{ time() }}">
</head>
<body>
    <div id="student-root"></div>
    
    <!-- React and Babel -->
    <script crossorigin src="https://unpkg.com/react@17/umd/react.production.min.js"></script>
    <script crossorigin src="https://unpkg.com/react-dom@17/umd/react-dom.production.min.js"></script>
    
    <script src="{{ mix('js/student.js') }}?v={{ time() }}"></script>
</body>

@php
    // Provide safe defaults when view is rendered directly without controller data
    $students = isset($students) ? $students : collect();
    $courses = isset($courses) ? $courses : collect();
    $departments = isset($departments) ? $departments : collect();
@endphp
</html>
