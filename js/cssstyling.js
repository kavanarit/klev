/**
 * CSS Styling Course - KLEV
 * JavaScript for quiz functionality, progress tracking, and certificate generation
 * With Local Storage support (klev_css_ prefix)
 */

// ============================================
// Global Variables
// ============================================
let progress = 0;

// Initialize modules from local storage or default
function getDefaultModules() {
    return {
        1: false,
        2: false,
        3: false,
        4: false,
        5: false,
        final: false
    };
}

// Load modules from local storage
let modulesCompleted = loadProgress();

// Quiz answers for each module (correct answers)
const quizAnswers = {
    1: {
        q1: 'correct', // What does CSS stand for?
        q2: 'correct', // What is the correct CSS syntax?
        q3: 'correct', // Which selector targets a class?
        q4: 'correct', // Which selector targets an ID?
        q5: 'correct'  // What does the universal selector target?
    },
    2: {
        q1: 'correct', // Which property changes text color?
        q2: 'correct', // Which property changes background color?
        q3: 'correct', // How do you set a background image?
        q4: 'correct', // Which property changes font size?
        q5: 'correct'  // Which property changes text alignment?
    },
    3: {
        q1: 'correct', // What does the box model include?
        q2: 'correct', // What does padding control?
        q3: 'correct', // What does border control?
        q4: 'correct', // What does margin control?
        q5: 'correct'  // What does box-sizing do?
    },
    4: {
        q1: 'correct', // What does the display property do?
        q2: 'correct', // Which position is relative to normal flow?
        q3: 'correct', // What is flexbox used for?
        q4: 'correct', // What is CSS Grid used for?
        q5: 'correct'  // Which property aligns items in flexbox?
    },
    5: {
        q1: 'correct', // What is responsive design?
        q2: 'correct', // What does @media do?
        q3: 'correct', // What are breakpoints?
        q4: 'correct', // Which unit is relative to font size?
        q5: 'correct'  // Which unit is relative to viewport width?
    }
};

// ============================================
// Local Storage Functions
// ============================================

// Save progress to local storage
function saveProgress() {
    localStorage.setItem('klev_css_progress', JSON.stringify(modulesCompleted));
    localStorage.setItem('klev_css_progress_percent', progress.toString());
}

// Load progress from local storage
function loadProgress() {
    const saved = localStorage.getItem('klev_css_progress');
    if (saved) {
        try {
            return JSON.parse(saved);
        } catch (e) {
            return getDefaultModules();
        }
    }
    return getDefaultModules();
}

// Clear progress (for reset)
function clearProgress() {
    localStorage.removeItem('klev_css_progress');
    localStorage.removeItem('klev_css_progress_percent');
    localStorage.removeItem('klev_css_user_name');
    modulesCompleted = getDefaultModules();
    progress = 0;
}

// Save user name
function saveUserName(name) {
    localStorage.setItem('klev_css_user_name', name);
}

// Load user name
function loadUserName() {
    return localStorage.getItem('klev_css_user_name') || '';
}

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
    
    // Initialize UI based on saved progress
    initializeFromStorage();
});

// Initialize UI from local storage
function initializeFromStorage() {
    // Update progress bar
    updateProgress();
    
    // Unlock modules based on saved progress
    for (let i = 1; i <= 5; i++) {
        if (modulesCompleted[i]) {
            unlockModuleUI(i);
        }
    }
    
    // Unlock final quiz if all modules completed
    if (modulesCompleted.final) {
        const finalSection = document.getElementById('final-quiz');
        if (finalSection) {
            finalSection.classList.remove('locked');
        }
        const finalLink = document.querySelector('.module-link[data-module="final"]');
        if (finalLink) {
            finalLink.classList.remove('locked');
        }
    }
    
    // Check if certificate should be unlocked
    checkCertificateUnlock();
}

// Unlock module UI
function unlockModuleUI(moduleNum) {
    const nextModule = moduleNum + 1;
    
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

// Check if certificate should be unlocked
function checkCertificateUnlock() {
    // Check if all modules including final are completed
    let allCompleted = true;
    for (let key in modulesCompleted) {
        if (!modulesCompleted[key]) {
            allCompleted = false;
            break;
        }
    }
    
    if (allCompleted) {
        const certSection = document.getElementById('certificate');
        if (certSection) {
            certSection.classList.remove('locked');
        }
    }
}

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
        
        // Save to local storage
        saveProgress();
        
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
    unlockModuleUI(currentModule);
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
    
    // Save progress percentage
    localStorage.setItem('klev_css_progress_percent', progress.toString());
}

// ============================================
// Coding Session - CSS Code Editor Validation
// ============================================

// Validate CSS code for coding session
function validateCode() {
    const codeInput = document.getElementById('codeInput');
    const resultDiv = document.getElementById('coding-result');
    const downloadBtn = document.getElementById('download-cert-btn');
    
    if (!codeInput || !resultDiv) return;
    
    const code = codeInput.value.trim();
    
    if (!code) {
        resultDiv.className = 'quiz-result fail';
        resultDiv.innerHTML = '<p>Please enter your CSS code in the editor.</p>';
        return;
    }
    
    // Check for basic CSS structure
    const hasSelector = /[a-zA-Z.#][\w-]*\s*\{/.test(code);
    const hasColor = /color\s*:/i.test(code) || /background(-color)?\s*:/i.test(code);
    const hasBackground = /background(-image|-color)?\s*:/i.test(code);
    const hasMarginOrPadding = /(margin|padding)\s*:/i.test(code);
    const hasDisplay = /display\s*:/i.test(code);
    const hasMediaQuery = /@media\s*\(/i.test(code);
    
    // Check for balanced braces
    const openBraces = (code.match(/\{/g) || []).length;
    const closeBraces = (code.match(/\}/g) || []).length;
    const hasBalancedBraces = openBraces > 0 && openBraces === closeBraces;
    
    // At least selector with braces is required
    const hasValidStructure = hasSelector && hasBalancedBraces;
    
    // Check if code has at least some content
    const hasContent = code.length > 10;
    
    if (hasValidStructure && hasContent) {
        // Valid CSS code - pass the coding session
        resultDiv.className = 'quiz-result success';
        
        let message = '<p>✅ Valid CSS Code! Your code has correct syntax.</p>';
        
        // Show what was detected
        message += '<p style="margin-top:10px;"><strong>Detected CSS features:</strong></p><ul style="margin:10px 0;text-align:left;">';
        if (hasSelector) message += '<li>✓ CSS Selectors</li>';
        if (hasColor) message += '<li>✓ Color Properties</li>';
        if (hasBackground) message += '<li>✓ Background Properties</li>';
        if (hasMarginOrPadding) message += '<li>✓ Margin/Padding</li>';
        if (hasDisplay) message += '<li>✓ Display Property</li>';
        if (hasMediaQuery) message += '<li>✓ @media Query</li>';
        message += '</ul>';
        
        message += '<p>Congratulations! You have passed the coding session! The certificate section is now unlocked.</p>';
        
        resultDiv.innerHTML = message;
        
        // Mark final quiz as completed
        modulesCompleted.final = true;
        
        // Save to local storage
        saveProgress();
        
        // Unlock certificate section
        const certSection = document.getElementById('certificate');
        if (certSection) {
            certSection.classList.remove('locked');
        }
        
        // Update progress
        updateProgress();
        
        // Enable download button
        if (downloadBtn) {
            downloadBtn.disabled = false;
            downloadBtn.classList.add('btn-active');
        }
        
        // Disable submit button
        const submitBtn = document.querySelector('.submit-coding-quiz');
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Completed ✓';
        }
        
        // Scroll to certificate section after a short delay
        setTimeout(() => {
            const certificateSection = document.getElementById('certificate');
            if (certificateSection) {
                certificateSection.scrollIntoView({ behavior: 'smooth' });
            }
        }, 1500);
    } else {
        // Invalid code
        resultDiv.className = 'quiz-result fail';
        let message = '<p>❌ Invalid CSS Code. Your code has syntax errors:</p><ul style="text-align:left;margin:10px 0;">';
        
        if (!hasSelector) {
            message += '<li>Missing CSS selector (e.g., h1, .class, #id)</li>';
        }
        if (!hasBalancedBraces) {
            message += '<li>Unbalanced curly braces { }</li>';
        }
        if (!hasContent) {
            message += '<li>Code is too short - add more CSS rules</li>';
        }
        
        message += '</ul>';
        
        // Show what properties are missing
        message += '<p style="margin-top:15px;"><strong>Your code should include at least one of these:</strong></p>';
        message += '<ul style="text-align:left;margin:10px 0;">';
        message += '<li>CSS selector with curly braces { }</li>';
        message += '<li>color or background-color property</li>';
        message += '<li>background property</li>';
        message += '<li>margin or padding property</li>';
        message += '<li>display property</li>';
        message += '<li>@media rule for responsiveness</li>';
        message += '</ul>';
        
        message += '<p>Please fix the errors and try again.</p>';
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
// Certificate Generation - Premium Design with KE Logo
// ============================================

// Generate PDF certificate with premium design
function generateCertificate() {
    const { jsPDF } = window.jspdf;
    
    // Get student name from input or local storage
    const nameInput = document.getElementById('name-input');
    let studentName = nameInput ? nameInput.value.trim() : '';
    
    // If no input, check local storage
    if (!studentName) {
        studentName = loadUserName();
    }
    
    if (!studentName || studentName === 'Enter your name for certificate') {
        alert('Please enter your name to generate the certificate.');
        if (nameInput) nameInput.focus();
        return;
    }
    
    // Save the name for future use
    saveUserName(studentName);
    
    // Update the certificate preview
    const studentNameEl = document.getElementById('student-name');
    if (studentNameEl) {
        studentNameEl.textContent = studentName;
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
    
    // Colors - Premium Dark Blue and Gold
    const primaryColor = [13, 55, 92];    // Dark Blue
    const secondaryColor = [0, 82, 73];    // Deep Green
    const goldColor = [212, 175, 55];      // Gold accent
    const blackColor = [20, 20, 20];       // Black for text
    const grayColor = [80, 80, 80];        // Gray for secondary text
    
    // White background
    doc.setFillColor(255, 255, 255);
    doc.rect(0, 0, pageWidth, pageHeight, 'F');
    
    // Watermark Background - Subtle CSS icon (represented as text)
    doc.setTextColor(240, 240, 245);
    doc.setFontSize(120);
    doc.setFont('helvetica', 'bold');
    doc.text('CSS', pageWidth / 2, pageHeight / 2 + 20, { align: 'center' });
    
    // Elegant Border - Dark Blue with Gold Accent
    // Outer border - Dark Blue
    doc.setDrawColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setLineWidth(2);
    doc.rect(5, 5, pageWidth - 10, pageHeight - 10);
    
    // Inner border - Deep Green
    doc.setDrawColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
    doc.setLineWidth(1);
    doc.rect(10, 10, pageWidth - 20, pageHeight - 20);
    
    // Gold accent line
    doc.setDrawColor(goldColor[0], goldColor[1], goldColor[2]);
    doc.setLineWidth(0.5);
    doc.rect(14, 14, pageWidth - 28, pageHeight - 28);
    
    // Corner decorations - Gold
    doc.setFillColor(goldColor[0], goldColor[1], goldColor[2]);
    doc.circle(18, 18, 3, 'F');
    doc.circle(pageWidth - 18, 18, 3, 'F');
    doc.circle(18, pageHeight - 18, 3, 'F');
    doc.circle(pageWidth - 18, pageHeight - 18, 3, 'F');
    
    // KE Logo at Top Center
    const logoY = 28;
    const logoRadius = 10;
    
    // Circle background - Dark Blue
    doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.circle(pageWidth / 2, logoY, logoRadius, 'F');
    
    // Inner circle - Gold
    doc.setFillColor(goldColor[0], goldColor[1], goldColor[2]);
    doc.circle(pageWidth / 2, logoY, logoRadius - 2, 'F');
    
    // KE text in circle - Dark Blue
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text('KE', pageWidth / 2, logoY + 1.5, { align: 'center' });
    
    // KLEV Company Name below logo
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFontSize(28);
    doc.setFont('helvetica', 'bold');
    doc.text('KLEV', pageWidth / 2, logoY + 18, { align: 'center' });
    
    // Subtitle
    doc.setTextColor(grayColor[0], grayColor[1], grayColor[2]);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.text('SMART LEARNING. NO NOISE.', pageWidth / 2, logoY + 24, { align: 'center' });
    
    // Certificate Title
    const titleY = 62;
    doc.setTextColor(blackColor[0], blackColor[1], blackColor[2]);
    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    doc.text('CERTIFICATE OF COMPLETION', pageWidth / 2, titleY, { align: 'center' });
    
    // Decorative line below title - Gold
    doc.setDrawColor(goldColor[0], goldColor[1], goldColor[2]);
    doc.setLineWidth(0.8);
    doc.line(pageWidth / 2 - 55, titleY + 4, pageWidth / 2 + 55, titleY + 4);
    
    // Golden Badge in Center
    const badgeY = 82;
    doc.setFillColor(goldColor[0], goldColor[1], goldColor[2]);
    doc.circle(pageWidth / 2, badgeY, 10, 'F');
    doc.setFillColor(255, 220, 100);
    doc.circle(pageWidth / 2, badgeY, 7, 'F');
    doc.setFillColor(255, 255, 255);
    doc.setFontSize(12);
    doc.text('★', pageWidth / 2, badgeY + 1.5, { align: 'center' });
    
    // Student Name Section
    const nameY = 105;
    
    // "This is to certify that"
    doc.setTextColor(grayColor[0], grayColor[1], grayColor[2]);
    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.text('This is to certify that', pageWidth / 2, nameY - 8, { align: 'center' });
    
    // Student Name - Using Times Bold for elegant look
    doc.setTextColor(blackColor[0], blackColor[1], blackColor[2]);
    doc.setFontSize(32);
    doc.setFont('times', 'bold');
    doc.text(studentName, pageWidth / 2, nameY + 5, { align: 'center' });
    
    // Underline for name - Gold
    doc.setDrawColor(goldColor[0], goldColor[1], goldColor[2]);
    doc.setLineWidth(0.5);
    doc.line(pageWidth / 2 - 40, nameY + 10, pageWidth / 2 + 40, nameY + 10);
    
    // "has successfully completed the course"
    doc.setTextColor(grayColor[0], grayColor[1], grayColor[2]);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('has successfully completed the course', pageWidth / 2, nameY + 20, { align: 'center' });
    
    // Course Name
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text('CSS Styling Program', pageWidth / 2, nameY + 35, { align: 'center' });
    
    // Professional Course Completion Text (2 lines) - Related to CSS Styling
    doc.setTextColor(blackColor[0], blackColor[1], blackColor[2]);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'italic');
    doc.text('Demonstrated strong foundational knowledge in CSS selectors, styling, and layout techniques.', pageWidth / 2, nameY + 48, { align: 'center' });
    doc.text('Successfully created responsive web pages using modern CSS properties and media queries.', pageWidth / 2, nameY + 55, { align: 'center' });
    
    // Certificate ID
    const certId = generateCertId();
    doc.setTextColor(grayColor[0], grayColor[1], grayColor[2]);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.text(`Certificate ID: ${certId}`, pageWidth / 2, nameY + 68, { align: 'center' });
    
    // Update certificate ID display
    const certIdEl = document.getElementById('cert-id');
    if (certIdEl) {
        certIdEl.textContent = certId;
    }
    
    // Completion Date
    const completionDate = new Date().toLocaleDateString('en-US', { 
        day: 'numeric', 
        month: 'long', 
        year: 'numeric' 
    });
    
    // Update date display
    const certDateEl = document.getElementById('cert-date');
    if (certDateEl) {
        certDateEl.textContent = completionDate;
    }
    
    // Signature Area
    const leftX = 70;
    const rightX = pageWidth - 70;
    const sigY = 165;
    
    // Left side - CEO Signature
    doc.setTextColor(grayColor[0], grayColor[1], grayColor[2]);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.text('CEO Signature', leftX, sigY - 8, { align: 'center' });
    
    // CEO Name - Using Dark Blue for signature (as per requirements)
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Kavana B Raj', leftX, sigY, { align: 'center' });
    
    // Underline for CEO name
    doc.setDrawColor(grayColor[0], grayColor[1], grayColor[2]);
    doc.setLineWidth(0.3);
    doc.line(leftX - 15, sigY + 3, leftX + 15, sigY + 3);
    
    // "Founder & CEO" text
    doc.setTextColor(grayColor[0], grayColor[1], grayColor[2]);
    doc.setFontSize(7);
    doc.setFont('helvetica', 'normal');
    doc.text('Founder & CEO', leftX, sigY + 9, { align: 'center' });
    
    // Right side - Date
    doc.setTextColor(grayColor[0], grayColor[1], grayColor[2]);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.text('Completion Date', rightX, sigY - 8, { align: 'center' });
    
    // Date value - Black
    doc.setTextColor(blackColor[0], blackColor[1], blackColor[2]);
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text(completionDate, rightX, sigY, { align: 'center' });
    
    // Underline for date
    doc.setDrawColor(grayColor[0], grayColor[1], grayColor[2]);
    doc.setLineWidth(0.3);
    doc.line(rightX - 15, sigY + 3, rightX + 15, sigY + 3);
    
    // Save the PDF with dynamic filename
    const fileName = `${studentName.replace(/\s+/g, '_')}_CSSStyling_Certificate.pdf`;
    doc.save(fileName);
}

// Generate random certificate ID
function generateCertId() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = 'KLEV-CSS-';
    for (let i = 0; i < 8; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

// ============================================
// Initialize on Page Load
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('CSS Styling Course loaded successfully!');
    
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
    
    // Pre-fill user name if saved
    const savedName = loadUserName();
    if (savedName) {
        const nameInput = document.getElementById('name-input');
        if (nameInput) {
            nameInput.value = savedName;
        }
    }
    
    // Check if certificate should be unlocked
    checkCertificateUnlock();
});

// ============================================
// Utility Functions
// ============================================

// Format date
function formatDate(date) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

// Export functions for global use
window.startQuiz = startQuiz;
window.submitQuiz = submitQuiz;
window.validateCode = validateCode;
window.copyCode = copyCode;
window.generateCertificate = generateCertificate;
window.scrollToModule = scrollToModule;
window.clearProgress = clearProgress;
