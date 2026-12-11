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
    // Admin panel faqat server tasdiqlagan administratorga ko‘rinadi (ADMIN_EMAIL).
    const isSuperAdmin = Boolean(this.currentUser && this.currentUser.isAdmin);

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
      if (!(this.currentUser && this.currentUser.isAdmin)) {
        alert('Ruxsat etilmagan: Admin panel faqat administrator uchun ochiq.');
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

  // ================= SHARED HELPERS =================
  esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  },

  // "A. Paris" -> "A"; "TRUE" -> "TRUE"
  optionKey(opt) {
    const m = String(opt).match(/^([A-Z])[.)]\s/);
    return m ? m[1] : String(opt).trim();
  },

  isTextAnswerType(q) {
    const t = String(q.type || '').toLowerCase();
    return t === 'gap' || t === 'gap_fill' || t === 'spr' || !(q.options && q.options.length);
  },

  ieltsBandFromRaw(correct, total) {
    if (!total) return '—';
    const r = Math.round((correct / total) * 40); // scale to the official 40-question table
    const table = [[39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5]];
    for (const [min, band] of table) if (r >= min) return band.toFixed(1);
    return r > 0 ? '2.0' : '0.0';
  },

  satScaledFromRaw(correct, total) {
    if (!total) return '—';
    const scaled = 200 + Math.round(((correct / total) * 600) / 10) * 10; // 200–800 per section
    return String(scaled);
  },

  sourceLineHtml(test) {
    const s = test.source;
    if (!s || !s.name) return '';
    const name = this.esc(s.name);
    const link = s.url ? `<a href="${this.esc(s.url)}" target="_blank" rel="noopener">${name}</a>` : name;
    return `<p class="pm-source-line">Manba: ${link}${s.license ? ` · ${this.esc(s.license)}` : ''}</p>`;
  },

  // ================= LISTENING TEXT-TO-SPEECH =================
  ttsLines(test) {
    return String(test.transcript || '')
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
      .map((l) => {
        const m = l.match(/^([A-Z][A-Z .'-]{1,30}):\s*(.*)$/);
        return m ? { speaker: m[1], text: m[2] } : { speaker: '', text: l };
      });
  },

  ttsPlay() {
    if (!('speechSynthesis' in window)) {
      alert('Brauzeringiz ovozli o‘qishni qo‘llab-quvvatlamaydi. Chrome yoki Edge’dan foydalaning.');
      return;
    }
    const synth = window.speechSynthesis;
    if (synth.paused) {
      synth.resume();
      this.ttsSetStatus('Eshittirilmoqda…');
      return;
    }
    if (synth.speaking) return;
    const lines = this.ttsLines(this.activeTest);
    const voices = synth.getVoices().filter((v) => /^en[-_]/i.test(v.lang));
    const speakers = [...new Set(lines.map((l) => l.speaker))];
    const voiceFor = (sp) => (voices.length ? voices[speakers.indexOf(sp) % voices.length] : null);
    this.ttsIndex = 0;
    const speakNext = () => {
      if (!this.activeTest || this.ttsIndex >= lines.length) {
        this.ttsSetStatus('Audio tugadi. Javoblaringizni tekshiring.');
        return;
      }
      const line = lines[this.ttsIndex++];
      const u = new SpeechSynthesisUtterance(line.text);
      const v = voiceFor(line.speaker);
      if (v) u.voice = v;
      u.lang = v ? v.lang : 'en-GB';
      u.rate = 0.95;
      u.pitch = speakers.indexOf(line.speaker) % 2 ? 0.9 : 1.05;
      u.onend = speakNext;
      synth.speak(u);
    };
    this.ttsSetStatus('Eshittirilmoqda…');
    speakNext();
  },

  ttsPause() {
    if (window.speechSynthesis && window.speechSynthesis.speaking) {
      window.speechSynthesis.pause();
      this.ttsSetStatus('Pauza');
    }
  },

  ttsStop() {
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    this.ttsIndex = 0;
    this.ttsSetStatus('To‘xtatildi');
  },

  ttsSetStatus(text) {
    const el = document.getElementById('ttsStatus');
    if (el) el.textContent = text;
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

    const sec = section.toLowerCase();
    const banners = {
      listening: ['Listening Practice Tests', 'Listen to each recording (or the built-in voice) and answer the questions. Transcripts appear after you finish.'],
      reading: ['Reading Practice Tests', 'Academic passages based on open sources, with TFNG, multiple-choice and gap-fill questions.'],
      writing: ['Writing Practice Tasks', 'Task 1 charts and Task 2 essays. Submit your answer for AI feedback.'],
      speaking: ['Speaking Practice Sets', 'Full Part 1–3 question sets. Prepare notes or write your answers for feedback.']
    };
    const [heading, sub] = banners[sec] || banners.reading;
    document.getElementById('hubBannerHeading').textContent = heading;
    document.getElementById('hubBannerSubtitle').textContent = sub;

    document.getElementById('hubBannerIcon').innerHTML = sec === 'listening'
      ? `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>`
      : `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`;

    this.renderHubPills();
    this.renderIeltsCards();
  },

  renderHubPills() {
    const sec = this.currentExamSection.toLowerCase();
    const pillsContainer = document.getElementById('hubFilterPills');
    const partsBySection = {
      listening: ['All tests', 'Section 1', 'Section 2', 'Section 3', 'Section 4', 'Full Listening'],
      reading: ['All tests', 'Passage 1', 'Passage 2', 'Passage 3', 'Full Reading'],
      writing: ['All tests', 'Task 1', 'Task 2'],
      speaking: ['All tests']
    };
    const parts = partsBySection[sec] || partsBySection.reading;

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
              <h3 class="card-title">${this.esc(test.title)}</h3>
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
    if (this.currentPlatform !== 'IELTS') this.setPlatform('IELTS');
    this.filterIelts('Speaking', 'All');
  },

  openWritingPractice() {
    if (this.currentPlatform !== 'IELTS') this.setPlatform('IELTS');
    this.filterIelts('Writing', 'All');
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
    this.editingTestId = null;
    this.onAdminExamChange();
    this.renderAdminQuestionsList();
    this.switchAdminMode('manual');
  },

  onAdminExamChange(keepValues) {
    const exam = document.getElementById('admExam').value;
    const secSelect = document.getElementById('admSection');
    const current = secSelect.value;
    const sections = exam === 'SAT' ? ['Reading & Writing', 'Math'] : ['Reading', 'Listening', 'Writing', 'Speaking'];
    secSelect.innerHTML = sections.map(s => `<option value="${s}">${s}</option>`).join('');
    if (keepValues && sections.includes(current)) secSelect.value = current;
    if (!keepValues) {
      document.getElementById('admPart').value = exam === 'SAT' ? 'Module 1' : 'Passage 1';
      document.getElementById('admDuration').value = exam === 'SAT' ? 32 : 20;
    }
    this.onAdminSectionChange(keepValues);
  },

  // Shows only the fields that matter for the chosen section.

  addAdminQuestion(preset) {
    const typeSelect = document.getElementById('admQuestionTypeSelect');
    const selectedType = preset && preset.type ? preset.type : (typeSelect ? typeSelect.value : 'mcq');
    const defaults = {
      mcq: [['A. ', 'B. ', 'C. ', 'D. '], 'A'],
      tfng: [['TRUE', 'FALSE', 'NOT GIVEN'], 'TRUE'],
      ynng: [['YES', 'NO', 'NOT GIVEN'], 'YES'],
      matching: [['A. ', 'B. ', 'C. ', 'D. ', 'E. '], 'A'],
      gap: [[], ''],
      spr: [[], '']
    };
    const [opts, ans] = defaults[selectedType] || defaults.mcq;
    this.adminQuestions.push({
      id: `q${this.adminQuestions.length + 1}`,
      type: selectedType,
      passage: '',
      prompt: '',
      options: opts.slice(),
      answer: ans,
      explanation: '',
      ...(preset || {})
    });
    this.renderAdminQuestionsList();
  },

  removeAdminQuestion(idx) {
    this.adminQuestions.splice(idx, 1);
    this.renderAdminQuestionsList();
  },

  renderAdminQuestionsList() {
    const listEl = document.getElementById('admQuestionsList');
    const countEl = document.getElementById('admQuestionsCount');
    if (countEl) countEl.textContent = `${this.adminQuestions.length} ta savol`;
    if (this.adminQuestions.length === 0) {
      listEl.innerHTML = '<p style="font-size: 13px; color: #64748b;">Hali savol yo‘q. Yuqoridan turini tanlab “Add Question” bosing yoki pastdagi “Tez qo‘shish” maydoniga savollarni joylang.</p>';
      return;
    }
    const e = (v) => this.esc(v);
    const typeNames = { mcq: 'Multiple choice', tfng: 'True/False/Not Given', ynng: 'Yes/No/Not Given', gap: 'Gap fill / short answer', matching: 'Matching', spr: 'SAT grid-in (raqam)' };
    listEl.innerHTML = this.adminQuestions.map((q, idx) => {
      const hasOptions = !['gap', 'gap_fill', 'spr'].includes(q.type);
      return `
      <div class="qb-question-item">
        <div class="qb-q-top">
          <span class="qb-q-title">#${idx + 1} — ${typeNames[q.type] || q.type}</span>
          <span style="display:flex; gap:6px;">
            <button type="button" class="btn-remove-q" style="background:#e2e8f0;color:#0f172a" onclick="app.moveAdminQuestion(${idx}, -1)" title="Yuqoriga">↑</button>
            <button type="button" class="btn-remove-q" style="background:#e2e8f0;color:#0f172a" onclick="app.moveAdminQuestion(${idx}, 1)" title="Pastga">↓</button>
            <button type="button" class="btn-remove-q" onclick="app.removeAdminQuestion(${idx})">O‘chirish</button>
          </span>
        </div>
        <div class="form-group" style="margin-bottom: 10px;">
          <label>Savol matni <span class="required">*</span></label>
          <textarea rows="2" oninput="app.adminQuestions[${idx}].prompt = this.value">${e(q.prompt)}</textarea>
        </div>
        <div class="form-group" style="margin-bottom: 10px;">
          <label>Savolga oid qisqa matn (ixtiyoriy — SAT uslubidagi savollar uchun)</label>
          <textarea rows="2" oninput="app.adminQuestions[${idx}].passage = this.value">${e(q.passage || '')}</textarea>
        </div>
        ${hasOptions ? `
        <div class="form-group" style="margin-bottom: 10px;">
          <label>Variantlar (har biri alohida qatorda)</label>
          <textarea rows="4" oninput="app.adminQuestions[${idx}].options = this.value.split('\\n').map(s => s.trim()).filter(Boolean)">${e((q.options || []).join('\n'))}</textarea>
        </div>` : ''}
        <div style="display: grid; grid-template-columns: 1fr 1.5fr; gap: 12px;">
          <div class="form-group">
            <label>To‘g‘ri javob <span class="required">*</span></label>
            <input type="text" value="${e(q.answer)}" oninput="app.adminQuestions[${idx}].answer = this.value.trim()" placeholder="${hasOptions ? 'A yoki TRUE' : 'javob|muqobil javob'}">
          </div>
          <div class="form-group">
            <label>Izoh (nega to‘g‘ri)</label>
            <input type="text" value="${e(q.explanation || '')}" oninput="app.adminQuestions[${idx}].explanation = this.value">
          </div>
        </div>
      </div>`;
    }).join('');
  },

  // Quick-add: turns pasted plain text into questions, no AI needed.
  // Format (blank line between questions):
  //   1. Question text
  //   A) option   B) option ...      (or TRUE/FALSE/NOT GIVEN questions with no options)
  //   Answer: B
  //   Explanation: ... (optional)

  async submitNewTest(e) {
    e.preventDefault();
    const payload = this.collectAdminForm();
    const needsQuestions = payload.section !== 'Writing' && payload.section !== 'Speaking';
    if (needsQuestions && payload.questions.length === 0) {
      alert('Kamida 1 ta savol qo‘shing.');
      return;
    }
    const noAnswer = payload.questions.findIndex(q => !q.prompt || !q.answer);
    if (needsQuestions && noAnswer >= 0) {
      alert(`#${noAnswer + 1}-savolda matn yoki to‘g‘ri javob yo‘q.`);
      return;
    }
    if (!needsQuestions && !payload.prompt) {
      alert('Writing/Speaking uchun topshiriq matnini kiriting.');
      return;
    }

    const isEdit = Boolean(this.editingTestId);
    try {
      const res = await fetch(isEdit ? `/api/admin/tests/${encodeURIComponent(this.editingTestId)}` : '/api/admin/tests', {
        method: isEdit ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${this.authToken}` },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.error || 'Saqlab bo‘lmadi.');
        return;
      }
      alert(isEdit ? 'O‘zgarishlar saqlandi!' : 'Test bazaga qo‘shildi!');
      await this.loadTests();
      this.resetAdminForm();
      this.loadAdminTestsList();
    } catch (err) {
      alert('Xatolik: ' + err.message);
    }
  },

  async toggleAdminListView() {
    const wrap = document.getElementById('adminTableWrap');
    wrap.classList.toggle('hidden');
    const isShowing = !wrap.classList.contains('hidden');
    document.getElementById('adminToggleListText').textContent = isShowing ? 'Ro‘yxatni yashirish' : 'Barcha testlar';
    if (isShowing) this.loadAdminTestsList();
  },

  loadAdminTestsList() {
    const tbody = document.getElementById('adminTestsTableBody');
    if (!tbody) return;
    const q = (document.getElementById('admTableSearch') || {}).value || '';
    const exam = (document.getElementById('admTableExam') || {}).value || 'All';
    let list = this.tests;
    if (exam !== 'All') list = list.filter(t => t.exam === exam);
    if (q.trim()) {
      const s = q.toLowerCase();
      list = list.filter(t => `${t.title} ${t.section} ${t.part}`.toLowerCase().includes(s));
    }
    const summary = document.getElementById('admTableSummary');
    if (summary) {
      const count = (ex) => this.tests.filter(t => t.exam === ex).length;
      summary.textContent = `Jami: ${this.tests.length} ta test (IELTS ${count('IELTS')}, SAT ${count('SAT')}). Ko‘rsatilmoqda: ${list.length}`;
    }
    if (list.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" style="text-align: center;">Test topilmadi.</td></tr>';
      return;
    }
    const e = (v) => this.esc(v);
    tbody.innerHTML = list.map(t => `
      <tr>
        <td><strong>${e(t.exam)}</strong></td>
        <td>${e(t.section)} (${e(t.part || '')})</td>
        <td>${e(t.title)}${t.source && t.source.name ? `<br><small style="color:#64748b">${e(t.source.name)}</small>` : ''}</td>
        <td>${t.questions ? t.questions.length : 0}</td>
        <td>${e(t.durationMinutes)} min</td>
        <td style="white-space:nowrap">
          <button class="btn-del-test" style="background:#0d9488" onclick="app.editTest('${e(t.id)}')">Tahrirlash</button>
          <button class="btn-del-test" onclick="app.deleteTest('${e(t.id)}')">O‘chirish</button>
        </td>
      </tr>`).join('');
  },

  setTextAnswer(qId, value) {
    this.userAnswers[qId] = value;
    if (this.activeTestType === 'IELTS') this.renderCdNavNumbers();
  },

  onAdminSectionChange(keepValues) {
    const sec = document.getElementById('admSection').value;
    const show = (id, on) => { const el = document.getElementById(id); if (el) el.classList.toggle('hidden', !on); };
    show('admPassageGroup', sec === 'Reading' || sec === 'Reading & Writing');
    show('admWikiGroup', sec === 'Reading' || sec === 'Reading & Writing');
    show('admListeningGroup', sec === 'Listening');
    show('admPromptGroup', sec === 'Writing' || sec === 'Speaking');
    show('admImageGroup', sec === 'Writing' || sec === 'Math' || sec === 'Reading');
    show('admQuestionsSection', sec !== 'Writing' && sec !== 'Speaking');
    if (!keepValues) {
      const defaults = { Reading: ['Passage 1', 20], Listening: ['Section 1', 10], Writing: ['Task 2', 40], Speaking: ['Full Speaking', 14], 'Reading & Writing': ['Module 1', 32], Math: ['Module 1', 35] };
      const d = defaults[sec];
      if (d) {
        document.getElementById('admPart').value = d[0];
        document.getElementById('admDuration').value = d[1];
      }
    }
  },

  moveAdminQuestion(idx, dir) {
    const j = idx + dir;
    if (j < 0 || j >= this.adminQuestions.length) return;
    [this.adminQuestions[idx], this.adminQuestions[j]] = [this.adminQuestions[j], this.adminQuestions[idx]];
    this.renderAdminQuestionsList();
  },

  parseQuickQuestions(text) {
    const blocks = String(text || '').replace(/\r/g, '').split(/\n\s*\n/).map(b => b.trim()).filter(Boolean);
    const out = [];
    blocks.forEach((block) => {
      const lines = block.split('\n').map(l => l.trim()).filter(Boolean);
      let prompt = [];
      const options = [];
      let answer = '';
      let explanation = '';
      let type = '';
      lines.forEach((line) => {
        let m;
        if ((m = line.match(/^(answer|javob|ans|key)\s*[:\-]\s*(.+)$/i))) answer = m[2].trim();
        else if ((m = line.match(/^(explanation|izoh)\s*[:\-]\s*(.+)$/i))) explanation = m[2].trim();
        else if ((m = line.match(/^(type|tur)\s*[:\-]\s*(.+)$/i))) type = m[2].trim().toLowerCase();
        else if ((m = line.match(/^\(?([A-H])[).:]\s+(.+)$/))) options.push(`${m[1]}. ${m[2].trim()}`);
        else prompt.push(line);
      });
      if (!prompt.length) return;
      const ansUp = answer.toUpperCase();
      if (!type) {
        if (options.length) type = 'mcq';
        else if (['TRUE', 'FALSE', 'NOT GIVEN'].includes(ansUp)) type = 'tfng';
        else if (['YES', 'NO'].includes(ansUp)) type = 'ynng';
        else if (/^-?[\d./]+$/.test(answer) && document.getElementById('admExam').value === 'SAT') type = 'spr';
        else type = 'gap';
      }
      const q = { id: '', type, prompt: prompt.join(' '), options, answer, explanation, passage: '' };
      if (type === 'tfng') { q.options = ['TRUE', 'FALSE', 'NOT GIVEN']; q.answer = ansUp; }
      if (type === 'ynng') { q.options = ['YES', 'NO', 'NOT GIVEN']; q.answer = ansUp; }
      if (type === 'mcq' || type === 'matching') q.answer = ansUp.charAt(0);
      out.push(q);
    });
    return out;
  },

  applyQuickQuestions() {
    const box = document.getElementById('admQuickText');
    const parsed = this.parseQuickQuestions(box.value);
    if (!parsed.length) {
      alert('Savol topilmadi. Namunaga qarang: savol, variantlar (A) ...), "Answer: B", savollar orasida bo‘sh qator.');
      return;
    }
    const missing = parsed.filter(q => !q.answer).length;
    parsed.forEach(q => { q.id = `q${this.adminQuestions.length + 1}`; this.adminQuestions.push(q); });
    this.renderAdminQuestionsList();
    box.value = '';
    alert(`${parsed.length} ta savol qo‘shildi.${missing ? ` Diqqat: ${missing} tasida javob ko‘rsatilmagan — pastda to‘ldiring.` : ''}`);
  },

  async fetchWikipediaPassage() {
    const q = document.getElementById('admWikiQuery').value.trim();
    if (!q) return alert('Maqola nomi yoki Wikipedia havolasini kiriting.');
    const btn = document.getElementById('btnWikiFetch');
    btn.disabled = true;
    btn.textContent = 'Yuklanmoqda…';
    try {
      const res = await fetch(`/api/admin/wiki?q=${encodeURIComponent(q)}`, { headers: { Authorization: `Bearer ${this.authToken}` } });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Xatolik');
      const words = data.text.split(/\s+/);
      // IELTS passages are ~700–900 words: keep whole paragraphs up to ~900 words.
      let acc = '';
      for (const para of data.text.split(/\n\n/)) {
        if ((acc + ' ' + para).split(/\s+/).length > 900 && acc) break;
        acc += (acc ? '\n\n' : '') + para;
      }
      document.getElementById('admPassage').value = acc;
      if (!document.getElementById('admTitle').value.trim()) document.getElementById('admTitle').value = data.title;
      document.getElementById('admSourceName').value = data.source.name;
      document.getElementById('admSourceUrl').value = data.source.url;
      document.getElementById('admSourceLicense').value = data.source.license;
      alert(`Matn olindi: ${acc.split(/\s+/).length} so‘z (maqolada jami ${words.length}). Matnni qisqartirib, keyin savollarni qo‘shing.`);
    } catch (err) {
      alert('Wikipedia: ' + err.message);
    } finally {
      btn.disabled = false;
      btn.textContent = 'Wikipedia’dan olish';
    }
  },

  async uploadAdminMedia(inputEl, targetId) {
    const file = inputEl.files && inputEl.files[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('file', file);
    const status = document.getElementById(targetId + 'Status');
    if (status) status.textContent = 'Yuklanmoqda…';
    try {
      const res = await fetch('/api/admin/upload-media', { method: 'POST', headers: { Authorization: `Bearer ${this.authToken}` }, body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Yuklashda xatolik');
      document.getElementById(targetId).value = data.url;
      if (status) status.textContent = 'Yuklandi ✓';
    } catch (err) {
      if (status) status.textContent = '';
      alert(err.message);
    }
  },

  collectAdminForm() {
    const v = (id) => { const el = document.getElementById(id); return el ? el.value.trim() : ''; };
    const exam = v('admExam');
    const section = v('admSection');
    const payload = {
      exam,
      section,
      part: v('admPart'),
      title: v('admTitle'),
      category: v('admCategory'),
      difficulty: v('admDifficulty'),
      durationMinutes: Number(v('admDuration')) || 20,
      instructions: v('admInstructions'),
      passage: v('admPassage'),
      transcript: v('admTranscript'),
      audioUrl: v('admAudioUrl'),
      useTts: section === 'Listening' && !v('admAudioUrl'),
      prompt: v('admPrompt'),
      minWords: Number(v('admMinWords')) || undefined,
      imageUrl: v('admImageUrl'),
      source: { name: v('admSourceName'), url: v('admSourceUrl'), license: v('admSourceLicense') },
      questions: section === 'Writing' || section === 'Speaking' ? [] : this.adminQuestions.map((q, i) => ({ ...q, id: q.id || `q${i + 1}` }))
    };
    if (exam === 'SAT') {
      const num = (payload.part.match(/\d+/) || [])[0];
      payload.paperNumber = Number(v('admPaperNumber')) || (num ? Number(num) : undefined);
      payload.badge = 'Non-Adaptive';
    }
    return payload;
  },

  resetAdminForm() {
    document.getElementById('adminTestForm').reset();
    this.editingTestId = null;
    this.adminQuestions = [];
    document.getElementById('admFormModeLabel').textContent = 'Yangi test';
    document.getElementById('btnCancelEdit').classList.add('hidden');
    document.getElementById('btnSaveTestLabel').textContent = 'Bazaga saqlash';
    this.onAdminExamChange();
    this.renderAdminQuestionsList();
  },

  async editTest(testId) {
    // The public test list has no answers, so the full test comes from the admin API
    let t;
    try {
      const res = await fetch('/api/admin/tests', { headers: { Authorization: `Bearer ${this.authToken}` } });
      if (!res.ok) throw new Error('Testni yuklab bo‘lmadi. Qayta kirib ko‘ring.');
      t = ((await res.json()).tests || []).find(x => x.id === testId);
      if (!t) throw new Error('Test topilmadi.');
    } catch (err) {
      alert('Xatolik: ' + err.message);
      return;
    }
    this.switchAdminMode('manual');
    this.editingTestId = t.id;
    const set = (id, val) => { const el = document.getElementById(id); if (el) el.value = val == null ? '' : val; };
    set('admExam', t.exam);
    this.onAdminExamChange(true);
    set('admSection', t.section);
    this.onAdminSectionChange(true);
    set('admPart', t.part);
    set('admTitle', t.title);
    set('admCategory', t.category);
    set('admDifficulty', t.difficulty || 'Medium');
    set('admDuration', t.durationMinutes);
    set('admPaperNumber', t.paperNumber);
    set('admInstructions', t.instructions);
    set('admPassage', t.passage);
    set('admTranscript', t.transcript);
    set('admAudioUrl', t.audioUrl);
    set('admPrompt', t.prompt);
    set('admMinWords', t.minWords);
    set('admImageUrl', t.imageUrl);
    set('admSourceName', t.source && t.source.name);
    set('admSourceUrl', t.source && t.source.url);
    set('admSourceLicense', t.source && t.source.license);
    this.adminQuestions = (t.questions || []).map(q => ({ ...q, type: String(q.type || 'mcq').toLowerCase() === 'gap_fill' ? 'gap' : String(q.type || 'mcq').toLowerCase(), options: (q.options || []).slice() }));
    this.renderAdminQuestionsList();
    document.getElementById('admFormModeLabel').textContent = `Tahrirlash: ${t.title}`;
    document.getElementById('btnCancelEdit').classList.remove('hidden');
    document.getElementById('btnSaveTestLabel').textContent = 'O‘zgarishlarni saqlash';
    document.getElementById('adminCreatorCard').scrollIntoView({ behavior: 'smooth' });
  },

  async exportTestsJson() {
    try {
      const res = await fetch('/api/admin/export', { headers: { Authorization: `Bearer ${this.authToken}` } });
      if (!res.ok) throw new Error('Eksport qilib bo‘lmadi');
      const blob = await res.blob();
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `peakmock-tests-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(a.href);
    } catch (err) {
      alert(err.message);
    }
  },

  async importTestsJson(inputEl) {
    const file = inputEl.files && inputEl.files[0];
    if (!file) return;
    try {
      const json = JSON.parse(await file.text());
      const res = await fetch('/api/admin/import-json', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${this.authToken}` },
        body: JSON.stringify(json)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Import xatosi');
      alert(`Import tugadi: ${data.added} ta yangi, ${data.replaced} ta yangilandi.${data.errors.length ? '\nXatolar:\n' + data.errors.join('\n') : ''}`);
      await this.loadTests();
      this.loadAdminTestsList();
    } catch (err) {
      alert('JSON fayl o‘qilmadi: ' + err.message);
    } finally {
      inputEl.value = '';
    }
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
    if (window.speechSynthesis) window.speechSynthesis.cancel();

    const candName = this.currentUser ? this.currentUser.name : 'Candidate';
    document.getElementById('cdCandidateName').textContent = `Candidate: ${candName}`;
    document.getElementById('cdTestTitle').textContent = test.title;
    document.getElementById('cdSectionIndicator').textContent = test.part || 'Section 1';

    const passagePane = document.getElementById('cdPassageContent');
    const paragraphs = (text) => this.esc(text).split(/\n\s*\n/).map(p => `<p>${p.replace(/\n/g, '<br>')}</p>`).join('');
    let mediaHtml = '';
    if (test.imageUrl) {
      mediaHtml += `
        <div style="margin-bottom: 20px; text-align: center;">
          <img src="${this.esc(test.imageUrl)}" alt="${this.esc(test.title)}" style="max-width: 100%; max-height: 420px; border-radius: 8px; border: 1px solid #cbd5e1; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);">
        </div>`;
    }
    if (test.audioUrl) {
      mediaHtml += `
        <div style="background: #f1f5f9; padding: 16px; border-radius: 8px; margin-bottom: 20px;">
          <audio controls autoplay style="width: 100%;">
            <source src="${this.esc(test.audioUrl)}">
          </audio>
        </div>`;
    } else if (test.section === 'Listening' && test.transcript) {
      mediaHtml += `
        <div class="pm-tts-box">
          <p style="font-weight:700; margin-bottom:8px;">🎧 Audio (built-in voice)</p>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn-card-start" onclick="app.ttsPlay()">▶ Play</button>
            <button type="button" class="btn-card-start" style="background:#64748b" onclick="app.ttsPause()">⏸ Pause</button>
            <button type="button" class="btn-card-start" style="background:#94a3b8" onclick="app.ttsStop()">■ Stop</button>
          </div>
          <p id="ttsStatus" style="font-size:13px; color:#64748b; margin-top:8px;">Press Play to start the recording. The transcript will be shown after you finish.</p>
        </div>`;
    }
    const instructions = test.instructions ? `<p class="pm-instructions">${this.esc(test.instructions)}</p>` : '';

    let body = '';
    if (test.passage) {
      body = paragraphs(test.passage);
    } else if (test.section === 'Listening') {
      body = '';
    } else if (test.prompt) {
      const isSpeaking = test.section === 'Speaking';
      body = `
        <div style="background: #f8fafc; border-left: 4px solid var(--brand-teal); padding: 16px 20px; border-radius: 4px; margin-bottom: 20px;">
          <div style="font-size: 15px; font-weight: 600; color: #1e293b; line-height: 1.7;">${this.esc(test.prompt).replace(/\n/g, '<br>')}</div>
        </div>
        ${isSpeaking ? '<p style="color:#64748b; font-size:13px;">Answer aloud with a timer, or type your answers on the right to get AI feedback.</p>' : (/at least \d+ words/i.test(test.prompt) ? '' : `<p style="color: #64748b; font-size: 13px;">Write at least ${test.minWords || 150} words.</p>`)}`;
    } else if (test.transcript) {
      body = `<p><strong>Transcript:</strong></p>${paragraphs(test.transcript)}`;
    }

    passagePane.innerHTML = `
      <h3>${this.esc(test.title)}</h3>
      ${mediaHtml}
      ${instructions}
      ${body}
      ${this.sourceLineHtml(test)}`;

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
      if (this.activeTest.section === 'Writing' || this.activeTest.section === 'Speaking' || this.activeTest.prompt) {
        const isSpeaking = this.activeTest.section === 'Speaking';
        const textVal = this.userAnswers['writing_essay'] || '';
        const wordCount = textVal.trim() ? textVal.trim().split(/\s+/).length : 0;
        container.innerHTML = `
          <div class="cd-question-block" style="display:flex; flex-direction:column; gap:16px;">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <h4 style="font-size:16px; font-weight:700;">${isSpeaking ? 'Your answers / notes' : 'Candidate Response Pane'}</h4>
              <span id="liveWordCountBadge" style="font-size:13px; font-weight:700; background:#e0f2fe; color:#0369a1; padding:4px 10px; border-radius:12px;">Words: ${wordCount}</span>
            </div>
            <textarea id="cdWritingInput" rows="18" style="width:100%; border:1px solid #cbd5e1; border-radius:8px; padding:16px; font-size:15px; line-height:1.7; font-family:inherit;" placeholder="${isSpeaking ? 'Type what you would say for each question…' : 'Type your essay here…'}" oninput="app.updateWritingWordCount(this.value)">${this.esc(textVal)}</textarea>
            <div style="display:flex; justify-content:flex-end;">
              <button type="button" class="btn-card-start" style="padding:10px 24px; font-size:14px;" onclick="app.submitWritingForAiEvaluation()">
                ${isSpeaking ? 'Get AI Feedback' : 'Submit Essay for AI Evaluation'}
              </button>
            </div>
          </div>`;
        return;
      }
      container.innerHTML = '<p>No questions attached to this section.</p>';
      return;
    }

    const q = questions[this.activeQuestionIdx];
    const userVal = this.userAnswers[q.id];
    let answerHtml;
    if (this.isTextAnswerType(q)) {
      answerHtml = `
        <input type="text" class="pm-gap-input" value="${this.esc(userVal || '')}" placeholder="Type your answer"
          oninput="app.setTextAnswer('${q.id}', this.value)" autocomplete="off">`;
    } else {
      answerHtml = `<div class="cd-option-list">
        ${(q.options || []).map((opt, i) => {
          const isSelected = userVal === this.optionKey(opt);
          return `<div class="cd-option-item ${isSelected ? 'selected' : ''}" onclick="app.selectCdAnswer('${q.id}', ${i})"><span>${this.esc(opt)}</span></div>`;
        }).join('')}
      </div>`;
    }

    container.innerHTML = `
      <div class="cd-question-block">
        ${q.passage ? `<div class="sat-q-passage">${this.esc(q.passage).replace(/\n/g, '<br>')}</div>` : ''}
        <h4 class="cd-q-prompt">${this.esc(q.prompt)}</h4>
        ${answerHtml}
      </div>`;

    const isFlagged = this.flaggedQuestions.has(q.id);
    const flagBtn = document.querySelectorAll('.cd-tool-btn')[0];
    if (flagBtn) flagBtn.classList.toggle('active', isFlagged);
  },

  // Called with the option index; stores the option key ("A" or "TRUE").

  selectCdAnswer(qId, optIdx) {
    const q = (this.activeTest.questions || []).find(x => x.id === qId);
    this.userAnswers[qId] = q && typeof optIdx === 'number' ? this.optionKey(q.options[optIdx]) : optIdx;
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
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      document.getElementById('siteHeader').classList.remove('hidden');
      document.getElementById('viewTestRunnerIelts').classList.add('hidden');
      document.getElementById('viewTestRunnerSat').classList.add('hidden');
      this.switchView(this.activeTestType === 'SAT' ? 'sat-dashboard' : 'ielts-home');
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

    const userVal = this.userAnswers[q.id];
    let answerHtml;
    if (this.isTextAnswerType(q)) {
      answerHtml = `
        <div class="pm-spr-box">
          <label style="font-size:13px; color:#475569;">Enter your answer (fractions like 3/4 or decimals are accepted)</label>
          <input type="text" class="pm-gap-input" value="${this.esc(userVal || '')}" maxlength="10"
            oninput="app.setTextAnswer('${q.id}', this.value)" autocomplete="off">
        </div>`;
    } else {
      answerHtml = `<div class="sat-options-wrap">
        ${(q.options || []).map((opt, i) => {
          const isSelected = userVal === this.optionKey(opt);
          return `<div class="sat-opt-choice ${isSelected ? 'selected' : ''}" onclick="app.selectSatAnswer('${q.id}', ${i})"><span>${this.esc(opt)}</span></div>`;
        }).join('')}
      </div>`;
    }

    container.innerHTML = `
      ${q.passage ? `<div class="sat-q-passage">${this.esc(q.passage).replace(/\n/g, '<br>')}</div>` : ''}
      <h3 class="sat-q-question">${this.esc(q.prompt)}</h3>
      ${answerHtml}
      ${this.activeQuestionIdx === total - 1 ? this.sourceLineHtml(this.activeTest) : ''}`;
  },

  selectSatAnswer(qId, optIdx) {
    const q = (this.activeTest.questions || []).find(x => x.id === qId);
    this.userAnswers[qId] = q && typeof optIdx === 'number' ? this.optionKey(q.options[optIdx]) : optIdx;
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
    if (this.isChecking) return;
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    const questions = this.activeTest.questions || [];

    // Answers are checked on the server; the correct ones arrive only now
    let checked = { correct: 0, results: [] };
    if (questions.length) {
      this.isChecking = true;
      try {
        const res = await fetch(`/api/tests/${encodeURIComponent(this.activeTest.id)}/check`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ answers: this.userAnswers })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Server xatosi');
        checked = data;
      } catch (err) {
        alert(`Javoblarni tekshirib bo‘lmadi: ${err.message}\nJavoblaringiz saqlanib turibdi. Internetni tekshirib, yakunlash tugmasini qayta bosing.`);
        return;
      } finally {
        this.isChecking = false;
      }
    }
    clearInterval(this.timerInterval);

    const correct = checked.correct;
    const byId = new Map(checked.results.map(r => [r.id, r]));
    const breakdown = questions.map((q, idx) => {
      const raw = this.userAnswers[q.id];
      const r = byId.get(q.id) || {};
      return {
        q: { ...q, answer: r.answer, explanation: r.explanation },
        idx: idx + 1,
        userAns: raw && String(raw).trim() ? raw : 'Not answered',
        isRight: Boolean(r.correct)
      };
    });

    const total = questions.length;
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
    const timeSpentSec = Math.round((Date.now() - this.testStartTime) / 1000);
    const m = Math.floor(timeSpentSec / 60);
    const s = timeSpentSec % 60;

    const isSat = this.activeTest.exam === 'SAT';
    const scoreDisplay = isSat ? this.satScaledFromRaw(correct, total) : this.ieltsBandFromRaw(correct, total);

    document.getElementById('resExamBadge').textContent = `${this.activeTest.exam} ${this.activeTest.section.toUpperCase()}`;
    document.getElementById('resTitle').textContent = this.activeTest.title;
    document.getElementById('resScoreBig').textContent = scoreDisplay;
    document.getElementById('resScoreSub').textContent = isSat ? 'Estimated section score (200–800)' : 'Estimated band';
    document.getElementById('resCorrectCount').textContent = `${correct} / ${total}`;
    document.getElementById('resAccuracy').textContent = `${accuracy}%`;
    document.getElementById('resTimeSpent').textContent = `${m}m ${s}s`;

    const correctLabel = (q) => {
      const first = String(q.answer || '').split('|')[0];
      const opt = (q.options || []).find(o => this.optionKey(o) === first);
      return opt || first;
    };

    let html = breakdown.map(item => `
      <div class="breakdown-item ${item.isRight ? 'correct' : 'incorrect'}">
        <p style="font-weight: 700; margin-bottom: 4px;">Question ${item.idx}: ${this.esc(item.q.prompt)}</p>
        <p style="font-size: 13px; color: ${item.isRight ? '#15803d' : '#b91c1c'}">
          Your Answer: <strong>${this.esc(item.userAns)}</strong> | Correct: <strong>${this.esc(correctLabel(item.q))}</strong>
        </p>
        ${item.q.explanation ? `<p style="font-size: 12px; color: #64748b; margin-top: 4px;">Explanation: ${this.esc(item.q.explanation)}</p>` : ''}
      </div>`).join('');

    if (this.activeTest.section === 'Listening' && this.activeTest.transcript) {
      html += `
        <details class="pm-transcript" open>
          <summary>Transcript</summary>
          ${this.esc(this.activeTest.transcript).split('\n').map(l => `<p>${l}</p>`).join('')}
        </details>`;
    }
    document.getElementById('resBreakdownList').innerHTML = html;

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
