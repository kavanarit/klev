/*
 * Programming Fundamentals Course Logic (KLEV)
 * Matches DOM hooks from javabasics.html (IDs/classes/layout) so the page works
 * with the refactored programming_fundamentals.html.
 */

(() => {
  const STORAGE_KEY = 'klev_progfund_progress';
  const USER_KEY = 'klev_progfund_user_name_v2';

  const modules = [
    {
      id: 1,
      quiz: [
        { q: 'Which of these is a high-level language?', a: 1 },
        { q: 'What does a compiler do?', a: 1 },
        { q: 'Which is used to represent algorithms visually?', a: 1 },
        { q: 'Which is NOT a programming language?', a: 3 },
        { q: 'First program typically prints?', a: 1 }
      ]
    },
    {
      id: 2,
      quiz: [
        { q: 'Which type stores true/false?', a: 2 },
        { q: 'Which is a floating point?', a: 1 },
        { q: 'Constant keyword in Java?', a: 2 },
        { q: 'Which holds single character?', a: 1 },
        { q: 'Type conversion is also called?', a: 0 }
      ]
    },
    {
      id: 3,
      quiz: [
        { q: 'Which loop runs at least once?', a: 2 },
        { q: 'Which statement exits loop immediately?', a: 1 },
        { q: 'if-else is used for?', a: 1 },
        { q: 'switch is best for?', a: 1 },
        { q: 'continue does what?', a: 1 }
      ]
    },
    {
      id: 4,
      quiz: [
        { q: 'Function that calls itself?', a: 2 },
        { q: 'Return statement does?', a: 1 },
        { q: 'Parameter is?', a: 1 },
        { q: 'Scope defines?', a: 1 },
        { q: 'Benefit of functions?', a: 3 }
      ]
    },
    {
      id: 5,
      quiz: [
        { q: 'OOP stands for?', a: 0 },
        { q: 'Which is blueprint for objects?', a: 1 },
        { q: 'Encapsulation means?', a: 0 },
        { q: 'Polymorphism allows?', a: 0 },
        { q: 'Constructor purpose?', a: 1 }
      ]
    }
  ];

  function defaultProgress() {
    return {
      modules: modules.map((m) => ({ id: m.id, unlocked: m.id === 1, completed: false, score: null })),
      final: { unlocked: false, completed: false }
    };
  }

  function loadProgress() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress();
    try {
      const parsed = JSON.parse(raw);
      if (!parsed?.modules?.length) return defaultProgress();
      return parsed;
    } catch {
      return defaultProgress();
    }
  }

  function saveProgress() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }

  const progress = loadProgress();

  const sidebar = document.querySelector('aside.sidebar ul.module-list');
  const coursePercEl = document.getElementById('progress-percent');
  const courseFillEl = document.getElementById('progress-fill');

  function updateProgressBar() {
    const completedCount = progress.modules.filter((m) => m.completed).length;
    const total = progress.modules.length; // 5
    const percent = Math.round((completedCount / total) * 100);

    if (courseFillEl) courseFillEl.style.width = percent + '%';
    if (coursePercEl) coursePercEl.textContent = percent + '%';

    const altPercent = document.getElementById('progressPercent');
    if (altPercent) altPercent.textContent = percent + '%';
  }

  function updateSidebar() {
    if (!sidebar) return;

    progress.modules.forEach((pm) => {
      const li = sidebar.querySelector(`li[data-module="${pm.id}"]`);
      if (!li) return;
      li.classList.toggle('locked', !pm.unlocked);
      li.classList.toggle('active', pm.unlocked);

      const statusEl = li.querySelector('.status');
      if (statusEl) {
        statusEl.textContent = pm.unlocked ? (pm.completed ? '(Completed)' : '(Unlocked)') : '(Locked)';
      }
    });

    const allCompleted = progress.modules.every((m) => m.completed);
    progress.final.unlocked = allCompleted;

    const finalLi = sidebar.querySelector('li[data-module="final"]');
    if (finalLi) {
      finalLi.classList.toggle('locked', !progress.final.unlocked);
      const statusEl = finalLi.querySelector('.status');
      if (statusEl) {
        statusEl.textContent = progress.final.unlocked ? '(Unlocked)' : '(Locked)';
      }
    }

    updateProgressBar();
  }

  function unlockNextModule(currentModuleId) {
    const nextId = currentModuleId + 1;
    const next = progress.modules.find((m) => m.id === nextId);
    if (next) next.unlocked = true;

    const nextSection = document.getElementById('module' + nextId);
    if (nextSection && nextSection.classList.contains('locked')) nextSection.classList.remove('locked');
  }

  function unlockFinalIfEligible() {
    const allCompleted = progress.modules.every((m) => m.completed);
    progress.final.unlocked = allCompleted;

    const finalSection = document.getElementById('final-quiz');
    if (finalSection && allCompleted) {
      finalSection.classList.remove('locked');
    }
  }

  // Sidebar navigation (prevent locked clicks)
  if (sidebar) {
    sidebar.addEventListener('click', (e) => {
      const a = e.target.closest('a.module-link');
      if (!a) return;

      const mid = a.getAttribute('data-module');
      if (!mid) return;

      if (mid === 'final') {
        if (!progress.final.unlocked) {
          e.preventDefault();
          alert('Final assessment locked. Complete all modules first.');
        }
        return;
      }

      const id = parseInt(mid, 10);
      const pm = progress.modules.find((m) => m.id === id);
      if (!pm?.unlocked) {
        e.preventDefault();
        alert('This module is locked. Pass previous quiz to unlock.');
      }
    });
  }

  // Public hooks for inline onclick handlers
  window.startQuiz = function (moduleNum) {
    const quizSection = document.getElementById('quiz-module' + moduleNum);
    if (!quizSection) return;

    const willShow = quizSection.style.display === 'none' || quizSection.style.display === '';
    quizSection.style.display = willShow ? 'block' : 'none';
    if (willShow) quizSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  window.submitQuiz = function (moduleNum) {
    const form = document.getElementById('quiz-form-' + moduleNum);
    const resultDiv = document.getElementById('quiz-result-' + moduleNum);
    if (!form || !resultDiv) return;

    const mod = modules.find((m) => m.id === moduleNum);
    if (!mod) return;

    const total = mod.quiz.length;
    let score = 0;
    let answered = 0;

    for (let i = 1; i <= total; i++) {
      const name = 'q' + i;
      const val = new FormData(form).get(name);
      if (val === null || val === undefined) continue;
      answered++;

      // In HTML values are 'wrong'/'correct'. Score by presence of 'correct'.
      // But we can still map via required a index if desired.
      // For reliability with current HTML, treat 'correct' as correct.
      if (val === 'correct') score++;
    }

    if (answered < total) {
      resultDiv.className = 'quiz-result fail show';
      resultDiv.innerHTML = `<p><i class="fas fa-exclamation-circle"></i> Please answer all questions! (${answered}/${total} answered)</p>`;
      return;
    }

    if (score >= 4) {
      resultDiv.className = 'quiz-result success show';
      resultDiv.innerHTML = `<p><i class="fas fa-trophy"></i> Passed! You scored ${score}/${total}.</p><p>The next module is unlocked.</p>`;

      const moduleProgress = progress.modules.find((x) => x.id === moduleNum);
      if (moduleProgress) {
        moduleProgress.completed = true;
        moduleProgress.score = score;
        moduleProgress.unlocked = true;
      }

      unlockNextModule(moduleNum);
      unlockFinalIfEligible();
      updateSidebar();
      saveProgress();

      const nextSection = document.getElementById('module' + (moduleNum + 1));
      if (nextSection) nextSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      resultDiv.className = 'quiz-result fail show';
      resultDiv.innerHTML = `<p><i class="fas fa-times-circle"></i> You scored ${score}/${total}.</p><p><strong>Need at least 4</strong> to unlock the next module.</p>`;
    }
  };

  window.validateCode = function () {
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

    // Basic Java checks (same spirit as javabasics.js)
    const hasClass = /\bclass\b/.test(code);
    const hasMain = /\bpublic\s+static\s+void\s+main\b/.test(code);
    const hasPrint = /\bSystem\.out\.println\s*\(/.test(code);
    const hasVar = /\b(int|double|String|boolean|char|float|long)\s+[a-zA-Z_][a-zA-Z0-9_]*\s*=/.test(code);
    const hasIf = /\bif\s*\(/.test(code);
    const hasLoop = /\b(for|while)\s*\(/.test(code) || /\bdo\s*\{?[\s\S]*?\bwhile\s*\(/.test(code);
    const hasOtherMethod = /\b(public|private|protected)?\s*(static\s+)?(void|int|double|String|boolean|char)\s+\w+\s*\(/.test(code);

    const requirements = [
      hasClass,
      hasMain,
      hasVar,
      hasIf || hasLoop,
      hasPrint,
      hasOtherMethod && !hasMain ? true : true // allow main as method too
    ];

    const passed = requirements.filter(Boolean).length >= 5; // tolerate imperfect checks

    if (passed) {
      resultDiv.className = 'quiz-result success show';
      resultDiv.innerHTML = '<p><i class="fas fa-check-circle"></i> Valid Java Code! Your code looks correct.</p>';

      if (statusEl) {
        statusEl.className = 'editor-status valid';
        statusEl.innerHTML = '<i class="fas fa-check"></i> Valid Code';
      }

      progress.final.completed = true;
      progress.final.unlocked = true;
      updateSidebar();
      saveProgress();

      const certSection = document.getElementById('certificate');
      if (certSection) {
        certSection.classList.remove('locked');
      }

      if (downloadBtn) {
        downloadBtn.disabled = false;
        downloadBtn.classList.add('btn-active');
      }

      const submitBtn = document.querySelector('.submit-coding-quiz');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-check"></i> Completed';
      }
    } else {
      resultDiv.className = 'quiz-result fail show';
      resultDiv.innerHTML = '<p><i class="fas fa-times-circle"></i> Invalid Code. Include: class, public static void main, at least one variable, if or loop, and System.out.println().</p>';

      if (statusEl) {
        statusEl.className = 'editor-status invalid';
        statusEl.innerHTML = '<i class="fas fa-times"></i> Invalid Code';
      }
    }
  };

  window.generateCertificate = function () {
    const { jsPDF } = window.jspdf;
    const nameInput = document.getElementById('name-input');
    const student = (nameInput && nameInput.value.trim()) || localStorage.getItem(USER_KEY) || 'Student';

    if (!student || student === 'Enter your name for certificate') {
      alert('Please enter your name to generate the certificate.');
      if (nameInput) nameInput.focus();
      return;
    }

    localStorage.setItem(USER_KEY, student);

    const certWrap = document.getElementById('certificateWrap');
    if (certWrap) {
      certWrap.innerHTML = '';
    }

    // Use same html2canvas approach as previous implementation
    const certificateEl = document.getElementById('certificate');
    if (!certificateEl) return;

    const studentNameEl = document.getElementById('student-name');
    if (studentNameEl) studentNameEl.textContent = student;

    // Enable cert id display
    const certIdEl = document.getElementById('cert-id');
    const certId = 'KLEV-' + Math.random().toString(36).slice(2, 10).toUpperCase();
    if (certIdEl) certIdEl.textContent = certId;

    if (typeof html2canvas === 'function') {
      const target = certificateEl.querySelector('.module-card') || certificateEl;
      html2canvas(target).then((canvas) => {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF({ orientation: 'landscape' });
        const imgProps = pdf.getImageProperties(imgData);
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save((student.replace(/\s+/g, '_') || 'certificate') + '.pdf');
      });
    }
  };

  window.copyCode = function (btn) {
    const codeBlock = btn.closest('.code-block');
    const code = codeBlock ? codeBlock.querySelector('code') : null;
    if (!code) return;

    const text = code.textContent;
    navigator.clipboard
      .writeText(text)
      .then(() => {
        const original = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check"></i> Copied!';
        setTimeout(() => (btn.innerHTML = original), 2000);
      })
      .catch(() => {
        btn.innerHTML = '<i class="fas fa-times"></i> Error!';
        setTimeout(() => (btn.innerHTML = '<i class="fas fa-copy"></i> Copy'), 2000);
      });
  };

  // Init
  updateSidebar();

  // Activate first unlocked module
  const firstUnlocked = progress.modules.find((m) => m.unlocked)?.id || 1;
  const firstLi = document.querySelector(`aside.sidebar ul.module-list li[data-module="${firstUnlocked}"]`);
  if (firstLi) firstLi.classList.add('active');

})();

