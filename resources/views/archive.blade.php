<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>Archive</title>
    <link rel="stylesheet" href="{{ mix('css/archive.css') }}">
</head>
<body>
    <div id="archive-root"></div>
    <script src="{{ mix('js/archive.js') }}"></script>
</body>
</html>
