/**
 * Java Multithreading Course - KLEV
 * Mirrors the working DOM/logic approach used by javabasics.js.
 */

// ============================================
// Global Variables
// ============================================
let progress = 0;

// Local storage key
const STORAGE_KEY = 'klev_java_multithreading_progress';

// Initialize modules completion map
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

// Load progress from local storage
let modulesCompleted = loadProgress();

// ============================================
// Quiz answers for each module (correct answers)
// ============================================
// Note: javabasics.js stores radio values as strings 'correct'/'wrong' in HTML.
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
// Local Storage Functions
// ============================================

function saveProgress() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(modulesCompleted));
    localStorage.setItem('klev_java_multithreading_progress_percent', progress.toString());
}

function loadProgress() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        try {
            return JSON.parse(saved);
        } catch (e) {
            return getDefaultModules();
        }
    }
    return getDefaultModules();
}

function clearProgress() {
    if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
        localStorage.removeItem(STORAGE_KEY);
        localStorage.removeItem('klev_java_multithreading_progress_percent');
        localStorage.removeItem('klev_java_multithreading_user_name');
        localStorage.removeItem('klev_java_multithreading_quiz_scores');
        modulesCompleted = getDefaultModules();
        progress = 0;
        location.reload();
    }
}

function saveUserName(name) {
    localStorage.setItem('klev_java_multithreading_user_name', name);
}

function loadUserName() {
    return localStorage.getItem('klev_java_multithreading_user_name') || '';
}

function saveQuizScore(moduleNum, score) {
    let scores = JSON.parse(localStorage.getItem('klev_java_multithreading_quiz_scores') || '{}');
    scores[moduleNum] = score;
    localStorage.setItem('klev_java_multithreading_quiz_scores', JSON.stringify(scores));
}

// ============================================
// Navigation helpers (sidebar module link active/locked)
// ============================================

function updateModuleIcons() {
    for (let i = 1; i <= 5; i++) {
        const link = document.querySelector(`.module-link[data-module="${i}"]`);
        if (!link) continue;
        const icon = link.querySelector('.module-icon i');

        if (modulesCompleted[i]) {
            if (icon) icon.className = 'fas fa-check';
            link.classList.remove('locked');
        } else if (i === 1 || modulesCompleted[i - 1]) {
            if (icon) icon.className = 'fas fa-play';
            link.classList.remove('locked');
        } else {
            if (icon) icon.className = 'fas fa-lock';
            link.classList.add('locked');
        }
    }

    const finalLink = document.querySelector('.module-link[data-module="final"]');
    if (finalLink) {
        const icon = finalLink.querySelector('.module-icon i');
        if (modulesCompleted.final) {
            if (icon) icon.className = 'fas fa-check';
            finalLink.classList.remove('locked');
        } else if (isAllModulesCompleted()) {
            if (icon) icon.className = 'fas fa-code';
            finalLink.classList.remove('locked');
        }
    }
}

function isAllModulesCompleted() {
    for (let i = 1; i <= 5; i++) {
        if (!modulesCompleted[i]) return false;
    }
    return true;
}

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
        if (icon) icon.className = 'fas fa-code';
    }
}

function checkCertificateUnlock() {
    if (modulesCompleted.final) {
        const certSection = document.getElementById('certificate');
        if (certSection) {
            certSection.classList.remove('locked');
            certSection.style.animation = 'fadeInUp 0.5s ease-out';
        }
        const downloadBtn = document.getElementById('download-cert-btn');
        if (downloadBtn) {
            downloadBtn.disabled = false;
            downloadBtn.classList.add('btn-active');
        }
    }
}

function initializeFromStorage() {
    updateProgress();

    // Unlock based on completion
    for (let i = 1; i <= 5; i++) {
        if (modulesCompleted[i]) {
            unlockNextModuleUI(i);
        }
    }

    if (isAllModulesCompleted()) {
        unlockFinalQuiz();
    }

    checkCertificateUnlock();
    updateModuleIcons();

    // Pre-fill user name
    const savedName = loadUserName();
    if (savedName) {
        const nameInput = document.getElementById('name-input');
        if (nameInput) {
            nameInput.value = savedName;
        }
        const studentNameEl = document.getElementById('student-name');
        if (studentNameEl) studentNameEl.textContent = savedName;
    }
}

function unlockNextModuleUI(moduleNum) {
    const nextModule = moduleNum + 1;

    if (nextModule >= 2 && nextModule <= 5) {
        const nextSection = document.getElementById('module' + nextModule);
        if (nextSection) {
            nextSection.classList.remove('locked');
            nextSection.style.animation = 'none';
            setTimeout(() => {
                nextSection.style.animation = 'fadeInUp 0.5s ease-out';
            }, 10);
        }

        const nextLink = document.querySelector(`.module-link[data-module="${nextModule}"]`);
        if (nextLink) {
            nextLink.classList.remove('locked');
            const icon = nextLink.querySelector('.module-icon i');
            if (icon) icon.className = 'fas fa-play';
        }
    } else if (moduleNum === 5) {
        unlockFinalQuiz();
    }
}

// ============================================
// Quiz Functions
// ============================================

function startQuiz(moduleNum) {
    const quizSection = document.getElementById('quiz-module' + moduleNum);
    if (!quizSection) return;

    if (quizSection.style.display === 'none' || quizSection.style.display === '') {
        quizSection.style.display = 'block';
        quizSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
        quizSection.style.display = 'none';
    }
}

function submitQuiz(moduleNum) {
    const form = document.getElementById('quiz-form-' + moduleNum);
    const resultDiv = document.getElementById('quiz-result-' + moduleNum);

    if (!form || !resultDiv) return;

    const formData = new FormData(form);

    let score = 0;
    const totalQuestions = 5;
    let answeredQuestions = 0;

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

    saveQuizScore(moduleNum, { score, total: totalQuestions, answered: answeredQuestions });

    if (answeredQuestions < totalQuestions) {
        resultDiv.className = 'quiz-result fail show';
        resultDiv.innerHTML = `<p><i class="fas fa-exclamation-circle"></i> Please answer all questions before submitting! (${answeredQuestions}/${totalQuestions} answered)</p>`;
        return;
    }

    if (score >= 4) {
        resultDiv.className = 'quiz-result success show';
        resultDiv.innerHTML = `<p><i class="fas fa-trophy"></i> Congratulations! You scored ${score}/${totalQuestions}!</p><p>You have passed this module. The next module is now unlocked.</p>`;

        modulesCompleted[moduleNum] = true;
        saveProgress();

        // Disable submit button for this quiz
        const submitBtn = form.querySelector('button[type="button"]');
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-check"></i> Completed';
        }

        // Unlock UI
        unlockNextModuleUI(moduleNum);

        updateProgress();
        updateModuleIcons();

        // Scroll to next relevant section
        const nextSection = document.getElementById('module' + (moduleNum + 1)) || document.getElementById('final-quiz');
        if (nextSection) {
            setTimeout(() => nextSection.scrollIntoView({ behavior: 'smooth' }), 1500);
        }
    } else {
        resultDiv.className = 'quiz-result fail show';
        resultDiv.innerHTML = `<p><i class="fas fa-times-circle"></i> You scored ${score}/${totalQuestions}.</p><p><strong>You must score at least 4 to unlock the next module.</strong><br>Please review the module content and try again.</p>`;
    }
}

// ============================================
// Progress Tracking
// ============================================

function updateProgress() {
    let completedCount = 0;

    for (let key in modulesCompleted) {
        if (modulesCompleted[key]) completedCount++;
    }

    // 5 modules + 1 final coding session = 6 total
    progress = Math.round((completedCount / 6) * 100);

    const progressFill = document.getElementById('progress-fill');
    const progressPercent = document.getElementById('progress-percent');

    if (progressFill) progressFill.style.width = progress + '%';
    if (progressPercent) progressPercent.textContent = progress + '%';

    localStorage.setItem('klev_java_multithreading_progress_percent', progress.toString());
}

// ============================================
// Coding Session
// ============================================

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

    // Basic Java checks
    const hasClass = /\bclass\b/.test(code);
    const hasMainMethod = /\bpublic\s+static\s+void\s+main\b/.test(code);
    const hasSystemOut = /\bSystem\.out\.println\b/.test(code);
    const hasVariable = /\b(int|double|String|boolean|char|float|long)\s+[a-zA-Z_][a-zA-Z0-9_]*\s*=/.test(code);
    const hasIf = /\bif\s*\(/.test(code);
    const hasLoop = /\b(for|while|do)\s*\(/.test(code);
    const hasMethodDef = /\b(public|private|protected)?\s*(static)?\s*(void|int|String|double|boolean|char)\s+\w+\s*\(/.test(code);

    const hasThreadingConcept =
        /\bThread\b/.test(code) ||
        /\bRunnable\b/.test(code) ||
        /\bsynchronized\b/.test(code) ||
        /\bExecutorService\b/.test(code) ||
        /\bCallable\b/.test(code);

    const hasValidJava = hasClass || hasMainMethod || hasSystemOut || hasVariable;
    const hasValidStructure = code.length > 30;

    let requirementsMet = 0;
    let missingRequirements = [];

    if (hasClass) requirementsMet++; else missingRequirements.push("Define a class using 'class' keyword");
    if (hasMainMethod) requirementsMet++; else missingRequirements.push("Include 'public static void main' method");
    if (hasVariable) requirementsMet++; else missingRequirements.push("Declare a variable (int, double, String, etc.)");

    if (hasIf || hasLoop) requirementsMet++; else missingRequirements.push("Use an 'if' statement or a loop (for/while)");
    if (hasSystemOut) requirementsMet++; else missingRequirements.push("Use 'System.out.println()' for output");

    // Needs at least one method besides main; accept a general method def if main exists.
    if (hasMethodDef && hasMainMethod) {
        requirementsMet++;
    } else if (!hasMainMethod) {
        missingRequirements.push("Include at least one method (besides main)");
    } else {
        missingRequirements.push("Define a method (besides main)");
    }

    if (hasThreadingConcept) requirementsMet++; else missingRequirements.push("Include a multithreading concept (Thread/Runnable/synchronized/ExecutorService)");

    // Total requirements = 7
    const totalReq = 7;

    if (hasValidJava && hasValidStructure) {
        let successMessage = '';

        // Require at least 6/7 to pass for better alignment with the course gatekeeping.
        if (requirementsMet >= 6) {
            successMessage = '<p><i class="fas fa-check-circle"></i> Valid Java Code! Your code has correct syntax/signs.</p>';

            if (missingRequirements.length > 0) {
                successMessage += `<p><strong>Requirements met: ${requirementsMet}/${totalReq}</strong></p>`;
                successMessage += '<p>Some elements may be missing:</p><ul>';
                missingRequirements.forEach(req => {
                    successMessage += '<li>' + req + '</li>';
                });
                successMessage += '</ul>';
            } else {
                successMessage += `<p><strong>Perfect!</strong> You included all required elements!</p>`;
            }

            successMessage += '<p><i class="fas fa-trophy"></i> Congratulations! You have passed the coding session! The certificate section is now unlocked.</p>';

            resultDiv.className = 'quiz-result success show';
            resultDiv.innerHTML = successMessage;

            if (statusEl) {
                statusEl.className = 'editor-status valid';
                statusEl.innerHTML = '<i class="fas fa-check"></i> Valid Code';
            }

            modulesCompleted.final = true;
            saveProgress();

            const certSection = document.getElementById('certificate');
            if (certSection) {
                certSection.classList.remove('locked');
                certSection.style.animation = 'fadeInUp 0.5s ease-out';
            }

            updateProgress();
            updateModuleIcons();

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

            setTimeout(() => {
                const certificateSection = document.getElementById('certificate');
                if (certificateSection) certificateSection.scrollIntoView({ behavior: 'smooth' });
            }, 1500);
        } else {
            // Fail with missing elements
            let message = '<p><i class="fas fa-times-circle"></i> Invalid submission. Please include:</p><ul>';
            missingRequirements.forEach(req => {
                message += '<li>' + req + '</li>';
            });
            message += `</ul><p><strong>Requirements met: ${requirementsMet}/${totalReq}</strong>. Try again.</p>`;

            resultDiv.className = 'quiz-result fail show';
            resultDiv.innerHTML = message;

            if (statusEl) {
                statusEl.className = 'editor-status invalid';
                statusEl.innerHTML = '<i class="fas fa-times"></i> Invalid Code';
            }
        }
    } else {
        // Invalid code
        let message = '<p><i class="fas fa-times-circle"></i> Invalid Code. Please include:</p><ul>';

        if (!hasClass) message += '<li>Define a class using class keyword</li>';
        if (!hasMainMethod) message += '<li>Include public static void main</li>';
        if (!hasVariable) message += '<li>Declare at least one variable</li>';
        if (!hasSystemOut) message += '<li>Use System.out.println()</li>';
        if (!(hasIf || hasLoop)) message += '<li>Use an if statement or a loop (for/while)</li>';
        if (!hasMethodDef) message += '<li>Define a method besides main</li>';
        if (!hasThreadingConcept) message += '<li>Include a multithreading concept (Thread/Runnable/synchronized/ExecutorService)</li>';

        message += '</ul><p>Please fix the errors and try again.</p>';

        resultDiv.className = 'quiz-result fail show';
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

function copyCode(btn) {
    const codeBlock = btn.closest('.code-block');
    const codeEl = codeBlock ? codeBlock.querySelector('code') : null;

    if (!codeEl) return;

    let text = codeEl.textContent;

    navigator.clipboard.writeText(text).then(() => {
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

// ============================================
// Certificate Generation
// ============================================

function generateCertificate() {
    const { jsPDF } = window.jspdf;

    const nameInput = document.getElementById('name-input');
    let studentName = nameInput ? nameInput.value.trim() : '';

    if (!studentName) {
        studentName = loadUserName();
    }

    if (!studentName || studentName === 'Enter your name for certificate') {
        alert('Please enter your name to generate the certificate.');
        if (nameInput) nameInput.focus();
        return;
    }

    saveUserName(studentName);

    const studentNameEl = document.getElementById('student-name');
    if (studentNameEl) studentNameEl.textContent = studentName;

    // Create PDF using simpler styling consistent with basics
    const doc = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4'
    });

    const pageWidth = 297;
    const pageHeight = 210;

    // Background
    doc.setFillColor(255, 255, 255);
    doc.rect(0, 0, pageWidth, pageHeight, 'F');

    // Border
    const primaryColor = [13, 55, 92];
    const goldColor = [212, 175, 55];

    doc.setDrawColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setLineWidth(2);
    doc.rect(5, 5, pageWidth - 10, pageHeight - 10);

    // Title
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(22);
    doc.text('CERTIFICATE OF COMPLETION', pageWidth / 2, 35, { align: 'center' });

    // Name
    const grayColor = [80, 80, 80];
    doc.setTextColor(grayColor[0], grayColor[1], grayColor[2]);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('This is to certify that', pageWidth / 2, 55, { align: 'center' });

    doc.setTextColor(20, 20, 20);
    doc.setFontSize(30);
    doc.setFont('times', 'bold');
    doc.text(studentName, pageWidth / 2, 70, { align: 'center' });

    // Course
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.text('Java Multithreading Program', pageWidth / 2, 95, { align: 'center' });

    // Completion text
    doc.setTextColor(grayColor[0], grayColor[1], grayColor[2]);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('has successfully completed the course', pageWidth / 2, 110, { align: 'center' });
    doc.text('Demonstrated strong concurrency knowledge in Java.', pageWidth / 2, 120, { align: 'center' });

    // Certificate ID
    const certId = generateCertId();
    doc.setTextColor(grayColor[0], grayColor[1], grayColor[2]);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.text(`Certificate ID: ${certId}`, pageWidth / 2, 132, { align: 'center' });

    const certIdEl = document.getElementById('cert-id');
    if (certIdEl) certIdEl.textContent = certId;

    // Date
    const completionDate = new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });
    const certDateEl = document.getElementById('cert-date');
    if (certDateEl) certDateEl.textContent = completionDate;

    // Signature
    doc.setTextColor(grayColor[0], grayColor[1], grayColor[2]);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.text('CEO Signature', 70, 150, { align: 'center' });
    doc.setFont('times', 'bold');
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFontSize(12);
    doc.text('Kavana B Raj', 70, 160, { align: 'center' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(grayColor[0], grayColor[1], grayColor[2]);
    doc.text('Completion Date', pageWidth - 70, 150, { align: 'center' });
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(20, 20, 20);
    doc.setFontSize(10);
    doc.text(completionDate, pageWidth - 70, 160, { align: 'center' });

    const fileName = `${studentName.replace(/\s+/g, '_')}_JavaMultithreading_Certificate.pdf`;
    doc.save(fileName);
}

function generateCertId() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = 'KLEV-';
    for (let i = 0; i < 8; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

// ============================================
// Init on Page Load
// ============================================

document.addEventListener('DOMContentLoaded', function () {
    initializeFromStorage();
    // Hide quizzes for locked/uncompleted modules initially (keeps parity with javabasics behavior).
    for (let i = 1; i <= 5; i++) {
        const quiz = document.getElementById('quiz-module' + i);
        if (quiz && !modulesCompleted[i]) quiz.style.display = 'none';
    }
});


// ============================================
// Export functions for global use
// ============================================
window.startQuiz = startQuiz;
window.submitQuiz = submitQuiz;
window.validateCode = validateCode;
window.copyCode = copyCode;
window.generateCertificate = generateCertificate;
window.clearProgress = clearProgress;

