<?php
/**
 * Direct Insert Test
 * Tests if we can insert a user directly into the database
 */

require_once 'php/db.php';

echo "<h2>Direct Insert Test</h2>";

try {
    // Check current database
    $db = $pdo->query("SELECT DATABASE()")->fetch(PDO::FETCH_NUM);
    echo "<p>Current Database: " . ($db ? $db[0] : 'NONE') . "</p>";
    
    // Insert test user
    $stmt = $pdo->prepare("INSERT INTO users (name, email, password, phone) VALUES (?, ?, ?, ?)");
    $result = $stmt->execute([
        "Test User Direct",
        "directtest" . time() . "@test.com",
        password_hash("test123", PASSWORD_DEFAULT),
        "9999999999"
    ]);
    
    if ($result) {
        $lastId = $pdo->lastInsertId();
        echo "<p style='color:green;'>SUCCESS! Inserted user with ID: $lastId</p>";
        
        // Verify it was inserted
        $verify = $pdo->query("SELECT * FROM users WHERE id = $lastId");
        $user = $verify->fetch();
        
        if ($user) {
            echo "<p><strong>User Details:</strong></p>";
            echo "<ul>";
            echo "<li>Name: " . htmlspecialchars($user['name']) . "</li>";
            echo "<li>Email: " . htmlspecialchars($user['email']) . "</li>";
            echo "<li>Phone: " . htmlspecialchars($user['phone']) . "</li>";
            echo "<li>Created: " . $user['created_at'] . "</li>";
            echo "</ul>";
        }
    } else {
        echo "<p style='color:red;'>FAILED to insert!</p>";
    }
    
    // Show total users
    $count = $pdo->query("SELECT COUNT(*) FROM users")->fetchColumn();
    echo "<p><strong>Total Users in DB:</strong> $count</p>";
    
} catch (PDOException $e) {
    echo "<p style='color:red;'><strong>Error:</strong> " . $e->getMessage() . "</p>";
}
?>
