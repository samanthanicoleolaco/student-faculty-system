<?php
namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;

class AdminSeeder extends Seeder
{
    public function run()
    {
        DB::table('administrators')->updateOrInsert(
            ['username' => 'sam@gmail.com'],
            [
                'password' => Hash::make('samolaco'),
                'created_at' => now(),
                'updated_at' => now(),
            ]
        );
    }
}
