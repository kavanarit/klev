// JavaScript for Learnify website

// Function to handle button clicks
function handleButtonClick(event) {
    const buttonId = event.target.id;
    if (buttonId === 'register-btn') {
        window.location.href = 'register.php';
    } else if (buttonId === 'login-btn') {
        window.location.href = 'login.php';
    }
    // Other redirects are handled by href in anchor tags
}

// Add event listeners when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Add click event listeners to buttons
    const registerBtn = document.getElementById('register-btn');
    const loginBtn = document.getElementById('login-btn');

    if (registerBtn) {
        registerBtn.addEventListener('click', handleButtonClick);
    }

    if (loginBtn) {
        loginBtn.addEventListener('click', handleButtonClick);
    }
});
