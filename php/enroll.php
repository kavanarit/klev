<?php
/**
 * Course Enrollment Handler
 * Handles user enrollment in courses
 */

require_once 'db.php';
require_once 'auth.php';

// Check if form is submitted
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    
    $courseId = $_POST['course_id'] ?? 0;
    $userId = $_SESSION['user_id'];
    
    if (empty($courseId)) {
        header("Location: ../dashboard.php?error=" . urlencode("Invalid course"));
        exit;
    }
    
    try {
        // Check if already enrolled
        $stmt = $pdo->prepare("SELECT id FROM enrollments WHERE user_id = ? AND course_id = ?");
        $stmt->execute([$userId, $courseId]);
        
        if ($stmt->rowCount() > 0) {
            // Already enrolled - redirect to course
            $stmt = $pdo->prepare("SELECT id FROM courses WHERE id = ?");
            $stmt->execute([$courseId]);
            $course = $stmt->fetch();
            
            $coursePages = [
                
                1 => '../pythoncourse.html',
                2 => '../javacourse.html',
                3 => '../webdevcourse.html'
            ];
            
            $redirectUrl = isset($coursePages[$courseId]) ? $coursePages[$courseId] : '../courses.html';
            header("Location: " . $redirectUrl);
            exit;
        }
        
        // Get course info for the redirect
        $stmt = $pdo->prepare("SELECT title FROM courses WHERE id = ?");
        $stmt->execute([$courseId]);
        $course = $stmt->fetch();
        
        if (!$course) {
            header("Location: ../dashboard.php?error=" . urlencode("Course not found"));
            exit;
        }
        
        // Enroll the user
        $stmt = $pdo->prepare("INSERT INTO enrollments (user_id, course_id, progress) VALUES (?, ?, 0)");
        $stmt->execute([$userId, $courseId]);
        
        // Redirect to the course page
        $coursePages = [
        
            1 => '../pythoncourse.html',
            2 => '../javacourse.html',
            3 => '../webdevcourse.html'
        ];
        
        $redirectUrl = isset($coursePages[$courseId]) ? $coursePages[$courseId] : '../courses.html';
        header("Location: " . $redirectUrl);
        exit;
        
    } catch (PDOException $e) {
        header("Location: ../dashboard.php?error=" . urlencode("Enrollment failed: " . $e->getMessage()));
        exit;
    }
    
} else {
    // Not a POST request - redirect to dashboard
    header("Location: ../dashboard.php");
    exit;
}
?>
