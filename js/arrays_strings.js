(() => {
    // Arrays & Strings - KLEV
    // Mirrors the structure/behavior style of js/javabasics.js:
    // - per-module quizzes (startQuiz/submitQuiz)
    // - progress tracking in localStorage
    // - final coding session validation
    // - certificate unlocking + PDF generation

    const STORAGE_KEY = 'klev_arrays_strings_progress';
    const USER_KEY = 'klev_user_name';

    const modules = {
        1: {
            completedKey: 1,
            title: 'Module 1: Array Fundamentals & Traversal',
            quiz: {
                total: 5,
                answers: {
                    q1: 'correct',
                    q2: 'correct',
                    q3: 'correct',
                    q4: 'correct',
                    q5: 'correct'
                },
                // Questions are in HTML; we just evaluate values by 'correct'/'wrong'.
                // This JS expects radio values to be 'correct' or 'wrong'.
            }
        },
        2: {
            completedKey: 2,
            title: 'Module 2: String Basics & Built-in Methods',
            quiz: {
                total: 5,
                answers: {
                    q1: 'correct',
                    q2: 'correct',
                    q3: 'correct',
                    q4: 'correct',
                    q5: 'correct'
                }
            }
        },
        3: {
            completedKey: 3,
            title: 'Module 3: Two-Pointer & Sliding Window Techniques',
            quiz: {
                total: 5,
                answers: {
                    q1: 'correct',
                    q2: 'correct',
                    q3: 'correct',
                    q4: 'correct',
                    q5: 'correct'
                }
            }
        },
        4: {
            completedKey: 4,
            title: 'Module 4: Searching, Sorting & Pattern Matching',
            quiz: {
                total: 5,
                answers: {
                    q1: 'correct',
                    q2: 'correct',
                    q3: 'correct',
                    q4: 'correct',
                    q5: 'correct'
                }
            }
        },
        5: {
            completedKey: 5,
            title: 'Module 5: Intermediate Problem Solving',
            quiz: {
                total: 5,
                answers: {
                    q1: 'correct',
                    q2: 'correct',
                    q3: 'correct',
                    q4: 'correct',
                    q5: 'correct'
                }
            }
        },
        final: {
            completedKey: 'final',
            title: 'Final Coding Session'
        }
    };

    let progress = loadProgress();

    function defaultProgress() {
        return {
            1: false,
            2: false,
            3: false,
            4: false,
            5: false,
            final: false
        };
    }

    function loadProgress() {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return defaultProgress();
        try {
            const parsed = JSON.parse(raw);
            return { ...defaultProgress(), ...parsed };
        } catch {
            return defaultProgress();
        }
    }

    function saveProgress() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    }

    function loadUserName() {
        return localStorage.getItem(USER_KEY) || '';
    }

    function saveUserName(name) {
        localStorage.setItem(USER_KEY, name);
    }

    // ============================================
    // Progress UI
    // ============================================

    function updateProgressBar() {
        const total = 6; // 5 modules + final
        const done = (progress[1] ? 1 : 0) + (progress[2] ? 1 : 0) + (progress[3] ? 1 : 0) + (progress[4] ? 1 : 0) + (progress[5] ? 1 : 0) + (progress.final ? 1 : 0);
        const pct = Math.round((done / total) * 100);

        const fill = document.getElementById('progress-fill');
        const perc = document.getElementById('progress-percent');
        const overallFill = document.getElementById('overallProgress');

        if (fill) fill.style.width = pct + '%';
        if (perc) perc.textContent = pct + '%';
        if (overallFill) overallFill.style.width = pct + '%';
    }

    function unlockModuleUI(moduleNum) {
        const next = moduleNum + 1;
        const nextSection = document.getElementById('module' + next);
        const nextLink = document.querySelector(`.module-link[data-module="${next}"]`);

        if (nextSection && nextSection.classList.contains('locked')) {
            nextSection.classList.remove('locked');
            nextSection.style.animation = 'fadeInUp 0.5s ease-out';
        }
        if (nextLink && nextLink.classList.contains('locked')) {
            nextLink.classList.remove('locked');
            const icon = nextLink.querySelector('.module-icon i');
            if (icon) icon.className = 'fas fa-play';
        }
    }

    function unlockFinalUI() {
        const finalSection = document.getElementById('final-quiz');
        const finalLink = document.querySelector('.module-link[data-module="final"]');
        if (finalSection && finalSection.classList.contains('locked')) {
            finalSection.classList.remove('locked');
            finalSection.style.animation = 'fadeInUp 0.5s ease-out';
        }
        if (finalLink && finalLink.classList.contains('locked')) {
            finalLink.classList.remove('locked');
            const icon = finalLink.querySelector('.module-icon i');
            if (icon) icon.className = 'fas fa-code';
        }
    }

    function unlockCertificateUI() {
        const certSection = document.getElementById('certificate');
        const downloadBtn = document.getElementById('download-cert-btn');
        if (certSection && certSection.classList.contains('locked')) {
            certSection.classList.remove('locked');
            certSection.style.animation = 'fadeInUp 0.5s ease-out';
        }
        if (downloadBtn) {
            downloadBtn.disabled = false;
            downloadBtn.classList.add('btn-active');
        }
    }

    function initFromStorage() {
        // update progress bar
        updateProgressBar();

        // unlock modules
        for (let i = 1; i <= 5; i++) {
            if (progress[i]) {
                const sec = document.getElementById('module' + i);
                if (sec && sec.classList.contains('locked')) sec.classList.remove('locked');

                const link = document.querySelector(`.module-link[data-module="${i}"]`);
                if (link && link.classList.contains('locked')) link.classList.remove('locked');
            }
        }

        if (progress.final) {
            unlockFinalUI();
            unlockCertificateUI();
        } else {
            // if all modules completed unlock final
            const allDone = progress[1] && progress[2] && progress[3] && progress[4] && progress[5];
            if (allDone) unlockFinalUI();
        }

        // preload certificate name
        const savedName = loadUserName();
        const nameInput = document.getElementById('name-input');
        if (nameInput && savedName) nameInput.value = savedName;
        const studentNameEl = document.getElementById('student-name');
        if (studentNameEl && savedName) studentNameEl.textContent = savedName;

        updateModuleIcons();
    }

    function updateModuleIcons() {
        for (let i = 1; i <= 5; i++) {
            const link = document.querySelector(`.module-link[data-module="${i}"]`);
            if (!link) continue;
            const icon = link.querySelector('.module-icon i');
            if (!icon) continue;

            if (progress[i]) {
                icon.className = 'fas fa-check';
            } else if (i === 1 || progress[i - 1]) {
                icon.className = 'fas fa-play';
            } else {
                icon.className = 'fas fa-lock';
            }
        }

        const finalLink = document.querySelector('.module-link[data-module="final"]');
        if (finalLink) {
            const icon = finalLink.querySelector('.module-icon i');
            if (icon) {
                icon.className = progress.final ? 'fas fa-check' : 'fas fa-code';
            }
        }
    }

    // ============================================
    // Quiz functions expected by HTML onclick handlers
    // ============================================

    function startQuiz(moduleNum) {
        const quizSection = document.getElementById('quiz-module' + moduleNum);
        if (!quizSection) return;
        const willShow = quizSection.style.display === 'none' || quizSection.style.display === '';
        quizSection.style.display = willShow ? 'block' : 'none';
        if (willShow) quizSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    function submitQuiz(moduleNum) {
        const form = document.getElementById('quiz-form-' + moduleNum);
        const resultDiv = document.getElementById('quiz-result-' + moduleNum);
        if (!form || !resultDiv) return;

        const totalQuestions = 5;
        let score = 0;
        let answered = 0;

        for (let i = 1; i <= totalQuestions; i++) {
            const key = 'q' + i;
            const val = new FormData(form).get(key);
            if (val === null || val === undefined) continue;
            answered++;

            // HTML should set value="correct" for the right option
            if (val === 'correct') score++;
        }

        if (answered < totalQuestions) {
            resultDiv.className = 'quiz-result fail show';
            resultDiv.innerHTML = `<p><i class="fas fa-exclamation-circle"></i> Please answer all questions! (${answered}/${totalQuestions} answered)</p>`;
            return;
        }

        if (score >= 4) {
            resultDiv.className = 'quiz-result success show';
            resultDiv.innerHTML = `<p><i class="fas fa-trophy"></i> Passed! You scored ${score}/${totalQuestions}.</p><p>The next module is unlocked.</p>`;

            progress[moduleNum] = true;
            saveProgress();
            updateProgressBar();

            // unlock next
            unlockModuleUI(moduleNum);
            updateModuleIcons();

            // scroll
            if (moduleNum < 5) {
                const next = document.getElementById('module' + (moduleNum + 1));
                if (next) setTimeout(() => next.scrollIntoView({ behavior: 'smooth' }), 400);
            } else {
                const final = document.getElementById('final-quiz');
                if (final) setTimeout(() => final.scrollIntoView({ behavior: 'smooth' }), 600);
            }
        } else {
            resultDiv.className = 'quiz-result fail show';
            resultDiv.innerHTML = `<p><i class="fas fa-times-circle"></i> You scored ${score}/${totalQuestions}.</p><p><strong>Need at least 4</strong> to unlock the next module.</p>`;
        }
    }

    // ============================================
    // Final coding session validation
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

        // JavaScript-based acceptance criteria (lightweight):
        // - uses an array ([]) or split
        // - uses a loop (for/while)
        // - uses if
        // - has a return or console.log
        // - syntax sanity
        const hasArray = /\[.*\]/.test(code) || /Array\s*\(/.test(code) || /split\(/.test(code);
        const hasLoop = /\b(for|while|do)\s*\(/.test(code);
        const hasIf = /\bif\s*\(/.test(code);
        const hasReturnOrLog = /\breturn\b/.test(code) || /console\.log\b/.test(code);

        const hasRequired = hasArray && hasLoop && hasIf && hasReturnOrLog;

        // basic syntax check: attempt parse via Function
        let syntaxOk = false;
        try {
            // eslint-disable-next-line no-new-func
            new Function(code);
            syntaxOk = true;
        } catch {
            syntaxOk = false;
        }

        if (hasRequired && syntaxOk) {
            resultDiv.className = 'quiz-result success show';
            resultDiv.innerHTML = '<p><i class="fas fa-check-circle"></i> Valid Solution! Final assessment accepted.</p>';

            progress.final = true;
            saveProgress();

            // unlock UI
            unlockCertificateUI();
            if (!downloadBtn) {
                // download button lives in certificate section; certificate is unlocked via unlockCertificateUI.
            }

            updateProgressBar();
            updateModuleIcons();

            if (statusEl) {
                statusEl.className = 'editor-status valid';
                statusEl.innerHTML = '<i class="fas fa-check"></i> Valid';
            }

            // disable submit
            const submitBtn = document.querySelector('.submit-coding-quiz');
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fas fa-check"></i> Completed';
            }

            // scroll certificate
            setTimeout(() => {
                const cert = document.getElementById('certificate');
                if (cert) cert.scrollIntoView({ behavior: 'smooth' });
            }, 800);

            return;
        }

        resultDiv.className = 'quiz-result fail show';
        resultDiv.innerHTML = '<p><i class="fas fa-times-circle"></i> Invalid solution. Make sure your code includes: an array (or split), an if statement, a loop, and either return or console.log.</p>';
        if (statusEl) {
            statusEl.className = 'editor-status invalid';
            statusEl.innerHTML = '<i class="fas fa-times"></i> Invalid';
        }
    }

    // ============================================
    // Certificate generation (PDF)
    // ============================================

    function generateCertificate() {
        const { jsPDF } = window.jspdf;
        const nameInput = document.getElementById('name-input');
        let studentName = nameInput ? nameInput.value.trim() : '';

        if (!studentName) {
            studentName = loadUserName();
        }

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
        const pageHeight = 210;

        // background
        doc.setFillColor(255, 255, 255);
        doc.rect(0, 0, pageWidth, pageHeight, 'F');

        // Title
        doc.setTextColor(13, 55, 92);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(28);
        doc.text('KLEV', pageWidth / 2, 18, { align: 'center' });

        doc.setTextColor(0, 0, 0);
        doc.setFontSize(22);
        doc.text('CERTIFICATE OF COMPLETION', pageWidth / 2, 40, { align: 'center' });

        // Name
        doc.setTextColor(0, 0, 0);
        doc.setFontSize(34);
        doc.text(studentName, pageWidth / 2, 82, { align: 'center' });

        // Course
        doc.setFontSize(14);
        doc.setTextColor(80, 80, 80);
        doc.text('has successfully completed the course', pageWidth / 2, 100, { align: 'center' });
        doc.setTextColor(13, 55, 92);
        doc.setFont('helvetica', 'bold');
        doc.text('Arrays & Strings Program', pageWidth / 2, 112, { align: 'center' });

        // Date
        const dateStr = new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(10);
        doc.setTextColor(80, 80, 80);
        doc.text(`Completion Date: ${dateStr}`, pageWidth / 2, 188, { align: 'center' });

        // Certificate ID
        const certId = 'KLEV-' + Math.random().toString(36).slice(2, 10).toUpperCase();
        doc.setTextColor(80, 80, 80);
        doc.text(`Certificate ID: ${certId}`, pageWidth / 2, 175, { align: 'center' });

        // Save
        doc.save(`${studentName.replace(/\s+/g, '_')}_KLEV_Arrays_Strings_Certificate.pdf`);
    }

    function clearProgress() {
        if (!confirm('Are you sure you want to reset all progress? This cannot be undone.')) return;
        localStorage.removeItem(STORAGE_KEY);
        localStorage.removeItem('klev_arrays_strings_progress_percent');
        localStorage.removeItem(USER_KEY);
        location.reload();
    }

    // ============================================
    // Expose globals expected by HTML
    // ============================================

    window.startQuiz = startQuiz;
    window.submitQuiz = submitQuiz;
    window.validateCode = validateCode;
    window.generateCertificate = generateCertificate;
    window.copyCode = window.copyCode || function() {};
    window.scrollToModule = function(id) {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };
    window.clearProgress = clearProgress;

    // Init on load
    document.addEventListener('DOMContentLoaded', () => {
        initFromStorage();
    });
})();

