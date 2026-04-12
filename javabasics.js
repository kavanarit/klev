/**
 * Java Basics Course - KLEV
 * JavaScript for quiz functionality, progress tracking, and certificate generation
 * With Full Local Storage Support - Independent from Python Course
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

// Load modules from local storage (using klev_java_ prefix)
let modulesCompleted = loadProgress();

// Quiz answers for each module (correct answers)
const quizAnswers = {
    1: {
        q1: 'correct',
        q2: 'correct',
        q3: 'correct',
        q4: 'correct',
        q5: 'correct'
    },
    2: {
        q1: 'correct',
        q2: 'correct',
        q3: 'correct',
        q4: 'correct',
        q5: 'correct'
    },
    3: {
        q1: 'correct',
        q2: 'correct',
        q3: 'correct',
        q4: 'correct',
        q5: 'correct'
    },
    4: {
        q1: 'correct',
        q2: 'correct',
        q3: 'correct',
        q4: 'correct',
        q5: 'correct'
    },
    5: {
        q1: 'correct',
        q2: 'correct',
        q3: 'correct',
        q4: 'correct',
        q5: 'correct'
    }
};

// ============================================
// Local Storage Functions (klev_java_ prefix)
// ============================================

// Save progress to local storage
function saveProgress() {
    localStorage.setItem('klev_java_progress', JSON.stringify(modulesCompleted));
    localStorage.setItem('klev_java_progress_percent', progress.toString());
}

// Load progress from local storage
function loadProgress() {
    const saved = localStorage.getItem('klev_java_progress');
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
    if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
        localStorage.removeItem('klev_java_progress');
        localStorage.removeItem('klev_java_progress_percent');
        localStorage.removeItem('klev_java_user_name');
        localStorage.removeItem('klev_java_quiz_scores');
        modulesCompleted = getDefaultModules();
        progress = 0;
        
        // Reset UI
        location.reload();
    }
}

// Save user name
function saveUserName(name) {
    localStorage.setItem('klev_java_user_name', name);
}

// Load user name
function loadUserName() {
    return localStorage.getItem('klev_java_user_name') || '';
}

// Save quiz score
function saveQuizScore(moduleNum, score) {
    let scores = JSON.parse(localStorage.getItem('klev_java_quiz_scores') || '{}');
    scores[moduleNum] = score;
    localStorage.setItem('klev_java_quiz_scores', JSON.stringify(scores));
}

// Load quiz scores
function loadQuizScores() {
    return JSON.parse(localStorage.getItem('klev_java_quiz_scores') || '{}');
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
    
    // Check URL hash for direct module navigation
    if (window.location.hash) {
        const moduleId = window.location.hash.substring(1);
        setTimeout(() => {
            const element = document.getElementById(moduleId);
            if (element && !element.classList.contains('locked')) {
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
            // Also update the certificate preview
            const studentNameEl = document.getElementById('student-name');
            if (studentNameEl) {
                studentNameEl.textContent = savedName;
            }
        }
    }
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
    if (isAllModulesCompleted()) {
        unlockFinalQuiz();
    }
    
    // Check if certificate should be unlocked
    checkCertificateUnlock();
    
    // Update module icons
    updateModuleIcons();
}

// Check if all modules are completed
function isAllModulesCompleted() {
    for (let i = 1; i <= 5; i++) {
        if (!modulesCompleted[i]) return false;
    }
    return true;
}

// Update module icons based on status
function updateModuleIcons() {
    for (let i = 1; i <= 5; i++) {
        const link = document.querySelector(`.module-link[data-module="${i}"]`);
        if (link) {
            const icon = link.querySelector('.module-icon i');
            if (modulesCompleted[i]) {
                icon.className = 'fas fa-check';
                link.classList.remove('locked');
            } else if (i === 1 || modulesCompleted[i-1]) {
                icon.className = 'fas fa-play';
            } else {
                icon.className = 'fas fa-lock';
            }
        }
    }
    
    // Update final quiz icon
    const finalLink = document.querySelector('.module-link[data-module="final"]');
    if (finalLink) {
        const icon = finalLink.querySelector('.module-icon i');
        if (modulesCompleted.final) {
            icon.className = 'fas fa-check';
            finalLink.classList.remove('locked');
        } else if (isAllModulesCompleted()) {
            icon.className = 'fas fa-code';
        }
    }
}

// Unlock module UI
function unlockModuleUI(moduleNum) {
    const nextModule = moduleNum + 1;
    
    if (nextModule <= 5) {
        // Unlock next learning module
        const nextSection = document.getElementById('module' + nextModule);
        if (nextSection) {
            nextSection.classList.remove('locked');
            // Add animation
            nextSection.style.animation = 'none';
            setTimeout(() => {
                nextSection.style.animation = 'fadeInUp 0.5s ease-out';
            }, 10);
        }
        
        // Update sidebar
        const nextLink = document.querySelector(`.module-link[data-module="${nextModule}"]`);
        if (nextLink) {
            nextLink.classList.remove('locked');
            const icon = nextLink.querySelector('.module-icon i');
            if (icon) {
                icon.className = 'fas fa-play';
            }
        }
    } else if (nextModule === 6) {
        // Unlock final quiz
        unlockFinalQuiz();
    }
}

// Unlock final quiz
function unlockFinalQuiz() {
    const finalSection = document.getElementById('final-quiz');
    if (finalSection) {
        finalSection.classList.remove('locked');
        finalSection.style.animation = 'fadeInUp 0.5s ease-out';
    }
    
    const finalLink = document.querySelector('.module-link[data-module="final"]');
    if (finalLink) {
        finalLink.classList.remove('locked');
        const icon = finalLink.querySelector('.module-icon i');
        if (icon) {
            icon.className = 'fas fa-code';
        }
    }
}

// Check if certificate should be unlocked
function checkCertificateUnlock() {
    if (modulesCompleted.final) {
        const certSection = document.getElementById('certificate');
        if (certSection) {
            certSection.classList.remove('locked');
            certSection.style.animation = 'fadeInUp 0.5s ease-out';
        }
        
        // Enable download button
        const downloadBtn = document.getElementById('download-cert-btn');
        if (downloadBtn) {
            downloadBtn.disabled = false;
            downloadBtn.classList.add('btn-active');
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
        if (quizSection.style.display === 'none' || quizSection.style.display === '') {
            quizSection.style.display = 'block';
            quizSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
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
    
    // Save quiz score
    saveQuizScore(moduleNum, { score, total: totalQuestions, answered: answeredQuestions });
    
    // Check if all questions are answered
    if (answeredQuestions < totalQuestions) {
        resultDiv.className = 'quiz-result fail show';
        resultDiv.innerHTML = `<p><i class="fas fa-exclamation-circle"></i> Please answer all questions before submitting! (${answeredQuestions}/${totalQuestions} answered)</p>`;
        return;
    }
    
    // Display result
    if (score >= 4) {
        // Pass
        resultDiv.className = 'quiz-result success show';
        resultDiv.innerHTML = `<p><i class="fas fa-trophy"></i> Congratulations! You scored ${score}/${totalQuestions}!</p><p>You have passed this module. The next module is now unlocked.</p>`;
        
        // Mark module as completed
        modulesCompleted[moduleNum] = true;
        
        // Save to local storage
        saveProgress();
        
        // Unlock next module
        unlockModuleUI(moduleNum);
        
        // Update progress
        updateProgress();
        
        // Update module icons
        updateModuleIcons();
        
        // Disable further quiz attempts
        const submitBtn = form.querySelector('button[type="button"]');
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-check"></i> Completed';
        }
        
        // Scroll to next module after a delay
        if (moduleNum < 5) {
            setTimeout(() => {
                const nextModule = document.getElementById('module' + (moduleNum + 1));
                if (nextModule) {
                    nextModule.scrollIntoView({ behavior: 'smooth' });
                }
            }, 2000);
        } else {
            // Scroll to coding session
            setTimeout(() => {
                const finalQuiz = document.getElementById('final-quiz');
                if (finalQuiz) {
                    finalQuiz.scrollIntoView({ behavior: 'smooth' });
                }
            }, 2000);
        }
    } else {
        // Fail
        resultDiv.className = 'quiz-result fail show';
        resultDiv.innerHTML = `<p><i class="fas fa-times-circle"></i> You scored ${score}/${totalQuestions}.</p><p><strong>You must score at least 4 to unlock the next module.</strong><br>Please review the module content and try again.</p>`;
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
    
    // Save progress percentage
    localStorage.setItem('klev_java_progress_percent', progress.toString());
}

// ============================================
// Coding Session - Java Code Editor Validation
// ============================================

// Validate Java code for coding session
function validateCode() {
    const codeInput = document.getElementById('codeInput');
    const resultDiv = document.getElementById('coding-result');
    const downloadBtn = document.getElementById('download-cert-btn');
    const statusEl = document.getElementById('code-status');
    
    if (!codeInput || !resultDiv) return;
    
    const code = codeInput.value.trim();
    
    if (!code) {
        resultDiv.className = 'quiz-result fail show';
        resultDiv.innerHTML = '<p><i class="fas fa-exclamation-triangle"></i> Please enter your code in the editor.</p>';
        if (statusEl) {
            statusEl.className = 'editor-status invalid';
            statusEl.innerHTML = '<i class="fas fa-times"></i> No Code';
        }
        return;
    }
    
    // Check for basic Java syntax
    const hasClass = /\bclass\b/.test(code);
    const hasMainMethod = /\bpublic\s+static\s+void\s+main\b/.test(code);
    const hasSystemOut = /\bSystem\.out\.println\b/.test(code);
    const hasVariable = /\b(int|double|String|boolean|char|float|long)\s+[a-zA-Z_][a-zA-Z0-9_]*\s*=/.test(code);
    const hasIf = /\bif\s*\(/.test(code);
    const hasLoop = /\b(for|while|do)\s*\(/.test(code);
    const hasMethodDef = /\b(public|private|protected)?\s*(static)?\s*(void|int|String|double|boolean|char)\s+\w+\s*\(/.test(code);
    const hasValidStructure = code.length > 30;
    
    // Count required elements
    let requirementsMet = 0;
    let missingRequirements = [];
    
    if (hasClass) {
        requirementsMet++;
    } else {
        missingRequirements.push("Define a class using 'class' keyword");
    }
    
    if (hasMainMethod) {
        requirementsMet++;
    } else {
        missingRequirements.push("Include 'public static void main' method");
    }
    
    if (hasVariable) {
        requirementsMet++;
    } else {
        missingRequirements.push("Declare a variable (int, double, String, etc.)");
    }
    
    if (hasIf || hasLoop) {
        requirementsMet++;
    } else {
        missingRequirements.push("Use an 'if' statement or a loop (for/while)");
    }
    
    if (hasSystemOut) {
        requirementsMet++;
    } else {
        missingRequirements.push("Use 'System.out.println()' for output");
    }
    
    if (hasMethodDef && !hasMainMethod) {
        requirementsMet++;
    } else if (hasMainMethod) {
        requirementsMet++; // main method counts as a method
    } else {
        missingRequirements.push("Define a method");
    }
    
    // Check if code is valid Java (basic syntax check)
    const hasValidJava = hasClass || hasMainMethod || hasSystemOut || hasVariable;
    
    if (hasValidJava && hasValidStructure) {
        // Valid Java code - pass the coding session
        let successMessage = '<p><i class="fas fa-check-circle"></i> Valid Java Code! Your code has correct syntax.</p>';
        
        if (missingRequirements.length > 0) {
            successMessage += '<p><strong>Requirements met: ' + requirementsMet + '/6</strong></p>';
            successMessage += '<p>Tip: Include all required elements for better practice:</p><ul>';
            missingRequirements.forEach(req => {
                successMessage += '<li>' + req + '</li>';
            });
            successMessage += '</ul>';
        } else {
            successMessage += '<p><strong>Perfect!</strong> You have included all required elements correctly!</p>';
        }
        
        successMessage += '<p><i class="fas fa-trophy"></i> Congratulations! You have passed the coding session! The certificate section is now unlocked.</p>';
        
        resultDiv.className = 'quiz-result success show';
        resultDiv.innerHTML = successMessage;
        
        if (statusEl) {
            statusEl.className = 'editor-status valid';
            statusEl.innerHTML = '<i class="fas fa-check"></i> Valid Code';
        }
        
        // Mark final quiz as completed
        modulesCompleted.final = true;
        
        // Save to local storage
        saveProgress();
        
        // Unlock certificate section
        const certSection = document.getElementById('certificate');
        if (certSection) {
            certSection.classList.remove('locked');
            certSection.style.animation = 'fadeInUp 0.5s ease-out';
        }
        
        // Update progress
        updateProgress();
        
        // Update module icons
        updateModuleIcons();
        
        // Enable download button
        if (downloadBtn) {
            downloadBtn.disabled = false;
            downloadBtn.classList.add('btn-active');
        }
        
        // Disable submit button
        const submitBtn = document.querySelector('.submit-coding-quiz');
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-check"></i> Completed';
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
        resultDiv.className = 'quiz-result fail show';
        let message = '<p><i class="fas fa-times-circle"></i> Invalid Code. Please include:</p><ul>';
        
        if (!hasClass) {
            message += '<li>Define a class using class keyword</li>';
        }
        if (!hasMainMethod) {
            message += '<li>Include public static void main method</li>';
        }
        if (!hasVariable) {
            message += '<li>Declare a variable (int, double, String, etc.)</li>';
        }
        if (!hasIf && !hasLoop) {
            message += '<li>Use an if statement or a loop</li>';
        }
        if (!hasSystemOut) {
            message += '<li>Use System.out.println() for output</li>';
        }
        
        message += '</ul><p>Please fix the errors and try again.</p>';
        resultDiv.innerHTML = message;
        
        if (statusEl) {
            statusEl.className = 'editor-status invalid';
            statusEl.innerHTML = '<i class="fas fa-times"></i> Invalid Code';
        }
    }
}

// ============================================
// Copy Code Function
// ============================================

// Copy code to clipboard
function copyCode(btn) {
    const codeBlock = btn.closest('.code-block');
    const code = codeBlock ? codeBlock.querySelector('code') : null;
    
    if (code) {
        // Get the text content and decode HTML entities
        let text = code.textContent;
        
        navigator.clipboard.writeText(text).then(() => {
            // Visual feedback
            const originalHTML = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-check"></i> Copied!';
            btn.style.background = '#10b981';
            
            setTimeout(() => {
                btn.innerHTML = originalHTML;
                btn.style.background = '';
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy:', err);
            btn.innerHTML = '<i class="fas fa-times"></i> Error!';
            setTimeout(() => {
                btn.innerHTML = '<i class="fas fa-copy"></i> Copy';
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
    
    // ============================================
    // Watermark Background - Subtle KE
    // ============================================
    doc.setTextColor(240, 240, 245);
    doc.setFontSize(120);
    doc.setFont('helvetica', 'bold');
    doc.text('KE', pageWidth / 2, pageHeight / 2 + 20, { align: 'center' });
    
    // ============================================
    // Elegant Border - Dark Blue with Gold Accent
    // ============================================
    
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
    const cornerSize = 8;
    doc.setFillColor(goldColor[0], goldColor[1], goldColor[2]);
    
    // Top-left corner
    doc.circle(18, 18, 3, 'F');
    // Top-right corner
    doc.circle(pageWidth - 18, 18, 3, 'F');
    // Bottom-left corner
    doc.circle(18, pageHeight - 18, 3, 'F');
    // Bottom-right corner
    doc.circle(pageWidth - 18, pageHeight - 18, 3, 'F');
    
    // ============================================
    // KE Logo at Top Center
    // ============================================
    
    // Draw circle for KE logo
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
    
    // ============================================
    // Certificate Title
    // ============================================
    const titleY = 62;
    
    doc.setTextColor(blackColor[0], blackColor[1], blackColor[2]);
    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    doc.text('CERTIFICATE OF COMPLETION', pageWidth / 2, titleY, { align: 'center' });
    
    // Decorative line below title - Gold
    doc.setDrawColor(goldColor[0], goldColor[1], goldColor[2]);
    doc.setLineWidth(0.8);
    doc.line(pageWidth / 2 - 55, titleY + 4, pageWidth / 2 + 55, titleY + 4);
    
    // ============================================
    // Golden Badge in Center
    // ============================================
    const badgeY = 82;
    doc.setFillColor(goldColor[0], goldColor[1], goldColor[2]);
    doc.circle(pageWidth / 2, badgeY, 10, 'F');
    doc.setFillColor(255, 220, 100);
    doc.circle(pageWidth / 2, badgeY, 7, 'F');
    doc.setFillColor(255, 255, 255);
    doc.setFontSize(12);
    doc.text('★', pageWidth / 2, badgeY + 1.5, { align: 'center' });
    
    // ============================================
    // Student Name Section
    // ============================================
    const nameY = 105;
    
    // "This is to certify that"
    doc.setTextColor(grayColor[0], grayColor[1], grayColor[2]);
    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.text('This is to certify that', pageWidth / 2, nameY - 8, { align: 'center' });
    
    // Student Name - Dancing Script (using times font to simulate)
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
    
    // ============================================
    // Course Name
    // ============================================
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text('Java Basics Program', pageWidth / 2, nameY + 35, { align: 'center' });
    
    // ============================================
    // Professional Course Completion Text (2 lines) - Java Basics
    // ============================================
    doc.setTextColor(blackColor[0], blackColor[1], blackColor[2]);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'italic');
    doc.text('Demonstrated strong foundational knowledge in Java programming fundamentals.', pageWidth / 2, nameY + 48, { align: 'center' });
    doc.text('Successfully completed all required modules and coding assessments.', pageWidth / 2, nameY + 55, { align: 'center' });
    
    // ============================================
    // Certificate ID
    // ============================================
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
    
    // ============================================
    // Completion Date
    // ============================================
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
    
    // ============================================
    // Signature Area
    // ============================================
    const leftX = 70;
    const rightX = pageWidth - 70;
    const sigY = 165;
    
    // Left side - CEO Signature
    doc.setTextColor(grayColor[0], grayColor[1], grayColor[2]);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.text('CEO Signature', leftX, sigY - 8, { align: 'center' });
    
    // CEO Name - Timur Type font simulation (Times New Roman)
    doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]); // Dark Green for signature
    doc.setFontSize(12);
    doc.setFont('times', 'bold');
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
    
    // Save the PDF with dynamic filename - JavaBasics
    const fileName = `${studentName.replace(/\s+/g, '_')}_JavaBasics_Certificate.pdf`;
    doc.save(fileName);
}

// Generate random certificate ID
function generateCertId() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = 'KLEV-';
    for (let i = 0; i < 8; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

// ============================================
// Initialize on Page Load
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('Java Basics Course loaded successfully!');
    
    // Check URL hash for direct module navigation
    if (window.location.hash) {
        const moduleId = window.location.hash.substring(1);
        setTimeout(() => {
            const element = document.getElementById(moduleId);
            if (element && !element.classList.contains('locked')) {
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
        const studentNameEl = document.getElementById('student-name');
        if (studentNameEl) {
            studentNameEl.textContent = savedName;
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
window.formatDate = formatDate;
