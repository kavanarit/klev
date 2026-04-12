<?php
/**
 * Database Connection for Learnify
 * Using XAMPP MySQL: localhost, root, no password
 */

// Start session FIRST - before any output
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

// Enable error logging
error_reporting(E_ALL);
ini_set('display_errors', 1);

$host = 'localhost';
$dbname = 'my_app_db';
$username = 'root';
$password = '';

try {
    // Create PDO connection
    $dsn = "mysql:host=$host;dbname=$dbname;charset=utf8mb4";
    $options = [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ];
    
    $pdo = new PDO($dsn, $username, $password, $options);
    
    // Test query to verify connection
    $test = $pdo->query("SELECT DATABASE()");
    $currentDb = $test->fetch();
    
} catch (PDOException $e) {
    die("Database connection failed: " . $e->getMessage());
}
?>
