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
        // Create or update Admin User
        $admin = User::updateOrCreate([
            'email' => 'admin@gmail.com', // Fixed: Use consistent email
        ], [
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

        // Create or update Sample Faculty
        $faculty = User::updateOrCreate([
            'email' => 'faculty@gmail.com',
        ], [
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

        // Create or update Sample Student
        $student = User::updateOrCreate([
            'email' => 'student@gmail.com',
        ], [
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
