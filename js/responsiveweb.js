/**
 * Responsive Web Design Course - KLEV
 * JavaScript for quiz flow, unlock states, validation, clipboard, and certificate
 */

let progress = 0;

function getDefaultModules() {
    return {
        1: false,
        2: false,
        3: false,
        4: false,
        5: false,
        coding: false
    };
}

function loadProgress() {
    const saved = localStorage.getItem('klev_rwd_progress');
    return saved ? JSON.parse(saved) : getDefaultModules();
}

let modulesCompleted = loadProgress();

const quizAnswers = {
    1: { q1: 'correct', q2: 'correct', q3: 'correct' },
    2: { q1: 'correct' },
    3: { q1: 'correct' },
    4: { q1: 'correct' },
    5: { q1: 'correct' }
};

function saveProgress() {
    localStorage.setItem('klev_rwd_progress', JSON.stringify(modulesCompleted));
    localStorage.setItem('klev_rwd_progress_percent', String(progress));
}

function saveUserName(name) {
    localStorage.setItem('klev_rwd_user_name', name);
}

function loadUserName() {
    return localStorage.getItem('klev_rwd_user_name') || '';
}

document.addEventListener('DOMContentLoaded', function() {
    const moduleLinks = document.querySelectorAll('.module-link');

    moduleLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            if (this.classList.contains('locked')) {
                event.preventDefault();
                alert('Complete the previous module first.');
                return;
            }

            moduleLinks.forEach(item => item.classList.remove('active'));
            this.classList.add('active');
        });
    });

    initializeFromStorage();

    const nameInput = document.getElementById('name-input');
    const savedName = loadUserName();
    if (nameInput && savedName) {
        nameInput.value = savedName;
    }
});

function initializeFromStorage() {
    updateProgress();

    for (let i = 1; i <= 5; i++) {
        if (modulesCompleted[i]) {
            unlockModuleUI(i);
        }
    }

    if (modulesCompleted.coding) {
        document.getElementById('certificate')?.classList.remove('locked');
        document.getElementById('final-quiz')?.classList.remove('locked');
        const certButton = document.getElementById('download-cert-btn');
        if (certButton) certButton.disabled = false;
        const submitButton = document.querySelector('.submit-coding-quiz');
        if (submitButton) submitButton.disabled = true;
    }

    checkCertificateUnlock();
}

function unlockModuleUI(moduleNum) {
    const nextModule = moduleNum + 1;

    if (nextModule <= 5) {
        document.getElementById('module' + nextModule)?.classList.remove('locked');
        document.querySelector(`.module-link[data-module="${nextModule}"]`)?.classList.remove('locked');
        return;
    }

    if (nextModule === 6) {
        document.getElementById('final-quiz')?.classList.remove('locked');
        document.getElementById('coding-session')?.classList.remove('locked');
        document.querySelector('.module-link[data-module="coding"]')?.classList.remove('locked');
    }
}

function startQuiz(moduleNum) {
    const quizSection = document.getElementById('quiz-module' + moduleNum);
    if (!quizSection) return;

    quizSection.style.display = quizSection.style.display === 'none' ? 'block' : 'none';
    if (quizSection.style.display === 'block') {
        quizSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function submitQuiz(moduleNum) {
    const form = document.getElementById('quiz-form-' + moduleNum);
    const resultDiv = document.getElementById('quiz-result-' + moduleNum);
    if (!form || !resultDiv) return;

    const formData = new FormData(form);
    const totalQuestions = form.querySelectorAll('.question').length;
    let score = 0;
    let answered = 0;

    for (let i = 1; i <= totalQuestions; i++) {
        const answer = formData.get('q' + i);
        if (!answer) continue;

        answered++;
        if (answer === quizAnswers[moduleNum]?.['q' + i]) {
            score++;
        }
    }

    if (answered < totalQuestions) {
        resultDiv.className = 'quiz-result fail';
        resultDiv.innerHTML = `<p>Answer all ${totalQuestions} questions! (${answered}/${totalQuestions})</p>`;
        return;
    }

    const passingScore = totalQuestions === 1 ? 1 : Math.max(totalQuestions - 1, Math.ceil(totalQuestions * 0.8));

    if (score >= passingScore) {
        resultDiv.className = 'quiz-result success';
        resultDiv.innerHTML = `<p>${score}/${totalQuestions} - Passed! Next module unlocked.</p>`;
        modulesCompleted[moduleNum] = true;
        saveProgress();
        unlockModuleUI(moduleNum);
        updateProgress();

        const submitButton = form.querySelector('button');
        if (submitButton) submitButton.disabled = true;
    } else {
        resultDiv.className = 'quiz-result fail';
        resultDiv.innerHTML = `<p>${score}/${totalQuestions} - Need ${passingScore}/${totalQuestions}. Review and retry.</p>`;
    }
}

function updateProgress() {
    const count = Object.values(modulesCompleted).filter(Boolean).length;
    progress = Math.round((count / 6) * 100);

    const fill = document.getElementById('progress-fill');
    const label = document.getElementById('progress-percent');

    if (fill) fill.style.width = progress + '%';
    if (label) label.textContent = progress + '%';
}

function validateCode() {
    const code = document.getElementById('codeInput')?.value.trim() || '';
    const result = document.getElementById('coding-result');
    if (!result) return;

    if (!code) {
        result.className = 'quiz-result fail';
        result.innerHTML = '<p>Enter your code first.</p>';
        return;
    }

    const hasMedia = /@media\s*\(/i.test(code);
    const hasFlexGrid = /display\s*:\s*(flex|grid)/i.test(code);
    const hasResponsive = /max-width|vw|vh|rem|em|%/i.test(code);
    const hasHTML = /<html|<!doctype|<body|<div|<section/i.test(code);
    const hasCSS = /{|}|\s*:/i.test(code);

    if (hasMedia && hasFlexGrid && hasResponsive && hasHTML && hasCSS) {
        result.className = 'quiz-result success';
        result.innerHTML = '<p>Perfect responsive layout! Certificate unlocked.</p>';
        modulesCompleted.coding = true;
        saveProgress();
        document.getElementById('certificate')?.classList.remove('locked');

        const certButton = document.getElementById('download-cert-btn');
        if (certButton) certButton.disabled = false;

        updateProgress();

        const submitButton = document.querySelector('.submit-coding-quiz');
        if (submitButton) submitButton.disabled = true;
    } else {
        result.className = 'quiz-result fail';
        result.innerHTML = '<p>Missing: @media, flex/grid, responsive units, or HTML/CSS structure.</p>';
    }
}

function checkCertificateUnlock() {
    const certificateSection = document.getElementById('certificate');
    const certButton = document.getElementById('download-cert-btn');
    if (!certificateSection || !certButton) return;

    if (modulesCompleted.coding) {
        certificateSection.classList.remove('locked');
        certButton.disabled = false;
    } else {
        certButton.disabled = true;
    }
}

function copyCode(button) {
    const codeElement = button?.parentElement?.querySelector('code');
    if (!codeElement || !navigator.clipboard) return;

    navigator.clipboard.writeText(codeElement.innerText).then(() => {
        const originalLabel = button.textContent;
        button.textContent = 'Copied';
        setTimeout(() => {
            button.textContent = originalLabel;
        }, 1400);
    }).catch(() => {
        button.textContent = 'Copy failed';
        setTimeout(() => {
            button.textContent = 'Copy';
        }, 1400);
    });
}

function generateCertificate() {
    const { jsPDF } = window.jspdf;
    const nameInput = document.getElementById('name-input');
    const name = nameInput ? nameInput.value.trim() : loadUserName();

    if (!name) {
        alert('Enter your name!');
        return;
    }

    saveUserName(name);
    document.getElementById('student-name').textContent = name;

    const doc = new jsPDF('landscape', 'mm', 'a4');
    const w = 297;
    const h = 210;
    const darkBlue = [13, 55, 92];
    const deepGreen = [0, 82, 73];
    const gold = [212, 175, 55];
    const black = [20, 20, 20];

    doc.setFillColor(255, 255, 255);
    doc.rect(0, 0, w, h, 'F');

    doc.setTextColor(240, 240, 245);
    doc.setFontSize(100);
    doc.text('RWD', w / 2, h / 2, { align: 'center' });

    doc.setDrawColor(...darkBlue);
    doc.setLineWidth(2);
    doc.rect(5, 5, w - 10, h - 10);

    doc.setDrawColor(...deepGreen);
    doc.setLineWidth(1);
    doc.rect(10, 10, w - 20, h - 20);

    doc.setDrawColor(...gold);
    doc.setLineWidth(0.5);
    doc.rect(14, 14, w - 28, h - 28);

    doc.setFillColor(...darkBlue);
    doc.circle(w / 2, 30, 12, 'F');
    doc.setFillColor(...gold);
    doc.circle(w / 2, 30, 8, 'F');
    doc.setTextColor(...darkBlue);
    doc.setFontSize(12);
    doc.text('KE', w / 2, 33, { align: 'center' });

    doc.setTextColor(...black);
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.text('CERTIFICATE OF COMPLETION', w / 2, 55, { align: 'center' });

    doc.setFontSize(34);
    doc.setFont('times', 'bolditalic');
    doc.text(name.toUpperCase(), w / 2, 85, { align: 'center' });

    doc.setFontSize(14);
    doc.setFont('helvetica', 'italic');
    doc.text('This certifies that the learner has successfully completed the Responsive Web Design course.', w / 2, 115, { align: 'center', maxWidth: 250 });
    doc.text('They have demonstrated the ability to build adaptive and mobile-friendly web interfaces.', w / 2, 130, { align: 'center', maxWidth: 250 });

    doc.setTextColor(...deepGreen);
    doc.setFontSize(16);
    doc.setFont('helvetica', 'italic');
    doc.text('Kavana B Raj', 70, 175, { align: 'center' });

    const date = new Date().toLocaleDateString();
    doc.setTextColor(...black);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text(date, w - 70, 175, { align: 'center' });

    const filename = name.replace(/\s+/g, '_') + '_ResponsiveWebDesign_Certificate.pdf';
    doc.save(filename);
}

window.startQuiz = startQuiz;
window.submitQuiz = submitQuiz;
window.validateCode = validateCode;
window.generateCertificate = generateCertificate;
window.unlockModuleUI = unlockModuleUI;
window.copyCode = copyCode;
