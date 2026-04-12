<?php
/**
 * Profile Page - E-Learning Platform
 * Protected Page - Only accessible after login
 * Displays user profile with learning stats
 */

require_once 'php/auth.php';

$userId = $_SESSION['user_id'];

try {
    // Get user data from database
    $stmt = $pdo->prepare("SELECT * FROM users WHERE id = ?");
    $stmt->execute([$userId]);
    $user = $stmt->fetch();
    
    // Get enrolled courses count
    $stmt = $pdo->prepare("SELECT COUNT(*) as total FROM enrollments WHERE user_id = ?");
    $stmt->execute([$userId]);
    $courseData = $stmt->fetch();
    
    // Get completed courses count (progress = 100)
    $stmt = $pdo->prepare("SELECT COUNT(*) as completed FROM enrollments WHERE user_id = ? AND progress = 100");
    $stmt->execute([$userId]);
    $completedData = $stmt->fetch();
    
    // Get average progress
    $stmt = $pdo->prepare("SELECT AVG(progress) as avg_progress FROM enrollments WHERE user_id = ?");
    $stmt->execute([$userId]);
    $progressData = $stmt->fetch();
    
    // Get user's enrolled courses for "My Courses" section
    $stmt = $pdo->prepare("
        SELECT c.id, c.title, c.thumbnail, c.instructor, c.duration,
               e.progress, e.last_accessed
        FROM enrollments e
        JOIN courses c ON e.course_id = c.id
        WHERE e.user_id = ?
        ORDER BY e.last_accessed DESC
        LIMIT 3
    ");
    $stmt->execute([$userId]);
    $myCourses = $stmt->fetchAll();
    
} catch (PDOException $e) {
    $errorMsg = "Failed to load profile: " . $e->getMessage();
}

// Course page mapping
$coursePages = [
    1 => 'htmlfundamentals.html',
    2 => 'pythoncourse.html',
    3 => 'javacourse.html',
    4 => 'webdevcourse.html'
];
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Profile | Learnify</title>
    <link rel="stylesheet" href="css/style.css">
    <style>
    .profile-container {
        max-width: 900px;
        margin: 40px auto;
        padding: 20px;
    }
    
    .profile-card {
        background: white;
        border-radius: 20px;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
        overflow: hidden;
        margin-bottom: 30px;
    }
    
    .profile-header {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        padding: 50px 30px;
        text-align: center;
        color: white;
        position: relative;
    }
    
    .profile-header::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="none" stroke="white" stroke-width="0.5" opacity="0.3"/></svg>');
        background-size: 30px 30px;
        opacity: 0.5;
    }
    
    .profile-image-container {
        position: relative;
        z-index: 1;
        display: inline-block;
    }
    
    .profile-header img {
        width: 140px;
        height: 140px;
        border-radius: 50%;
        border: 5px solid white;
        margin-bottom: 15px;
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
        object-fit: cover;
        background: #f0f0f0;
    }
    
    .profile-header h2 {
        margin: 0 0 8px 0;
        font-size: 32px;
        font-weight: 700;
        position: relative;
        z-index: 1;
    }
    
    .profile-header p {
        margin: 0;
        opacity: 0.95;
        font-size: 16px;
        position: relative;
        z-index: 1;
    }
    
    .profile-actions {
        margin-top: 15px;
        position: relative;
        z-index: 1;
    }
    
    .logout-btn {
        background: rgba(255,255,255,0.2);
        color: white;
        padding: 10px 20px;
        border-radius: 25px;
        text-decoration: none;
        transition: background 0.3s;
    }
    
    .logout-btn:hover {
        background: rgba(255,255,255,0.3);
    }
    
    .dashboard-btn {
        background: white;
        color: #667eea;
        padding: 10px 20px;
        border-radius: 25px;
        text-decoration: none;
        margin-right: 10px;
        transition: all 0.3s;
    }
    
    .dashboard-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
    }
    
    .profile-stats {
        display: flex;
        justify-content: space-around;
        padding: 30px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }
    
    .profile-stats div {
        text-align: center;
        color: white;
    }
    
    .profile-stats h3 {
        margin: 0;
        font-size: 36px;
        font-weight: 700;
    }
    
    .profile-stats p {
        margin: 8px 0 0 0;
        font-size: 14px;
        opacity: 0.9;
        text-transform: uppercase;
        letter-spacing: 1px;
    }
    
    /* Edit Profile Section */
    .edit-profile-section {
        background: white;
        border-radius: 15px;
        padding: 30px;
        box-shadow: 0 2px 15px rgba(0,0,0,0.1);
        margin-bottom: 30px;
    }
    
    .edit-profile-section h3 {
        margin: 0 0 20px 0;
        color: #333;
    }
    
    .form-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 20px;
        margin-bottom: 15px;
    }
    
    .form-group {
        margin-bottom: 15px;
    }
    
    .form-group label {
        display: block;
        margin-bottom: 5px;
        color: #555;
        font-weight: 500;
    }
    
    .form-group input {
        width: 100%;
        padding: 12px;
        border: 1px solid #ddd;
        border-radius: 8px;
        font-size: 14px;
        box-sizing: border-box;
    }
    
    .form-group input:focus {
        outline: none;
        border-color: #667eea;
    }
    
    .btn-update {
        padding: 12px 30px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        border-radius: 8px;
        font-size: 16px;
        cursor: pointer;
        transition: transform 0.2s;
    }
    
    .btn-update:hover {
        transform: translateY(-2px);
    }
    
    /* My Courses Section */
    .my-courses-section {
        background: white;
        border-radius: 15px;
        padding: 30px;
        box-shadow: 0 2px 15px rgba(0,0,0,0.1);
    }
    
    .my-courses-section h3 {
        margin: 0 0 20px 0;
        color: #333;
    }
    
    .course-list {
        display: flex;
        flex-direction: column;
        gap: 15px;
    }
    
    .course-item {
        display: flex;
        align-items: center;
        gap: 20px;
        padding: 15px;
        border: 1px solid #eee;
        border-radius: 10px;
        transition: box-shadow 0.2s;
    }
    
    .course-item:hover {
        box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }
    
    .course-item img {
        width: 100px;
        height: 60px;
        border-radius: 6px;
        object-fit: cover;
    }
    
    .course-item-info {
        flex: 1;
    }
    
    .course-item-info h4 {
        margin: 0 0 5px 0;
        color: #333;
    }
    
    .course-item-info p {
        margin: 0;
        font-size: 13px;
        color: #666;
    }
    
    .course-progress-mini {
        width: 150px;
    }
    
    .progress-bar-mini {
        height: 6px;
        background: #eee;
        border-radius: 3px;
        overflow: hidden;
    }
    
    .progress-fill-mini {
        height: 100%;
        background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
    }
    
    .progress-text {
        font-size: 12px;
        color: #666;
        margin-top: 5px;
        text-align: right;
    }
    
    .btn-continue {
        padding: 8px 16px;
        background: #667eea;
        color: white;
        text-decoration: none;
        border-radius: 6px;
        font-size: 13px;
    }
    
    .progress-bar-large {
        background: #eee;
        border-radius: 20px;
        overflow: hidden;
        height: 12px;
        margin-top: 10px;
    }
    
    .progress-fill-large {
        background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
        height: 100%;
    }
    
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
    
    .profile-card {
        animation: fadeIn 0.5s ease-out;
    }
    
    @media (max-width: 768px) {
        .form-row {
            grid-template-columns: 1fr;
        }
        
        .course-item {
            flex-direction: column;
            text-align: center;
        }
        
        .course-progress-mini {
            width: 100%;
        }
    }
</style>
</head>
<body>

<header class="main-header">
    <div class="container header-flex">
        <div class="logo"><a href="index.html">Learnify<span>.</span></a></div>
        <div class="header-actions">
            <a href="dashboard.php" class="btn-primary">Dashboard</a>
        </div>
    </div>
</header>

<section class="profile-container">
    <!-- Profile Card -->
    <div class="profile-card">

        <!-- Profile Header -->
        <div class="profile-header">
            <div class="profile-image-container">
                <img src="images/<?php echo htmlspecialchars($user['profile_image'] ?? 'default.png'); ?>" alt="Profile">
            </div>
            <h2><?php echo htmlspecialchars($user['name']); ?></h2>
            <p><?php echo htmlspecialchars($user['email']); ?></p>
            <div class="profile-actions">
                <a href="dashboard.php" class="dashboard-btn">My Dashboard</a>
                <a href="php/logout.php" class="logout-btn">Logout</a>
            </div>
        </div>

        <!-- Learning Stats -->
        <div class="profile-stats">
            <div>
                <h3><?php echo $courseData['total'] ?? 0; ?></h3>
                <p>Enrolled Courses</p>
            </div>
            <div>
                <h3><?php echo $completedData['completed'] ?? 0; ?></h3>
                <p>Completed</p>
            </div>
            <div>
                <h3><?php echo round($progressData['avg_progress'] ?? 0); ?>%</h3>
                <p>Overall Progress</p>
            </div>
        </div>

    </div>
    
    <!-- Edit Profile Section -->
    <div class="edit-profile-section">
        <h3>✏️ Edit Profile</h3>
        <form action="php/update_profile.php" method="POST" enctype="multipart/form-data">
            <div class="form-row">
                <div class="form-group">
                    <label for="name">Full Name</label>
                    <input type="text" id="name" name="name" value="<?php echo htmlspecialchars($user['name']); ?>" required>
                </div>
                <div class="form-group">
                    <label for="email">Email Address</label>
                    <input type="email" id="email" name="email" value="<?php echo htmlspecialchars($user['email']); ?>" required>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label for="phone">Phone Number</label>
                    <input type="text" id="phone" name="phone" value="<?php echo htmlspecialchars($user['phone'] ?? ''); ?>">
                </div>
                <div class="form-group">
                    <label for="profile_image">Profile Image</label>
                    <input type="file" id="profile_image" name="profile_image" accept="image/*">
                </div>
            </div>
            <button type="submit" class="btn-update">Update Profile</button>
        </form>
    </div>
    
    <!-- My Courses Section -->
    <div class="my-courses-section">
        <h3>🎓 My Courses</h3>
        <?php if (!empty($myCourses)): ?>
            <div class="course-list">
                <?php foreach ($myCourses as $course): ?>
                    <?php 
                    $courseLink = isset($coursePages[$course['id']]) ? $coursePages[$course['id']] : 'courses.html';
                    ?>
                    <div class="course-item">
                        <img src="images/<?php echo htmlspecialchars($course['thumbnail']); ?>" alt="<?php echo htmlspecialchars($course['title']); ?>">
                        <div class="course-item-info">
                            <h4><?php echo htmlspecialchars($course['title']); ?></h4>
                            <p><?php echo htmlspecialchars($course['instructor']); ?> • <?php echo htmlspecialchars($course['duration']); ?></p>
                        </div>
                        <div class="course-progress-mini">
                            <div class="progress-bar-mini">
                                <div class="progress-fill-mini" style="width: <?php echo $course['progress']; ?>%"></div>
                            </div>
                            <div class="progress-text"><?php echo $course['progress']; ?>% Complete</div>
                        </div>
                        <a href="<?php echo $courseLink; ?>" class="btn-continue">Continue</a>
                    </div>
                <?php endforeach; ?>
            </div>
        <?php else: ?>
            <p style="text-align: center; color: #999; padding: 30px;">
                You haven't enrolled in any courses yet. 
                <a href="dashboard.php" style="color: #667eea;">Browse courses</a> to start learning!
            </p>
        <?php endif; ?>
    </div>

</section>

</body>
</html>
