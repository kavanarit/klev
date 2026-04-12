<?php
/**
 * Test Database Script
 * Check if data is being saved
 */

echo "<h2>Starting Test...</h2>";

require_once 'php/db.php';

echo "<h2>Database Test</h2>";

try {
    // Get current database
    $db = $pdo->query("SELECT DATABASE()")->fetch(PDO::FETCH_NUM);
    echo "<p><strong>Current Database:</strong> " . ($db ? $db[0] : 'NONE') . "</p>";
    
    // Also test connection directly
    echo "<p><strong>PDO Connection:</strong> " . (isset($pdo) ? 'OK' : 'FAILED') . "</p>";
    
    // Get all users
    $users = $pdo->query("SELECT * FROM users");
    $userCount = $users->rowCount();
    echo "<p><strong>Total Users:</strong> " . $userCount . "</p>";
    
    if ($userCount > 0) {
        echo "<h3>User List:</h3>";
        echo "<table border='1' cellpadding='10'>";
        echo "<tr><th>ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Created</th></tr>";
        while ($user = $users->fetch()) {
            echo "<tr>";
            echo "<td>" . $user['id'] . "</td>";
            echo "<td>" . htmlspecialchars($user['name']) . "</td>";
            echo "<td>" . htmlspecialchars($user['email']) . "</td>";
            echo "<td>" . htmlspecialchars($user['phone']) . "</td>";
            echo "<td>" . $user['created_at'] . "</td>";
            echo "</tr>";
        }
        echo "</table>";
    } else {
        echo "<p>No users found in database!</p>";
    }
    
} catch (PDOException $e) {
    echo "<p style='color:red;'><strong>Error:</strong> " . $e->getMessage() . "</p>";
}
?>
