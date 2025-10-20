<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>Faculty Management - EduOne</title>
    <link rel="stylesheet" href="{{ mix('css/faculty.css') }}?v={{ time() }}">
</head>
<body>
    <div id="faculty-root"></div>
    <script src="{{ mix('js/faculty.js') }}?v={{ time() }}"></script>
</body>
</html>
