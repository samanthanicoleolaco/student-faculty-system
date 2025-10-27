<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>{{ config('app.name', 'EduOne') }} - Login</title>
    <link rel="stylesheet" href="{{ mix('css/app.css') }}">
    <link rel="stylesheet" href="{{ mix('css/login.css') }}">
    @if ($errors->any())
        <script>
            window.__LOGIN_ERRORS__ = @json($errors->all());
        </script>
    @endif
</head>
<body>
    <div id="login"></div>

    <script src="{{ mix('js/app.js') }}"></script>
</body>
</html>
