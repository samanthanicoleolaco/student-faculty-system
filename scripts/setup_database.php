<?php
// scripts/setup_database.php
// Safe helper: reads .env DB settings and attempts to create the configured database.

function parseEnv($path)
{
    if (!file_exists($path)) return [];
    $lines = file($path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    $data = [];
    foreach ($lines as $line) {
        if (strpos(trim($line), '#') === 0) continue;
        if (!strpos($line, '=')) continue;
        [$k, $v] = array_map('trim', explode('=', $line, 2));
        $v = trim($v, "\"'");
        $data[$k] = $v;
    }
    return $data;
}

$env = parseEnv(__DIR__ . '/../.env');
$dbHost = $env['DB_HOST'] ?? '127.0.0.1';
$dbPort = $env['DB_PORT'] ?? '3306';
$dbUser = $env['DB_USERNAME'] ?? 'root';
$dbPass = $env['DB_PASSWORD'] ?? '';
$dbName = $env['DB_DATABASE'] ?? 'laravel';

echo "Using DB host={$dbHost};port={$dbPort}; user={$dbUser}; database={$dbName}\n";

$dsn = "mysql:host={$dbHost};port={$dbPort}";

try {
    $pdo = new PDO($dsn, $dbUser, $dbPass, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);
} catch (Exception $e) {
    echo "Cannot connect to MySQL server: " . $e->getMessage() . "\n";
    echo "Make sure MySQL is running and your .env DB settings are correct.\n";
    exit(1);
}

try {
    $sql = "CREATE DATABASE IF NOT EXISTS `{$dbName}` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci";
    $pdo->exec($sql);
    echo "Database `{$dbName}` created or already exists.\n";
} catch (Exception $e) {
    echo "Failed to create database: " . $e->getMessage() . "\n";
    exit(1);
}

echo "Done.\n";
