# TODO: Update `java_collections.html` + `collections.js`

## Progress
- ✅ Replaced `Learnify/java_collections.html` with markup that matches the structure/IDs/classes expected by `javabasics.html` (modules 1..5, final coding session, certificate section, progress bar, sidebar).

## Remaining
- ⬜ Update `Learnify/js/collections.js` to use the new DOM (IDs like `#quiz-form-{n}`, `#quiz-result-{n}`, `#codeInput`, `#coding-result`, `#certificate`, `#download-cert-btn`, progress bar elements, etc.).
- ⬜ Implement localStorage progress tracking with a collections-specific key (and ensure `clearProgress()` works).
- ⬜ Wire `window.startQuiz`, `window.submitQuiz`, `window.validateCode`, and `window.generateCertificate` to match `javabasics.js` patterns.
- ⬜ Ensure certificate download button unlocks only after final coding session passes.


## Testing checklist
- Open `java_collections.html` in browser.
- Pass quiz modules in order; verify modules unlock sequentially.
- Validate coding session; verify certificate section unlocks.
- Enter name and generate/download certificate PDF.
- Reset progress and verify UI returns to initial locked state.

