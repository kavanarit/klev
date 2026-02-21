// JavaScript for Learnify website

// Function to handle button clicks
function handleButtonClick(event) {
    const buttonId = event.target.id;
    if (buttonId === 'register-btn') {
        window.location.href = 'register.html';
    } else if (buttonId === 'login-btn') {
        window.location.href = 'login.html';
    } else if (event.target.classList.contains('start-btn')) {
        window.location.href = 'courses.html';
    } else if (event.target.classList.contains('explore-more-btn')) {
        window.location.href = 'courses.html';
    }
}

// Add event listeners when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Add click event listeners to buttons
    const registerBtn = document.getElementById('register-btn');
    const loginBtn = document.getElementById('login-btn');
    const startBtns = document.querySelectorAll('.start-btn');
    const exploreMoreBtn = document.querySelector('.explore-more-btn');

    if (registerBtn) {
        registerBtn.addEventListener('click', handleButtonClick);
    }

    if (loginBtn) {
        loginBtn.addEventListener('click', handleButtonClick);
    }

    startBtns.forEach(btn => {
        btn.addEventListener('click', handleButtonClick);
    });

    if (exploreMoreBtn) {
        exploreMoreBtn.addEventListener('click', handleButtonClick);
    }
});
