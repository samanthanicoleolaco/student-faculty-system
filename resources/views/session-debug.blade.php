<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Session Debug</title>
    <style>
        body { font-family: Arial, sans-serif; padding: 20px; background: #f5f5f5; }
        .container { max-width: 800px; margin: 0 auto; background: white; padding: 30px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        h1 { color: #333; }
        .status { padding: 15px; margin: 10px 0; border-radius: 5px; }
        .success { background: #d4edda; color: #155724; border: 1px solid #c3e6cb; }
        .error { background: #f8d7da; color: #721c24; border: 1px solid #f5c6cb; }
        .info { background: #d1ecf1; color: #0c5460; border: 1px solid #bee5eb; }
        pre { background: #f4f4f4; padding: 15px; border-radius: 5px; overflow-x: auto; }
        .btn { display: inline-block; padding: 10px 20px; margin: 10px 5px; background: #007bff; color: white; text-decoration: none; border-radius: 5px; }
        .btn:hover { background: #0056b3; }
    </style>
</head>
<body>
    <div class="container">
        <h1>🔍 Session Debug</h1>
        
        @php
            $isAuth = Auth::check();
            $user = Auth::user();
            $sessionId = request()->session()->getId();
        @endphp
        
        @if($isAuth)
            <div class="status success">
                <strong>✅ Authenticated!</strong><br>
                User: {{ $user->name }} ({{ $user->email }})<br>
                User ID: {{ $user->id }}
            </div>
        @else
            <div class="status error">
                <strong>❌ NOT Authenticated</strong><br>
                You are not logged in.
            </div>
        @endif
        
        <div class="status info">
            <strong>Session ID:</strong> {{ $sessionId }}<br>
            <strong>Session Driver:</strong> {{ config('session.driver') }}<br>
            <strong>Session Lifetime:</strong> {{ config('session.lifetime') }} minutes<br>
            <strong>Cookie Name:</strong> {{ config('session.cookie') }}
        </div>
        
        <h2>Session Data:</h2>
        <pre>{{ json_encode(request()->session()->all(), JSON_PRETTY_PRINT) }}</pre>
        
        <h2>Cookies:</h2>
        <pre>{{ json_encode(request()->cookies->all(), JSON_PRETTY_PRINT) }}</pre>
        
        <h2>Navigation Test:</h2>
        <a href="/login" class="btn">Go to Login</a>
        <a href="/dashboard" class="btn">Go to Dashboard</a>
        <a href="/faculty" class="btn">Go to Faculty</a>
        <a href="/force-login" class="btn">Force Login</a>
        <a href="/session-debug" class="btn">Refresh This Page</a>
    </div>
</body>
</html>
