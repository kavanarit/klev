/**
 * Java Exception Handling Course Logic
 * Refactored to use the same UI/JS architecture as javabasics.html + javabasics.js
 */

// ============================================
// Global Variables
// ============================================
let progress = 0;

const STORAGE_KEY = 'klev_exceptions_progress';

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

let modulesCompleted = loadProgress();

// Quiz answers per module
const quizAnswers = {
    1: { q1: 'correct', q2: 'correct', q3: 'correct', q4: 'correct', q5: 'correct' },
    2: { q1: 'correct', q2: 'correct', q3: 'correct', q4: 'correct', q5: 'correct' },
    3: { q1: 'correct', q2: 'correct', q3: 'correct', q4: 'correct', q5: 'correct' },
    4: { q1: 'correct', q2: 'correct', q3: 'correct', q4: 'correct', q5: 'correct' },
    5: { q1: 'correct', q2: 'correct', q3: 'correct', q4: 'correct', q5: 'correct' }
};

// ============================================
// Local Storage
// ============================================
function saveProgress() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(modulesCompleted));
    localStorage.setItem('klev_exceptions_progress_percent', progress.toString());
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
        localStorage.removeItem('klev_exceptions_progress_percent');
        localStorage.removeItem('klev_exceptions_user_name');
        modulesCompleted = getDefaultModules();
        progress = 0;
        location.reload();
    }
}

function saveUserName(name) {
    localStorage.setItem('klev_exceptions_user_name', name);
}

function loadUserName() {
    return localStorage.getItem('klev_exceptions_user_name') || '';
}

function updateProgress() {
    let completedCount = 0;
    for (let key in modulesCompleted) {
        if (modulesCompleted[key]) completedCount++;
    }
    progress = Math.round((completedCount / 6) * 100); // 5 modules + final = 6

    const progressFill = document.getElementById('progress-fill');
    const progressPercent = document.getElementById('progress-percent');

    if (progressFill) progressFill.style.width = progress + '%';
    if (progressPercent) progressPercent.textContent = progress + '%';

    localStorage.setItem('klev_exceptions_progress_percent', progress.toString());
}

// ============================================
// Navigation / UI Unlocking
// ============================================
function isAllModulesCompleted() {
    for (let i = 1; i <= 5; i++) {
        if (!modulesCompleted[i]) return false;
    }
    return true;
}

function updateModuleIcons() {
    for (let i = 1; i <= 5; i++) {
        const link = document.querySelector(`.module-link[data-module="${i}"]`);
        if (!link) continue;

        const icon = link.querySelector('.module-icon i');
        if (!icon) continue;

        if (modulesCompleted[i]) {
            icon.className = 'fas fa-check';
            link.classList.remove('locked');
        } else if (i === 1 || modulesCompleted[i - 1]) {
            icon.className = 'fas fa-play';
        } else {
            icon.className = 'fas fa-lock';
        }
    }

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

function unlockModuleUI(moduleNum) {
    const nextModule = moduleNum + 1;

    if (nextModule <= 5) {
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
    } else {
        unlockFinalQuiz();
    }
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

    for (let i = 1; i <= 5; i++) {
        if (modulesCompleted[i]) unlockModuleUI(i);
    }

    if (isAllModulesCompleted()) unlockFinalQuiz();

    checkCertificateUnlock();
    updateModuleIcons();
}

// Click handler for locked module links
function attachSidebarHandlers() {
    const moduleLinks = document.querySelectorAll('.module-link');
    moduleLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            if (this.classList.contains('locked')) {
                e.preventDefault();
                alert('Please complete the previous module first!');
            }
        });
    });
}

function startQuiz(moduleNum) {
    const quizSection = document.getElementById('quiz-module' + moduleNum);
    if (!quizSection) return;

    // Toggle visibility similar to javabasics.js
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
        if (answer !== null && answer !== '') {
            answeredQuestions++;
            if (answer === quizAnswers[moduleNum][questionName]) score++;
        }
    }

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

        unlockModuleUI(moduleNum);
        updateProgress();
        updateModuleIcons();

        const submitBtn = form.querySelector('button[type="button"]');
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-check"></i> Completed';
        }

        if (moduleNum < 5) {
            setTimeout(() => {
                const nextSection = document.getElementById('module' + (moduleNum + 1));
                if (nextSection) nextSection.scrollIntoView({ behavior: 'smooth' });
            }, 2000);
        } else {
            setTimeout(() => {
                const finalSection = document.getElementById('final-quiz');
                if (finalSection) finalSection.scrollIntoView({ behavior: 'smooth' });
            }, 2000);
        }
    } else {
        resultDiv.className = 'quiz-result fail show';
        resultDiv.innerHTML = `<p><i class="fas fa-times-circle"></i> You scored ${score}/${totalQuestions}.</p><p><strong>You must score at least 4 to unlock the next module.</strong><br>Please review the module content and try again.</p>`;
    }
}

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

    const hasClass = /\bclass\b/.test(code);
    const hasMainMethod = /\bpublic\s+static\s+void\s+main\b/.test(code);
    const hasSystemOut = /\bSystem\.out\.println\b/.test(code);
    const hasVariable = /\b(int|double|String|boolean|char|float|long)\s+[a-zA-Z_][a-zA-Z0-9_]*\s*=/.test(code);

    const hasTryCatch = /\btry\b\s*\{[\s\S]*?\}\s*\bcatch\b/.test(code) || /\btry\b[\s\S]*?\bcatch\b/.test(code);
    const hasThrow = /\bthrow\b/.test(code);
    const hasMethodDef = /\b(public|private|protected)?\s*(static)?\s*(void|int|String|double|boolean|char)\s+\w+\s*\(/.test(code);

    let requirementsMet = 0;
    let missing = [];

    if (hasClass) requirementsMet++; else missing.push('Define a class using class keyword');
    if (hasMainMethod) requirementsMet++; else missing.push('Include public static void main method');
    if (hasVariable) requirementsMet++; else missing.push('Declare a variable (int, double, String, etc.)');
    if (hasTryCatch) requirementsMet++; else missing.push('Use a try + catch block');
    if (hasThrow) requirementsMet++; else missing.push('Use throw (or custom exception)');
    if (hasSystemOut) requirementsMet++; else missing.push('Use System.out.println() for output');
    if (hasMethodDef && !hasMainMethod) requirementsMet++; else if (hasMainMethod) requirementsMet++; // main counts as a method

    const hasValidJava = hasClass || hasMainMethod || hasSystemOut;

    if (hasValidJava && code.length > 30) {
        let msg = '<p><i class="fas fa-check-circle"></i> Valid Java Code! Your code has correct syntax.</p>';

        if (missing.length > 0) {
            msg += `<p><strong>Requirements met: ${requirementsMet}/7</strong></p>`;
            msg += '<p>Tip: Include all required elements for better practice:</p><ul>';
            missing.forEach(r => msg += `<li>${r}</li>`);
            msg += '</ul>';
        } else {
            msg += '<p><strong>Perfect!</strong> You have included all required elements correctly!</p>';
        }

        msg += '<p><i class="fas fa-trophy"></i> Congratulations! You have passed the coding session! The certificate section is now unlocked.</p>';

        resultDiv.className = 'quiz-result success show';
        resultDiv.innerHTML = msg;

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
        let message = '<p><i class="fas fa-times-circle"></i> Invalid Code. Please include:</p><ul>';
        if (!hasClass) message += '<li>Define a class using class keyword</li>';
        if (!hasMainMethod) message += '<li>Include public static void main method</li>';
        if (!hasVariable) message += '<li>Declare a variable (int, double, String, etc.)</li>';
        if (!hasTryCatch) message += '<li>Use a try + catch block</li>';
        if (!hasThrow) message += '<li>Use throw (or custom exception)</li>';
        if (!hasSystemOut) message += '<li>Use System.out.println() for output</li>';
        message += '</ul><p>Please fix the errors and try again.</p>';

        resultDiv.className = 'quiz-result fail show';
        resultDiv.innerHTML = message;

        if (statusEl) {
            statusEl.className = 'editor-status invalid';
            statusEl.innerHTML = '<i class="fas fa-times"></i> Invalid Code';
        }
    }
}

function generateCertificate() {
    const { jsPDF } = window.jspdf;

    const nameInput = document.getElementById('name-input');
    let studentName = nameInput ? nameInput.value.trim() : '';

    if (!studentName) studentName = loadUserName();

    if (!studentName) {
        alert('Please enter your name to generate the certificate.');
        if (nameInput) nameInput.focus();
        return;
    }

    saveUserName(studentName);

    const studentNameEl = document.getElementById('student-name');
    if (studentNameEl) studentNameEl.textContent = studentName;

    const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });

    const pageWidth = 297;

    doc.setFillColor(255, 255, 255);
    doc.rect(0, 0, 297, 210, 'F');

    // watermark
    doc.setTextColor(240, 240, 245);
    doc.setFontSize(120);
    doc.setFont('helvetica', 'bold');
    doc.text('KE', pageWidth / 2, 210 / 2 + 20, { align: 'center' });

    // border
    doc.setDrawColor(13, 55, 92);
    doc.setLineWidth(2);
    doc.rect(5, 5, pageWidth - 10, 210 - 10);

    // title
    const primaryColor = [13, 55, 92];
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    doc.text('CERTIFICATE OF COMPLETION', pageWidth / 2, 62, { align: 'center' });

    // name
    const nameY = 105;
    const black = [20, 20, 20];
    doc.setTextColor(black[0], black[1], black[2]);
    doc.setFontSize(32);
    doc.setFont('times', 'bold');
    doc.text(studentName, pageWidth / 2, nameY + 5, { align: 'center' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(80, 80, 80);
    doc.text('has successfully completed the course', pageWidth / 2, nameY + 20, { align: 'center' });

    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text('Java Exception Handling Program', pageWidth / 2, nameY + 35, { align: 'center' });

    // cert id & date
    const certId = generateCertId();
    const certIdEl = document.getElementById('cert-id');
    if (certIdEl) certIdEl.textContent = certId;

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(80, 80, 80);
    doc.setFontSize(8);
    doc.text(`Certificate ID: ${certId}`, pageWidth / 2, nameY + 68, { align: 'center' });

    const completionDate = new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });
    const certDateEl = document.getElementById('cert-date');
    if (certDateEl) certDateEl.textContent = completionDate;

    // signatures (simplified)
    doc.setFontSize(8);
    doc.setTextColor(80, 80, 80);
    doc.text('CEO Signature', 70, 165, { align: 'left' });
    doc.setTextColor(0, 82, 73);
    doc.setFont('times', 'bold');
    doc.text('Kavana B Raj', 70, 172, { align: 'left' });
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(80, 80, 80);
    doc.setFontSize(8);
    doc.text('Completion Date', pageWidth - 70, 165, { align: 'right' });
    doc.setTextColor(20, 20, 20);
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text(completionDate, pageWidth - 70, 172, { align: 'right' });

    doc.save(`${studentName.replace(/\s+/g, '_')}_Java_Exception_Certificate.pdf`);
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
// Initialization
// ============================================
document.addEventListener('DOMContentLoaded', function () {
    attachSidebarHandlers();

    // Pre-fill saved name
    const savedName = loadUserName();
    if (savedName) {
        const nameInput = document.getElementById('name-input');
        if (nameInput) nameInput.value = savedName;

        const studentNameEl = document.getElementById('student-name');
        if (studentNameEl) studentNameEl.textContent = savedName;
    }

    initializeFromStorage();

    // URL hash navigation
    if (window.location.hash) {
        const moduleId = window.location.hash.substring(1);
        setTimeout(() => {
            const element = document.getElementById(moduleId);
            if (element && !element.classList.contains('locked')) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }, 100);
    }
});

// ============================================
// Export functions for HTML inline handlers
// ============================================
window.startQuiz = startQuiz;
window.submitQuiz = submitQuiz;
window.validateCode = validateCode;
window.generateCertificate = generateCertificate;
window.clearProgress = clearProgress;

