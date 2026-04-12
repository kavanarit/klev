<?php
/**
 * Dashboard - E-Learning Platform
 * Protected Page - Only accessible after login
 * Displays enrolled courses with progress
 */

require_once 'php/auth.php';

$userId = $_SESSION['user_id'];

try {
    // Get user's enrolled courses with progress
    $stmt = $pdo->prepare("
        SELECT c.id, c.title, c.thumbnail, c.instructor, c.duration, c.level,
               e.progress, e.last_accessed, e.enrolled_at
        FROM enrollments e
        JOIN courses c ON e.course_id = c.id
        WHERE e.user_id = ?
        ORDER BY e.last_accessed DESC
    ");
    $stmt->execute([$userId]);
    $myCourses = $stmt->fetchAll();
    
    // Get all available courses
    $stmt = $pdo->query("SELECT * FROM courses WHERE is_active = 1");
    $allCourses = $stmt->fetchAll();
    
    // Calculate stats
    $totalCourses = count($myCourses);
    $completedCourses = count(array_filter($myCourses, function($c) { return $c['progress'] >= 100; }));
    $avgProgress = $totalCourses > 0 ? round(array_sum(array_column($myCourses, 'progress')) / $totalCourses) : 0;
    
} catch (PDOException $e) {
    $myCourses = [];
    $allCourses = [];
    $totalCourses = 0;
    $completedCourses = 0;
    $avgProgress = 0;
    $errorMsg = "Failed to load courses: " . $e->getMessage();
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
    <title>Dashboard - KLEV</title>
    <link rel="stylesheet" href="css/style.css">
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <style>
        * {
            font-family: 'Poppins', sans-serif;
        }
        
        body {
            background: linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%);
            min-height: 100vh;
        }
        
        .dashboard-container {
            max-width: 1200px;
            margin: 40px auto;
            padding: 20px;
        }
        
        .welcome-section {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 50px;
            border-radius: 24px;
            margin-bottom: 40px;
            box-shadow: 0 20px 60px rgba(102, 126, 234, 0.4);
            position: relative;
            overflow: hidden;
        }
        
        .welcome-section::before {
            content: '';
            position: absolute;
            top: -50%;
            right: -20%;
            width: 400px;
            height: 400px;
            background: rgba(255,255,255,0.1);
            border-radius: 50%;
        }
        
        .welcome-section::after {
            content: '';
            position: absolute;
            bottom: -30%;
            left: -10%;
            width: 300px;
            height: 300px;
            background: rgba(255,255,255,0.08);
            border-radius: 50%;
        }
        
        .welcome-section h1 {
            margin: 0 0 10px 0;
            font-size: 2.8rem;
            font-weight: 700;
            position: relative;
            z-index: 1;
            text-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        
        .welcome-section p {
            margin: 0;
            font-size: 1.2rem;
            opacity: 0.95;
            position: relative;
            z-index: 1;
        }
        
        .stats-row {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
            margin-bottom: 40px;
        }
        
        .stat-card {
            background: white;
            padding: 28px;
            border-radius: 20px;
            box-shadow: 0 8px 30px rgba(0,0,0,0.08);
            text-align: center;
            border: 1px solid rgba(102, 126, 234, 0.1);
            transition: all 0.3s ease;
            position: relative;
            overflow: hidden;
        }
        
        .stat-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 4px;
            background: linear-gradient(90deg, #667eea, #764ba2);
        }
        
        .stat-card:hover {
            transform: translateY(-8px);
            box-shadow: 0 15px 40px rgba(102, 126, 234, 0.2);
        }
        
        .stat-card .icon {
            font-size: 2.5rem;
            margin-bottom: 12px;
        }
        
        .stat-card .value {
            font-size: 2.2rem;
            font-weight: 700;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }
        
        .stat-card .label {
            color: #666;
            font-size: 0.9rem;
            margin-top: 8px;
            font-weight: 500;
        }
        
        .section-title {
            font-size: 1.6rem;
            color: #1a1a2e;
            margin-bottom: 25px;
            display: flex;
            align-items: center;
            gap: 12px;
            font-weight: 700;
        }
        
        .section-title::before {
            content: '';
            display: inline-block;
            width: 5px;
            height: 28px;
            background: linear-gradient(180deg, #667eea 0%, #764ba2 100%);
            border-radius: 3px;
        }
        
        .courses-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
            gap: 30px;
            margin-bottom: 50px;
        }
        
        .course-card {
            background: white;
            border-radius: 20px;
            overflow: hidden;
            box-shadow: 0 8px 30px rgba(0,0,0,0.08);
            transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            border: 1px solid rgba(102, 126, 234, 0.08);
        }
        
        .course-card:hover {
            transform: translateY(-12px);
            box-shadow: 0 25px 50px rgba(102, 126, 234, 0.25);
        }
        
        .course-thumbnail {
            width: 100%;
            height: 170px;
            background: linear-gradient(135deg, #ff6b6b 0%, #feca57 50%, #48dbfb 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 3rem;
            position: relative;
            overflow: hidden;
        }
        
        .course-thumbnail::after {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
            transition: left 0.6s;
        }
        
        .course-card:hover .course-thumbnail::after {
            left: 100%;
        }
        
        .course-info {
            padding: 26px;
        }
        
        .course-title {
            font-size: 1.15rem;
            font-weight: 700;
            color: #1a1a2e;
            margin: 0 0 14px 0;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
            line-height: 1.4;
        }
        
        .course-meta {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 18px;
            font-size: 0.85rem;
        }
        
        .course-instructor {
            color: #667eea;
            font-weight: 600;
        }
        
        .course-level {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 5px 12px;
            border-radius: 20px;
            font-size: 0.7rem;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        
        .progress-container {
            margin-bottom: 18px;
        }
        
        .progress-label {
            display: flex;
            justify-content: space-between;
            font-size: 0.8rem;
            color: #888;
            margin-bottom: 8px;
            font-weight: 600;
        }
        
        .progress-bar {
            height: 12px;
            background: #f0f0f4;
            border-radius: 10px;
            overflow: hidden;
            position: relative;
        }
        
        .progress-fill {
            height: 100%;
            background: linear-gradient(90deg, #00d2ff 0%, #3a7bd5 50%, #667eea 100%);
            border-radius: 10px;
            transition: width 0.6s ease;
            position: relative;
            box-shadow: 0 2px 10px rgba(102, 126, 234, 0.4);
        }
        
        .btn-course {
            display: block;
            width: 100%;
            padding: 14px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            text-align: center;
            text-decoration: none;
            border-radius: 12px;
            font-weight: 600;
            transition: all 0.3s ease;
            box-shadow: 0 6px 20px rgba(102, 126, 234, 0.35);
        }
        
        .btn-course:hover {
            transform: translateY(-3px);
            box-shadow: 0 12px 30px rgba(102, 126, 234, 0.45);
        }
        
        .btn-enroll {
            display: block;
            width: 100%;
            padding: 14px;
            background: white;
            color: #667eea;
            text-align: center;
            text-decoration: none;
            border: 2px solid #667eea;
            border-radius: 12px;
            font-weight: 600;
            transition: all 0.3s ease;
        }
        
        .btn-enroll:hover {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border-color: transparent;
            box-shadow: 0 10px 30px rgba(102, 126, 234, 0.35);
        }
        
        .continue-learning {
            background: white;
            border-radius: 24px;
            padding: 35px;
            box-shadow: 0 10px 40px rgba(0,0,0,0.08);
            margin-bottom: 50px;
            border: 1px solid rgba(102, 126, 234, 0.1);
        }
        
        .continue-card {
            display: flex;
            gap: 35px;
            align-items: center;
        }
        
        .continue-thumbnail {
            width: 250px;
            height: 160px;
            background: linear-gradient(135deg, #ff6b6b 0%, #feca57 50%, #48dbfb 100%);
            border-radius: 16px;
            flex-shrink: 0;
            box-shadow: 0 12px 30px rgba(0,0,0,0.2);
        }
        
        .continue-info {
            flex: 1;
        }
        
        .continue-info h3 {
            margin: 0 0 14px 0;
            color: #1a1a2e;
            font-size: 1.5rem;
            font-weight: 700;
        }
        
        .continue-info p {
            color: #666;
            margin: 0 0 18px 0;
            font-size: 1rem;
        }
        
        .no-courses {
            text-align: center;
            padding: 70px 30px;
            background: white;
            border-radius: 20px;
            box-shadow: 0 10px 40px rgba(0,0,0,0.08);
            border: 1px solid rgba(102, 126, 234, 0.1);
        }
        
        .no-courses h3 {
            color: #1a1a2e;
            margin-bottom: 12px;
            font-size: 1.4rem;
        }
        
        .no-courses p {
            color: #888;
            margin-bottom: 25px;
            font-size: 1rem;
        }
        
        .logout-btn {
            background: rgba(255,255,255,0.2);
            color: white;
            padding: 12px 24px;
            border-radius: 10px;
            text-decoration: none;
            transition: all 0.3s ease;
            font-weight: 500;
            border: 1px solid rgba(255,255,255,0.3);
        }
        
        .logout-btn:hover {
            background: rgba(255,255,255,0.3);
            transform: translateY(-2px);
        }
        
        .explore-btn {
            background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
            color: white;
            padding: 14px 32px;
            border-radius: 30px;
            text-decoration: none;
            font-weight: 600;
            transition: all 0.3s ease;
            box-shadow: 0 8px 25px rgba(245, 87, 108, 0.35);
            display: inline-block;
        }
        
        .explore-btn:hover {
            transform: translateY(-3px);
            box-shadow: 0 15px 40px rgba(245, 87, 108, 0.45);
        }
        
        @media (max-width: 768px) {
            .continue-card {
                flex-direction: column;
                text-align: center;
            }
            
            .continue-thumbnail {
                width: 100%;
                max-width: 350px;
            }
            
            .welcome-section {
                padding: 30px;
            }
            
            .welcome-section h1 {
                font-size: 2rem;
            }
        }
    </style>
</head>
<body>

<header class="main-header" style="background: white; box-shadow: 0 2px 20px rgba(0,0,0,0.08);">
    <div class="container header-flex">
<div class="logo"><a href="index.html" style="color: #667eea; text-decoration: none; font-size: 1.8rem; font-weight: 700;">KLEV<span style="color: #764ba2;">.</span></a></div>
        <div class="header-actions">
            <a href="profile.php" style="margin-right: 10px; text-decoration: none; color: #666; font-weight: 500; padding: 8px 16px; border-radius: 8px; transition: all 0.3s;" onmouseover="this.style.background='#f5f7fa'" onmouseout="this.style.background='transparent'">My Profile</a>
            <a href="php/logout.php" class="logout-btn">Logout</a>
        </div>
    </div>
</header>

<div class="dashboard-container">
    <!-- Success/Error Messages -->
    <?php if (isset($_GET['success'])): ?>
        <div style="background: linear-gradient(135deg, #11998e, #38ef7d); color: white; padding: 16px 24px; border-radius: 12px; margin-bottom: 25px; font-weight: 500;">
            <?php echo htmlspecialchars($_GET['success']); ?>
        </div>
    <?php endif; ?>
    
    <?php if (isset($_GET['error'])): ?>
        <div style="background: linear-gradient(135deg, #eb3349, #f45c43); color: white; padding: 16px 24px; border-radius: 12px; margin-bottom: 25px; font-weight: 500;">
            <?php echo htmlspecialchars($_GET['error']); ?>
        </div>
    <?php endif; ?>
    
    <!-- Welcome Section -->
    <div class="welcome-section">
        <h1>Welcome back, <?php echo htmlspecialchars($_SESSION['user_name']); ?>! 👋</h1>
        <p>Let's continue learning and grow your skills 🚀</p>
    </div>
    
    <!-- Stats Row -->
    <div class="stats-row">
        <div class="stat-card">
            <div class="icon">📚</div>
            <div class="value"><?php echo $totalCourses; ?></div>
            <div class="label">Enrolled Courses</div>
        </div>
        <div class="stat-card">
            <div class="icon">✅</div>
            <div class="value"><?php echo $completedCourses; ?></div>
            <div class="label">Completed</div>
        </div>
        <div class="stat-card">
            <div class="icon">📊</div>
            <div class="value"><?php echo $avgProgress; ?>%</div>
            <div class="label">Avg. Progress</div>
        </div>
    </div>
    
    <!-- Continue Learning Section -->
    <?php if (!empty($myCourses)): ?>
        <h2 class="section-title">📚 Continue Learning</h2>
        <div class="continue-learning">
            <?php 
            $lastCourse = $myCourses[0];
            $continueLink = isset($coursePages[$lastCourse['id']]) ? $coursePages[$lastCourse['id']] : 'courses.html';
            ?>
            <div class="continue-card">
                <div class="continue-thumbnail">
                    <img src="images/<?php echo htmlspecialchars($lastCourse['thumbnail']); ?>" alt="<?php echo htmlspecialchars($lastCourse['title']); ?>" style="width:100%;height:100%;object-fit:cover;border-radius:16px;">
                </div>
                <div class="continue-info">
                    <h3><?php echo htmlspecialchars($lastCourse['title']); ?></h3>
                    <p><?php echo htmlspecialchars($lastCourse['instructor']); ?> • <?php echo htmlspecialchars($lastCourse['duration']); ?></p>
                    <div class="progress-container" style="max-width: 350px;">
                        <div class="progress-label">
                            <span>Your Progress</span>
                            <span><?php echo $lastCourse['progress']; ?>%</span>
                        </div>
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: <?php echo $lastCourse['progress']; ?>%"></div>
                        </div>
                    </div>
                    <a href="<?php echo $continueLink; ?>" class="btn-course" style="display:inline-block;width:auto;padding:14px 40px;">Resume Learning</a>
                </div>
            </div>
        </div>
    <?php endif; ?>
    
    <!-- My Courses Section -->
    <h2 class="section-title">🎓 My Courses</h2>
    <?php if (!empty($myCourses)): ?>
        <div class="courses-grid">
            <?php foreach ($myCourses as $course): ?>
                <?php 
                $courseLink = isset($coursePages[$course['id']]) ? $coursePages[$course['id']] : 'courses.html';
                ?>
                <div class="course-card">
                    <div class="course-thumbnail">
                        <img src="images/<?php echo htmlspecialchars($course['thumbnail']); ?>" alt="<?php echo htmlspecialchars($course['title']); ?>">
                    </div>
                    <div class="course-info">
                        <h3 class="course-title"><?php echo htmlspecialchars($course['title']); ?></h3>
                        <div class="course-meta">
                            <span class="course-instructor"><?php echo htmlspecialchars($course['instructor']); ?></span>
                            <span class="course-level"><?php echo htmlspecialchars($course['level']); ?></span>
                        </div>
                        <div class="progress-container">
                            <div class="progress-label">
                                <span>Progress</span>
                                <span><?php echo $course['progress']; ?>%</span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: <?php echo $course['progress']; ?>%"></div>
                            </div>
                        </div>
                        <a href="<?php echo $courseLink; ?>" class="btn-course">Continue Learning</a>
                    </div>
                </div>
            <?php endforeach; ?>
        </div>
    <?php else: ?>
        <div class="no-courses">
            <div style="font-size: 4rem; margin-bottom: 20px;">📖</div>
            <h3>You haven't enrolled in any course yet</h3>
            <p>Browse our available courses below to start your learning journey!</p>
            <a href="index.html" class="explore-btn">Explore Courses</a>
        </div>
    <?php endif; ?>

                </div>


</body>
</html>
