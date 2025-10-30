<?php

namespace App\Http\Controllers;

use App\Models\Administrator;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;

class AdminLoginController extends Controller
{
    protected function currentAdmin(): Administrator
    {
        $admin = Auth::guard('web')->user();
        abort_unless($admin instanceof Administrator, 401);

        return $admin;
    }

    protected function detectPlatform(?string $userAgent): string
    {
        if (!$userAgent) {
            return 'Unknown OS';
        }

        $agent = strtolower($userAgent);

        if (str_contains($agent, 'windows')) {
            return 'Windows';
        }
        if (str_contains($agent, 'mac os') || str_contains($agent, 'macintosh')) {
            return 'macOS';
        }
        if (str_contains($agent, 'iphone')) {
            return 'iOS';
        }
        if (str_contains($agent, 'ipad')) {
            return 'iPadOS';
        }
        if (str_contains($agent, 'android')) {
            return 'Android';
        }
        if (str_contains($agent, 'linux')) {
            return 'Linux';
        }

        return 'Unknown OS';
    }

    protected function detectBrowser(?string $userAgent): string
    {
        if (!$userAgent) {
            return 'Unknown browser';
        }

        $agent = strtolower($userAgent);

        if (str_contains($agent, 'edg')) {
            return 'Microsoft Edge';
        }
        if (str_contains($agent, 'chrome') && !str_contains($agent, 'edg')) {
            return 'Google Chrome';
        }
        if (str_contains($agent, 'safari') && !str_contains($agent, 'chrome')) {
            return 'Safari';
        }
        if (str_contains($agent, 'firefox')) {
            return 'Mozilla Firefox';
        }
        if (str_contains($agent, 'opera') || str_contains($agent, 'opr')) {
            return 'Opera';
        }

        return 'Unknown browser';
    }

    protected function formatUserAgent(?string $userAgent): string
    {
        $browser = $this->detectBrowser($userAgent);
        $platform = $this->detectPlatform($userAgent);
        return trim($browser . ' on ' . $platform);
    }

    protected function extractIp(Request $request): ?string
    {
        $forwarded = $request->header('X-Forwarded-For');
        if ($forwarded) {
            $parts = array_map('trim', explode(',', $forwarded));
            if (!empty($parts[0])) {
                return $parts[0];
            }
        }
        return $request->ip();
    }


    public function login(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'username' => 'required|string',
            'password' => 'required|string',
        ]);

        $admin = Administrator::where('username', $validated['username'])->first();

        if ($admin && Hash::check($validated['password'], $admin->password)) {
            $userAgent = $request->header('User-Agent');

            $admin->fill([
                'last_login_at' => now(),
                'last_login_ip' => $this->extractIp($request),
                'last_login_user_agent' => $userAgent,
            ])->save();

            Auth::guard('web')->login($admin, true);
            $request->session()->regenerate();

            return response()->json([
                'success' => true,
                'message' => 'Login successful.',
                'last_login_at' => optional($admin->last_login_at)->toIso8601String(),
                'last_login_device' => $this->formatUserAgent($userAgent),
            ]);
        }

        return response()->json([
            'success' => false,
            'message' => 'Invalid credentials.',
        ], 401);
    }

    public function profile(): JsonResponse
    {
        $admin = $this->currentAdmin();

        return response()->json([
            'admin_id' => $admin->admin_id,
            'username' => $admin->username,
            'status' => 'Active',
            'role' => 'System Administrator',
            'created_at' => optional($admin->created_at)->toIso8601String(),
            'last_login_at' => optional($admin->last_login_at)->toIso8601String(),
            'last_login_device' => $this->formatUserAgent($admin->last_login_user_agent),
        ]);
    }

    public function updateProfile(Request $request): JsonResponse
    {
        $admin = $this->currentAdmin();

        $data = $request->validate([
            'username' => 'required|string|max:255|unique:administrators,username,' . $admin->admin_id . ',admin_id',
        ]);

        $admin->fill($data)->save();

        return response()->json([
            'message' => 'Profile updated successfully.',
            'username' => $admin->username,
            'last_login_at' => optional($admin->last_login_at)->toIso8601String(),
        ]);
    }

    public function updatePassword(Request $request): JsonResponse
    {
        $admin = $this->currentAdmin();

        $data = $request->validate([
            'current_password' => 'required|string',
            'new_password' => 'required|string|min:8',
            'confirm_password' => 'required|string|same:new_password',
        ]);

        if (!Hash::check($data['current_password'], $admin->password)) {
            return response()->json([
                'message' => 'The current password is incorrect.',
            ], 422);
        }

        $admin->password = Hash::make($data['new_password']);
        $admin->save();

        return response()->json([
            'message' => 'Password updated successfully.',
            'last_login_at' => optional($admin->last_login_at)->toIso8601String(),
        ]);
    }

    public function logout(Request $request): JsonResponse
    {
        Auth::guard('web')->logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->json([
            'message' => 'Logged out successfully.',
        ]);
    }
}
