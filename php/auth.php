<?php
/**
 * Authentication Check
 * This file should be included at the top of protected pages
 * It checks if user is logged in, otherwise redirects to login
 */

require_once 'db.php';

// Check if user is logged in
if (!isset($_SESSION['user_id'])) {
    // User not logged in, redirect to login page
    header("Location: ../login.php");
    exit;
}

// Optionally update session activity
$_SESSION['last_activity'] = time();

// Get user info (available after including this file)
// $_SESSION['user_id']
// $_SESSION['user_name']
// $_SESSION['user_email']
?>
