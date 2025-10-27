<?php
// System Settings page
Route::get('/setting', function() {
    return view('setting');
})->name('setting');

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

Route::get('/', function () {
    return redirect()->route('login');
});

use App\Http\Controllers\LoginController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\FacultyController;
use App\Http\Controllers\StudentController;
use Illuminate\Support\Facades\View;

// Login page (UI)
Route::get('/login', [LoginController::class, 'index'])->name('login');

// CSRF cookie route - for SPA/frontend to retrieve CSRF token (optional)
Route::get('/csrf-cookie', function (Request $request) {
    return response()->json(['message' => 'CSRF cookie set']);
});

// Debug route to check auth status
Route::get('/check-auth', function (Illuminate\Http\Request $request) {
    $isAuth = Auth::check();
    $user = Auth::user();
    $sessionId = $request->session()->getId();
    
    return response()->json([
        'authenticated' => $isAuth,
        'user' => $user,
        'session_id' => $sessionId,
        'cookies_received' => $request->cookies->all(),
        'session_data' => $request->session()->all(),
        'session_has_auth' => $request->session()->has('auth_validated'),
        'auth_user_id' => session('_auth_user_id'),
        'remember_token' => $request->cookie('remember_web'),
    ]);
});

// Test route to manually set auth and redirect
Route::get('/force-login', function (Illuminate\Http\Request $request) {
    $user = \App\Models\User::where('email', 'admin@gmail.com')->first();
    if ($user) {
        Auth::login($user, true); // true = remember me
        $request->session()->regenerate();
        $request->session()->put('auth_validated', true);
        $request->session()->save(); // Force save
        
        // Set cookie manually
        cookie()->queue(cookie()->forever('remember_user', $user->id));
        
        return redirect('/dashboard')->with('message', 'Force logged in!');
    }
    return 'User not found';
});

// TEST ROUTE - Faculty without auth (for debugging)
Route::get('/faculty-test', function() {
    return view('faculty');
});

// DIAGNOSTIC: Try faculty WITH auth to see exact failure
Route::get('/faculty-debug', function(Illuminate\Http\Request $request) {
    return response()->json([
        'auth_check' => \Illuminate\Support\Facades\Auth::check(),
        'user' => \Illuminate\Support\Facades\Auth::user(),
        'session_id' => $request->session()->getId(),
        '_auth_user_id' => session('_auth_user_id'),
        'cookies' => $request->cookies->all(),
        'message' => 'If auth_check is false, the session cookie is not being sent by browser'
    ]);
});

// SESSION DEBUG ROUTE
Route::get('/session-debug', function() {
    return view('session-debug');
});

// Authentication endpoints (session-based) - login/logout
Route::post('/login', [LoginController::class, 'authenticate'])->name('login.attempt');
Route::post('/logout', [LoginController::class, 'destroy'])->name('logout');

// Make UI pages directly accessible (do not force auth to view the page shell)
// Backend API calls on these pages can still enforce auth as needed.
Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
Route::get('/faculty', [FacultyController::class, 'index'])->name('faculty');
Route::get('/student', [StudentController::class, 'index'])->name('student');
Route::get('/archive', function() { return view('archive'); })->name('archive');


// Dashboard and other pages - requires authentication
Route::middleware(['web', 'auth'])->group(function () {
    // Student page removed
    
    // Login logs UI route
    Route::get('/login-logs', [LoginController::class, 'getAllLogins'])->name('login.logs');
});

use Illuminate\Support\Facades\Hash;
use App\Models\User;

// Convenience route for local testing: creates a test user
Route::get('/setup-test-user', function () {
    if (app()->environment() !== 'local') {
        abort(403);
    }

    $email = 'test@example.com';
    $user = User::where('email', $email)->first();
    if (!$user) {
        $user = User::create([
            'name' => 'Test User',
            'email' => $email,
            'password' => Hash::make('password123')
        ]);
    }

    return response()->json(['email' => $email, 'password' => 'password123']);
});

// Create test user for hello@gmail.com
Route::get('/create-test-user', function () {
    if (app()->environment() !== 'local') {
        abort(403);
    }

    $email = 'hello@gmail.com';
    $user = User::updateOrCreate(
        ['email' => $email],
        [
            'name' => 'Hello User',
            'password' => Hash::make('password123'),
            'email_verified_at' => now(),
        ]
    );

    return response()->json([
        'success' => true,
        'message' => 'Test user created successfully!',
        'credentials' => [
            'email' => $email,
            'password' => 'password123'
        ],
        'user' => [
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
        ]
    ]);
});

// Student CRUD API routes (now protected by web middleware and CSRF)
Route::group([], function () {
    Route::get('/students/stats', [StudentController::class, 'stats']);
    Route::get('/students', [StudentController::class, 'list']);
    Route::post('/students', [StudentController::class, 'store']);
    Route::put('/students/{student}', [StudentController::class, 'update']);
    Route::delete('/students/{student}', [StudentController::class, 'destroy']);
});
