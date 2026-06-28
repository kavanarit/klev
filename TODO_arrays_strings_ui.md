# TODO_arrays_strings_ui.md

- [ ] Convert `Learnify/arrays_strings.html` to the same static module/quiz/coding UI pattern as `Learnify/javabasics.html`.
- [ ] Ensure each module has:
  - `button onclick="startQuiz(N)"`
  - `form id="quiz-form-N"`
  - `div id="quiz-result-N"`
- [ ] Add final coding session section with:
  - `section id="final-quiz" class="module-section locked"`
  - textarea `id="codeInput"`
  - run/validate button calling `validateCode()`
  - result div `id="coding-result"`
- [ ] Add certificate section with:
  - `section id="certificate" class="module-section locked"`
  - download button `id="download-cert-btn"` calling `generateCertificate()`
  - input `id="name-input"`
  - preview placeholders `id="student-name"`, `id="cert-id"`, `id="cert-date"`
- [ ] Update `Learnify/arrays_strings.html` to load `js/arrays_strings.js` (not `js/arrays.js`).
- [ ] Verify in browser:
  - Module quizzes unlock next module after passing
  - Final coding validation unlocks certificate
  - Certificate PDF downloads without console errors

