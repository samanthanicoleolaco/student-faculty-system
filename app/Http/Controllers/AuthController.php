<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'string', 'min:8'],
        ]);

        $user = User::create([
            'name' => $data['name'],
            'email' => strtolower($data['email']),
            'password' => Hash::make($data['password']),
        ]);

        Auth::login($user);
        $request->session()->regenerate();

        $user->forceFill([
            'last_login_at' => now(),
            'login_count' => 1,
        ])->save();

        return response()->json([
            'message' => 'Registered successfully',
            'redirect' => route('dashboard'),
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
            ],
        ], 201);
    }

    public function login(Request $request)
    {
        $data = $request->validate([
            'email' => ['required', 'string', 'email'],
            'password' => ['required', 'string'],
            'remember' => ['nullable', 'boolean'],
        ]);

        $credentials = [
            'email' => strtolower($data['email']),
            'password' => $data['password'],
        ];

        if (!Auth::attempt($credentials, $request->boolean('remember'))) {
            $exception = ValidationException::withMessages([
                'email' => ['The provided credentials are incorrect.'],
            ]);
            $exception->status = 401;
            throw $exception;
        }

        $request->session()->regenerate();

        $user = $request->user();
        if ($user) {
            $user->forceFill([
                'last_login_at' => now(),
                'login_count' => ($user->login_count ?? 0) + 1,
            ])->save();
        }

        return response()->json([
            'message' => 'Authenticated',
            'redirect' => route('dashboard'),
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
            ],
        ]);
    }

    public function logout(Request $request)
    {
        Auth::logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->json([
            'message' => 'Logged out',
        ]);
    }
}
