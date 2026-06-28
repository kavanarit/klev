// Java Collections course logic (aligned with javabasics.html structure)
(function () {
  const STORAGE_KEY = 'klev_java_collections_progress';

  function getDefaultModules() {
    return { 1: false, 2: false, 3: false, 4: false, 5: false, final: false };
  }

  function loadProgress() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return getDefaultModules();
    try {
      const parsed = JSON.parse(saved);
      return { ...getDefaultModules(), ...parsed };
    } catch {
      return getDefaultModules();
    }
  }

  let modulesCompleted = loadProgress();
  let progress = 0;

  const quizAnswers = {
    1: { q1: 'correct', q2: 'correct', q3: 'correct', q4: 'correct', q5: 'correct' },
    2: { q1: 'correct', q2: 'correct', q3: 'correct', q4: 'correct', q5: 'correct' },
    3: { q1: 'correct', q2: 'correct', q3: 'correct', q4: 'correct', q5: 'correct' },
    4: { q1: 'correct', q2: 'correct', q3: 'correct', q4: 'correct', q5: 'correct' },
    5: { q1: 'correct', q2: 'correct', q3: 'correct', q4: 'correct', q5: 'correct' },
  };

  function saveProgress() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(modulesCompleted));
    localStorage.setItem('klev_java_collections_progress_percent', progress.toString());
  }

  function clearProgress() {
    if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem('klev_java_collections_progress_percent');
      localStorage.removeItem('klev_java_collections_user_name');
      localStorage.removeItem('klev_java_collections_quiz_scores');
      modulesCompleted = getDefaultModules();
      progress = 0;
      location.reload();
    }
  }

  function loadUserName() {
    return localStorage.getItem('klev_java_collections_user_name') || '';
  }

  function saveUserName(name) {
    localStorage.setItem('klev_java_collections_user_name', name);
  }

  function saveQuizScore(moduleNum, score) {
    const scores = JSON.parse(localStorage.getItem('klev_java_collections_quiz_scores') || '{}');
    scores[moduleNum] = score;
    localStorage.setItem('klev_java_collections_quiz_scores', JSON.stringify(scores));
  }

  function isAllModulesCompleted() {
    for (let i = 1; i <= 5; i++) if (!modulesCompleted[i]) return false;
    return true;
  }

  function updateProgress() {
    let completedCount = 0;
    for (const key in modulesCompleted) {
      if (modulesCompleted[key]) completedCount++;
    }
    progress = Math.round((completedCount / 6) * 100);

    const progressFill = document.getElementById('progress-fill');
    const progressPercentEl = document.getElementById('progress-percent');
    if (progressFill) progressFill.style.width = progress + '%';
    if (progressPercentEl) progressPercentEl.textContent = progress + '%';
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
      if (!icon) return;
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
        setTimeout(() => (nextSection.style.animation = 'fadeInUp 0.5s ease-out'), 10);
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
    if (!modulesCompleted.final) return;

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

  // ============================================
  // Quiz Functions (module sections must exist)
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
    let totalQuestions = 5;
    let answeredQuestions = 0;

    for (let i = 1; i <= totalQuestions; i++) {
      const questionName = 'q' + i;
      const answer = formData.get(questionName);
      if (answer) {
        answeredQuestions++;
        if (answer === quizAnswers[moduleNum][questionName]) score++;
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
          const nextModule = document.getElementById('module' + (moduleNum + 1));
          if (nextModule) nextModule.scrollIntoView({ behavior: 'smooth' });
        }, 2000);
      } else {
        setTimeout(() => {
          const finalQuiz = document.getElementById('final-quiz');
          if (finalQuiz) finalQuiz.scrollIntoView({ behavior: 'smooth' });
        }, 2000);
      }
    } else {
      resultDiv.className = 'quiz-result fail show';
      resultDiv.innerHTML = `<p><i class="fas fa-times-circle"></i> You scored ${score}/${totalQuestions}.</p><p><strong>You must score at least 4 to unlock the next module.</strong><br>Please review the module content and try again.</p>`;
    }
  }

  // ============================================
  // Coding Session Validation + Certificate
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

    const hasClass = /\bclass\b/.test(code);
    const hasMainMethod = /\bpublic\s+static\s+void\s+main\b/.test(code);
    const hasSystemOut = /\bSystem\.out\.println\b/.test(code);
    const hasVariable = /\b(int|double|String|boolean|char|float|long)\s+[a-zA-Z_][a-zA-Z0-9_]*\s*=/.test(code);
    const hasIf = /\bif\s*\(/.test(code);
    const hasLoop = /\b(for|while|do)\s*\(/.test(code);
    const hasMethodDef = /\b(public|private|protected)?\s*(static)?\s*(void|int|String|double|boolean|char)\s+\w+\s*\(/.test(code);
    const hasValidStructure = code.length > 30;

    let requirementsMet = 0;
    let missingRequirements = [];

    if (hasClass) requirementsMet++; else missingRequirements.push("Define a class using 'class' keyword");
    if (hasMainMethod) requirementsMet++; else missingRequirements.push("Include 'public static void main' method");
    if (hasVariable) requirementsMet++; else missingRequirements.push("Declare a variable (int, double, String, etc.)");
    if (hasIf || hasLoop) requirementsMet++; else missingRequirements.push("Use an 'if' statement or a loop (for/while)");
    if (hasSystemOut) requirementsMet++; else missingRequirements.push("Use 'System.out.println()' for output");
    if (hasMethodDef && !hasMainMethod) requirementsMet++; else if (hasMainMethod) requirementsMet++; else missingRequirements.push('Define a method');

    const hasValidJava = hasClass || hasMainMethod || hasSystemOut || hasVariable;

    if (hasValidJava && hasValidStructure) {
      let successMessage = '<p><i class="fas fa-check-circle"></i> Valid Java Code! Your code has correct syntax.</p>';

      if (missingRequirements.length > 0) {
        successMessage += `<p><strong>Requirements met: ${requirementsMet}/6</strong></p>`;
        successMessage += '<p>Tip: Include all required elements for better practice:</p><ul>';
        missingRequirements.forEach((req) => (successMessage += '<li>' + req + '</li>'));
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

      modulesCompleted.final = true;
      saveProgress();

      const certSection = document.getElementById('certificate');
      if (certSection) {
        certSection.classList.remove('locked');
        certSection.style.animation = 'fadeInUp 0.5s ease-out';
      }

      updateProgress();
      updateModuleIcons();
      checkCertificateUnlock();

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
      resultDiv.className = 'quiz-result fail show';
      let message = '<p><i class="fas fa-times-circle"></i> Invalid Code. Please include:</p><ul>';

      if (!hasClass) message += '<li>Define a class using class keyword</li>';
      if (!hasMainMethod) message += '<li>Include public static void main method</li>';
      if (!hasVariable) message += '<li>Declare a variable (int, double, String, etc.)</li>';
      if (!hasIf && !hasLoop) message += '<li>Use an if statement or a loop</li>';
      if (!hasSystemOut) message += '<li>Use System.out.println() for output</li>';

      message += '</ul><p>Please fix the errors and try again.</p>';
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
    const pageHeight = 210;

    const primaryColor = [13, 55, 92];
    const secondaryColor = [0, 82, 73];
    const goldColor = [212, 175, 55];
    const blackColor = [20, 20, 20];
    const grayColor = [80, 80, 80];

    doc.setFillColor(255, 255, 255);
    doc.rect(0, 0, pageWidth, pageHeight, 'F');

    doc.setTextColor(240, 240, 245);
    doc.setFontSize(120);
    doc.setFont('helvetica', 'bold');
    doc.text('KE', pageWidth / 2, pageHeight / 2 + 20, { align: 'center' });

    doc.setDrawColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setLineWidth(2);
    doc.rect(5, 5, pageWidth - 10, pageHeight - 10);

    doc.setDrawColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
    doc.setLineWidth(1);
    doc.rect(10, 10, pageWidth - 20, pageHeight - 20);

    doc.setDrawColor(goldColor[0], goldColor[1], goldColor[2]);
    doc.setLineWidth(0.5);
    doc.rect(14, 14, pageWidth - 28, pageHeight - 28);

    const logoY = 28;
    const logoRadius = 10;

    doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.circle(pageWidth / 2, logoY, logoRadius, 'F');

    doc.setFillColor(goldColor[0], goldColor[1], goldColor[2]);
    doc.circle(pageWidth / 2, logoY, logoRadius - 2, 'F');

    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text('KE', pageWidth / 2, logoY + 1.5, { align: 'center' });

    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFontSize(28);
    doc.setFont('helvetica', 'bold');
    doc.text('KLEV', pageWidth / 2, logoY + 18, { align: 'center' });

    doc.setTextColor(grayColor[0], grayColor[1], grayColor[2]);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.text('SMART LEARNING. NO NOISE.', pageWidth / 2, logoY + 24, { align: 'center' });

    doc.setTextColor(blackColor[0], blackColor[1], blackColor[2]);
    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    doc.text('CERTIFICATE OF COMPLETION', pageWidth / 2, 62, { align: 'center' });

    const nameY = 105;

    doc.setTextColor(grayColor[0], grayColor[1], grayColor[2]);
    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.text('This is to certify that', pageWidth / 2, nameY - 8, { align: 'center' });

    doc.setTextColor(blackColor[0], blackColor[1], blackColor[2]);
    doc.setFontSize(32);
    doc.setFont('times', 'bold');
    doc.text(studentName, pageWidth / 2, nameY + 5, { align: 'center' });

    doc.setTextColor(grayColor[0], grayColor[1], grayColor[2]);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('has successfully completed the course', pageWidth / 2, nameY + 20, { align: 'center' });

    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text('Java Collections Program', pageWidth / 2, nameY + 35, { align: 'center' });

    const completionDate = new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });

    doc.setTextColor(grayColor[0], grayColor[1], grayColor[2]);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.text('Completion Date', pageWidth - 70, 157, { align: 'center' });

    doc.setTextColor(blackColor[0], blackColor[1], blackColor[2]);
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text(completionDate, pageWidth - 70, 165, { align: 'center' });

    doc.save(`${studentName.replace(/\s+/g, '_')}_KLEV_Collections_Certificate.pdf`);
  }

  function initFromStorage() {
    updateProgress();

    for (let i = 1; i <= 5; i++) {
      if (modulesCompleted[i]) unlockModuleUI(i);
    }

    if (isAllModulesCompleted()) unlockFinalQuiz();
    checkCertificateUnlock();
    updateModuleIcons();

    const savedName = loadUserName();
    if (savedName) {
      const nameInput = document.getElementById('name-input');
      if (nameInput) nameInput.value = savedName;

      const studentNameEl = document.getElementById('student-name');
      if (studentNameEl) studentNameEl.textContent = savedName;
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    // direct hash navigation
    if (window.location.hash) {
      const moduleId = window.location.hash.substring(1);
      setTimeout(() => {
        const element = document.getElementById(moduleId);
        if (element && !element.classList.contains('locked')) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }

    // lock navigation behavior
    document.querySelectorAll('.module-link').forEach((link) => {
      link.addEventListener('click', function (e) {
        const moduleNum = this.getAttribute('data-module');
        if (!moduleNum) return;
        if (this.classList.contains('locked')) {
          e.preventDefault();
          alert('Please complete the previous module first!');
        }
      });
    });

    initFromStorage();
  });

  // exports for inline onclick
  window.startQuiz = startQuiz;
  window.submitQuiz = submitQuiz;
  window.validateCode = validateCode;
  window.generateCertificate = generateCertificate;
  window.clearProgress = clearProgress;
})();

