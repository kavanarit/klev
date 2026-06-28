// Miniwebproj specific JS - loads shared logic
document.addEventListener('DOMContentLoaded', function() {
    // Load shared responsiveweb.js functions
    const script = document.createElement('script');
    script.src = 'js/responsiveweb.js';
    script.onload = function() {
        // Initialize mini projects
        checkProjectSubmission();
        document.querySelectorAll('.project-start-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const projectKey = this.closest('.project-card').dataset.project;
                showProjectModal(projectKey);
            });
        });
        document.getElementById('project-submit-form').addEventListener('submit', handleProjectSubmit);
    };
    document.head.appendChild(script);
});

