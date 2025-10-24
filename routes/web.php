<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Http\Request;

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

// Login page (UI)
Route::get('/login', [LoginController::class, 'index'])->name('login');

// Public UI routes (render page shells). Keep API and controller actions protected.
Route::get('/dashboard', function () { return view('dashboard'); })->name('dashboard');
Route::get('/faculty', function () { return view('faculty'); })->name('faculty');
Route::get('/student', [StudentController::class, 'index'])->name('student');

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
    // Try to find admin by the possible seeded identifiers (email or username stored in `email` column)
    $user = \App\Models\User::where('email', 'admin')->orWhere('email', 'admin@gmail.com')->first();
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

// TEST ROUTE - Student without auth (for debugging)
Route::get('/student-test', function() {
    return view('student');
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

// DIAGNOSTIC: Try Student WITH auth to see exact failure
Route::get('/student-debug', function(Illuminate\Http\Request $request) {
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


// Dashboard and other pages - requires authentication
Route::middleware(['web', 'auth'])->group(function () {
    // Current user info endpoint
    Route::get('/api/user/current', function (Request $request) {
        $user = $request->user();
        return response()->json([
            'success' => true,
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role,
            ]
        ]);
    });
    
    // Protected UI routes
    Route::get('/archive', function () { return view('archive'); })->name('archive'); 
    Route::get('/reports', function () { return view('reports'); })->name('reports'); 
    Route::get('/profile', function () { return view('profile'); })->name('profile');
    
    // Controller/API routes that require authentication
    // Keep resource/controller routes here (these are API/controller endpoints)
    Route::resource('students', StudentController::class);
    
    // Settings page (UI and API)
    Route::get('/setting', [\App\Http\Controllers\SettingController::class, 'index'])->name('setting');
    
    // Course CRUD routes
    Route::post('/setting/courses', [\App\Http\Controllers\SettingController::class, 'storeCourse'])->name('setting.courses.store');
    Route::post('/api/courses', [\App\Http\Controllers\SettingController::class, 'storeCourseAPI'])->name('api.courses.store');
    Route::get('/api/courses/{id}', [\App\Http\Controllers\SettingController::class, 'getCourseAPI'])->name('api.courses.get');
    Route::put('/api/courses/{id}', [\App\Http\Controllers\SettingController::class, 'updateCourseAPI'])->name('api.courses.update');
    Route::delete('/api/courses/{id}', [\App\Http\Controllers\SettingController::class, 'destroyCourseAPI'])->name('api.courses.destroy');
    
    // Department CRUD routes
    Route::post('/api/departments', [\App\Http\Controllers\SettingController::class, 'storeDepartmentAPI'])->name('api.departments.store');
    Route::get('/api/departments/{id}', [\App\Http\Controllers\SettingController::class, 'getDepartmentAPI'])->name('api.departments.get');
    Route::put('/api/departments/{id}', [\App\Http\Controllers\SettingController::class, 'updateDepartmentAPI'])->name('api.departments.update');
    Route::delete('/api/departments/{id}', [\App\Http\Controllers\SettingController::class, 'destroyDepartmentAPI'])->name('api.departments.destroy');
    
    // Academic Year CRUD routes
    Route::post('/api/academic-years', [\App\Http\Controllers\SettingController::class, 'storeYearAPI'])->name('api.years.store');
    Route::get('/api/academic-years/{id}', [\App\Http\Controllers\SettingController::class, 'getYearAPI'])->name('api.years.get');
    Route::put('/api/academic-years/{id}', [\App\Http\Controllers\SettingController::class, 'updateYearAPI'])->name('api.years.update');
    Route::delete('/api/academic-years/{id}', [\App\Http\Controllers\SettingController::class, 'destroyYearAPI'])->name('api.years.destroy');
    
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