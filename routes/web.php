<?php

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

Route::middleware('guest:web')->group(function () {
    Route::view('/login', 'dashboard')->name('login');
    Route::redirect('/', '/login');
});

Route::middleware('auth:web')->group(function () {
    Route::view('/dashboard', 'dashboard')->name('admin.dashboard');
    Route::view('/{any}', 'dashboard')->where('any', '^(?!api/).*');
});
