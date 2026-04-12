/**
 * JavaScript Programming Course - KLEV
 * JavaScript for quiz functionality, progress tracking, and certificate generation
 * With Local Storage support (klev_js_ prefix)
 */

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

// Quiz answers for each module (correct value="correct")
const quizAnswers = {
    1: {q1: 'correct', q2: 'correct', q3: 'correct', q4: 'correct'},
    2: {q1: 'correct', q2: 'correct', q3: 'correct', q4: 'correct'},
    3: {q1: 'correct', q2: 'correct', q3: 'correct', q4: 'correct'},
    4: {q1: 'correct', q2: 'correct', q3: 'correct', q4: 'correct'},
    5: {q1: 'correct', q2: 'correct', q3: 'correct', q4: 'correct'}
};

// Save progress to local storage
function saveProgress() {
    localStorage.setItem('klev_js_progress', JSON.stringify(modulesCompleted));
    localStorage.setItem('klev_js_progress_percent', progress.toString());
}

// Load progress from local storage
function loadProgress() {
    const saved = localStorage.getItem('klev_js_progress');
    if (saved) {
        try {
            return JSON.parse(saved);
        } catch (e) {
            return getDefaultModules();
        }
    }
    return getDefaultModules();
}

// Clear progress
function clearProgress() {
    localStorage.removeItem('klev_js_progress');
    localStorage.removeItem('klev_js_progress_percent');
    localStorage.removeItem('klev_js_user_name');
    modulesCompleted = getDefaultModules();
    progress = 0;
}

// Save/Load user name
function saveUserName(name) {
    localStorage.setItem('klev_js_user_name', name);
}
function loadUserName() {
    return localStorage.getItem('klev_js_user_name') || '';
}

// Smooth scroll to module
function scrollToModule(moduleId) {
    const element = document.getElementById(moduleId);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
}

// Initialize on DOM load - cssstyling.js exact logic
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
    
    initializeFromStorage();
});

// Initialize UI from storage
function initializeFromStorage() {
    updateProgress();
    for (let i = 1; i <= 5; i++) {
        if (modulesCompleted[i]) unlockModuleUI(i);
    }
    if (modulesCompleted.final) {
        const finalSection = document.getElementById('final-quiz');
        if (finalSection) finalSection.classList.remove('locked');
        const finalLink = document.querySelector('.module-link[data-module="final"]');
        if (finalLink) finalLink.classList.remove('locked');
    }
    checkCertificateUnlock();
}

// Unlock module UI
function unlockModuleUI(moduleNum) {
    const nextModule = moduleNum + 1;
    if (nextModule <= 5) {
        const nextSection = document.getElementById('module' + nextModule);
        if (nextSection) nextSection.classList.remove('locked');
        const nextLink = document.querySelector(`.module-link[data-module="${nextModule}"]`);
        if (nextLink) nextLink.classList.remove('locked');
    } else if (nextModule === 6) {
        const finalSection = document.getElementById('final-quiz');
        if (finalSection) finalSection.classList.remove('locked');
        const finalLink = document.querySelector('.module-link[data-module="final"]');
        if (finalLink) finalLink.classList.remove('locked');
    }
}

// Update progress bar
function updateProgress() {
    let completedCount = 0;
    for (let key in modulesCompleted) {
        if (modulesCompleted[key]) completedCount++;
    }
    progress = Math.round((completedCount / 6) * 100);
    
    const progressFill = document.getElementById('progress-fill');
    const progressPercent = document.getElementById('progress-percent');
    if (progressFill) progressFill.style.width = progress + '%';
    if (progressPercent) progressPercent.textContent = progress + '%';
    localStorage.setItem('klev_js_progress_percent', progress.toString());
}

// Start quiz
window.startQuiz = function(moduleNum) {
    const quizSection = document.getElementById('quiz-module' + moduleNum);
    if (quizSection) {
        quizSection.style.display = quizSection.style.display === 'none' ? 'block' : 'none';
        if (quizSection.style.display === 'block') quizSection.scrollIntoView({ behavior: 'smooth' });
    }
};

// Submit quiz
window.submitQuiz = function(moduleNum) {
    const form = document.getElementById('quiz-form-' + moduleNum);
    const resultDiv = document.getElementById('quiz-result-' + moduleNum);
    
    if (!form || !resultDiv) return;
    
    const formData = new FormData(form);
    let score = 0;
    let totalQuestions = Object.keys(quizAnswers[moduleNum]).length;
    let answeredQuestions = 0;
    
    for (let i = 1; i <= totalQuestions; i++) {
        const answer = formData.get('q' + i);
        if (answer) {
            answeredQuestions++;
            if (answer === quizAnswers[moduleNum]['q' + i]) score++;
        }
    }
    
    if (answeredQuestions < totalQuestions) {
        resultDiv.className = 'quiz-result fail';
        resultDiv.innerHTML = `<p>Please answer all questions! (${answeredQuestions}/${totalQuestions})</p>`;
        return;
    }
    
    if (score >= 4) {
        resultDiv.className = 'quiz-result success';
        resultDiv.innerHTML = `<p>🎉 ${score}/${totalQuestions}! Module passed!</p><p>Next module unlocked.</p>`;
        modulesCompleted[moduleNum] = true;
        saveProgress();
        unlockNextModule(moduleNum);
        updateProgress();
        const submitBtn = form.querySelector('button[type="button"]');
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Completed ✓';
        }
        // Force refresh UI
        setTimeout(() => location.reload(), 1000);
    } else {
        resultDiv.className = 'quiz-result fail';
        resultDiv.innerHTML = `<p>❌ ${score}/${totalQuestions}. Need 4+.</p><p>Review and try again.</p>`;
    }
};

// Unlock next module
function unlockNextModule(currentModule) {
    unlockModuleUI(currentModule);
}

// Check certificate unlock
function checkCertificateUnlock() {
    let allCompleted = true;
    for (let key in modulesCompleted) {
        if (!modulesCompleted[key]) allCompleted = false;
    }
    if (allCompleted) {
        const certSection = document.getElementById('certificate');
        if (certSection) certSection.classList.remove('locked');
    }
}

// Validate coding challenge
window.validateCode = function() {
    const codeInput = document.getElementById('codeInput');
    const resultDiv = document.getElementById('coding-result');
    const status = document.getElementById('editorStatus');
    
    if (!codeInput || !resultDiv || !status) return;
    
    const code = codeInput.value.trim();
    status.textContent = 'Checking...';
    status.className = 'editor-status status-checking';
    
    if (!code) {
        resultDiv.className = 'quiz-result fail';
        resultDiv.innerHTML = '<p>Enter your code!</p>';
        status.textContent = 'Invalid';
        status.className = 'editor-status status-invalid';
        return;
    }
    
    // Required JS patterns
    const patterns = [
        /\b(var|let|const)\b/, // variables
        /\bfunction\b|=>/, // function/arrow
        /console\.log/, // console.log
        /(if\s*\(|for\s*\(|while\s*\(|do\b)/, // control
        /(getElementById|querySelector)/ // DOM
    ];
    
    const passed = patterns.every(p => p.test(code));
    
    setTimeout(() => {
        if (passed) {
            status.textContent = 'Valid!';
            status.className = 'editor-status status-valid';
            resultDiv.className = 'quiz-result success';
            resultDiv.innerHTML = '<p>✅ Code validated! Certificate unlocked.</p>';
            modulesCompleted.final = true;
            saveProgress();
            unlockModuleUI(5);
            updateProgress();
            checkCertificateUnlock();
            
            const validateBtn = document.getElementById('validateCode');
            if (validateBtn) {
                validateBtn.disabled = true;
                validateBtn.textContent = 'Validated ✓';
            }
        } else {
            status.textContent = 'Invalid';
            status.className = 'editor-status status-invalid';
            resultDiv.className = 'quiz-result fail';
            resultDiv.innerHTML = '<p>❌ Missing: vars/fn/console/ctrl/DOM. Check requirements.</p>';
        }
    }, 1000);
};

// Copy code
window.copyCode = function(btn) {
    const code = btn.parentElement.querySelector('code').textContent;
    navigator.clipboard.writeText(code).then(() => {
        const original = btn.textContent;
        btn.textContent = 'Copied!';
        btn.style.background = '#10b981';
        setTimeout(() => {
            btn.textContent = original;
            btn.style.background = '';
        }, 2000);
    }).catch(() => {
        btn.textContent = 'Error';
        setTimeout(() => btn.textContent = 'Copy', 2000);
    });
};

// Certificate generation
window.generateCertificate = function() {
    const nameInput = document.getElementById('certNameInput');
    const name = nameInput ? nameInput.value.trim() : '';
    if (!name) {
        alert('Enter your name!');
        return;
    }
    
    saveUserName(name);
    document.getElementById('certStudentName').textContent = name;
    const certId = 'JSP-' + Date.now().toString().slice(-4);
    document.getElementById('certId').textContent = certId;
    document.getElementById('completionDate').textContent = new Date().toLocaleDateString();
    
    document.getElementById('downloadPDF').style.display = 'inline-block';
};

// Download PDF
document.addEventListener('DOMContentLoaded', function() {
    const downloadBtn = document.getElementById('downloadPDF');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function() {
            const cert = document.querySelector('.certificate-preview');
            const { jsPDF } = window.jspdf;
            const doc = new jsPDF();
            
            html2canvas(cert, { scale: 2 }).then(canvas => {
                const imgData = canvas.toDataURL('image/png');
                const username = document.getElementById('certNameInput').value.replace(/[^a-zA-Z0-9]/g, '_');
                doc.addImage(imgData, 'PNG', 10, 10, 190, 277);
                doc.save(`${username}_JavaScriptProgramming_Certificate.pdf`);
            });
        });
    }
    
    const resetBtn = document.getElementById('resetCode');
    if (resetBtn) {
        resetBtn.addEventListener('click', function() {
            document.getElementById('codeInput').value = '';
            document.getElementById('coding-result').innerHTML = '';
            document.getElementById('editorStatus').textContent = 'Ready to code';
            document.getElementById('editorStatus').className = 'editor-status status-checking';
        });
    }
    
    const generateBtn = document.getElementById('generateCert');
    if (generateBtn) {
        generateBtn.addEventListener('click', generateCertificate);
    }
});

window.clearProgress = clearProgress;
window.scrollToModule = scrollToModule;

// Initialize
document.addEventListener('DOMContentLoaded', initCourse);

function initCourse() {
    loadProgress();
    showModule(currentModule);
    updateProgress();
    if (certGenerated && modules === 5 && quizScores[5] >= passScore) {
        showCertificate();
    }
}

function loadProgress() {
    currentModule = parseInt(localStorage.getItem('klev_js_currentModule')) || 1;
    quizScores = JSON.parse(localStorage.getItem('klev_js_quizScores')) || {};
}

function saveProgress() {
    localStorage.setItem('klev_js_currentModule', currentModule);
    localStorage.setItem('klev_js_quizScores', JSON.stringify(quizScores));
}

function showModule(moduleNum) {
    const content = document.getElementById('moduleContent');
    const data = moduleData[moduleNum];
    
    let html = `
        <div class="module-card ${moduleNum > 1 && !isUnlocked(moduleNum) ? 'locked' : ''}" data-module="${moduleNum}">
            <div class="module-header">
                <span class="module-icon">${data.icon}</span>
                <h2>${data.title}</h2>
            </div>
            ${data.content}
            <div class="learning-outcome">
                <strong>Learning Outcome:</strong> ${data.learningOutcome}
            </div>
            <div class="quiz-container">
                <h3>Quiz <span id="quizScore${moduleNum}">(${quizScores[moduleNum] || 0}/5)</span></h3>
                ${data.mcqs.map((mcq, i) => `
                    <div class="question">
                        <p>${i+1}. ${mcq.q}</p>
                        ${mcq.a.map((opt, j) => `
                            <label>
                                <input type="radio" name="q${moduleNum}_${i}" value="${j}" ${quizScores[moduleNum] !== undefined && quizScores[moduleNum] > i && j === mcq.correct ? 'checked' : ''}>
                                ${opt}
                            </label>
                        `).join('')}
                    </div>
                `).join('')}
                <button onclick="submitQuiz(${moduleNum})" class="btn">Submit Quiz</button>
            </div>
        </div>
    `;
    content.innerHTML = html;
}

function isUnlocked(moduleNum) {
    if (moduleNum === 1) return true;
    return quizScores[moduleNum-1] >= passScore;
}

function submitQuiz(moduleNum) {
    const data = moduleData[moduleNum];
    let score = 0;
    
    data.mcqs.forEach((mcq, i) => {
        const selected = document.querySelector(`input[name="q${moduleNum}_${i}"]:checked`);
        if (selected && parseInt(selected.value) === mcq.correct) score++;
    });
    
    quizScores[moduleNum] = score;
    saveProgress();
    document.getElementById(`quizScore${moduleNum}`).textContent = `(${score}/5)`;
    
    if (score >= passScore) {
        alert(`Great! ${score}/5. Module ${moduleNum} passed!`);
        if (moduleNum < modules) {
            currentModule = moduleNum + 1;
            showModule(currentModule);
        } else {
            showCodingSession();
        }
    } else {
        alert(`Try again! ${score}/5. Need ${passScore}/5.`);
    }
    updateProgress();
    updateModuleNav();
}

function updateProgress() {
    const progress = (currentModule - 1) / modules * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    document.getElementById('progressText').textContent = `Module ${currentModule} of ${modules}`;
}

function updateModuleNav() {
    document.querySelectorAll('.module-card').forEach(card => {
        const mod = parseInt(card.dataset.module);
        if (isUnlocked(mod)) {
            card.classList.remove('locked');
        }
    });
}

function showCodingSession() {
    document.getElementById('moduleContent').style.display = 'none';
    document.getElementById('codingSession').style.display = 'block';
}

document.getElementById('validateCode')?.addEventListener('click', validateCode);
document.getElementById('resetCode')?.addEventListener('click', () => {
    document.getElementById('codeInput').value = '';
    document.getElementById('validationMessage').innerHTML = '';
});

function validateCode() {
    const code = document.getElementById('codeInput').value;
    const status = document.getElementById('editorStatus');
    const message = document.getElementById('validationMessage');
    
    status.textContent = 'Checking...';
    status.className = 'editor-status status-checking';
    
    // Required patterns
    const patterns = [
        /\b(var|let|const)\b/, // variables
        /(function\s+\w+|const\s+\w+\s*=\s*\(|\(\s*=>\s*)/, // function/arrow
        /console\.log/, // console.log
        /(if\s*\(|for\s*\(|while\s*\(|do\s*{)/, // if/loop
        /(getElementById|querySelector)/ // DOM selector
    ];
    
    const passed = patterns.every(pattern => pattern.test(code));
    
    setTimeout(() => {
        if (passed) {
            status.textContent = 'Valid!';
            status.className = 'editor-status status-valid';
            message.innerHTML = '<p style="color:green;"><i class="fas fa-check"></i> Code validated! Unlocking certificate...</p>';
            setTimeout(showCertificate, 1500);
        } else {
            status.textContent = 'Invalid';
            status.className = 'editor-status status-invalid';
            message.innerHTML = '<p style="color:red;">Missing: variables, function, console.log, control structure, or DOM selector.</p>';
        }
    }, 1000);
}

function showCertificate() {
    document.getElementById('codingSession').style.display = 'none';
    document.getElementById('certificateSection').style.display = 'block';
    localStorage.setItem('klev_js_certGenerated', 'true');
    certGenerated = true;
    
    if (accountName) {
        document.getElementById('certNameInput').value = accountName;
    }
}

document.getElementById('generateCert')?.addEventListener('click', generateCertificate);

function generateCertificate() {
    const name = document.getElementById('certNameInput').value.trim();
    if (!name) return alert('Enter your name!');
    
    accountName = name;
    localStorage.setItem('klev_js_username', name);
    
    document.getElementById('certStudentName').textContent = name;
    const certId = 'JSB-' + Date.now().toString().slice(-4);
    document.getElementById('certId').textContent = certId;
    document.getElementById('completionDate').textContent = new Date().toLocaleDateString();
    
    document.getElementById('downloadPDF').style.display = 'inline-block';
    localStorage.setItem('klev_js_certGenerated', 'true');
}

document.getElementById('downloadPDF')?.addEventListener('click', downloadPDF);

function downloadPDF() {
    const cert = document.querySelector('.certificate-preview');
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    html2canvas(cert, { scale: 2 }).then(canvas => {
        const imgData = canvas.toDataURL('image/png');
        doc.addImage(imgData, 'PNG', 10, 10, 190, 277);
        const username = accountName.replace(/[^a-zA-Z0-9]/g, '_');
        doc.save(`${username}_JavaScriptBasics_Certificate.pdf`);
    });
}

// Module nav clicks
document.addEventListener('click', (e) => {
    if (e.target.closest('.module-card')) {
        const mod = parseInt(e.target.closest('.module-card').dataset.module);
        if (isUnlocked(mod)) {
            currentModule = mod;
            showModule(mod);
            updateProgress();
        }
    }
});

