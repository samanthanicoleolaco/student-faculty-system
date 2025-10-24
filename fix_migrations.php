<?php

require 'bootstrap/app.php';

$app = require_once 'bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);

// Set foreign key checks to 0
\DB::statement('SET FOREIGN_KEY_CHECKS=0');

// Drop all tables
\DB::statement('DROP TABLE IF EXISTS login_logs');
\DB::statement('DROP TABLE IF EXISTS user_profiles');
\DB::statement('DROP TABLE IF EXISTS students');
\DB::statement('DROP TABLE IF EXISTS courses');
\DB::statement('DROP TABLE IF EXISTS departments');
\DB::statement('DROP TABLE IF EXISTS academic_years');
\DB::statement('DROP TABLE IF EXISTS faculty');
\DB::statement('DROP TABLE IF EXISTS password_resets');
\DB::statement('DROP TABLE IF EXISTS failed_jobs');
\DB::statement('DROP TABLE IF EXISTS personal_access_tokens');
\DB::statement('DROP TABLE IF EXISTS users');
\DB::statement('DROP TABLE IF EXISTS migrations');

// Re-enable foreign key checks
\DB::statement('SET FOREIGN_KEY_CHECKS=1');

echo "All tables dropped successfully.\n";

// Now run migrations
$exitCode = $kernel->call('migrate', ['--force' => true]);

echo "Migration completed with exit code: " . $exitCode . "\n";
