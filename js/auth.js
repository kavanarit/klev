// JavaScript for KLEV Login and Register pages

// Function to show alert
function showAlert(message) {
    alert(message);
}

// Function to validate email format
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Function to validate password strength (basic)
function isValidPassword(password) {
    return password.length >= 6;
}

// Login form validation and submission
function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    // Basic validation
    if (!email || !password) {
        showAlert('Please fill in all fields.');
        return;
    }

    if (!isValidEmail(email)) {
        showAlert('Please enter a valid email address.');
        return;
    }

    // Check if user exists in localStorage
    const storedUser = JSON.parse(localStorage.getItem("learnifyUser"));
    if (storedUser && storedUser.email === email) {
        // Redirect to profile
        window.location.href = "profile.html";
    } else {
        showAlert('Invalid email or password.');
    }
}

// Register form validation and submission
function handleRegister(event) {
    event.preventDefault();

    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    // Basic validation
    if (!fullName || !email || !phone || !password || !confirmPassword) {
        showAlert('Please fill in all fields.');
        return;
    }

    if (!isValidEmail(email)) {
        showAlert('Please enter a valid email address.');
        return;
    }

    if (!isValidPassword(password)) {
        showAlert('Password must be at least 6 characters long.');
        return;
    }

    if (password !== confirmPassword) {
        showAlert('Passwords do not match.');
        return;
    }

    // Save user data to localStorage
    const user = {
        name: fullName,
        email: email,
        phone: phone,
        joined: new Date().toDateString(),
        level: "Beginner"
    };
    localStorage.setItem("learnifyUser", JSON.stringify(user));

    // Redirect to profile
    window.location.href = "profile.html";
}

// Add event listeners when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Check if login form exists
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Check if register form exists
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
});
