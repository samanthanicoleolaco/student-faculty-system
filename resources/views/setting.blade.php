<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>Settings Management - EduOne</title>
    <link rel="stylesheet" href="{{ mix('css/app.css') }}?v={{ time() }}">
    <link rel="stylesheet" href="{{ mix('css/dashboard.css') }}?v={{ time() }}">
</head>
<body>
    <div id="settings-root"></div>
    <script>
        window.settingsData = {
            departments: @json($departments ?? []),
            courses: @json($courses ?? []),
            academicYears: @json($academicYears ?? []),
            user: @json(Auth::user() ?? null)
        };
    </script>
    <script src="{{ mix('js/app.js') }}?v={{ time() }}"></script>
</body>
</html>