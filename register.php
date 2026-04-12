<?php
// Handle errors safely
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
    <title>Register - KLEV</title>
    <link rel="stylesheet" href="css/auth.css">
</head>
<body>
    <div class="container">
        <div class="auth-card split-card">

            <!-- LEFT SIDE -->
            <div class="left-side">
                <div class="left-img-container">
                    <img src="images/registerlogo.png" alt="Learnify Image" class="left-img">
                </div>
                <p class="left-title">Learn Smarter.<br>Stay Focused.</p>
                <p class="left-subtext">
                    Join <strong>5 million+ learners</strong> building real skills through
                    structured, distraction-free learning on Learnify.
                </p>
            </div>

            <!-- RIGHT SIDE -->
            <div class="right-side">
                <div class="logo">
                    <h1>KLEV</h1>
                    <p>Smart learning, zero distractions 🚀🧠</p>
                </div>

                <h2>Create your account</h2>

                <?php if (!empty($errorMessages)) : ?>
                    <div style="background:#f8d7da;color:#721c24;padding:10px;border-radius:5px;margin-bottom:15px;border:1px solid #f5c6cb;">
                        <?php foreach ($errorMessages as $error) : ?>
                            <p style="margin:5px 0;">
                                <?php echo htmlspecialchars($error); ?>
                            </p>
                        <?php endforeach; ?>
                    </div>
                <?php endif; ?>

                <form id="register-form" action="php/register.php" method="POST">

                    <div class="input-group">
                        <label for="fullName">Full Name</label>
                        <input type="text" id="fullName" name="fullName" autocomplete="name" required>
                    </div>

                    <div class="input-group">
                        <label for="email">Email</label>
                        <input type="email" id="email" name="email" autocomplete="email" required>
                    </div>

                    <div class="input-group">
                        <label for="phone">Phone</label>
                        <input type="tel" id="phone" name="phone"
                               pattern="[0-9]{10,15}"
                               placeholder="Enter phone number"
                               required>
                    </div>

                    <div class="input-group">
                        <label for="password">Password</label>
                        <input type="password" id="password" name="password"
                               minlength="6"
                               autocomplete="new-password"
                               required>
                    </div>

                    <div class="input-group">
                        <label for="confirmPassword">Confirm Password</label>
                        <input type="password" id="confirmPassword" name="confirmPassword"
                               minlength="6"
                               autocomplete="new-password"
                               required>
                    </div>

                    <div class="input-group terms">
                        <input type="checkbox" id="terms" name="terms" required>
                        <label for="terms">
                            I agree to the <a href="#">Terms & Conditions</a>
                        </label>
                    </div>

                    <button type="submit" class="btn-auth">Create Account</button>
                </form>

                <p class="switch-link">
                    Already have an account? <a href="login.php">Login</a>
                </p>

            </div>
        </div>
    </div>

    <script src="js/auth.js"></script>
</body>
</html>
