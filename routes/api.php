<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\FacultyController;
use App\Http\Controllers\StudentController;
use App\Http\Controllers\LoginController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

// CSRF Cookie route - Must be called before login
// Note: session-based authentication routes (login/logout) were moved to web.php
// to ensure the full `web` middleware (sessions, CSRF, cookies) runs correctly.

// Dashboard API routes (protected by sanctum auth)
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/dashboard/data', [DashboardController::class, 'apiData'])->name('api.dashboard.data');
    Route::get('/dashboard/statistics', [DashboardController::class, 'statistics'])->name('api.dashboard.statistics');
});

// Login logs API routes
Route::middleware(['web', 'auth'])->group(function () {
    Route::get('/login-logs', [LoginController::class, 'getAllLoginsJson'])->name('api.login.logs.json');
    Route::get('/my-logins', [LoginController::class, 'getUserLogins'])->name('api.login.user.logs');
});

// Faculty API routes (protected by sanctum)
// Note: Temporarily removed auth:sanctum for testing. Add it back for production.
Route::group([], function () {
    Route::get('/faculty/stats', [FacultyController::class, 'getStats']);
    Route::get('/faculty', [FacultyController::class, 'getFaculty']);
    Route::post('/faculty', [FacultyController::class, 'store']);
    Route::put('/faculty/{id}', [FacultyController::class, 'update']);
    Route::delete('/faculty/{id}', [FacultyController::class, 'destroy']);
});

// Student API routes (protected by sanctum)
// Note: Temporarily removed auth:sanctum for testing. Add it back for production.
Route::group([], function () {
    Route::get('/student/stats', [StudentController::class, 'stats']);
    Route::get('/student/options', [StudentController::class, 'options']);
    Route::get('/student', [StudentController::class, 'list']);
    Route::get('/students', [StudentController::class, 'list']); // Alias for /api/students
    Route::get('/student/{id}', [StudentController::class, 'getStudent']);
    Route::post('/student', [StudentController::class, 'store']); // Create a new studentController::class, 'store']);
    Route::put('/student/{id}', [StudentController::class, 'update']);
    Route::delete('/student/{id}', [StudentController::class, 'destroy']);
    
    // Courses and Departments endpoints
    Route::get('/courses', [StudentController::class, 'getCourses']);
    Route::get('/departments', [StudentController::class, 'getDepartments']);
});

// Archived Records API endpoints
Route::group([], function () {
    Route::get('/archived/students', [StudentController::class, 'getArchivedStudents']);
    Route::get('/archived/faculty', [FacultyController::class, 'getArchivedFaculty']);
});
