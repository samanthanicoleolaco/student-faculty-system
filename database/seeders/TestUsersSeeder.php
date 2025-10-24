<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class TestUsersSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create admin user
        User::create([
            'name' => 'Admin User',
            'email' => 'admin',
            'password' => Hash::make('admin123'),
            'role' => 'admin'
        ]);

        // Create faculty user
        User::create([
            'name' => 'Faculty User',
            'email' => 'faculty',
            'password' => Hash::make('faculty123'),
            'role' => 'faculty'
        ]);

        // Create student user
        User::create([
            'name' => 'Student User',
            'email' => 'student',
            'password' => Hash::make('student123'),
            'role' => 'student'
        ]);

        echo "Test users created successfully!\n";
    }
}
