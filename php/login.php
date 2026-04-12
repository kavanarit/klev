<?php
// Start session
session_start();

// Capture error messages from GET
$errorMessages = [];
if (isset($_GET['error'])) {
    $errorMessages = explode('|', urldecode($_GET['error']));
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login - KLEV</title>
    <link rel="stylesheet" href="css/auth.css">
</head>
<body>

<div class="container">
    <div class="auth-card split-card">

        <!-- LEFT SIDE -->
        <div class="left-side">
            <div class="left-img-container">
                <img src="images/registerlogo.png" alt="KLEV Image" class="left-img">
            </div>
            <p class="left-title">Learn Smarter.<br>Stay Focused.</p>
            <p class="left-subtext">
                Join <strong>5 million+ learners</strong> building real skills with
                distraction-free learning on KLEV.
            </p>
        </div>

        <!-- RIGHT SIDE -->
        <div class="right-side">
            <div class="logo">
                <h1>KLEV</h1>
            </div>

            <h2>Welcome Back!</h2>

            <!-- Display errors -->
            <?php if (!empty($errorMessages)) : ?>
                <div style="background:#f8d7da;color:#721c24;padding:10px;border-radius:5px;margin-bottom:15px;border:1px solid #f5c6cb;">
                    <?php foreach ($errorMessages as $error) : ?>
                        <p style="margin:5px 0;"><?php echo htmlspecialchars($error); ?></p>
                    <?php endforeach; ?>
                </div>
            <?php endif; ?>

            <form id="login-form" action="php/login.php" method="POST">
                <div class="input-group">
                    <label for="email">Email</label>
                    <input type="email" id="email" name="email"
                           placeholder="you@example.com" required>
                </div>

                <div class="input-group">
                    <label for="password">Password</label>
                    <input type="password" id="password" name="password"
                           placeholder="••••••••" required>
                </div>

                <button type="submit" class="btn-auth">Login</button>
            </form>

            <p class="switch-link">
                Don't have an account? <a href="register.php">Create one</a>
            </p>
        </div>

    </div>
</div>

<script src="js/auth.js"></script>
</body>
</html>