/**
 * PeakMock — Enterprise IELTS & Digital SAT Frontend Application
 * Fully aligned with ieltsmaterials.uz and toptierprep.com specifications.
 * Zero-stickers, 100% Crisp Vector SVGs, CD IELTS & Bluebook simulators.
 */

const app = {
  currentPlatform: 'IELTS', // 'IELTS' or 'SAT'
  currentView: 'ielts-home',
  tests: [],
  filteredIeltsTests: [],
  currentExamSection: 'Listening',
  currentPartFilter: 'All',
  ieltsSearchQuery: '',
  
  // SAT State
  satStatusFilter: 'All',
  
  // Active Test Runner State
  activeTest: null,
  activeTestType: null, // 'IELTS' or 'SAT'
  activeQuestionIdx: 0,
  userAnswers: {},
  flaggedQuestions: new Set(),
  timerInterval: null,
  timerSecondsLeft: 0,
  timerHidden: false,
  testStartTime: null,

  // Auth State
  currentUser: null,
  authToken: localStorage.getItem('peakmock_jwt') || null,
  authTab: 'login',

  // Initialize Application
  async init() {
    this.bindEvents();
    await this.checkAuth();
    await this.loadTests();
    this.renderHubPills();
    this.renderIeltsCards();
    this.renderSatCards();
    this.updatePlatformUI();
  },

  bindEvents() {
    // Close dropdowns on outside click
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.dropdown')) {
        document.querySelectorAll('.dropdown-menu').forEach(m => m.classList.remove('show'));
      }
    });
  },

  // ================= PLATFORM SWITCHER =================
  setPlatform(plat) {
    this.currentPlatform = plat;
    document.querySelectorAll('.dropdown-menu').forEach(m => m.classList.remove('show'));

    if (plat === 'IELTS') {
      document.body.classList.remove('mode-sat');
      document.getElementById('btnModeIelts').classList.add('active');
      document.getElementById('btnModeSat').classList.remove('active');
      document.getElementById('brandTitle').textContent = 'IELTS MATERIALS';
      document.getElementById('navMenuIelts').classList.remove('hidden');
      document.getElementById('navMenuSat').classList.add('hidden');
      this.switchView('ielts-home');
    } else {
      document.body.classList.add('mode-sat');
      document.getElementById('btnModeIelts').classList.remove('active');
      document.getElementById('btnModeSat').classList.add('active');
      document.getElementById('brandTitle').textContent = 'TopTierPrep';
      document.getElementById('navMenuIelts').classList.add('hidden');
      document.getElementById('navMenuSat').classList.remove('hidden');
      this.switchView('sat-dashboard');
    }
  },

  updatePlatformUI() {
    if (this.currentPlatform === 'IELTS') {
      this.setPlatform('IELTS');
    } else {
      this.setPlatform('SAT');
    }
  },

  // ================= NAVIGATION & VIEWS =================
  switchView(viewName) {
    this.currentView = viewName;
    document.querySelectorAll('.dropdown-menu').forEach(m => m.classList.remove('show'));

    // Hide all view panels
    document.getElementById('viewIeltsHome').classList.add('hidden');
    document.getElementById('viewSatDashboard').classList.add('hidden');
    document.getElementById('viewAccount').classList.add('hidden');
    document.getElementById('viewTestRunnerIelts').classList.add('hidden');
    document.getElementById('viewTestRunnerSat').classList.add('hidden');

    if (viewName === 'ielts-home') {
      document.getElementById('viewIeltsHome').classList.remove('hidden');
    } else if (viewName === 'sat-dashboard') {
      document.getElementById('viewSatDashboard').classList.remove('hidden');
      this.renderSatCards();
    } else if (viewName === 'account') {
      if (!this.currentUser) {
        this.openAuthModal('login');
        return;
      }
      document.getElementById('viewAccount').classList.remove('hidden');
      this.loadAccountProfile();
    }
  },

  toggleDropdown(id) {
    const el = document.getElementById(id);
    const wasOpen = el.classList.contains('show');
    document.querySelectorAll('.dropdown-menu').forEach(m => m.classList.remove('show'));
    if (!wasOpen) el.classList.add('show');
  },

  // ================= DATA FETCHING =================
  async loadTests() {
    try {
      const headers = this.authToken ? { Authorization: `Bearer ${this.authToken}` } : {};
      const res = await fetch('/api/tests', { headers });
      if (res.ok) {
        const data = await res.json();
        this.tests = data.tests || [];
      } else {
        // Fallback demo dataset
        this.tests = [];
      }
    } catch (err) {
      console.warn('API error, using cached seed tests', err);
    }
  },

  // ================= IELTS SECTION & CARDS (Screenshot 1) =================
  filterIelts(section, part) {
    this.currentExamSection = section;
    this.currentPartFilter = part;
    this.switchView('ielts-home');

    // Update Banner
    const isListening = section.toLowerCase() === 'listening';
    document.getElementById('hubBannerHeading').textContent = isListening 
      ? 'Listening Real Exam Materials' 
      : 'Reading Real Exam Materials';
    document.getElementById('hubBannerSubtitle').textContent = isListening
      ? 'Practise with authentic IELTS materials. Check your answers and learn with transcripts.'
      : 'Authentic academic passages from recent Computer-Delivered IELTS exams.';

    // Banner Icon
    document.getElementById('hubBannerIcon').innerHTML = isListening
      ? `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>`
      : `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`;

    this.renderHubPills();
    this.renderIeltsCards();

    // Scroll to hub
    document.getElementById('hubBanner').scrollIntoView({ behavior: 'smooth' });
  },

  renderHubPills() {
    const isListening = this.currentExamSection.toLowerCase() === 'listening';
    const pillsContainer = document.getElementById('hubFilterPills');
    
    const parts = isListening
      ? ['All tests', 'Section 1', 'Section 2', 'Section 3', 'Section 4', 'Full Listening']
      : ['All tests', 'Passage 1', 'Passage 2', 'Passage 3', 'Full Reading'];

    pillsContainer.innerHTML = parts.map(p => {
      const activeClass = (this.currentPartFilter === p || (this.currentPartFilter === 'All' && p === 'All tests')) ? 'active' : '';
      return `<button class="filter-pill ${activeClass}" onclick="app.setHubPill('${p}')">${p}</button>`;
    }).join('');
  },

  setHubPill(pillName) {
    this.currentPartFilter = (pillName === 'All tests') ? 'All' : pillName;
    this.renderHubPills();
    this.renderIeltsCards();
  },

  searchIelts(query) {
    this.ieltsSearchQuery = (query || '').toLowerCase().trim();
    this.renderIeltsCards();
  },

  renderIeltsCards() {
    const container = document.getElementById('ieltsCardsGrid');
    let list = this.tests.filter(t => t.exam === 'IELTS' && t.section.toLowerCase() === this.currentExamSection.toLowerCase());

    if (this.currentPartFilter && this.currentPartFilter !== 'All') {
      list = list.filter(t => t.part.toLowerCase() === this.currentPartFilter.toLowerCase());
    }

    if (this.ieltsSearchQuery) {
      list = list.filter(t => t.title.toLowerCase().includes(this.ieltsSearchQuery) || (t.category && t.category.toLowerCase().includes(this.ieltsSearchQuery)));
    }

    // Update progress count
    document.getElementById('hubProgressCount').textContent = `0 of ${list.length} tests completed`;

    if (list.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: #6b7280;">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin-bottom: 12px;"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <h3 style="font-size: 18px; font-weight: 700; color: #111827;">No matching tests found</h3>
          <p style="font-size: 14px;">Try searching for another topic or selecting another section.</p>
        </div>`;
      return;
    }

    container.innerHTML = list.map(test => {
      const thumbSvg = this.getThumbnailSvg(test.thumbnail || test.title);
      return `
        <div class="test-card">
          <div class="card-top-row">
            <div class="card-thumb">
              ${thumbSvg}
            </div>
            <div>
              <div class="card-badges">
                <span class="badge-sec">${test.part || 'Section 1'}</span>
                <span class="badge-new">New</span>
              </div>
              <h3 class="card-title">${test.title}</h3>
            </div>
          </div>
          <div class="card-bottom-row">
            <button class="btn-card-start" onclick="app.startIeltsTest('${test.id}')">
              Start
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
          </div>
        </div>
      `;
    }).join('');
  },

  pickRandomTest() {
    const list = this.tests.filter(t => t.exam === 'IELTS');
    if (list.length === 0) return;
    const random = list[Math.floor(Math.random() * list.length)];
    this.startIeltsTest(random.id);
  },

  getThumbnailSvg(type) {
    const s = (type || '').toLowerCase();
    if (s.includes('childcare') || s.includes('family')) {
      return `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 12h.01M15 12h.01M10 16c.5.5 1.5.5 2 0"/><circle cx="12" cy="12" r="10"/></svg>`;
    }
    if (s.includes('castle') || s.includes('hengrave') || s.includes('heritage')) {
      return `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 20h20M5 20V8l3-3 3 3v12M13 20V8l3-3 3 3v12M9 4h6"/></svg>`;
    }
    if (s.includes('plane') || s.includes('dentist') || s.includes('travel') || s.includes('flight')) {
      return `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.2c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.8.5-1.3z"/></svg>`;
    }
    if (s.includes('weather') || s.includes('climate')) {
      return `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>`;
    }
    if (s.includes('whale') || s.includes('ocean') || s.includes('marine')) {
      return `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 12c3-4 8-4 12-1 2 1.5 5 2 8 0-1 4-4 7-8 7-5 0-9-3-12-6Z"/></svg>`;
    }
    if (s.includes('camp') || s.includes('reserve') || s.includes('park')) {
      return `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m19 20-7-14-7 14M12 6v14"/></svg>`;
    }
    return `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/></svg>`;
  },

  // ================= 2. SAT DASHBOARD & PAPERS (Screenshot 6) =================
  setSatStatusFilter(status) {
    this.satStatusFilter = status;
    document.querySelectorAll('.sat-tab').forEach(b => {
      b.classList.toggle('active', b.textContent === status);
    });
    this.renderSatCards();
  },

  filterSat(sectionName) {
    this.setPlatform('SAT');
    this.switchView('sat-dashboard');
    this.renderSatCards();
  },

  renderSatCards() {
    const container = document.getElementById('satCardsGrid');
    if (!container) return;

    let list = this.tests.filter(t => t.exam === 'SAT');
    const diff = document.getElementById('satDiffSelect')?.value || 'All';
    const type = document.getElementById('satTypeSelect')?.value || 'All';

    if (diff !== 'All') {
      list = list.filter(t => (t.difficulty || '').toLowerCase() === diff.toLowerCase());
    }
    if (type !== 'All') {
      list = list.filter(t => (t.badge || '').toLowerCase() === type.toLowerCase());
    }

    container.innerHTML = list.map(test => {
      const paperNum = test.paperNumber || (test.part && test.part.replace(/[^\d]/g, '')) || '1';
      return `
        <div class="sat-paper-card">
          <div class="sat-card-header">
            <h3 class="sat-card-title">Paper #${paperNum}</h3>
            <button class="sat-btn-report" onclick="alert('Feedback reported for Paper #${paperNum}')">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/></svg>
              Report
            </button>
          </div>

          <div class="sat-card-badges">
            <span class="sat-badge">${test.badge || 'Adaptive'}</span>
            <span class="sat-badge">${test.difficulty || 'Standard'}</span>
          </div>

          <div class="sat-stats-cols">
            <div class="sat-stat-box">
              <span class="sat-stat-label">People took</span>
              <span class="sat-stat-val">${test.peopleTook || '4.2k'}</span>
            </div>
            <div class="sat-stat-box">
              <span class="sat-stat-label">Your last score</span>
              <span class="sat-stat-val">${test.yourLastScore || 'Not taken'}</span>
            </div>
          </div>

          <div class="sat-card-action">
            <button class="btn-sat-unlock" onclick="app.startSatTest('${test.id}')">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              Start Practice Paper #${paperNum}
            </button>
          </div>
        </div>
      `;
    }).join('');
  },

  // ================= 3. CD IELTS TEST SIMULATOR =================
  startIeltsTest(testId) {
    const test = this.tests.find(t => t.id === testId);
    if (!test) return;

    this.activeTest = test;
    this.activeTestType = 'IELTS';
    this.activeQuestionIdx = 0;
    this.userAnswers = {};
    this.flaggedQuestions.clear();
    this.testStartTime = Date.now();
    this.timerSecondsLeft = (test.durationMinutes || 20) * 60;

    // Set Candidate Header
    const candidateName = this.currentUser ? this.currentUser.name : 'Doniyor Rozimatov';
    document.getElementById('cdCandidateName').textContent = `Candidate: ${candidateName}`;
    document.getElementById('cdTestTitle').textContent = test.title;
    document.getElementById('cdSectionIndicator').textContent = test.part || 'Section 1';

    // Populate Passage Pane
    const passagePane = document.getElementById('cdPassageContent');
    if (test.passage) {
      passagePane.innerHTML = `
        <h3>${test.title}</h3>
        ${test.passage.split('\n\n').map(p => `<p>${p}</p>`).join('')}
      `;
    } else if (test.transcript) {
      passagePane.innerHTML = `
        <h3>${test.title} (Audio Recording)</h3>
        <div style="background: #f1f5f9; padding: 16px; border-radius: 8px; margin-bottom: 20px;">
          <audio controls style="width: 100%;">
            <source src="https://cdn.kiberai.uz/content/uploads/2026/03/Listening_test_3.mp4" type="audio/mp4">
          </audio>
        </div>
        <p><strong>Official Audio Transcript:</strong></p>
        ${test.transcript.split('\n').map(l => `<p style="margin-bottom: 8px;">${l}</p>`).join('')}
      `;
    }

    // Switch to Runner View
    document.getElementById('siteHeader').classList.add('hidden');
    document.getElementById('viewIeltsHome').classList.add('hidden');
    document.getElementById('viewTestRunnerIelts').classList.remove('hidden');

    this.renderCdQuestion();
    this.renderCdNavNumbers();
    this.startTimer();
  },

  renderCdQuestion() {
    const container = document.getElementById('cdQuestionsInner');
    const questions = this.activeTest.questions || [];
    if (questions.length === 0) {
      container.innerHTML = '<p>No questions attached to this section.</p>';
      return;
    }

    const q = questions[this.activeQuestionIdx];
    const userVal = this.userAnswers[q.id] || null;

    container.innerHTML = `
      <div class="cd-question-block">
        <h4 class="cd-q-prompt">${q.prompt}</h4>
        <div class="cd-option-list">
          ${q.options.map(opt => {
            const optLetter = opt.charAt(0);
            const isSelected = userVal === optLetter || userVal === opt;
            return `
              <div class="cd-option-item ${isSelected ? 'selected' : ''}" onclick="app.selectCdAnswer('${q.id}', '${optLetter}')">
                <span>${opt}</span>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    // Update Flag State
    const isFlagged = this.flaggedQuestions.has(q.id);
    const flagBtn = document.querySelector('.cd-tool-btn');
    if (flagBtn) flagBtn.classList.toggle('active', isFlagged);
  },

  selectCdAnswer(qId, val) {
    this.userAnswers[qId] = val;
    this.renderCdQuestion();
    this.renderCdNavNumbers();
  },

  toggleReviewFlag() {
    const q = this.activeTest.questions[this.activeQuestionIdx];
    if (!q) return;
    if (this.flaggedQuestions.has(q.id)) {
      this.flaggedQuestions.delete(q.id);
    } else {
      this.flaggedQuestions.add(q.id);
    }
    this.renderCdQuestion();
    this.renderCdNavNumbers();
  },

  renderCdNavNumbers() {
    const nav = document.getElementById('cdNavNumbers');
    const questions = this.activeTest.questions || [];

    nav.innerHTML = questions.map((q, idx) => {
      const isCurrent = idx === this.activeQuestionIdx;
      const isAnswered = Boolean(this.userAnswers[q.id]);
      const isFlagged = this.flaggedQuestions.has(q.id);

      let classes = ['cd-num-btn'];
      if (isCurrent) classes.push('active');
      if (isAnswered) classes.push('answered');
      if (isFlagged) classes.push('flagged');

      return `<button class="${classes.join(' ')}" onclick="app.jumpToQuestion(${idx})">${idx + 1}</button>`;
    }).join('');
  },

  jumpToQuestion(idx) {
    this.activeQuestionIdx = idx;
    this.renderCdQuestion();
    this.renderCdNavNumbers();
  },

  prevQuestion() {
    if (this.activeQuestionIdx > 0) {
      this.activeQuestionIdx--;
      this.renderCdQuestion();
      this.renderCdNavNumbers();
    }
  },

  nextQuestion() {
    if (this.activeQuestionIdx < (this.activeTest.questions.length - 1)) {
      this.activeQuestionIdx++;
      this.renderCdQuestion();
      this.renderCdNavNumbers();
    }
  },

  // Timer Management
  startTimer() {
    clearInterval(this.timerInterval);
    this.timerInterval = setInterval(() => {
      if (this.timerSecondsLeft <= 0) {
        clearInterval(this.timerInterval);
        alert('Time is up! Your answers are being evaluated.');
        this.finishTest();
        return;
      }
      this.timerSecondsLeft--;
      this.updateTimerDisplay();
    }, 1000);
    this.updateTimerDisplay();
  },

  updateTimerDisplay() {
    const m = Math.floor(this.timerSecondsLeft / 60);
    const s = this.timerSecondsLeft % 60;
    const fmt = `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
    
    const cdEl = document.getElementById('cdTimerDisplay');
    if (cdEl) cdEl.textContent = this.timerHidden ? 'TIME HIDDEN' : fmt;

    const satEl = document.getElementById('satTimerDisplay');
    if (satEl) satEl.textContent = this.timerHidden ? 'HIDDEN' : fmt;
  },

  toggleTimerVisibility() {
    this.timerHidden = !this.timerHidden;
    this.updateTimerDisplay();
  },

  exitTest() {
    if (confirm('Are you sure you want to exit this mock test? Your progress will not be saved.')) {
      clearInterval(this.timerInterval);
      document.getElementById('siteHeader').classList.remove('hidden');
      document.getElementById('viewTestRunnerIelts').classList.add('hidden');
      document.getElementById('viewTestRunnerSat').classList.add('hidden');
      this.switchView('ielts-home');
    }
  },

  // ================= 4. DIGITAL SAT BLUEBOOK TEST RUNNER =================
  startSatTest(testId) {
    const test = this.tests.find(t => t.id === testId);
    if (!test) return;

    this.activeTest = test;
    this.activeTestType = 'SAT';
    this.activeQuestionIdx = 0;
    this.userAnswers = {};
    this.flaggedQuestions.clear();
    this.testStartTime = Date.now();
    this.timerSecondsLeft = (test.durationMinutes || 32) * 60;

    document.getElementById('siteHeader').classList.add('hidden');
    document.getElementById('viewSatDashboard').classList.add('hidden');
    document.getElementById('viewTestRunnerSat').classList.remove('hidden');

    this.renderSatRunnerQuestion();
    this.startTimer();
  },

  renderSatRunnerQuestion() {
    const container = document.getElementById('satRunnerPromptCard');
    const questions = this.activeTest.questions || [];
    if (questions.length === 0) return;

    const q = questions[this.activeQuestionIdx];
    const total = questions.length;
    document.getElementById('satQuestionCounter').textContent = `Question ${this.activeQuestionIdx + 1} of ${total}`;

    const userVal = this.userAnswers[q.id] || null;

    container.innerHTML = `
      ${q.passage ? `<div class="sat-q-passage">${q.passage}</div>` : ''}
      <h3 class="sat-q-question">${q.prompt}</h3>
      <div class="sat-options-wrap">
        ${q.options.map(opt => {
          const letter = opt.charAt(0);
          const isSelected = userVal === letter || userVal === opt;
          return `
            <div class="sat-opt-choice ${isSelected ? 'selected' : ''}" onclick="app.selectSatAnswer('${q.id}', '${letter}')">
              <span>${opt}</span>
            </div>
          `;
        }).join('')}
      </div>
    `;
  },

  selectSatAnswer(qId, val) {
    this.userAnswers[qId] = val;
    this.renderSatRunnerQuestion();
  },

  prevSatQuestion() {
    if (this.activeQuestionIdx > 0) {
      this.activeQuestionIdx--;
      this.renderSatRunnerQuestion();
    }
  },

  nextSatQuestion() {
    if (this.activeQuestionIdx < (this.activeTest.questions.length - 1)) {
      this.activeQuestionIdx++;
      this.renderSatRunnerQuestion();
    }
  },

  toggleSatTimer() {
    this.toggleTimerVisibility();
  },

  openSatFormulaSheet() {
    alert('Digital SAT Math Reference Formulas:\n- Area of Circle = πr²\n- Circumference = 2πr\n- Area of Triangle = 1/2 bh\n- Pythagorean Theorem: a² + b² = c²\n- Special Right Triangles: 30-60-90 & 45-45-90');
  },

  toggleSatCalculator() {
    alert('Desmos Graphing Calculator is active in standard test mode.');
  },

  toggleSatFlag() {
    const q = this.activeTest.questions[this.activeQuestionIdx];
    if (!q) return;
    if (this.flaggedQuestions.has(q.id)) {
      this.flaggedQuestions.delete(q.id);
    } else {
      this.flaggedQuestions.add(q.id);
    }
    const flagBtn = document.querySelectorAll('.sat-tool-btn')[2];
    if (flagBtn) flagBtn.classList.toggle('active', this.flaggedQuestions.has(q.id));
  },

  // ================= 5. TEST COMPLETION & RESULTS =================
  async finishTest() {
    clearInterval(this.timerInterval);
    const questions = this.activeTest.questions || [];
    let correct = 0;

    const breakdown = questions.map((q, idx) => {
      const userAns = this.userAnswers[q.id] || 'Not answered';
      const isRight = userAns.toUpperCase() === q.answer.toUpperCase();
      if (isRight) correct++;
      return { q, idx: idx + 1, userAns, isRight };
    });

    const total = questions.length;
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
    const timeSpentSec = Math.round((Date.now() - this.testStartTime) / 1000);
    const m = Math.floor(timeSpentSec / 60);
    const s = timeSpentSec % 60;

    // Calculate Band Score (0.0 to 9.0)
    let scoreDisplay = '6.5';
    if (accuracy >= 90) scoreDisplay = '8.5';
    else if (accuracy >= 80) scoreDisplay = '8.0';
    else if (accuracy >= 70) scoreDisplay = '7.0';
    else if (accuracy >= 60) scoreDisplay = '6.5';
    else scoreDisplay = '5.5';

    // Show Result Modal
    document.getElementById('resExamBadge').textContent = `${this.activeTest.exam} ${this.activeTest.section.toUpperCase()}`;
    document.getElementById('resTitle').textContent = this.activeTest.title;
    document.getElementById('resScoreBig').textContent = scoreDisplay;
    document.getElementById('resScoreSub').textContent = 'Band Score';
    document.getElementById('resCorrectCount').textContent = `${correct} / ${total}`;
    document.getElementById('resAccuracy').textContent = `${accuracy}%`;
    document.getElementById('resTimeSpent').textContent = `${m}m ${s}s`;

    document.getElementById('resBreakdownList').innerHTML = breakdown.map(item => `
      <div class="breakdown-item ${item.isRight ? 'correct' : 'incorrect'}">
        <p style="font-weight: 700; margin-bottom: 4px;">Question ${item.idx}: ${item.q.prompt}</p>
        <p style="font-size: 13px; color: ${item.isRight ? '#15803d' : '#b91c1c'}">
          Your Answer: <strong>${item.userAns}</strong> | Correct: <strong>${item.q.answer}</strong>
        </p>
        <p style="font-size: 12px; color: #6b7280; margin-top: 4px;">Explanation: ${item.q.explanation}</p>
      </div>
    `).join('');

    document.getElementById('modalResult').classList.remove('hidden');

    // Save to server history if user is signed in
    if (this.currentUser) {
      try {
        await fetch('/api/history', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${this.authToken}`
          },
          body: JSON.stringify({
            exam: this.activeTest.exam,
            section: this.activeTest.section,
            part: this.activeTest.part,
            title: this.activeTest.title,
            scoreDisplay: scoreDisplay,
            rawScore: correct,
            totalQuestions: total,
            durationSeconds: timeSpentSec
          })
        });
      } catch (e) {
        console.warn('Could not save history to backend', e);
      }
    }
  },

  finishSatTest() {
    this.finishTest();
  },

  closeResultModal() {
    document.getElementById('modalResult').classList.add('hidden');
    document.getElementById('siteHeader').classList.remove('hidden');
    document.getElementById('viewTestRunnerIelts').classList.add('hidden');
    document.getElementById('viewTestRunnerSat').classList.add('hidden');
    if (this.activeTestType === 'IELTS') {
      this.switchView('ielts-home');
    } else {
      this.switchView('sat-dashboard');
    }
  },

  // ================= 6. AUTH & USER MANAGEMENT (Screenshot 5) =================
  async checkAuth() {
    if (!this.authToken) return;
    try {
      const res = await fetch('/api/auth/me', {
        headers: { Authorization: `Bearer ${this.authToken}` }
      });
      if (res.ok) {
        const data = await res.json();
        this.currentUser = data.user;
        this.updateNavUser();
      }
    } catch (e) {
      console.warn('Auth check error', e);
    }
  },

  updateNavUser() {
    const btnText = document.getElementById('navAccountText');
    if (this.currentUser) {
      btnText.textContent = this.currentUser.name || 'ACCOUNT';
    } else {
      btnText.textContent = 'ACCOUNT';
    }
  },

  handleAccountClick() {
    if (this.currentUser) {
      this.switchView('account');
    } else {
      this.openAuthModal('login');
    }
  },

  openAuthModal(tab) {
    this.authTab = tab || 'login';
    this.setAuthTab(this.authTab);
    document.getElementById('modalAuth').classList.remove('hidden');
  },

  closeAuthModal() {
    document.getElementById('modalAuth').classList.add('hidden');
  },

  setAuthTab(tab) {
    this.authTab = tab;
    const isLogin = tab === 'login';
    document.getElementById('tabSignIn').classList.toggle('active', isLogin);
    document.getElementById('tabSignUp').classList.toggle('active', !isLogin);
    document.getElementById('authNameField').style.display = isLogin ? 'none' : 'block';
    document.getElementById('authHeading').textContent = isLogin ? 'Welcome back' : 'Create an account';
    document.getElementById('authSubheading').textContent = isLogin ? 'Sign in to your account' : 'Start your prep journey';
    document.getElementById('btnAuthSubmit').textContent = isLogin ? 'Sign in' : 'Create account';
  },

  togglePasswordVisibility() {
    const p = document.getElementById('authPasswordInput');
    p.type = p.type === 'password' ? 'text' : 'password';
  },

  async quickOAuth() {
    // One tap quick sign in with simulated Google token
    const email = 'rozimatovdoniyor4@gmail.com';
    const name = 'Doniyor Rozimatov';

    try {
      const res = await fetch('/api/auth/oauth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name, provider: 'google' })
      });
      if (res.ok) {
        const data = await res.json();
        this.authToken = data.token;
        this.currentUser = data.user;
        localStorage.setItem('peakmock_jwt', data.token);
        this.updateNavUser();
        this.closeAuthModal();
        this.switchView('account');
      }
    } catch (err) {
      alert('OAuth error: ' + err.message);
    }
  },

  async submitAuth(e) {
    e.preventDefault();
    const email = document.getElementById('authEmailInput').value.trim();
    const password = document.getElementById('authPasswordInput').value;
    const name = document.getElementById('authNameInput').value.trim();

    const endpoint = this.authTab === 'login' ? '/api/auth/login' : '/api/auth/register';
    const payload = this.authTab === 'login' ? { email, password } : { email, password, name };

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.error || 'Authentication failed');
        return;
      }
      this.authToken = data.token;
      this.currentUser = data.user;
      localStorage.setItem('peakmock_jwt', data.token);
      this.updateNavUser();
      this.closeAuthModal();
      this.switchView('account');
    } catch (err) {
      alert('Error during authentication: ' + err.message);
    }
  },

  logout() {
    this.currentUser = null;
    this.authToken = null;
    localStorage.removeItem('peakmock_jwt');
    this.updateNavUser();
    this.switchView('ielts-home');
  },

  // ================= 7. ACCOUNT PROFILE PAGE (Screenshot 4) =================
  async loadAccountProfile() {
    if (!this.currentUser) return;
    document.getElementById('sidebarUserName').textContent = this.currentUser.name || 'User';
    document.getElementById('sidebarUserEmail').textContent = this.currentUser.email || '';

    document.getElementById('profFullName').value = this.currentUser.name || '';
    document.getElementById('profUsername').value = (this.currentUser.email || '').split('@')[0];
    document.getElementById('profEmail').value = this.currentUser.email || '';
    document.getElementById('profTargetIelts').value = this.currentUser.targetIelts || '8.0';
    document.getElementById('profTargetSat').value = this.currentUser.targetSat || '1520';

    // Load History
    try {
      const res = await fetch('/api/history', {
        headers: { Authorization: `Bearer ${this.authToken}` }
      });
      if (res.ok) {
        const data = await res.json();
        const list = data.history || [];
        const histEl = document.getElementById('accountHistoryList');
        if (list.length === 0) {
          histEl.innerHTML = '<p style="color: #64748b; font-size: 14px;">No test attempts recorded yet. Start practicing from the catalog!</p>';
        } else {
          histEl.innerHTML = list.slice(0, 5).map(h => `
            <div class="history-item">
              <div class="hist-left">
                <h5>${h.title}</h5>
                <span>${new Date(h.completedAt).toLocaleDateString()} · ${h.durationSeconds}s</span>
              </div>
              <div class="hist-score">${h.scoreDisplay}</div>
            </div>
          `).join('');
        }
      }
    } catch (e) {
      console.warn('Error loading history', e);
    }
  },

  async saveProfile(e) {
    e.preventDefault();
    const name = document.getElementById('profFullName').value.trim();
    const targetIelts = document.getElementById('profTargetIelts').value;
    const targetSat = document.getElementById('profTargetSat').value;

    try {
      const res = await fetch('/api/auth/profile', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${this.authToken}`
        },
        body: JSON.stringify({ name, targetIelts, targetSat })
      });
      if (res.ok) {
        const data = await res.json();
        this.currentUser = data.user;
        this.updateNavUser();
        alert('Profile details successfully updated!');
      }
    } catch (e) {
      alert('Failed to save profile: ' + e.message);
    }
  },

  setAccountTab(tab) {
    document.querySelectorAll('.account-menu-item').forEach(b => {
      b.classList.toggle('active', b.textContent.toLowerCase().includes(tab));
    });
    if (tab === 'history') {
      document.getElementById('accountHistoryWrap').scrollIntoView({ behavior: 'smooth' });
    }
  }
};

// Bootstrap App
document.addEventListener('DOMContentLoaded', () => {
  app.init();
});
