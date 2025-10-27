<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>System Settings - EduOne</title>
    <link rel="stylesheet" href="{{ mix('css/setting.css') }}?v={{ time() }}">
</head>
<body>
    <div id="setting-root"></div>
    <script src="{{ mix('js/setting.js') }}?v={{ time() }}"></script>
</body>
</html>
