// Arrays & Strings course logic
(function(){
    const modules = [
        {id:1,title:'Array Fundamentals & Traversal',duration:'⏱ 8 mins',locked:false,content:`<h3>Module 1: Array Fundamentals & Traversal</h3>`},
        {id:2,title:'String Basics & Built-in Methods',duration:'⏱ 8 mins',locked:true,content:`<h3>Module 2: String Basics & Built-in Methods</h3>`},
        {id:3,title:'Two-Pointer & Sliding Window Techniques',duration:'⏱ 8 mins',locked:true,content:`<h3>Module 3: Two-Pointer & Sliding Window Techniques</h3>`},
        {id:4,title:'Searching, Sorting & Pattern Matching',duration:'⏱ 8 mins',locked:true,content:`<h3>Module 4: Searching, Sorting & Pattern Matching</h3>`},
        {id:5,title:'Intermediate Problem Solving',duration:'⏱ 8 mins',locked:true,content:`<h3>Module 5: Intermediate Problem Solving</h3>`}
    ];

    const quizzes = generateQuizzes();
    const STORAGE_KEY = 'klev_arrays_progress_v1';
    let progress = loadProgress();

    const moduleList = document.getElementById('moduleList');
    const modulesContainer = document.getElementById('modulesContainer');
    const overallProgress = document.getElementById('overallProgress');
    const progressPercent = document.querySelector('.progress-percent');
    const finalAssessmentSection = document.getElementById('finalAssessment');
    const finalStatus = document.getElementById('finalStatus');

    function loadProgress(){
        try{const raw = localStorage.getItem(STORAGE_KEY); if(raw) return JSON.parse(raw);}catch(e){}
        // initialize
        const obj = {modules:{}, final:false, cert:false};
        modules.forEach(m=> obj.modules[m.id]={passed:false, attempts:0, score:0});
        obj.modules[1].locked = false;
        saveProgress(obj);
        return obj;
    }
    function saveProgress(obj){localStorage.setItem(STORAGE_KEY,JSON.stringify(obj));}

    function renderSidebar(){
        moduleList.innerHTML='';
        modules.forEach(m=>{
            const li=document.createElement('li');
            const passed = progress.modules[m.id].passed;
            const locked = (m.id!==1 && !progress.modules[m.id-1].passed);
            if(locked) li.classList.add('locked');
            li.innerHTML = `<span>${m.id}. ${m.title}</span><span>${passed? '✅':'🔒'}</span>`;
            moduleList.appendChild(li);
        });
        updateOverall();
    }

    function updateOverall(){
        const total = modules.length; let done = 0;
        modules.forEach(m=>{ if(progress.modules[m.id].passed) done++; });
        const pct = Math.round((done/total)*100);
        overallProgress.style.width = pct+'%';
        progressPercent.textContent = pct+'%';
        if(done===total && progress.final){
            finalStatus.textContent='Final: Completed';
        } else if(done===total){
            finalStatus.textContent='Final: Ready';
            finalAssessmentSection.classList.remove('hidden');
        } else {
            finalStatus.textContent='Final: Locked';
            finalAssessmentSection.classList.add('hidden');
        }
    }

    function renderModules(){
        modulesContainer.innerHTML='';
        modules.forEach(m=>{
            const mcard = document.createElement('div'); mcard.className='card module-card';
            const locked = (m.id!==1 && !progress.modules[m.id-1].passed);
            if(locked) mcard.classList.add('locked');
            mcard.innerHTML = `
                <div class="module-content">
                    <div>
                        <h2>${m.title}</h2>
                        <p class="overview">Overview: A concise introduction and key points.</p>
                        <h4>Lessons</h4>
                        <ul>
                            <li>Conceptual explanation</li>
                            <li>Examples & code</li>
                        </ul>
                        <h4>Code Examples</h4>
                        <pre class="code-sample">// Example: Print all array elements\nconst arr=[1,2,3,4];\narr.forEach(x=>console.log(x));</pre>
                        <h4>Keywords / Concepts</h4>
                        <p>Arrays, Indexing, Traversal</p>
                        <h4>Learning Outcome</h4>
                        <p>Be able to declare, traverse, and update arrays.</p>
                        <h4>Mini Practice</h4>
                        <p>Write a function to compute the sum of an array.</p>
                        <div class="module-actions">
                            <button class="btn start-quiz" data-id="${m.id}" ${locked? 'disabled': ''}>Start Quiz</button>
                        </div>
                    </div>
                    <div>
                        <div class="card"><strong>Meta</strong><p>${m.duration}</p><p>Level: Intermediate</p></div>
                        <div class="card"><strong>Quiz Status</strong><p>${progress.modules[m.id].passed? 'Passed':'Locked/Not Passed'}</p></div>
                    </div>
                </div>
            `;
            modulesContainer.appendChild(mcard);
        });
        attachQuizHandlers();
        renderSidebar();
    }

    function attachQuizHandlers(){
        document.querySelectorAll('.start-quiz').forEach(btn=>{
            btn.addEventListener('click',()=>openQuiz(parseInt(btn.dataset.id)));
        });
    }

    function openQuiz(id){
        const quiz = quizzes[id-1];
        const modal = buildQuizModal(quiz,id);
        document.body.appendChild(modal);
    }

    function buildQuizModal(quiz,id){
        const overlay = document.createElement('div'); overlay.className='quiz-overlay';
        overlay.innerHTML = `<div class="quiz-modal"><h3>${quiz.title}</h3><form id="quizForm">${quiz.questions.map((q,qi)=>`<div class="q"><p>${qi+1}. ${q.q}</p>${q.options.map((opt,oi)=>`<label><input type="radio" name="q${qi}" value="${oi}"> ${opt}</label>`).join('')}</div>`).join('')}<div class="quiz-actions"><button type="submit" class="btn-primary">Submit Quiz</button><button type="button" class="btn" id="closeQuiz">Close</button></div></form></div>`;
        overlay.querySelector('#closeQuiz').addEventListener('click',()=>overlay.remove());
        overlay.querySelector('#quizForm').addEventListener('submit',e=>{
            e.preventDefault(); const form=new FormData(e.target); let score=0;
            quiz.questions.forEach((q,qi)=>{const a=form.get('q'+qi); if(a!==null && parseInt(a)===q.answer) score++;});
            progress.modules[id].attempts = (progress.modules[id].attempts||0)+1;
            progress.modules[id].score = score; progress.modules[id].passed = score>=4;
            saveProgress(progress);
            const message = score>=4? `Passed ${score}/5` : `Score ${score}/5 — Retry to unlock next module`;
            alert(message);
            overlay.remove();
            renderModules();
        });
        return overlay;
    }

    // Generate sample quizzes for 5 modules
    function generateQuizzes(){
        const base = [];
        for(let m=1;m<=5;m++){
            base.push({title:`Module ${m} Quiz`,questions:[
                {q:'What is the index of first element in an array?',options:['0','1','-1','depends'],answer:0},
                {q:'Which method reverses a string in JS?',options:['reverse() on string','split & reverse','substr','slice only'],answer:1},
                {q:'What is two-pointer technique used for?',options:['Graph traversal','Linear-time array problems','Sorting only','Regex'],answer:1},
                {q:'Binary search requires which property?',options:['Sorted array','Unique elements','No nulls','Even length'],answer:0},
                {q:'What is time complexity of bubble sort?',options:['O(n)','O(n log n)','O(n^2)','O(log n)'],answer:2}
            ]});
        }
        return base;
    }

    // Final assessment editor and validation
    let editor, currentChallenge;
    function setupEditor(){
        editor = CodeMirror.fromTextArea(document.getElementById('codeEditor'),{
            mode:'javascript',theme:'dracula',lineNumbers:true,autoCloseBrackets:true
        });
        document.getElementById('runCode').addEventListener('click',runUserCode);
        document.getElementById('validateCode').addEventListener('click',validateSubmission);
        document.getElementById('downloadCert').addEventListener('click',downloadCertificate);
        pickRandomChallenge();
    }

    function pickRandomChallenge(){
        const list = ['Reverse an Array','Find the Largest Element','Check if Two Strings are Anagrams','Find Duplicate Elements','Count Character Frequency','Rotate an Array','Reverse a String','Find the Second Largest Number','Remove Duplicate Characters','Find the Longest Word in a Sentence'];
        currentChallenge = list[Math.floor(Math.random()*list.length)];
        const title = document.querySelector('#finalAssessment h2');
        title.textContent = `Final Coding Assessment — ${currentChallenge}`;
    }

    function runUserCode(){
        const code = editor.getValue();
        const out = document.getElementById('runOutput'); out.textContent='';
        try{ const fn = new Function(code + "\nreturn 'ok';"); const res = fn(); out.textContent = 'Executed — no runtime errors.'; }
        catch(err){ out.textContent = 'Runtime/Syntax error: '+err.message; }
    }

    function validateSubmission(){
        const code = editor.getValue();
        try{ new Function(code); // syntax check
            progress.final = true; saveProgress(progress); document.getElementById('finalResult').textContent='Congratulations! Final assessment accepted.'; document.getElementById('downloadCert').disabled=false; document.getElementById('certificateTemplate').classList.remove('hidden'); fillCertificate(); updateOverall();
        } catch(err){ alert('Submission has syntax errors: '+err.message); }
    }

    function fillCertificate(){
        const name = localStorage.getItem('klev_user_name') || prompt('Enter your name for the certificate:') || 'Student';
        localStorage.setItem('klev_user_name',name);
        document.getElementById('certName').textContent = name;
        document.getElementById('certId').textContent = 'ID: KLEV-'+(Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,8)).toUpperCase();
        document.getElementById('certDate').textContent = 'Date: '+(new Date()).toLocaleDateString();
    }

    async function downloadCertificate(){
        const el = document.getElementById('certContent');
        await fillCertificate();
        html2canvas(el, {scale:2}).then(canvas=>{
            const img = canvas.toDataURL('image/png');
            const { jsPDF } = window.jspdf; const pdf = new jsPDF({orientation:'landscape',unit:'px',format:[canvas.width,canvas.height]});
            pdf.addImage(img,'PNG',0,0,canvas.width,canvas.height); const name = localStorage.getItem('klev_user_name')||'student'; pdf.save(`${name.replace(/\s+/g,'_')}_KLEV_Certificate.pdf`);
        });
    }

    // initial render
    document.addEventListener('DOMContentLoaded',()=>{
        renderModules(); setupEditor(); updateOverall();
    });

})();
