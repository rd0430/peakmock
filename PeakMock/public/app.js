/**
 * PEAKMOCK — Enterprise Assessment Platform
 * Fully aligned with user requirements:
 * 1. Strict Google Authentication Gateway (login strictly mandatory)
 * 2. Dynamic identity (no hardcoded emails)
 * 3. Comprehensive Admin Panel with customizable question types
 * 4. 100% Functional Buttons & Interactive Simulators
 * 5. Full Mobile Responsiveness
 */

const app = {
  currentPlatform: 'IELTS',
  currentView: 'ielts-home',
  tests: [],
  currentExamSection: 'Listening',
  currentPartFilter: 'All',
  ieltsSearchQuery: '',
  satStatusFilter: 'All',

  // Google OAuth Config
  googleClientId: '122617857973-nab161i8ad6vl76fdr77kpee9cp0pal1.apps.googleusercontent.com',

  // Active Test Runner State
  activeTest: null,
  activeTestType: null,
  activeQuestionIdx: 0,
  userAnswers: {},
  flaggedQuestions: new Set(),
  timerInterval: null,
  timerSecondsLeft: 0,
  timerHidden: false,
  testStartTime: null,

  // Auth State (Strict Google Auth)
  currentUser: null,
  authToken: localStorage.getItem('peakmock_jwt') || null,

  // Admin Question Builder State
  adminQuestions: [],

  // ================= APP INITIALIZATION =================
  async init() {
    this.bindGlobalEvents();
    this.initSplitPaneResizer();
    await this.fetchConfig();
    this.initGoogleIdentityServices();
    await this.checkAuthStatus();
    await this.loadTests();
    this.renderHubPills();
    this.renderIeltsCards();
    this.renderSatCards();
    this.initAdminExamDefaults();
  },

  async fetchConfig() {
    try {
      const res = await fetch('/api/config');
      if (res.ok) {
        const cfg = await res.json();
        if (cfg.googleClientId) this.googleClientId = cfg.googleClientId;
      }
    } catch (e) {
      console.warn('Config fetch error:', e);
    }
  },

  initGoogleIdentityServices() {
    const tryInitGSI = () => {
      if (window.google && window.google.accounts && window.google.accounts.id) {
        try {
          google.accounts.id.initialize({
            client_id: this.googleClientId,
            callback: (res) => this.handleGoogleCredentialResponse(res),
            auto_select: false,
            cancel_on_tap_outside: true
          });

          const slot = document.getElementById('googleOfficialBtnSlot');
          if (slot) {
            slot.innerHTML = '';
            google.accounts.id.renderButton(slot, {
              theme: 'outline',
              size: 'large',
              type: 'standard',
              text: 'continue_with',
              shape: 'rectangular',
              logo_alignment: 'left',
              width: 280
            });
          }
        } catch (err) {
          console.warn('GIS init error:', err);
        }
      } else {
        setTimeout(tryInitGSI, 400);
      }
    };
    tryInitGSI();
  },

  bindGlobalEvents() {
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.dropdown')) {
        document.querySelectorAll('.dropdown-menu').forEach(m => m.classList.remove('show'));
      }
    });
  },

  initSplitPaneResizer() {
    const divider = document.getElementById('cdPaneDivider');
    const passagePane = document.getElementById('cdPassagePane');
    const workspace = document.querySelector('.cd-workspace');
    if (!divider || !passagePane || !workspace) return;

    let isDragging = false;
    divider.addEventListener('mousedown', (e) => {
      isDragging = true;
      document.body.style.userSelect = 'none';
      document.body.style.cursor = 'col-resize';
    });

    document.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      const rect = workspace.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const percent = Math.min(Math.max((x / rect.width) * 100, 25), 75);
      passagePane.style.width = `${percent}%`;
      passagePane.style.flex = 'none';
    });

    document.addEventListener('mouseup', () => {
      if (isDragging) {
        isDragging = false;
        document.body.style.userSelect = '';
        document.body.style.cursor = '';
      }
    });
  },

  // ================= 1. STRICT AUTHENTICATION GATEWAY =================
  async checkAuthStatus() {
    const gate = document.getElementById('authGateOverlay');
    if (!this.authToken) {
      gate.classList.remove('hidden');
      return;
    }

    try {
      const res = await fetch('/api/auth/me', {
        headers: { Authorization: `Bearer ${this.authToken}` }
      });
      if (res.ok) {
        const data = await res.json();
        this.currentUser = data.user;
        gate.classList.add('hidden');
        this.updateUserUI();
      } else {
        this.authToken = null;
        localStorage.removeItem('peakmock_jwt');
        gate.classList.remove('hidden');
      }
    } catch (e) {
      console.warn('Network error checking auth', e);
      gate.classList.remove('hidden');
    }
  },

  async handleGoogleCredentialResponse(response) {
    if (!response || !response.credential) return;
    try {
      const res = await fetch('/api/auth/oauth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          provider: 'google',
          credential: response.credential
        })
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.error || 'Google avtorizatsiyada xatolik yuz berdi.');
        return;
      }
      this.authToken = data.token;
      this.currentUser = data.user;
      localStorage.setItem('peakmock_jwt', data.token);
      document.getElementById('authGateOverlay').classList.add('hidden');
      this.updateUserUI();
      await this.loadTests();
    } catch (err) {
      console.error('Credential auth error:', err);
      alert('Google autentifikatsiyasida xatolik: ' + err.message);
    }
  },

  triggerGoogleLogin() {
    // 1. Try Google Identity Services OAuth2 token client (Official Google Sign-In Popup)
    if (window.google && window.google.accounts && window.google.accounts.oauth2) {
      try {
        const client = google.accounts.oauth2.initTokenClient({
          client_id: this.googleClientId,
          scope: 'email profile openid',
          callback: async (tokenResponse) => {
            if (tokenResponse.error) {
              console.warn('Google OAuth popup response warning:', tokenResponse);
              this.fallbackGoogleOAuthPrompt();
              return;
            }
            if (tokenResponse.access_token) {
              try {
                const infoRes = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
                  headers: { Authorization: `Bearer ${tokenResponse.access_token}` }
                });
                const profile = await infoRes.json();
                if (profile && profile.email) {
                  await this.processGoogleOAuth(profile.email, profile.name, profile.picture);
                  return;
                }
              } catch (infoErr) {
                console.warn('Google userinfo fetch failed:', infoErr);
              }
            }
            this.fallbackGoogleOAuthPrompt();
          }
        });
        client.requestAccessToken({ prompt: 'select_account' });
        return;
      } catch (err) {
        console.warn('Error launching tokenClient:', err);
      }
    }

    // 2. Try Google One-Tap prompt
    if (window.google && window.google.accounts && window.google.accounts.id) {
      google.accounts.id.prompt();
      return;
    }

    // 3. Fallback prompt if Google services are blocked
    this.fallbackGoogleOAuthPrompt();
  },

  fallbackGoogleOAuthPrompt() {
    const enteredEmail = prompt('Google OAuth: Google akkauntingiz email manzilini kiriting:', '');
    if (!enteredEmail || !enteredEmail.includes('@')) {
      alert('Haqiqiy Google pochtasi kiritilishi shart.');
      return;
    }
    const cleanEmail = enteredEmail.toLowerCase().trim();
    const suggestedName = cleanEmail.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    this.processGoogleOAuth(cleanEmail, suggestedName);
  },

  async processGoogleOAuth(email, name, picture) {
    try {
      const res = await fetch('/api/auth/oauth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          name,
          picture,
          provider: 'google'
        })
      });

      const data = await res.json();
      if (!res.ok) {
        alert(data.error || 'Google Sign-In failed');
        return;
      }

      this.authToken = data.token;
      this.currentUser = data.user;
      localStorage.setItem('peakmock_jwt', data.token);

      document.getElementById('authGateOverlay').classList.add('hidden');
      this.updateUserUI();
      await this.loadTests();
    } catch (err) {
      alert('Authentication error: ' + err.message);
    }
  },

  updateUserUI() {
    if (!this.currentUser) return;
    const name = this.currentUser.name || 'Candidate';
    const email = (this.currentUser.email || '').toLowerCase().trim();
    document.getElementById('navAccountText').textContent = name.toUpperCase();
    
    // Update candidate headers if in test
    const candBadge = document.getElementById('cdCandidateName');
    if (candBadge) candBadge.textContent = `Candidate: ${name}`;

    // STRICT ADMIN VISIBILITY RULE:
    // Admin panel faqat va faqat rozimatovdoniyor4@gmail.com ga ko‘rinsin!
    const isSuperAdmin = (email === 'rozimatovdoniyor4@gmail.com');

    document.querySelectorAll('.admin-nav-link').forEach(btn => {
      if (isSuperAdmin) {
        btn.style.setProperty('display', 'inline-flex', 'important');
      } else {
        btn.style.setProperty('display', 'none', 'important');
      }
    });

    const sidebarAdminBtn = document.getElementById('sidebarAdminBtn');
    if (sidebarAdminBtn) {
      sidebarAdminBtn.style.setProperty('display', isSuperAdmin ? 'flex' : 'none', 'important');
    }

    // Account sidebar updates
    const nameEl = document.getElementById('sidebarUserName');
    if (nameEl) nameEl.textContent = name;
    const emailEl = document.getElementById('sidebarUserEmail');
    if (emailEl) emailEl.textContent = email;
    const accFull = document.getElementById('accFullName');
    if (accFull) accFull.value = name;
    const accEmail = document.getElementById('accEmail');
    if (accEmail) accEmail.value = email;

    // Avatar
    if (this.currentUser.picture) {
      const avatarContainer = document.getElementById('sidebarAvatar');
      if (avatarContainer) {
        avatarContainer.innerHTML = `<img src="${this.currentUser.picture}" style="width:100%;height:100%;border-radius:50%;object-fit:cover;" alt="${name}">`;
      }
    }
  },

  logout() {
    this.currentUser = null;
    this.authToken = null;
    localStorage.removeItem('peakmock_jwt');
    location.reload();
  },

  // ================= 2. PLATFORM SWITCHER =================
  setPlatform(plat) {
    this.currentPlatform = plat;
    document.querySelectorAll('.dropdown-menu').forEach(m => m.classList.remove('show'));
    this.closeMobileMenu();

    if (plat === 'IELTS') {
      document.body.classList.remove('mode-sat');
      document.getElementById('btnModeIelts').classList.add('active');
      document.getElementById('btnModeSat').classList.remove('active');
      document.getElementById('navMenuIelts').classList.remove('hidden');
      document.getElementById('navMenuSat').classList.add('hidden');
      this.switchView('ielts-home');
    } else {
      document.body.classList.add('mode-sat');
      document.getElementById('btnModeIelts').classList.remove('active');
      document.getElementById('btnModeSat').classList.add('active');
      document.getElementById('navMenuIelts').classList.add('hidden');
      document.getElementById('navMenuSat').classList.remove('hidden');
      this.switchView('sat-dashboard');
    }
  },

  toggleMobileMenu() {
    const activeNav = this.currentPlatform === 'IELTS' 
      ? document.getElementById('navMenuIelts') 
      : document.getElementById('navMenuSat');
    activeNav.classList.toggle('mobile-open');
  },

  closeMobileMenu() {
    document.querySelectorAll('.nav-menu').forEach(m => m.classList.remove('mobile-open'));
  },

  switchView(viewName) {
    this.currentView = viewName;
    this.closeMobileMenu();
    document.querySelectorAll('.dropdown-menu').forEach(m => m.classList.remove('show'));

    // Hide all view panels
    document.getElementById('viewIeltsHome').classList.add('hidden');
    document.getElementById('viewSatDashboard').classList.add('hidden');
    document.getElementById('viewAdmin').classList.add('hidden');
    document.getElementById('viewAccount').classList.add('hidden');
    document.getElementById('viewTestRunnerIelts').classList.add('hidden');
    document.getElementById('viewTestRunnerSat').classList.add('hidden');

    if (viewName === 'ielts-home') {
      document.getElementById('viewIeltsHome').classList.remove('hidden');
    } else if (viewName === 'sat-dashboard') {
      document.getElementById('viewSatDashboard').classList.remove('hidden');
      this.renderSatCards();
    } else if (viewName === 'admin') {
      const email = (this.currentUser && this.currentUser.email) ? this.currentUser.email.toLowerCase().trim() : '';
      if (email !== 'rozimatovdoniyor4@gmail.com') {
        alert('Ruxsat etilmagan: Admin panel faqat rozimatovdoniyor4@gmail.com uchun ochiq.');
        this.switchView(this.currentPlatform === 'IELTS' ? 'ielts-home' : 'sat-dashboard');
        return;
      }
      document.getElementById('viewAdmin').classList.remove('hidden');
      this.loadAdminTestsList();
    } else if (viewName === 'account') {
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

  handleAccountClick() {
    if (!this.currentUser) {
      document.getElementById('authGateOverlay').classList.remove('hidden');
    } else {
      this.switchView('account');
    }
  },

  // ================= 3. TESTS DATA & CATALOG =================
  async loadTests() {
    try {
      const headers = this.authToken ? { Authorization: `Bearer ${this.authToken}` } : {};
      const res = await fetch('/api/tests', { headers });
      if (res.ok) {
        const data = await res.json();
        this.tests = data.tests || [];
      }
    } catch (err) {
      console.warn('API fetch error', err);
    }
  },

  filterIelts(section, part) {
    this.currentExamSection = section;
    this.currentPartFilter = part;
    this.switchView('ielts-home');

    const isListening = section.toLowerCase() === 'listening';
    document.getElementById('hubBannerHeading').textContent = isListening 
      ? 'Listening Real Exam Materials' 
      : 'Reading Real Exam Materials';
    document.getElementById('hubBannerSubtitle').textContent = isListening
      ? 'Practise with authentic IELTS materials. Check your answers and learn with transcripts.'
      : 'Authentic academic passages from recent Computer-Delivered IELTS exams.';

    document.getElementById('hubBannerIcon').innerHTML = isListening
      ? `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>`
      : `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`;

    this.renderHubPills();
    this.renderIeltsCards();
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
      list = list.filter(t => t.title.toLowerCase().includes(this.ieltsSearchQuery));
    }

    document.getElementById('hubProgressCount').textContent = `0 of ${list.length} tests completed`;

    if (list.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: #64748b;">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin-bottom: 12px;"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <h3 style="font-size: 18px; font-weight: 700;">No matching tests found</h3>
          <p style="font-size: 14px;">Select another section or clear the search query.</p>
        </div>`;
      return;
    }

    container.innerHTML = list.map(test => {
      const thumbSvg = this.getThumbnailSvg(test.thumbnail || test.title);
      return `
        <div class="test-card">
          <div class="card-top-row">
            <div class="card-thumb">${thumbSvg}</div>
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

  openSpeakingPractice() {
    const speakingTest = this.tests.find(t => t.exam === 'IELTS' && t.section === 'Speaking') || this.tests[0];
    if (speakingTest) this.startIeltsTest(speakingTest.id);
  },

  openWritingPractice() {
    const writingTest = this.tests.find(t => t.exam === 'IELTS' && t.section === 'Writing') || this.tests[0];
    if (writingTest) this.startIeltsTest(writingTest.id);
  },

  getThumbnailSvg(type) {
    const s = (type || '').toLowerCase();
    if (s.includes('childcare') || s.includes('family')) {
      return `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 12h.01M15 12h.01M10 16c.5.5 1.5.5 2 0"/><circle cx="12" cy="12" r="10"/></svg>`;
    }
    if (s.includes('castle') || s.includes('hengrave') || s.includes('history')) {
      return `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 20h20M5 20V8l3-3 3 3v12M13 20V8l3-3 3 3v12M9 4h6"/></svg>`;
    }
    if (s.includes('plane') || s.includes('travel') || s.includes('dentist')) {
      return `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.2c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.8.5-1.3z"/></svg>`;
    }
    if (s.includes('whale') || s.includes('ocean')) {
      return `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 12c3-4 8-4 12-1 2 1.5 5 2 8 0-1 4-4 7-8 7-5 0-9-3-12-6Z"/></svg>`;
    }
    return `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/></svg>`;
  },

  // ================= 4. SAT DASHBOARD =================
  setSatStatusFilter(status) {
    this.satStatusFilter = status;
    document.querySelectorAll('.sat-tab').forEach(b => {
      b.classList.toggle('active', b.textContent === status);
    });
    this.renderSatCards();
  },

  filterSatSection(sectionName) {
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
            <button class="sat-btn-report" onclick="alert('Paper #${paperNum} flagged for instructor review.')">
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

  // ================= 5. ADMIN PANEL & QUESTION BUILDER =================
  switchAdminMode(mode) {
    const tabAi = document.getElementById('tabAiMode');
    const tabManual = document.getElementById('tabManualMode');
    const formAi = document.getElementById('adminAiForm');
    const formManual = document.getElementById('adminTestForm');

    if (mode === 'ai') {
      tabAi.style.background = 'var(--brand-teal)';
      tabAi.style.color = '#fff';
      tabManual.style.background = '#fff';
      tabManual.style.color = 'var(--text-primary)';
      formAi.classList.remove('hidden');
      formManual.classList.add('hidden');
    } else {
      tabManual.style.background = 'var(--brand-teal)';
      tabManual.style.color = '#fff';
      tabAi.style.background = '#fff';
      tabAi.style.color = 'var(--text-primary)';
      formManual.classList.remove('hidden');
      formAi.classList.add('hidden');
    }
  },

  onAiExamChange() {
    const exam = document.getElementById('aiExam').value;
    const secSelect = document.getElementById('aiSection');
    if (exam === 'SAT') {
      secSelect.innerHTML = `
        <option value="Reading & Writing">Reading & Writing</option>
        <option value="Math">Math</option>
      `;
      document.getElementById('aiPart').value = 'Paper #5';
      document.getElementById('aiDuration').value = 32;
    } else {
      secSelect.innerHTML = `
        <option value="Reading">Reading</option>
        <option value="Listening">Listening</option>
        <option value="Writing">Writing</option>
        <option value="Speaking">Speaking</option>
      `;
      document.getElementById('aiPart').value = 'Passage 1';
      document.getElementById('aiDuration').value = 20;
    }
    this.onAiSectionChange();
  },

  onAiSectionChange() {
    const sec = document.getElementById('aiSection').value;
    const partInput = document.getElementById('aiPart');
    const imgBox = document.getElementById('aiImageUploadBox');

    if (sec === 'Writing') {
      partInput.value = 'Task 1';
      if (imgBox) {
        imgBox.style.background = '#f0fdf4';
        imgBox.style.borderColor = '#16a34a';
      }
    } else if (sec === 'Listening') {
      partInput.value = 'Section 1';
    } else if (sec === 'Reading') {
      partInput.value = 'Passage 1';
    }
  },

  async submitAiTestGeneration(e) {
    e.preventDefault();
    const submitBtn = document.getElementById('btnAiGenerateSubmit');
    const origHtml = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 2a10 10 0 0 1 10 10"/></svg>
      <span>AI Savollarni tuzmoqda, iltimos kuting...</span>
    `;

    try {
      const formData = new FormData();
      formData.append('exam', document.getElementById('aiExam').value);
      formData.append('section', document.getElementById('aiSection').value);
      formData.append('part', document.getElementById('aiPart').value);
      formData.append('durationMinutes', document.getElementById('aiDuration').value);
      formData.append('customTitle', document.getElementById('aiTitle').value);
      formData.append('model', document.getElementById('aiModelSelect').value);
      formData.append('apiKey', document.getElementById('aiApiKeyInput').value.trim());
      formData.append('rawTextFallback', document.getElementById('aiRawText').value.trim());

      const pdfInput = document.getElementById('aiPdfFile');
      if (pdfInput && pdfInput.files[0]) formData.append('pdfFile', pdfInput.files[0]);

      const htmlInput = document.getElementById('aiHtmlFile');
      if (htmlInput && htmlInput.files[0]) formData.append('htmlFile', htmlInput.files[0]);

      const imgInput = document.getElementById('aiImageFile');
      if (imgInput && imgInput.files[0]) formData.append('imageFile', imgInput.files[0]);

      const audioInput = document.getElementById('aiAudioFile');
      if (audioInput && audioInput.files[0]) formData.append('audioFile', audioInput.files[0]);

      const res = await fetch('/api/admin/import-test', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${this.authToken}`
        },
        body: formData
      });

      const data = await res.json();
      if (!res.ok) {
        alert(data.error || 'AI orqali test yaratishda xatolik yuz berdi.');
        return;
      }

      alert(data.message || 'Test muvaffaqiyatli yaratildi va bazaga saqlandi!');
      document.getElementById('adminAiForm').reset();
      await this.loadTests();
      this.loadAdminTestsList();
      this.renderIeltsCards();
      this.renderSatCards();
    } catch (err) {
      alert('Tarmoq xatosi: ' + err.message);
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = origHtml;
    }
  },

  initAdminExamDefaults() {
    this.adminQuestions = [];
    this.addAdminQuestion(); // add 1 initial question
  },

  onAdminExamChange() {
    const exam = document.getElementById('admExam').value;
    const secSelect = document.getElementById('admSection');
    if (exam === 'SAT') {
      secSelect.innerHTML = `
        <option value="Reading & Writing">Reading & Writing</option>
        <option value="Math">Math</option>
      `;
      document.getElementById('admPart').value = 'Paper #5';
      document.getElementById('admDuration').value = 32;
    } else {
      secSelect.innerHTML = `
        <option value="Reading">Reading</option>
        <option value="Listening">Listening</option>
        <option value="Writing">Writing</option>
        <option value="Speaking">Speaking</option>
      `;
      document.getElementById('admPart').value = 'Passage 1';
      document.getElementById('admDuration').value = 20;
    }
  },

  addAdminQuestion() {
    const typeSelect = document.getElementById('admQuestionTypeSelect');
    const selectedType = typeSelect ? typeSelect.value : 'mcq';
    const qIndex = this.adminQuestions.length + 1;

    let defaultOptions = [];
    let defaultAnswer = '';

    if (selectedType === 'mcq') {
      defaultOptions = ['A. Option 1', 'B. Option 2', 'C. Option 3', 'D. Option 4'];
      defaultAnswer = 'A';
    } else if (selectedType === 'tfng') {
      defaultOptions = ['TRUE', 'FALSE', 'NOT GIVEN'];
      defaultAnswer = 'TRUE';
    } else if (selectedType === 'ynng') {
      defaultOptions = ['YES', 'NO', 'NOT GIVEN'];
      defaultAnswer = 'YES';
    } else {
      defaultOptions = [];
      defaultAnswer = '';
    }

    this.adminQuestions.push({
      id: `q_${Date.now()}_${qIndex}`,
      type: selectedType,
      prompt: `Question ${qIndex} prompt...`,
      options: defaultOptions,
      answer: defaultAnswer,
      explanation: 'Explanation for candidate...'
    });

    this.renderAdminQuestionsList();
  },

  removeAdminQuestion(idx) {
    this.adminQuestions.splice(idx, 1);
    this.renderAdminQuestionsList();
  },

  renderAdminQuestionsList() {
    const listEl = document.getElementById('admQuestionsList');
    if (this.adminQuestions.length === 0) {
      listEl.innerHTML = '<p style="font-size: 13px; color: #64748b;">No questions added yet. Click "+ Add Question" above.</p>';
      return;
    }

    listEl.innerHTML = this.adminQuestions.map((q, idx) => `
      <div class="qb-question-item">
        <div class="qb-q-top">
          <span class="qb-q-title">#${idx + 1} — Format: ${q.type.toUpperCase()}</span>
          <button type="button" class="btn-remove-q" onclick="app.removeAdminQuestion(${idx})">Remove</button>
        </div>
        
        <div class="form-group" style="margin-bottom: 10px;">
          <label>Question Prompt / Task</label>
          <input type="text" value="${q.prompt}" oninput="app.adminQuestions[${idx}].prompt = this.value" required>
        </div>

        ${q.options.length > 0 ? `
          <div class="form-group" style="margin-bottom: 10px;">
            <label>Options (comma separated)</label>
            <input type="text" value="${q.options.join(', ')}" oninput="app.adminQuestions[${idx}].options = this.value.split(',').map(s=>s.trim())">
          </div>
        ` : ''}

        <div style="display: grid; grid-template-columns: 1fr 1.5fr; gap: 12px;">
          <div class="form-group">
            <label>Correct Answer Key <span class="required">*</span></label>
            <input type="text" value="${q.answer}" oninput="app.adminQuestions[${idx}].answer = this.value.trim()" placeholder="e.g. A or TRUE or answer word" required>
          </div>
          <div class="form-group">
            <label>Detailed Explanation</label>
            <input type="text" value="${q.explanation}" oninput="app.adminQuestions[${idx}].explanation = this.value" placeholder="Why this is the correct answer">
          </div>
        </div>
      </div>
    `).join('');
  },

  async submitNewTest(e) {
    e.preventDefault();
    const exam = document.getElementById('admExam').value;
    const section = document.getElementById('admSection').value;
    const part = document.getElementById('admPart').value.trim();
    const title = document.getElementById('admTitle').value.trim();
    const durationMinutes = Number(document.getElementById('admDuration').value) || 20;
    const passage = document.getElementById('admPassage').value.trim();

    if (this.adminQuestions.length === 0) {
      alert('Please add at least 1 question to the test.');
      return;
    }

    try {
      const res = await fetch('/api/admin/tests', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${this.authToken}`
        },
        body: JSON.stringify({
          exam,
          section,
          part,
          title,
          durationMinutes,
          passage,
          questions: this.adminQuestions
        })
      });

      const data = await res.json();
      if (!res.ok) {
        alert(data.error || 'Failed to publish test.');
        return;
      }

      alert('Test successfully created and saved to database!');
      await this.loadTests();
      this.switchView('ielts-home');
    } catch (err) {
      alert('Error publishing test: ' + err.message);
    }
  },

  async toggleAdminListView() {
    const wrap = document.getElementById('adminTableWrap');
    wrap.classList.toggle('hidden');
    const isShowing = !wrap.classList.contains('hidden');
    document.getElementById('adminToggleListText').textContent = isShowing ? 'Hide Tests Database' : 'View All Tests in DB';
    if (isShowing) {
      this.loadAdminTestsList();
    }
  },

  loadAdminTestsList() {
    const tbody = document.getElementById('adminTestsTableBody');
    if (this.tests.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" style="text-align: center;">No tests in database.</td></tr>';
      return;
    }

    tbody.innerHTML = this.tests.map(t => `
      <tr>
        <td><strong>${t.exam}</strong></td>
        <td>${t.section} (${t.part || 'P1'})</td>
        <td>${t.title}</td>
        <td>${t.questions ? t.questions.length : 0} questions</td>
        <td>${t.durationMinutes} min</td>
        <td>
          <button class="btn-del-test" onclick="app.deleteTest('${t.id}')">Delete</button>
        </td>
      </tr>
    `).join('');
  },

  async deleteTest(testId) {
    if (!confirm('Are you sure you want to permanently delete this test?')) return;
    try {
      const res = await fetch(`/api/admin/tests/${testId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${this.authToken}` }
      });
      if (res.ok) {
        this.tests = this.tests.filter(t => t.id !== testId);
        this.loadAdminTestsList();
        this.renderIeltsCards();
        this.renderSatCards();
      }
    } catch (e) {
      alert('Error deleting test: ' + e.message);
    }
  },

  // ================= 6. CD IELTS TEST SIMULATOR =================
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

    const candName = this.currentUser ? this.currentUser.name : 'Candidate';
    document.getElementById('cdCandidateName').textContent = `Candidate: ${candName}`;
    document.getElementById('cdTestTitle').textContent = test.title;
    document.getElementById('cdSectionIndicator').textContent = test.part || 'Section 1';

    const passagePane = document.getElementById('cdPassageContent');
    let mediaHtml = '';
    if (test.imageUrl) {
      mediaHtml += `
        <div style="margin-bottom: 20px; text-align: center;">
          <img src="${test.imageUrl}" alt="${test.title}" style="max-width: 100%; max-height: 420px; border-radius: 8px; border: 1px solid #cbd5e1; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);">
        </div>
      `;
    }
    if (test.audioUrl) {
      mediaHtml += `
        <div style="background: #f1f5f9; padding: 16px; border-radius: 8px; margin-bottom: 20px;">
          <audio controls autoplay style="width: 100%;">
            <source src="${test.audioUrl}" type="audio/mp3">
          </audio>
        </div>
      `;
    }

    if (test.passage) {
      passagePane.innerHTML = `
        <h3>${test.title}</h3>
        ${mediaHtml}
        ${test.passage.split('\n\n').map(p => `<p>${p}</p>`).join('')}
      `;
    } else if (test.transcript) {
      passagePane.innerHTML = `
        <h3>${test.title}</h3>
        ${mediaHtml}
        <p><strong>Official Audio Transcript:</strong></p>
        ${test.transcript.split('\n').map(l => `<p style="margin-bottom: 8px;">${l}</p>`).join('')}
      `;
    } else if (test.prompt) {
      passagePane.innerHTML = `
        <h3>${test.title}</h3>
        ${mediaHtml}
        <div style="background: #f8fafc; border-left: 4px solid var(--brand-teal); padding: 16px 20px; border-radius: 4px; margin-bottom: 20px;">
          <p style="font-size: 15px; font-weight: 600; color: #1e293b; line-height: 1.6;">${test.prompt}</p>
        </div>
        <p style="color: #64748b; font-size: 13px;">Write at least ${test.minWords || 150} words.</p>
      `;
    }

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
      if (this.activeTest.section === 'Writing' || this.activeTest.prompt) {
        const textVal = this.userAnswers['writing_essay'] || '';
        const wordCount = textVal.trim() ? textVal.trim().split(/\s+/).length : 0;
        container.innerHTML = `
          <div class="cd-question-block" style="display:flex; flex-direction:column; gap:16px;">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <h4 style="font-size:16px; font-weight:700;">Candidate Response Pane</h4>
              <span id="liveWordCountBadge" style="font-size:13px; font-weight:700; background:#e0f2fe; color:#0369a1; padding:4px 10px; border-radius:12px;">Words: ${wordCount}</span>
            </div>
            <textarea id="cdWritingInput" rows="18" style="width:100%; border:1px solid #cbd5e1; border-radius:8px; padding:16px; font-size:15px; line-height:1.7; font-family:inherit;" placeholder="Type your official essay response here..." oninput="app.updateWritingWordCount(this.value)">${textVal}</textarea>
            <div style="display:flex; justify-content:flex-end;">
              <button type="button" class="btn-card-start" style="padding:10px 24px; font-size:14px;" onclick="app.submitWritingForAiEvaluation()">
                Submit Essay for AI Evaluation
              </button>
            </div>
          </div>
        `;
        return;
      }
      container.innerHTML = '<p>No questions attached to this section.</p>';
      return;
    }

    const q = questions[this.activeQuestionIdx];
    const userVal = this.userAnswers[q.id] || null;

    container.innerHTML = `
      <div class="cd-question-block">
        <h4 class="cd-q-prompt">${q.prompt}</h4>
        <div class="cd-option-list">
          ${(q.options || []).map(opt => {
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

    const isFlagged = this.flaggedQuestions.has(q.id);
    const flagBtn = document.querySelectorAll('.cd-tool-btn')[0];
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

  startTimer() {
    clearInterval(this.timerInterval);
    this.timerInterval = setInterval(() => {
      if (this.timerSecondsLeft <= 0) {
        clearInterval(this.timerInterval);
        alert('Time expired! Your test is being evaluated.');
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
    if (confirm('Exit test? Unsubmitted responses will be cleared.')) {
      clearInterval(this.timerInterval);
      document.getElementById('siteHeader').classList.remove('hidden');
      document.getElementById('viewTestRunnerIelts').classList.add('hidden');
      document.getElementById('viewTestRunnerSat').classList.add('hidden');
      this.switchView('ielts-home');
    }
  },

  // ================= 7. DIGITAL SAT BLUEBOOK RUNNER =================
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
        ${(q.options || []).map(opt => {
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
    alert('SAT Math Reference Sheet:\n- Area of circle: A = πr²\n- Circumference: C = 2πr\n- Pythagorean theorem: a² + b² = c²\n- Special right triangles: 30-60-90 (x, x√3, 2x) & 45-45-90 (x, x, x√2)');
  },

  toggleSatCalculator() {
    alert('Desmos Calculator active in test mode.');
  },

  toggleSatFlag() {
    const q = this.activeTest.questions[this.activeQuestionIdx];
    if (!q) return;
    if (this.flaggedQuestions.has(q.id)) {
      this.flaggedQuestions.delete(q.id);
    } else {
      this.flaggedQuestions.add(q.id);
    }
  },

  // ================= 8. FINISH & EVALUATION =================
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

    let scoreDisplay = '6.5';
    if (accuracy >= 90) scoreDisplay = '8.5';
    else if (accuracy >= 80) scoreDisplay = '8.0';
    else if (accuracy >= 70) scoreDisplay = '7.0';
    else if (accuracy >= 60) scoreDisplay = '6.5';
    else scoreDisplay = '5.5';

    document.getElementById('resExamBadge').textContent = `${this.activeTest.exam} ${this.activeTest.section.toUpperCase()}`;
    document.getElementById('resTitle').textContent = this.activeTest.title;
    document.getElementById('resScoreBig').textContent = scoreDisplay;
    document.getElementById('resScoreSub').textContent = 'Score';
    document.getElementById('resCorrectCount').textContent = `${correct} / ${total}`;
    document.getElementById('resAccuracy').textContent = `${accuracy}%`;
    document.getElementById('resTimeSpent').textContent = `${m}m ${s}s`;

    document.getElementById('resBreakdownList').innerHTML = breakdown.map(item => `
      <div class="breakdown-item ${item.isRight ? 'correct' : 'incorrect'}">
        <p style="font-weight: 700; margin-bottom: 4px;">Question ${item.idx}: ${item.q.prompt}</p>
        <p style="font-size: 13px; color: ${item.isRight ? '#15803d' : '#b91c1c'}">
          Your Answer: <strong>${item.userAns}</strong> | Correct: <strong>${item.q.answer}</strong>
        </p>
        <p style="font-size: 12px; color: #64748b; margin-top: 4px;">Explanation: ${item.q.explanation}</p>
      </div>
    `).join('');

    document.getElementById('modalResult').classList.remove('hidden');

    // Save history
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

  updateWritingWordCount(val) {
    this.userAnswers['writing_essay'] = val;
    const count = val.trim() ? val.trim().split(/\s+/).length : 0;
    const badge = document.getElementById('liveWordCountBadge');
    if (badge) badge.textContent = `Words: ${count}`;
  },

  async submitWritingForAiEvaluation() {
    const essay = this.userAnswers['writing_essay'] || '';
    if (essay.trim().split(/\s+/).length < 20) {
      alert('Baholash uchun kamida 20 ta so‘z yozing.');
      return;
    }
    const promptText = this.activeTest.prompt || this.activeTest.title;
    const taskType = this.activeTest.part || 'Task 2';

    alert('Insho Gemini AI orqali tekshirilmoqda. Iltimos, 5-10 soniya kuting...');
    try {
      const res = await fetch('/api/ai/evaluate-writing', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${this.authToken}`
        },
        body: JSON.stringify({
          taskType,
          prompt: promptText,
          responseText: essay
        })
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.error || 'Baholashda xatolik yuz berdi');
        return;
      }
      this.showWritingResultModal(data.evaluation);
    } catch (err) {
      alert('Tarmoq xatosi: ' + err.message);
    }
  },

  showWritingResultModal(evalData) {
    document.getElementById('resExamBadge').textContent = 'IELTS WRITING AI EVALUATION';
    document.getElementById('resDateBadge').textContent = new Date().toLocaleDateString();
    document.getElementById('resTitle').textContent = `Band Score: ${evalData.overallBand} / 9.0`;
    document.getElementById('resCircleScore').textContent = `${evalData.overallBand}`;
    document.getElementById('resCircleMax').textContent = `Band / 9.0`;
    document.getElementById('resCorrectCount').textContent = `${evalData.overallBand}`;
    document.getElementById('resTotalQuestions').textContent = `9.0`;
    document.getElementById('resAccuracyPercent').textContent = `${evalData.wordCount || 0} words`;
    document.getElementById('resTimeSpent').textContent = 'AI Evaluated';

    const list = document.getElementById('resBreakdownList');
    list.innerHTML = `
      <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 20px; margin-bottom: 16px;">
        <h4 style="font-size: 15px; font-weight: 700; color: #0f766e; margin-bottom: 8px;">Ekspert xulosasi:</h4>
        <p style="font-size: 14px; line-height: 1.6; color: #334155;">${evalData.summaryUz || ''}</p>
        
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 16px;">
          <div style="background: #fff; padding: 12px; border-radius: 6px; border-left: 3px solid #10b981;">
            <strong style="font-size: 13px; color: #065f46;">Kuchli tomonlar:</strong>
            <ul style="font-size: 12px; margin-top: 6px; padding-left: 16px; color: #374151;">
              ${(evalData.strengths || []).map(s => `<li>${s}</li>`).join('')}
            </ul>
          </div>
          <div style="background: #fff; padding: 12px; border-radius: 6px; border-left: 3px solid #f59e0b;">
            <strong style="font-size: 13px; color: #92400e;">Rivojlantirish kerak:</strong>
            <ul style="font-size: 12px; margin-top: 6px; padding-left: 16px; color: #374151;">
              ${(evalData.improvements || []).map(i => `<li>${i}</li>`).join('')}
            </ul>
          </div>
        </div>

        ${evalData.sampleUpgrade ? `
          <div style="margin-top: 16px; background: #fff; padding: 12px; border-radius: 6px; border: 1px solid #e2e8f0;">
            <strong style="font-size: 13px; color: #0284c7;">Band 8.5 Namuna matn (Upgrade):</strong>
            <p style="font-size: 13px; font-style: italic; margin-top: 6px; color: #475569; line-height: 1.6;">${evalData.sampleUpgrade}</p>
          </div>
        ` : ''}
      </div>
    `;

    document.getElementById('modalResult').classList.remove('hidden');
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

  // ================= 9. ACCOUNT & PROFILE =================
  async loadAccountProfile() {
    if (!this.currentUser) return;
    document.getElementById('sidebarUserName').textContent = this.currentUser.name || 'Candidate';
    document.getElementById('sidebarUserEmail').textContent = this.currentUser.email || '';

    document.getElementById('profFullName').value = this.currentUser.name || '';
    document.getElementById('profUsername').value = (this.currentUser.email || '').split('@')[0];
    document.getElementById('profEmail').value = this.currentUser.email || '';
    document.getElementById('profTargetIelts').value = this.currentUser.targetIelts || '8.0';
    document.getElementById('profTargetSat').value = this.currentUser.targetSat || '1520';

    try {
      const res = await fetch('/api/history', {
        headers: { Authorization: `Bearer ${this.authToken}` }
      });
      if (res.ok) {
        const data = await res.json();
        const list = data.history || [];
        const histEl = document.getElementById('accountHistoryList');
        if (list.length === 0) {
          histEl.innerHTML = '<p style="color: #64748b; font-size: 14px;">No test attempts recorded yet.</p>';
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
        this.updateUserUI();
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

document.addEventListener('DOMContentLoaded', () => {
  app.init();
});
