<?php
/**
 * Profile Update Handler
 * Handles updating user profile information including image upload
 */

require_once 'db.php';
require_once 'auth.php';

$userId = $_SESSION['user_id'];

// Check if form is submitted
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    
    $name = trim($_POST['name'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $phone = trim($_POST['phone'] ?? '');
    
    // Validation
    $errors = [];
    
    if (empty($name)) {
        $errors[] = "Name is required.";
    }
    
    if (empty($email)) {
        $errors[] = "Email is required.";
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = "Please enter a valid email address.";
    }
    
    // Check if email is already taken by another user
    if (!empty($errors) === false) {
        try {
            $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ? AND id != ?");
            $stmt->execute([$email, $userId]);
            
            if ($stmt->rowCount() > 0) {
                $errors[] = "Email is already in use by another account.";
            }
        } catch (PDOException $e) {
            $errors[] = "Database error: " . $e->getMessage();
        }
    }
    
    // Handle file upload
    $profileImage = null;
    if (isset($_FILES['profile_image']) && $_FILES['profile_image']['error'] === UPLOAD_ERR_OK) {
        $fileTmpPath = $_FILES['profile_image']['tmp_name'];
        $fileName = $_FILES['profile_image']['name'];
        $fileSize = $_FILES['profile_image']['size'];
        $fileType = $_FILES['profile_image']['type'];
        
        // Get file extension
        $fileNameCmps = explode(".", $fileName);
        $fileExtension = strtolower(end($fileNameCmps));
        
        // Allowed extensions
        $allowedfileExtensions = array('jpg', 'gif', 'png', 'jpeg', 'webp');
        
        if (in_array($fileExtension, $allowedfileExtensions)) {
            // Create new file name
            $newFileName = $userId . '_' . time() . '.' . $fileExtension;
            
            // Directory path
            $uploadFileDir = '../images/';
            
            // Create directory if it doesn't exist
            if (!is_dir($uploadFileDir)) {
                mkdir($uploadFileDir, 0755, true);
            }
            
            $dest_path = $uploadFileDir . $newFileName;
            
            if(move_uploaded_file($fileTmpPath, $dest_path)) {
                $profileImage = $newFileName;
            }
        }
    }
    
    // Update database
    if (empty($errors)) {
        try {
            if ($profileImage) {
                // Update with new profile image
                $stmt = $pdo->prepare("UPDATE users SET name = ?, email = ?, phone = ?, profile_image = ? WHERE id = ?");
                $stmt->execute([$name, $email, $phone, $profileImage, $userId]);
            } else {
                // Update without changing profile image
                $stmt = $pdo->prepare("UPDATE users SET name = ?, email = ?, phone = ? WHERE id = ?");
                $stmt->execute([$name, $email, $phone, $userId]);
            }
            
            // Update session name
            $_SESSION['user_name'] = $name;
            
            // Redirect to profile with success message
            header("Location: ../profile.php?success=" . urlencode("Profile updated successfully!"));
            exit;
            
        } catch (PDOException $e) {
            $errors[] = "Failed to update profile: " . $e->getMessage();
        }
    }
    
    // If there are errors, redirect back
    if (!empty($errors)) {
        $errorMsg = urlencode(implode("|", $errors));
        header("Location: ../profile.php?error=" . $errorMsg);
        exit;
    }
    
} else {
    // Not a POST request - redirect to profile
    header("Location: ../profile.php");
    exit;
}
?>
