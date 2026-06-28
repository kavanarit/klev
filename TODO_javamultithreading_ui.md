# TODO - Java Multithreading UI + JS sync with Java Basics

- [ ] Replace `Learnify/javamultithreading.html` with the same DOM structure as `Learnify/javabasics.html` (course shell, sidebar, per-module quizzes, final coding session, certificate section).
- [ ] Update multithreading-specific text/content for modules 1..5 + final coding session requirements.
- [ ] Rewrite `Learnify/js/javamultithreading.js` to mirror the working logic patterns in `Learnify/js/javabasics.js`:
  - [ ] Implement `startQuiz(moduleNum)` / `submitQuiz(moduleNum)`
  - [ ] Implement `validateCode()` for final coding session
  - [ ] Implement `copyCode(btn)`
  - [ ] Implement `generateCertificate()`
  - [ ] Implement `clearProgress()`
  - [ ] Keep progress unlocking/locking consistent with the new HTML DOM ids and classes.
- [ ] Ensure `javamultithreading.html` loads `javamultithreading.js` correctly and calls the correct global functions.
- [ ] Manual test in browser:
  - [ ] Module 1 quiz passes => module 2 unlocks
  - [ ] Passing all 5 => final coding session unlocks
  - [ ] Passing coding session => certificate unlocked + download button enabled
  - [ ] Reset button clears progress

