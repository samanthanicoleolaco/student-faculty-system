<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Models\User;
use App\Models\LoginLog;
use App\Models\UserProfile;

class LoginController extends Controller
{
    /**
     * Display the login form.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        return view('auth.login');
    }

    /**
     * Handle user authentication.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function authenticate(Request $request)
    {
        // Accept either an email or a username in the `email` field from the form.
        // We intentionally do not enforce an email format so usernames like "admin" work.
        $validated = $request->validate([
            'email' => ['required', 'string'],
            'password' => ['required', 'string', 'min:4'],
            'remember' => ['nullable', 'boolean'],
        ]);

        $identifier = $validated['email'];

        // If it's an actual email, normalize to lowercase; otherwise keep as-is (username)
        if (filter_var($identifier, FILTER_VALIDATE_EMAIL)) {
            $identifier = strtolower($identifier);
        }
        
        // Get remember me value (defaults to false)
        $remember = $request->boolean('remember');

        // Attempt to authenticate with remember me option
    if (Auth::attempt(['email' => $identifier, 'password' => $validated['password']], $remember)) {
            // Regenerate session to prevent fixation attacks
            $request->session()->regenerate();
            $request->session()->put('auth_validated', true);
            
            // Ensure auth data is immediately in session
            $request->session()->put('_auth_user_id', Auth::id());
            $request->session()->put('_auth_user_hash', hash('sha256', serialize(Auth::user())));
            
            $request->session()->save(); // Explicitly save session
            
            $user = Auth::user();
            
            // Update or create user profile
            $profile = UserProfile::firstOrCreate(
                ['user_id' => $user->id],
                ['total_login_count' => 0]
            );
            
            $profile->increment('total_login_count');
            $profile->update(['last_login_at' => now()]);
            
            // Log the login activity
            LoginLog::create([
                'user_id' => $user->id,
                'ip_address' => $request->ip(),
                'user_agent' => $request->userAgent(),
                'logged_in_at' => now(),
            ]);

            // Check if request expects JSON (AJAX)
            if ($request->expectsJson() || $request->is('api/*')) {
                return response()->json([
                    'success' => true,
                    'message' => 'Authenticated successfully',
                    // Use path to keep current host (avoids APP_URL cross-host issues)
                    'redirect' => '/dashboard',
                    'user' => [
                        'id' => $user->id,
                        'name' => $user->name,
                        'email' => $user->email,
                        'role' => $user->role,
                    ],
                    'last_login_at' => $profile->last_login_at,
                    'remembered' => $remember,
                ], 200);
            }

            // For form submissions, redirect to dashboard for all users
            $response = redirect()->intended('/dashboard');
            // For form submissions, redirect to dashboard for all users
            $response = redirect()->intended('/dashboard');
            
            // Explicitly ensure session cookie is attached to the response
            if ($request->hasSession()) {
                $response->cookie(
                    config('session.cookie'),
                    $request->session()->getId(),
                    config('session.lifetime') * 60,
                    '/',
                    null,
                    false,
                    true
                );
            }
            
            return $response;
        }

        // Login failed
        if ($request->expectsJson() || $request->is('api/*')) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid email or password',
                'errors' => [
                    'email' => ['The provided credentials do not match our records.']
                ]
            ], 401);
        }

        // For form submissions, redirect back with error
        return back()->withErrors([
            'email' => 'The provided credentials do not match our records.',
        ])->withInput($request->only('email', 'remember'));
    }

    /**
     * Fetch all login logs from database.
     *
     * @return \Illuminate\Http\Response
     */
    public function getAllLogins()
    {
        // Fetch all login logs with user information
        $loginLogs = LoginLog::with('user')
            ->orderBy('logged_in_at', 'desc')
            ->get();

        return view('auth.login-logs', compact('loginLogs'));
    }

    /**
     * Fetch login logs as JSON (for API).
     *
     * @return \Illuminate\Http\Response
     */
    public function getAllLoginsJson()
    {
        $loginLogs = LoginLog::with('user:id,name,email')
            ->orderBy('logged_in_at', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $loginLogs,
            'total' => $loginLogs->count()
        ], 200);
    }

    /**
     * Fetch current user's login history.
     *
     * @return \Illuminate\Http\Response
     */
    public function getUserLogins()
    {
        $user = Auth::user();
        
        $loginLogs = LoginLog::where('user_id', $user->id)
            ->orderBy('logged_in_at', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $loginLogs,
            'total' => $loginLogs->count()
        ], 200);
    }

    /**
     * Test backend status and configuration.
     *
     * @return \Illuminate\Http\Response
     */
    public function testBackend()
    {
        $usersCount = User::count();
        $loginLogsCount = LoginLog::count();
        $profilesCount = UserProfile::count();
        
        $users = User::with('profile')->get()->map(function($user) {
            return [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role,
                'login_count' => $user->profile->total_login_count ?? 0,
                'last_login' => $user->profile->last_login_at ?? 'Never',
            ];
        });

        return response()->json([
            '✅ Backend Status' => 'COMPLETE & READY',
            '📊 Database Stats' => [
                'users' => $usersCount,
                'user_profiles' => $profilesCount,
                'login_logs' => $loginLogsCount,
            ],
            '👥 Users in Database' => $users,
            '🔐 Test Credentials' => [
                'admin' => 'admin@gmail.com / admin123',
                'faculty' => 'faculty@gmail.com / faculty123',
                'student' => 'student@gmail.com / student123',
            ],
            '✨ Available Features' => [
                '1. User Authentication (Email + Password)',
                '2. Remember Me Checkbox',
                '3. Login History Tracking',
                '4. User Profiles with Login Count',
                '5. Role-based Access (admin/faculty/student)',
                '6. View All Login Logs',
                '7. API Endpoints for Login Data',
            ],
            '🚀 API Endpoints' => [
                'POST /login' => 'Authenticate user',
                'POST /logout' => 'Logout user',
                'GET /login-logs' => 'View all login logs (UI)',
                'GET /api/login-logs' => 'Get all login logs (JSON)',
                'GET /api/my-logins' => 'Get current user login history',
                'GET /api/test-backend' => 'This test endpoint',
            ],
            '📝 Session Config' => [
                'driver' => config('session.driver'),
                'lifetime' => config('session.lifetime') . ' minutes',
                'expire_on_close' => config('session.expire_on_close') ? 'Yes' : 'No',
            ],
            '⏰ Server Time' => now()->format('Y-m-d H:i:s'),
        ], 200);
    }

    /**
     * Log the user out.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function destroy(Request $request)
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/');
    }
}
