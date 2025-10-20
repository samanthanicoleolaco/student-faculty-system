<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\UserProfile;
use Illuminate\Support\Facades\Hash;

class AdminSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        // Create Admin User
        $admin = User::create([
            'name' => 'System Administrator',
            'email' => 'admin@gmail.com',
            'password' => Hash::make('admin123'),
            'role' => 'admin',
            'email_verified_at' => now(),
        ]);

        // Create Admin Profile
        UserProfile::create([
            'user_id' => $admin->id,
            'phone' => '09123456789',
            'total_login_count' => 0,
        ]);

        echo "✅ Admin created: admin@gmail.com / admin123\n";

        // Create Sample Faculty
        $faculty = User::create([
            'name' => 'John Faculty',
            'email' => 'faculty@gmail.com',
            'password' => Hash::make('faculty123'),
            'role' => 'faculty',
            'email_verified_at' => now(),
        ]);

        UserProfile::create([
            'user_id' => $faculty->id,
            'phone' => '09987654321',
            'total_login_count' => 0,
        ]);

        echo "✅ Faculty created: faculty@gmail.com / faculty123\n";

        // Create Sample Student
        $student = User::create([
            'name' => 'Jane Student',
            'email' => 'student@gmail.com',
            'password' => Hash::make('student123'),
            'role' => 'student',
            'email_verified_at' => now(),
        ]);

        UserProfile::create([
            'user_id' => $student->id,
            'phone' => '09111222333',
            'total_login_count' => 0,
        ]);

        echo "✅ Student created: student@gmail.com / student123\n";
    }
}
