<?php

use App\Http\Controllers\AdminLoginController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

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


use App\Http\Controllers\StudentController;
use App\Http\Controllers\FacultyController;
use App\Http\Controllers\CourseController;
use App\Http\Controllers\DepartmentController;
use App\Http\Controllers\AcademicYearController;

Route::middleware('guest:web')->post('/admin/login', [AdminLoginController::class, 'login']);

Route::middleware('auth:web')->group(function () {
    Route::post('/admin/logout', [AdminLoginController::class, 'logout']);
    Route::get('/profile', [AdminLoginController::class, 'profile']);
    Route::put('/profile', [AdminLoginController::class, 'updateProfile']);
    Route::post('/profile/password', [AdminLoginController::class, 'updatePassword']);

    Route::apiResource('students', StudentController::class);
    Route::post('students/{student}/restore', [StudentController::class, 'restore']);
    Route::apiResource('faculty', FacultyController::class);
    Route::post('faculty/{faculty}/restore', [FacultyController::class, 'restore']);
    Route::apiResource('courses', CourseController::class);
    Route::post('courses/{course}/restore', [CourseController::class, 'restore']);
    Route::apiResource('departments', DepartmentController::class);
    Route::post('departments/{department}/restore', [DepartmentController::class, 'restore']);
    Route::apiResource('academic-years', AcademicYearController::class);
    Route::post('academic-years/{academic_year}/restore', [AcademicYearController::class, 'restore']);
});
