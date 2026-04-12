<?php
/**
 * Add Account Handler
 * Stores account data linked to the logged-in user
 */

require_once 'auth.php';

// Check if form is submitted
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    
    // Get form data
    $accountName = trim($_POST['account_name'] ?? '');
    $accountType = trim($_POST['account_type'] ?? '');
    $balance = floatval($_POST['balance'] ?? 0);
    $userId = $_SESSION['user_id'];
    
    // Validation
    $errors = [];
    
    if (empty($accountName)) {
        $errors[] = "Account name is required.";
    }
    
    if (empty($accountType)) {
        $errors[] = "Account type is required.";
    }
    
    if ($balance < 0) {
        $errors[] = "Balance cannot be negative.";
    }
    
    // If no errors, proceed with insertion
    if (empty($errors)) {
        try {
            // Insert account into database
            $stmt = $pdo->prepare("INSERT INTO accounts (user_id, account_name, account_type, balance) VALUES (?, ?, ?, ?)");
            $stmt->execute([$userId, $accountName, $accountType, $balance]);
            
            // Redirect back to dashboard with success message
            header("Location: ../dashboard.php?success=Account added successfully!");
            exit;
            
        } catch (PDOException $e) {
            $errors[] = "Failed to add account: " . $e->getMessage();
        }
    }
    
    // If there are errors, redirect back with error message
    if (!empty($errors)) {
        $errorMsg = urlencode(implode("|", $errors));
        header("Location: ../dashboard.php?error=" . $errorMsg);
        exit;
    }
    
} else {
    // If not POST request, redirect to dashboard
    header("Location: ../dashboard.php");
    exit;
}
?>
