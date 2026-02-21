/**
 * HTML Fundamentals Course - KLEV
 * JavaScript for quiz functionality, progress tracking, and certificate generation
 */

// ============================================
// Global Variables
// ============================================
let progress = 0;
let modulesCompleted = {
    1: false,
    2: false,
    3: false,
    4: false,
    5: false,
    final: false
};

// Quiz answers for each module (correct answers)
const quizAnswers = {
    1: {
        q1: 'correct', // What does HTML stand for?
        q2: 'correct', // Which tag is used to display the main heading?
        q3: 'correct', // Where does the <title> tag content appear?
        q4: 'correct', // What is the correct file extension?
        q5: 'correct'  // Which tag contains the visible content?
    },
    2: {
        q1: 'correct', // How many levels of headings?
        q2: 'correct', // Which tag creates a paragraph?
        q3: 'correct', // Which tag makes text bold?
        q4: 'correct', // What does <br> tag do?
        q5: 'correct'  // Which is the correct way to create italic?
    },
    3: {
        q1: 'correct', // Which attribute specifies link destination?
        q2: 'correct', // Which tag creates unordered list?
        q3: 'correct', // What is the purpose of alt attribute?
        q4: 'correct', // Which tag creates a list item?
        q5: 'correct'  // Is <img> tag self-closing?
    },
    4: {
        q1: 'correct', // Which tag creates a table row?
        q2: 'correct', // Which tag creates table header?
        q3: 'correct', // What input type hides characters?
        q4: 'correct', // Which tag collects user input?
        q5: 'correct'  // What is the purpose of <label> tag?
    },
    5: {
        q1: 'correct', // Which tag defines top section?
        q2: 'correct', // Which semantic tag for navigation?
        q3: 'correct', // What tag embeds video?
        q4: 'correct', // Which attribute adds controls?
        q5: 'correct'  // Which tag for independent content?
    }
};

// ============================================
// Navigation Functions
// ============================================

// Smooth scroll to module
function scrollToModule(moduleId) {
    const element = document.getElementById(moduleId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// Handle sidebar navigation clicks
document.addEventListener('DOMContentLoaded', function() {
    const moduleLinks = document.querySelectorAll('.module-link');
    
    moduleLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const moduleNum = this.getAttribute('data-module');
            
            // Check if module is locked
            if (this.classList.contains('locked')) {
                e.preventDefault();
                alert('Please complete the previous module first!');
                return;
            }
            
            // Update active state
            moduleLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
});

// ============================================
// Quiz Functions
// ============================================

// Start quiz for a module
function startQuiz(moduleNum) {
    const quizSection = document.getElementById('quiz-module' + moduleNum);
    if (quizSection) {
        if (quizSection.style.display === 'none') {
            quizSection.style.display = 'block';
            quizSection.scrollIntoView({ behavior: 'smooth' });
        } else {
            quizSection.style.display = 'none';
        }
    }
}

// Submit quiz and check answers
function submitQuiz(moduleNum) {
    const form = document.getElementById('quiz-form-' + moduleNum);
    const resultDiv = document.getElementById('quiz-result-' + moduleNum);
    
    if (!form || !resultDiv) return;
    
    const formData = new FormData(form);
    let score = 0;
    let totalQuestions = 5;
    let answeredQuestions = 0;
    
    // Check each answer
    for (let i = 1; i <= totalQuestions; i++) {
        const questionName = 'q' + i;
        const answer = formData.get(questionName);
        
        if (answer) {
            answeredQuestions++;
            if (answer === quizAnswers[moduleNum][questionName]) {
                score++;
            }
        }
    }
    
    // Check if all questions are answered
    if (answeredQuestions < totalQuestions) {
        resultDiv.className = 'quiz-result fail';
        resultDiv.innerHTML = `<p>Please answer all questions before submitting! (${answeredQuestions}/${totalQuestions} answered)</p>`;
        return;
    }
    
    // Display result
    if (score >= 4) {
        // Pass
        resultDiv.className = 'quiz-result success';
        resultDiv.innerHTML = `<p>🎉 Congratulations! You scored ${score}/${totalQuestions}!</p><p>You have passed this module. The next module is now unlocked.</p>`;
        
        // Mark module as completed
        modulesCompleted[moduleNum] = true;
        
        // Unlock next module
        unlockNextModule(moduleNum);
        
        // Update progress
        updateProgress();
        
        // Disable further quiz attempts
        const submitBtn = form.querySelector('button[type="button"]');
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Completed ✓';
        }
    } else {
        // Fail
        resultDiv.className = 'quiz-result fail';
        resultDiv.innerHTML = `<p>❌ You scored ${score}/${totalQuestions}.</p><p><strong>You must score at least 4 to unlock the next module.</strong><br>Please review the module content and try again.</p>`;
    }
}

// Unlock next module
function unlockNextModule(currentModule) {
    const nextModule = currentModule + 1;
    
    if (nextModule <= 5) {
        // Unlock next learning module
        const nextSection = document.getElementById('module' + nextModule);
        if (nextSection) {
            nextSection.classList.remove('locked');
        }
        
        // Update sidebar
        const nextLink = document.querySelector(`.module-link[data-module="${nextModule}"]`);
        if (nextLink) {
            nextLink.classList.remove('locked');
        }
    } else if (nextModule === 6) {
        // Unlock final quiz
        const finalSection = document.getElementById('final-quiz');
        if (finalSection) {
            finalSection.classList.remove('locked');
        }
        
        const finalLink = document.querySelector('.module-link[data-module="final"]');
        if (finalLink) {
            finalLink.classList.remove('locked');
        }
    }
}

// ============================================
// Progress Tracking
// ============================================

// Update progress bar
function updateProgress() {
    let completedCount = 0;
    
    // Count completed modules (5 modules + 1 final quiz = 6 total)
    for (let key in modulesCompleted) {
        if (modulesCompleted[key]) {
            completedCount++;
        }
    }
    
    // Calculate percentage (6 items total)
    progress = Math.round((completedCount / 6) * 100);
    
    // Update progress bar
    const progressFill = document.getElementById('progress-fill');
    const progressPercent = document.getElementById('progress-percent');
    
    if (progressFill) {
        progressFill.style.width = progress + '%';
    }
    
    if (progressPercent) {
        progressPercent.textContent = progress + '%';
    }
}

// ============================================
// Coding Challenge Validation
// ============================================

// Validate HTML code
function validateCode() {
    const codeInput = document.getElementById('codeInput');
    const resultDiv = document.getElementById('coding-result');
    
    if (!codeInput || !resultDiv) return;
    
    const code = codeInput.value.trim().toLowerCase();
    
    if (!code) {
        resultDiv.className = 'quiz-result fail';
        resultDiv.innerHTML = '<p>Please enter your HTML code.</p>';
        return;
    }
    
    // Check for required elements
    const requirements = {
        'DOCTYPE html': code.includes('<!doctype html>') || code.includes('<!doctype html>'),
        '<h1>': code.includes('<h1') && code.includes('</h1>'),
        '<p>': code.includes('<p') && code.includes('</p>'),
        '<img': code.includes('<img') && code.includes('alt='),
        '<a ': code.includes('<a ') && code.includes('</a>'),
        'semantic tag': code.includes('<header') || code.includes('<section') || 
                       code.includes('<article') || code.includes('<aside') || 
                       code.includes('<footer') || code.includes('<nav')
    };
    
    let missingTags = [];
    for (let tag in requirements) {
        if (!requirements[tag]) {
            missingTags.push(tag);
        }
    }
    
    if (missingTags.length === 0) {
        // All requirements met
        resultDiv.className = 'quiz-result success';
        resultDiv.innerHTML = '<p>🎉 Congratulations! Your code is valid!</p><p>You have passed the final coding challenge! The certificate section is now unlocked.</p>';
        
        // Mark final quiz as completed
        modulesCompleted.final = true;
        
        // Unlock certificate section
        const certSection = document.getElementById('certificate');
        if (certSection) {
            certSection.classList.remove('locked');
        }
        
        // Update progress
        updateProgress();
        
        // Disable submit button
        const submitBtn = document.querySelector('.submit-coding-quiz');
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Completed ✓';
        }
        
        // Scroll to certificate section after a short delay
        setTimeout(() => {
            const certLink = document.querySelector('.module-link[data-module="final"]');
            if (certLink) {
                certLink.classList.remove('locked');
            }
        }, 1000);
    } else {
        // Show missing tags
        resultDiv.className = 'quiz-result fail';
        let message = '<p>❌ Your code is missing some required elements:</p><ul>';
        missingTags.forEach(tag => {
            message += '<li>' + tag + '</li>';
        });
        message += '</ul><p>Please add all required elements and try again.</p>';
        resultDiv.innerHTML = message;
    }
}

// ============================================
// Copy Code Function
// ============================================

// Copy code to clipboard
function copyCode(btn) {
    const codeBlock = btn.parentElement;
    const code = codeBlock.querySelector('code');
    
    if (code) {
        // Get the text content and decode HTML entities
        let text = code.textContent;
        
        navigator.clipboard.writeText(text).then(() => {
            // Visual feedback
            const originalText = btn.textContent;
            btn.textContent = 'Copied!';
            btn.style.background = '#22c55e';
            
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = '';
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy:', err);
            btn.textContent = 'Error!';
            setTimeout(() => {
                btn.textContent = 'Copy';
            }, 2000);
        });
    }
}

// ============================================
// Certificate Generation
// ============================================

// Generate PDF certificate
function generateCertificate() {
    const { jsPDF } = window.jspdf;
    
    // Get student name
    const nameInput = document.getElementById('name-input');
    const studentName = nameInput ? nameInput.value.trim() : 'Student Name';
    
    if (!studentName || studentName === 'Enter your name for certificate') {
        alert('Please enter your name to generate the certificate.');
        nameInput.focus();
        return;
    }
    
    // Create PDF
    const doc = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4'
    });
    
    // Certificate dimensions
    const pageWidth = 297;
    const pageHeight = 210;
    
    // Background gradient simulation
    doc.setFillColor(102, 126, 234);
    doc.rect(0, 0, pageWidth, pageHeight, 'F');
    
    // Gradient overlay
    doc.setFillColor(118, 75, 162);
    doc.rect(0, 0, pageWidth, pageHeight, 'F');
    
    // Border
    doc.setDrawColor(255, 255, 255);
    doc.setLineWidth(2);
    doc.rect(10, 10, pageWidth - 20, pageHeight - 20);
    
    // Inner border
    doc.setLineWidth(0.5);
    doc.rect(15, 15, pageWidth - 30, pageHeight - 30);
    
    // KLEV Logo/Title
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(40);
    doc.setFont('helvetica', 'bold');
    doc.text('KLEV', pageWidth / 2, 40, { align: 'center' });
    
    // Certificate Title
    doc.setFontSize(28);
    doc.setFont('helvetica', 'normal');
    doc.text('CERTIFICATE OF COMPLETION', pageWidth / 2, 60, { align: 'center' });
    
    // Decorative line
    doc.setDrawColor(255, 255, 255);
    doc.setLineWidth(1);
    doc.line(pageWidth / 2 - 60, 70, pageWidth / 2 + 60, 70);
    
    // "This is to certify that"
    doc.setFontSize(14);
    doc.text('This is to certify that', pageWidth / 2, 90, { align: 'center' });
    
    // Student Name
    doc.setFontSize(32);
    doc.setFont('helvetica', 'bold');
    doc.text(studentName, pageWidth / 2, 110, { align: 'center' });
    
    // Underline for name
    doc.setLineWidth(0.5);
    doc.line(pageWidth / 2 - 50, 115, pageWidth / 2 + 50, 115);
    
    // "has successfully completed"
    doc.setFontSize(14);
    doc.setFont('helvetica', 'normal');
    doc.text('has successfully completed the', pageWidth / 2, 130, { align: 'center' });
    
    // Course Name
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.text('HTML Fundamentals Program', pageWidth / 2, 145, { align: 'center' });
    
    // Details
    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    doc.text('Duration: 10 hrs  |  Project: Basic HTML Webpage', pageWidth / 2, 160, { align: 'center' });
    
    // Skills Box
    doc.setFillColor(255, 255, 255, 0.2);
    doc.roundedRect(60, 170, pageWidth - 120, 20, 3, 3, 'F');
    
    doc.setFontSize(10);
    doc.text('Skills: HTML Structure, Text Formatting, Links & Images, Tables & Forms, Semantic Elements', 
             pageWidth / 2, 180, { align: 'center' });
    
    // Certificate ID and Date
    const certId = 'ABC12345';
    const certDate = new Date().toLocaleDateString('en-US', { 
        day: 'numeric', 
        month: 'long', 
        year: 'numeric' 
    });
    
    doc.setFontSize(11);
    doc.text(`Certificate ID: ${certId}`, 50, pageHeight - 30);
    doc.text(`Date: ${certDate}`, pageWidth - 80, pageHeight - 30);
    
    // Signature
    doc.setFontSize(14);
    doc.text('Signature:', pageWidth / 2, pageHeight - 35, { align: 'center' });
    
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text('Kavana B Raj', pageWidth / 2, pageHeight - 25, { align: 'center' });
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('Founder & CEO', pageWidth / 2, pageHeight - 18, { align: 'center' });
    
    // Save the PDF
    const fileName = `KLEV_HTML_Certificate_${studentName.replace(/\s+/g, '_')}.pdf`;
    doc.save(fileName);
}

// ============================================
// Initialize on Page Load
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('HTML Fundamentals Course loaded successfully!');
    
    // Check URL hash for direct module navigation
    if (window.location.hash) {
        const moduleId = window.location.hash.substring(1);
        setTimeout(() => {
            const element = document.getElementById(moduleId);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }, 100);
    }
});

// ============================================
// Utility Functions
// ============================================

// Format date
function formatDate(date) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

// Generate random certificate ID
function generateCertId() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < 8; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

// Export functions for global use
window.startQuiz = startQuiz;
window.submitQuiz = submitQuiz;
window.validateCode = validateCode;
window.copyCode = copyCode;
window.generateCertificate = generateCertificate;
window.scrollToModule = scrollToModule;
