// ==================== STATE MANAGEMENT ====================
const state = {
  token: localStorage.getItem('peakmock_token') || null,
  user: null,
  theme: localStorage.getItem('peakmock_theme') || 'dark',
  authMode: 'login',
  tests: [],
  history: [],
  activeTimer: null,
  timerSecondsLeft: 0,
  timerElapsed: 0
};

// ==================== API HELPER ====================
async function apiFetch(url, options = {}) {
  const headers = options.headers || {};
  if (state.token) {
    headers['Authorization'] = `Bearer ${state.token}`;
  }
  if (!(options.body instanceof FormData) && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }
  const res = await fetch(url, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Server xatoligi (${res.status})`);
  }
  return data;
}

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatDate(isoStr) {
  if (!isoStr) return '-';
  const d = new Date(isoStr);
  return d.toLocaleString('uz-UZ', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  });
}

function formatClock(sec) {
  const s = Math.max(0, Math.floor(sec));
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

function clearActiveTimer() {
  if (state.activeTimer) {
    clearInterval(state.activeTimer);
    state.activeTimer = null;
  }
  if (window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}

// ==================== THEME (KUN / TUN) ====================
function applyTheme(theme) {
  state.theme = theme;
  localStorage.setItem('peakmock_theme', theme);
  document.documentElement.setAttribute('data-theme', theme);
  const icon = document.getElementById('themeIcon');
  const label = document.getElementById('themeLabel');
  if (theme === 'dark') {
    icon.textContent = '☀️';
    label.textContent = 'Kun rejimi';
  } else {
    icon.textContent = '🌙';
    label.textContent = 'Tun rejimi';
  }
}

document.getElementById('themeToggleBtn').addEventListener('click', () => {
  applyTheme(state.theme === 'light' ? 'dark' : 'light');
});

// ==================== MODAL HELPERS ====================
function openModal(html) {
  const modal = document.getElementById('genericModal');
  const content = document.getElementById('genericModalContent');
  content.innerHTML = html;
  modal.classList.remove('hidden');
}

function closeModal() {
  document.getElementById('genericModal').classList.add('hidden');
}

document.getElementById('genericModal').addEventListener('click', (e) => {
  if (e.target.id === 'genericModal') closeModal();
});

// ==================== AUTHENTICATION ====================
document.getElementById('tabLoginBtn').addEventListener('click', () => {
  state.authMode = 'login';
  document.getElementById('tabLoginBtn').classList.add('active');
  document.getElementById('tabRegisterBtn').classList.remove('active');
  document.getElementById('regNameGroup').classList.add('hidden');
  document.getElementById('authSubmitBtn').textContent = 'Tizimga kirish';
  document.getElementById('authErrorBox').classList.add('hidden');
});

document.getElementById('tabRegisterBtn').addEventListener('click', () => {
  state.authMode = 'register';
  document.getElementById('tabRegisterBtn').classList.add('active');
  document.getElementById('tabLoginBtn').classList.remove('active');
  document.getElementById('regNameGroup').classList.remove('hidden');
  document.getElementById('authSubmitBtn').textContent = 'Hisob yaratish';
  document.getElementById('authErrorBox').classList.add('hidden');
});

document.getElementById('authForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const errBox = document.getElementById('authErrorBox');
  errBox.classList.add('hidden');
  const email = document.getElementById('authEmailInput').value.trim();
  const password = document.getElementById('authPasswordInput').value;
  const name = document.getElementById('authNameInput').value.trim();

  try {
    const endpoint = state.authMode === 'register' ? '/api/auth/register' : '/api/auth/login';
    const payload = state.authMode === 'register' ? { name, email, password } : { email, password };
    const data = await apiFetch(endpoint, {
      method: 'POST',
      body: JSON.stringify(payload)
    });
    handleLoginSuccess(data.token, data.user);
  } catch (err) {
    errBox.textContent = err.message;
    errBox.classList.remove('hidden');
  }
});

function promptOAuthModal(provider) {
  const title = provider === 'google' ? 'Google hisobi orqali kirish' : 'iCloud (Apple ID) orqali kirish';
  const placeholder = provider === 'google' ? 'rozimatovdoniyor4@gmail.com' : 'name@icloud.com';
  openModal(`
    <h3 style="font-size: 1.25rem; font-weight: 800; margin-bottom: 8px;">${title}</h3>
    <p style="color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 16px;">
      Davom etish uchun ${provider === 'google' ? 'Gmail' : 'iCloud'} manzilingizni tasdiqlang:
    </p>
    <form id="oauthConfirmForm">
      <div class="form-group">
        <label class="form-label">Ism-familiya</label>
        <input type="text" class="input" id="oauthNameField" placeholder="Ism-familiyangizni kiriting" required />
      </div>
      <div class="form-group">
        <label class="form-label">${provider === 'google' ? 'Google Email' : 'Apple / iCloud Email'}</label>
        <input type="email" class="input" id="oauthEmailField" placeholder="${placeholder}" required />
      </div>
      <div style="display: flex; gap: 10px; justify-content: flex-end; margin-top: 18px;">
        <button type="button" class="btn btn-outline" onclick="closeModal()">Bekor qilish</button>
        <button type="submit" class="btn btn-primary">Tasdiqlash va Kirish</button>
      </div>
    </form>
  `);

  document.getElementById('oauthConfirmForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('oauthEmailField').value.trim();
    const name = document.getElementById('oauthNameField').value.trim();
    try {
      const data = await apiFetch('/api/auth/oauth', {
        method: 'POST',
        body: JSON.stringify({ provider, email, name })
      });
      closeModal();
      handleLoginSuccess(data.token, data.user);
    } catch (err) {
      alert(err.message);
    }
  });
}

document.getElementById('googleSsoBtn').addEventListener('click', () => promptOAuthModal('google'));
document.getElementById('appleSsoBtn').addEventListener('click', () => promptOAuthModal('apple'));

async function handleLoginSuccess(token, user) {
  state.token = token;
  state.user = user;
  localStorage.setItem('peakmock_token', token);
  updateShellForUser();
  await refreshAllData();
  navigateTo('hub');
}

document.getElementById('logoutBtn').addEventListener('click', () => {
  clearActiveTimer();
  state.token = null;
  state.user = null;
  localStorage.removeItem('peakmock_token');
  document.getElementById('mainNav').classList.add('hidden');
  document.getElementById('logoutBtn').classList.add('hidden');
  document.getElementById('adminNavBtn').classList.add('hidden');
  hideAllViews();
  document.getElementById('authView').classList.remove('hidden');
});

function updateShellForUser() {
  if (!state.user) return;
  document.getElementById('mainNav').classList.remove('hidden');
  document.getElementById('logoutBtn').classList.remove('hidden');
  document.getElementById('hubWelcomeTitle').textContent = `Xush kelibsiz, ${state.user.name}!`;

  // Strictly show Admin Studio ONLY for rozimatovdoniyor4@gmail.com
  const adminBtn = document.getElementById('adminNavBtn');
  if (state.user.isAdmin === true || state.user.email.toLowerCase() === 'rozimatovdoniyor4@gmail.com') {
    adminBtn.classList.remove('hidden');
  } else {
    adminBtn.classList.add('hidden');
  }
}

async function refreshAllData() {
  try {
    const [testsRes, histRes] = await Promise.all([
      apiFetch('/api/tests'),
      apiFetch('/api/history')
    ]);
    state.tests = testsRes.tests || [];
    state.history = histRes.history || [];
  } catch (err) {
    console.error('Data sync error:', err);
  }
}

// ==================== NAVIGATION ====================
function hideAllViews() {
  ['authView', 'hubView', 'ieltsView', 'satView', 'profileView', 'adminView'].forEach((id) => {
    document.getElementById(id).classList.add('hidden');
  });
}

function navigateTo(route) {
  if (!state.user) {
    hideAllViews();
    document.getElementById('authView').classList.remove('hidden');
    return;
  }
  if (route === 'admin' && !state.user.isAdmin) {
    route = 'hub';
  }

  clearActiveTimer();
  hideAllViews();

  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.route === route);
  });

  if (route === 'hub') {
    document.getElementById('hubView').classList.remove('hidden');
    renderHubHistory();
  } else if (route === 'ielts') {
    document.getElementById('ieltsView').classList.remove('hidden');
    renderIeltsOverview();
  } else if (route === 'sat') {
    document.getElementById('satView').classList.remove('hidden');
    renderSatOverview();
  } else if (route === 'profile') {
    document.getElementById('profileView').classList.remove('hidden');
    renderProfileView();
  } else if (route === 'admin') {
    document.getElementById('adminView').classList.remove('hidden');
    renderAdminTestsTable();
  }
}

document.querySelectorAll('.nav-btn').forEach((btn) => {
  btn.addEventListener('click', () => navigateTo(btn.dataset.route));
});

document.getElementById('brandHomeBtn').addEventListener('click', () => {
  if (state.user) navigateTo('hub');
});

function toggleSidebarGroup(groupId) {
  const el = document.getElementById(groupId);
  if (el) el.classList.toggle('open');
}

// ==================== HISTORY TABLE RENDERER ====================
function buildHistoryTableHtml(items, emptyMsg = 'Hozircha topshirilgan testlar mavjud emas.') {
  if (!items || items.length === 0) {
    return `<p style="color: var(--text-muted); font-size: 0.92rem;">${escapeHtml(emptyMsg)}</p>`;
  }
  const rows = items
    .map(
      (h) => `
      <tr>
        <td><strong>${escapeHtml(formatDate(h.completedAt))}</strong></td>
        <td><span class="exam-tag ${h.exam === 'SAT' ? 'tag-sat' : 'tag-ielts'}" style="margin:0;">${escapeHtml(h.exam)}</span></td>
        <td>${escapeHtml(h.section)} — ${escapeHtml(h.part)}</td>
        <td><span class="${h.mode === 'Strict Mock' ? 'strict-badge' : 'practice-badge'}">${escapeHtml(h.mode)}</span></td>
        <td><strong style="color: var(--accent-primary); font-size: 1rem;">${escapeHtml(h.scoreDisplay)}</strong></td>
        <td>
          ${
            h.feedback
              ? `<button class="btn btn-outline btn-sm" onclick='showSavedFeedbackModal(${JSON.stringify(h.id)})'>Tahlilni ko‘rish</button>`
              : `<span style="color: var(--text-muted); font-size: 0.82rem;">Yakunlangan</span>`
          }
        </td>
      </tr>
    `
    )
    .join('');

  return `
    <div style="overflow-x: auto;">
      <table class="data-table">
        <thead>
          <tr>
            <th>Sana va Vaqt</th>
            <th>Imtihon</th>
            <th>Bo‘lim / Qism</th>
            <th>Rejim</th>
            <th>Natija / Ball</th>
            <th>Tafsilot</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
}

function showSavedFeedbackModal(histId) {
  const item = state.history.find((h) => h.id === histId);
  if (!item || !item.feedback) return;
  openModal(`
    <h3 style="font-size: 1.2rem; font-weight: 800; margin-bottom: 6px;">${escapeHtml(item.title)}</h3>
    <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 14px;">Sana: ${escapeHtml(formatDate(item.completedAt))} | Natija: <strong>${escapeHtml(item.scoreDisplay)}</strong></p>
    <div style="white-space: pre-wrap; font-size: 0.92rem; line-height: 1.65; background: var(--bg-subtle); padding: 16px; border-radius: 8px;">${escapeHtml(item.feedback)}</div>
    <div style="text-align: right; margin-top: 16px;">
      <button class="btn btn-primary" onclick="closeModal()">Yopish</button>
    </div>
  `);
}

function renderHubHistory() {
  if (state.user) {
    const tIelts = document.getElementById('hubTargetIelts');
    const tSat = document.getElementById('hubTargetSat');
    const tTotal = document.getElementById('hubTotalTests');
    const tStrict = document.getElementById('hubStrictCount');
    if (tIelts) tIelts.textContent = state.user.targetIelts || '8.0';
    if (tSat) tSat.textContent = state.user.targetSat || '1520';
    if (tTotal) tTotal.textContent = String(state.history.length);
    if (tStrict) tStrict.textContent = String(state.history.filter((h) => h.mode === 'Strict Mock').length);
  }
  const wrap = document.getElementById('hubHistoryTableWrap');
  wrap.innerHTML = buildHistoryTableHtml(state.history.slice(0, 6));
}

// ==================== IELTS WORKSPACE ====================
function renderIeltsOverview() {
  clearActiveTimer();
  const root = document.getElementById('ieltsWorkspaceContent');
  const ieltsHist = state.history.filter((h) => h.exam === 'IELTS');
  root.innerHTML = `
    <div class="card">
      <span class="exam-tag tag-ielts">IELTS Academic Simulator</span>
      <h1 style="font-size: 1.6rem; font-weight: 800; margin-bottom: 8px;">IELTS Tayyorgarlik va Imtihon Markazi</h1>
      <p style="color: var(--text-secondary); margin-bottom: 18px;">
        Chap menyudan istalgan bo‘lim ustiga sichqonchani olib boring (hover) yoki bosing: <strong>Reading (Passage 1–3)</strong>, <strong>Listening (Part 1–4)</strong>, <strong>Writing (Task 1–2)</strong> va <strong>Speaking (Part 1–3)</strong>.
      </p>
      <div style="display: flex; flex-wrap: wrap; gap: 12px;">
        <button class="btn btn-primary" onclick="openIeltsStrictMockHub()">⏱️ Strict Mock Rejimini Boshlash</button>
        <button class="btn btn-outline" onclick="openIeltsMixedPracticeBuilder()">🧩 Mixed Practise Yaratish</button>
      </div>
    </div>

    <div class="card">
      <h3 style="font-size: 1.1rem; font-weight: 700; margin-bottom: 12px;">So‘nggi IELTS Natijalari Tarixi</h3>
      ${buildHistoryTableHtml(ieltsHist.slice(0, 8), 'Hali IELTS bo‘limidan test ishlanmagan.')}
    </div>
  `;
}

function renderIeltsHistoryView() {
  clearActiveTimer();
  const root = document.getElementById('ieltsWorkspaceContent');
  const ieltsHist = state.history.filter((h) => h.exam === 'IELTS');
  root.innerHTML = `
    <div class="card">
      <h2 style="font-size: 1.35rem; font-weight: 800; margin-bottom: 6px;">IELTS Imtihonlar Tarixi</h2>
      <p style="color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 16px;">Barcha topshirilgan Reading, Listening, Writing va Speaking sessiyalari sanasi va AI baholari bilan.</p>
      ${buildHistoryTableHtml(ieltsHist, 'Hali IELTS tarixi bo‘sh.')}
    </div>
  `;
}

// Start a single IELTS part (Reading Passage, Listening Part, Writing Task, Speaking Part)
function startIeltsPart(section, part) {
  const candidates = state.tests.filter(
    (t) => t.exam === 'IELTS' && t.section === section && t.part === part
  );
  if (candidates.length === 0) {
    document.getElementById('ieltsWorkspaceContent').innerHTML = `
      <div class="card">
        <h3>${escapeHtml(section)} — ${escapeHtml(part)}</h3>
        <p style="color: var(--text-muted); margin-top: 8px;">Ushbu qism uchun test topilmadi. Admin panel orqali yangi test yuklang.</p>
      </div>
    `;
    return;
  }
  launchIeltsSession({
    mode: 'Practice',
    title: `${section} — ${part}`,
    tests: [candidates[0]],
    totalMinutes: candidates[0].durationMinutes || 20,
    strict: false
  });
}

// Strict Mock Hub for IELTS (Reading 60m, Writing 60m, Listening 32m, Speaking 12m)
function openIeltsStrictMockHub() {
  clearActiveTimer();
  const root = document.getElementById('ieltsWorkspaceContent');
  root.innerHTML = `
    <div class="card">
      <span class="strict-badge">Strict Exam Environment</span>
      <h2 style="font-size: 1.45rem; font-weight: 800; margin: 8px 0;">IELTS Strict Mock Imtihonlari</h2>
      <p style="color: var(--text-secondary); margin-bottom: 20px;">
        Strict rejimda taymerni to‘xtatib bo‘lmaydi. Reading va Writing uchun qat’iy <strong>60 daqiqa</strong> beriladi va vaqt tugashi bilan javoblar avtomatik topshiriladi.
      </p>

      <div class="exam-grid">
        <div class="card" style="margin:0;">
          <h3>📖 Reading Full Mock</h3>
          <p style="font-size: 0.88rem; color: var(--text-secondary); margin: 8px 0 14px;">Passage 1 + Passage 2 + Passage 3 | Qat’iy 60:00 taymer</p>
          <button class="btn btn-primary" onclick="launchIeltsStrictSection('Reading', 60)">Boshlash (60 min)</button>
        </div>

        <div class="card" style="margin:0;">
          <h3>✍️ Writing Full Mock (AI)</h3>
          <p style="font-size: 0.88rem; color: var(--text-secondary); margin: 8px 0 14px;">Task 1 + Task 2 | Qat’iy 60:00 taymer + Gemini 3 Flash baholashi</p>
          <button class="btn btn-primary" onclick="launchIeltsStrictSection('Writing', 60)">Boshlash (60 min)</button>
        </div>

        <div class="card" style="margin:0;">
          <h3>🎧 Listening Full Mock</h3>
          <p style="font-size: 0.88rem; color: var(--text-secondary); margin: 8px 0 14px;">Part 1 + Part 2 + Part 3 + Part 4 | Qat’iy 32:00 taymer</p>
          <button class="btn btn-primary" onclick="launchIeltsStrictSection('Listening', 32)">Boshlash (32 min)</button>
        </div>

        <div class="card" style="margin:0;">
          <h3>🎙️ Speaking Full Mock (AI)</h3>
          <p style="font-size: 0.88rem; color: var(--text-secondary); margin: 8px 0 14px;">Part 1 + Part 2 + Part 3 | Qat’iy 12:00 taymer + AI Examiner</p>
          <button class="btn btn-primary" onclick="launchIeltsStrictSection('Speaking', 12)">Boshlash (12 min)</button>
        </div>
      </div>
    </div>
  `;
}

function launchIeltsStrictSection(section, minutes) {
  const sectionTests = state.tests.filter((t) => t.exam === 'IELTS' && t.section === section);
  if (sectionTests.length === 0) {
    alert(`${section} bo‘limida testlar topilmadi.`);
    return;
  }
  launchIeltsSession({
    mode: 'Strict Mock',
    title: `IELTS ${section} Full Strict Mock`,
    tests: sectionTests,
    totalMinutes: minutes,
    strict: true
  });
}

// Mixed Practice Builder for IELTS
function openIeltsMixedPracticeBuilder() {
  clearActiveTimer();
  const ieltsTests = state.tests.filter((t) => t.exam === 'IELTS');
  const checkboxes = ieltsTests
    .map(
      (t) => `
      <label class="option-row" style="justify-content: flex-start; gap: 12px;">
        <input type="checkbox" class="mixed-ielts-cb" value="${escapeHtml(t.id)}" checked />
        <div>
          <strong>${escapeHtml(t.section)} — ${escapeHtml(t.part)}</strong>: ${escapeHtml(t.title)}
        </div>
      </label>
    `
    )
    .join('');

  document.getElementById('ieltsWorkspaceContent').innerHTML = `
    <div class="card">
      <span class="practice-badge">Custom Mixed Practise</span>
      <h2 style="font-size: 1.4rem; font-weight: 800; margin: 8px 0;">Aralash (Mixed) Practise Konstruktori</h2>
      <p style="color: var(--text-secondary); margin-bottom: 16px;">
        O‘zingiz xohlagan Reading, Listening, Writing va Speaking qismlarini belgilang va bitta aralash mashg‘ulot sifatida ishlang.
      </p>
      <div style="margin-bottom: 18px;">${checkboxes}</div>
      <div style="display: flex; align-items: center; gap: 12px;">
        <button class="btn btn-primary" onclick="startSelectedIeltsMixed()">Tanlangan qismlarni boshlash</button>
      </div>
    </div>
  `;
}

function startSelectedIeltsMixed() {
  const checkedIds = Array.from(document.querySelectorAll('.mixed-ielts-cb:checked')).map((el) => el.value);
  if (checkedIds.length === 0) {
    alert('Kamida bitta qismni tanlang.');
    return;
  }
  const selectedTests = state.tests.filter((t) => checkedIds.includes(t.id));
  const totalMins = selectedTests.reduce((acc, t) => acc + (t.durationMinutes || 15), 0);
  launchIeltsSession({
    mode: 'Practice',
    title: `IELTS Mixed Practice (${selectedTests.length} ta qism)`,
    tests: selectedTests,
    totalMinutes: totalMins,
    strict: false
  });
}

// Core IELTS Session Runner (Supports Single Part, Strict Full Mock, and Mixed Practice)
function launchIeltsSession({ mode, title, tests, totalMinutes, strict }) {
  clearActiveTimer();
  const root = document.getElementById('ieltsWorkspaceContent');
  let activeIdx = 0;
  const userAnswers = {}; // questionId -> selected option
  const userEssays = {}; // testId -> essay or speaking transcript
  const aiEvaluations = {}; // testId -> ai eval object

  state.timerSecondsLeft = totalMinutes * 60;
  state.timerElapsed = 0;

  function renderCurrentSubTest() {
    const t = tests[activeIdx];
    const partTabs =
      tests.length > 1
        ? `<div style="display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 16px;">
            ${tests
              .map(
                (item, idx) => `
              <button class="btn btn-sm ${idx === activeIdx ? 'btn-primary' : 'btn-outline'}" onclick="window._ieltsSwitchTab(${idx})">
                ${escapeHtml(item.section)} ${escapeHtml(item.part)}
              </button>
            `
              )
              .join('')}
          </div>`
        : '';

    let bodyHtml = '';

    if (t.section === 'Reading') {
      const paragraphs = (t.passage || '')
        .split('\n\n')
        .map((p) => `<p>${escapeHtml(p)}</p>`)
        .join('');
      const qHtml = (t.questions || [])
        .map((q) => {
          const fullQKey = `${t.id}_${q.id}`;
          const opts = (q.options || [])
            .map((opt) => {
              const optCode = opt.includes('.') ? opt.split('.')[0].trim() : opt.trim();
              const isSel = userAnswers[fullQKey] === optCode;
              return `
                <div class="option-row ${isSel ? 'selected' : ''}" onclick="window._ieltsSelectOpt('${fullQKey}', '${escapeHtml(optCode)}')">
                  <span>${escapeHtml(opt)}</span>
                </div>
              `;
            })
            .join('');
          return `
            <div class="question-item">
              <div style="font-weight: 700; margin-bottom: 6px;">${escapeHtml(q.prompt)}</div>
              ${opts}
            </div>
          `;
        })
        .join('');

      bodyHtml = `
        <div class="split-exam-grid">
          <div class="passage-box">
            <h3 style="font-family: var(--font-sans); font-weight: 800; margin-bottom: 12px;">${escapeHtml(t.title)}</h3>
            ${paragraphs}
          </div>
          <div class="questions-box">
            <h4 style="font-weight: 800; margin-bottom: 14px;">Savollar (${(t.questions || []).length} ta)</h4>
            ${qHtml}
          </div>
        </div>
      `;
    } else if (t.section === 'Listening') {
      const qHtml = (t.questions || [])
        .map((q) => {
          const fullQKey = `${t.id}_${q.id}`;
          const opts = (q.options || [])
            .map((opt) => {
              const optCode = opt.includes('.') ? opt.split('.')[0].trim() : opt.trim();
              const isSel = userAnswers[fullQKey] === optCode;
              return `
                <div class="option-row ${isSel ? 'selected' : ''}" onclick="window._ieltsSelectOpt('${fullQKey}', '${escapeHtml(optCode)}')">
                  <span>${escapeHtml(opt)}</span>
                </div>
              `;
            })
            .join('');
          return `
            <div class="question-item">
              <div style="font-weight: 700; margin-bottom: 6px;">${escapeHtml(q.prompt)}</div>
              ${opts}
            </div>
          `;
        })
        .join('');

      bodyHtml = `
        <div class="card">
          <h3 style="font-weight: 800; margin-bottom: 10px;">🎧 ${escapeHtml(t.title)}</h3>
          ${
            t.audioUrl
              ? `<audio controls src="${escapeHtml(t.audioUrl)}" style="width: 100%; margin-bottom: 12px;"></audio>`
              : `<div style="background: var(--bg-subtle); padding: 12px; border-radius: 8px; margin-bottom: 14px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px;">
                  <span style="font-size: 0.88rem; color: var(--text-secondary);">CD Audio / Sintezlangan diktor ovozi:</span>
                  <div style="display: flex; gap: 8px;">
                    <button type="button" class="btn btn-primary btn-sm" onclick="window._playTtsTranscript()">▶ Audio Eshitish</button>
                    <button type="button" class="btn btn-outline btn-sm" onclick="window.speechSynthesis && window.speechSynthesis.cancel()">⏹ To‘xtatish</button>
                  </div>
                </div>`
          }
          <div>${qHtml}</div>
        </div>
      `;
    } else if (t.section === 'Writing') {
      const currentVal = userEssays[t.id] || '';
      const words = currentVal.trim() ? currentVal.trim().split(/\s+/).length : 0;
      const ev = aiEvaluations[t.id];

      bodyHtml = `
        <div class="split-exam-grid">
          <div class="passage-box" style="font-family: var(--font-sans);">
            <span class="exam-tag tag-ielts">${escapeHtml(t.part)}</span>
            <h3 style="font-weight: 800; margin-bottom: 12px;">${escapeHtml(t.title)}</h3>
            <div style="white-space: pre-wrap; font-size: 0.95rem; line-height: 1.65;">${escapeHtml(t.prompt || '')}</div>
          </div>

          <div class="questions-box">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
              <strong>Javobingiz (Insho):</strong>
              <span id="writingWordCounter" style="font-family: var(--font-mono); font-size: 0.85rem; font-weight: 700;">So‘zlar: ${words} / ${t.minWords || 150}+</span>
            </div>
            <textarea class="textarea" id="writingEditorArea" rows="13" placeholder="Academic English javobingizni bu yerga yozing...">${escapeHtml(currentVal)}</textarea>
            <div style="margin-top: 12px; display: flex; gap: 10px;">
              <button type="button" class="btn btn-primary" id="evalWritingBtn" onclick="window._evaluateCurrentWriting()">
                🤖 AI Assistent bilan baholash
              </button>
            </div>
            <div id="writingAiOutput">${ev ? renderAiEvalHtml(ev) : ''}</div>
          </div>
        </div>
      `;
    } else if (t.section === 'Speaking') {
      const currentVal = userEssays[t.id] || '';
      const ev = aiEvaluations[t.id];

      bodyHtml = `
        <div class="card">
          <span class="exam-tag tag-ielts">IELTS Speaking Examiner</span>
          <h3 style="font-weight: 800; margin: 8px 0 12px;">${escapeHtml(t.title)}</h3>
          <div style="background: var(--bg-subtle); padding: 16px; border-radius: 8px; white-space: pre-wrap; margin-bottom: 16px; font-weight: 500;">${escapeHtml(t.prompt || '')}</div>

          <div style="display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 12px;">
            <button type="button" class="btn btn-outline btn-sm" id="micRecordBtn" onclick="window._toggleSpeechRecognition()">
              🎙️ Mikrofon orqali gapirish (Ovozni matnga o‘girish)
            </button>
            <span id="micStatusLabel" style="font-size: 0.84rem; color: var(--text-muted); align-self: center;"></span>
          </div>

          <div class="form-group">
            <label class="form-label">Speaking Javobingiz (Ovozli yozuv yoki matn ko‘rinishida):</label>
            <textarea class="textarea" id="speakingTranscriptArea" rows="6" placeholder="Mikrofon tugmasini bosib gapiring yoki javobingizni yozing...">${escapeHtml(currentVal)}</textarea>
          </div>

          <button type="button" class="btn btn-primary" id="evalSpeakingBtn" onclick="window._evaluateCurrentSpeaking()">
            🤖 AI Assistent Speaking Baholash
          </button>
          <div id="speakingAiOutput">${ev ? renderAiEvalHtml(ev) : ''}</div>
        </div>
      `;
    }

    root.innerHTML = `
      <div class="timer-banner">
        <div>
          <span class="${strict ? 'strict-badge' : 'practice-badge'}">${escapeHtml(mode)}</span>
          <strong style="margin-left: 8px; font-size: 1.02rem;">${escapeHtml(title)}</strong>
        </div>
        <div style="display: flex; align-items: center; gap: 12px;">
          <div class="timer-clock" id="ieltsSessionClock">${formatClock(state.timerSecondsLeft)}</div>
          <button type="button" class="btn btn-primary btn-sm" onclick="window._finishIeltsSession(false)">Yakunlash va Saqlash</button>
        </div>
      </div>
      ${partTabs}
      ${bodyHtml}
    `;

    // Bind live editor listeners
    const wArea = document.getElementById('writingEditorArea');
    if (wArea) {
      wArea.addEventListener('input', (e) => {
        userEssays[t.id] = e.target.value;
        const wc = e.target.value.trim() ? e.target.value.trim().split(/\s+/).length : 0;
        const counter = document.getElementById('writingWordCounter');
        if (counter) counter.textContent = `So‘zlar: ${wc} / ${t.minWords || 150}+`;
      });
    }
    const sArea = document.getElementById('speakingTranscriptArea');
    if (sArea) {
      sArea.addEventListener('input', (e) => {
        userEssays[t.id] = e.target.value;
      });
    }
  }

  window._ieltsSwitchTab = (idx) => {
    activeIdx = idx;
    renderCurrentSubTest();
  };

  window._ieltsSelectOpt = (fullQKey, optCode) => {
    userAnswers[fullQKey] = optCode;
    renderCurrentSubTest();
  };

  window._playTtsTranscript = () => {
    const t = tests[activeIdx];
    if (!window.speechSynthesis) {
      alert('Brauzeringiz ovozli sintezni qo‘llab-quvvatlamaydi.');
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(t.transcript || 'Listening audio sample.');
    utter.lang = 'en-GB';
    utter.rate = 0.95;
    window.speechSynthesis.speak(utter);
  };

  window._toggleSpeechRecognition = () => {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      alert('Ushbu brauzerda ovozni matnga aylantirish mavjud emas. Javobni matn maydoniga yozishingiz mumkin.');
      return;
    }
    const statusEl = document.getElementById('micStatusLabel');
    const area = document.getElementById('speakingTranscriptArea');
    const recognition = new SpeechRec();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    statusEl.textContent = '🔴 Eshitilmoqda... Gapiring';
    recognition.onresult = (event) => {
      const spoken = event.results[0][0].transcript;
      area.value = (area.value ? area.value + ' ' : '') + spoken;
      userEssays[tests[activeIdx].id] = area.value;
      statusEl.textContent = '✅ Matnga qo‘shildi';
    };
    recognition.onerror = () => {
      statusEl.textContent = '⚠️ Mikrofon xatoligi';
    };
    recognition.start();
  };

  window._evaluateCurrentWriting = async () => {
    const t = tests[activeIdx];
    const text = (userEssays[t.id] || '').trim();
    const btn = document.getElementById('evalWritingBtn');
    const out = document.getElementById('writingAiOutput');
    btn.disabled = true;
    btn.textContent = '⏳ Gemini 3 Flash baholamoqda...';
    try {
      const res = await apiFetch('/api/ai/evaluate-writing', {
        method: 'POST',
        body: JSON.stringify({ taskType: t.part, prompt: t.prompt, responseText: text })
      });
      aiEvaluations[t.id] = res.evaluation;
      out.innerHTML = renderAiEvalHtml(res.evaluation);
    } catch (err) {
      out.innerHTML = `<p style="color: var(--danger); margin-top: 10px;">${escapeHtml(err.message)}</p>`;
    } finally {
      btn.disabled = false;
      btn.textContent = '🤖 AI Assistent bilan baholash';
    }
  };

  window._evaluateCurrentSpeaking = async () => {
    const t = tests[activeIdx];
    const transcript = (userEssays[t.id] || '').trim();
    const btn = document.getElementById('evalSpeakingBtn');
    const out = document.getElementById('speakingAiOutput');
    btn.disabled = true;
    btn.textContent = '⏳ Gemini 3 Flash baholamoqda...';
    try {
      const res = await apiFetch('/api/ai/evaluate-speaking', {
        method: 'POST',
        body: JSON.stringify({ part: t.part, prompt: t.prompt, transcript })
      });
      aiEvaluations[t.id] = res.evaluation;
      out.innerHTML = renderAiEvalHtml(res.evaluation);
    } catch (err) {
      out.innerHTML = `<p style="color: var(--danger); margin-top: 10px;">${escapeHtml(err.message)}</p>`;
    } finally {
      btn.disabled = false;
      btn.textContent = '🤖 AI Assistent Speaking Baholash';
    }
  };

  window._finishIeltsSession = async (autoSubmitted = false) => {
    clearActiveTimer();
    let totalQ = 0;
    let correctQ = 0;
    const reviewLines = [];

    tests.forEach((t) => {
      if (t.questions && t.questions.length > 0) {
        t.questions.forEach((q) => {
          totalQ++;
          const key = `${t.id}_${q.id}`;
          const chosen = userAnswers[key] || 'Belgilanmagan';
          const isOk = chosen.toUpperCase() === String(q.answer).toUpperCase();
          if (isOk) correctQ++;
          reviewLines.push(
            `${t.part} | ${q.prompt}\nSizning javob: ${chosen} | To‘g‘ri javob: ${q.answer} (${isOk ? 'To‘g‘ri' : 'Xato'})\nIzoh: ${q.explanation || ''}`
          );
        });
      }
      if (aiEvaluations[t.id]) {
        const ev = aiEvaluations[t.id];
        reviewLines.push(`${t.part} AI Band: ${ev.overallBand}\nXulosa: ${ev.summaryUz}`);
      }
    });

    let scoreDisplay = '';
    const evalKeys = Object.keys(aiEvaluations);
    if (totalQ > 0) {
      const ratio = correctQ / totalQ;
      const estBand = (Math.round((4.0 + ratio * 5.0) * 2) / 2).toFixed(1);
      scoreDisplay = `Band ${estBand} (${correctQ}/${totalQ})`;
    } else if (evalKeys.length > 0) {
      const avgBand =
        evalKeys.reduce((acc, k) => acc + Number(aiEvaluations[k].overallBand || 6.0), 0) /
        evalKeys.length;
      scoreDisplay = `AI Band ${(Math.round(avgBand * 2) / 2).toFixed(1)}`;
    } else {
      scoreDisplay = 'Yakunlandi';
    }

    const feedbackText = reviewLines.join('\n\n------------------------\n\n');

    try {
      await apiFetch('/api/history', {
        method: 'POST',
        body: JSON.stringify({
          exam: 'IELTS',
          section: tests.length === 1 ? tests[0].section : 'Mixed / Full',
          part: tests.length === 1 ? tests[0].part : `${tests.length} qism`,
          mode,
          title,
          scoreDisplay,
          rawScore: correctQ,
          totalQuestions: totalQ,
          durationSeconds: state.timerElapsed,
          feedback: feedbackText
        })
      });
      await refreshAllData();
    } catch (e) {
      console.error('History save failed:', e);
    }

    root.innerHTML = `
      <div class="card">
        <span class="exam-tag tag-ielts">${autoSubmitted ? 'Vaqt tugadi — Avtomatik yakunlandi' : 'Natija Saqlandi'}</span>
        <h2 style="font-size: 1.5rem; font-weight: 800; margin: 8px 0;">${escapeHtml(title)}</h2>
        <div style="font-size: 1.8rem; font-weight: 900; color: var(--accent-primary); margin: 12px 0;">${escapeHtml(scoreDisplay)}</div>
        <div style="white-space: pre-wrap; background: var(--bg-subtle); padding: 16px; border-radius: 8px; font-size: 0.9rem; line-height: 1.6; max-height: 420px; overflow-y: auto; margin-bottom: 16px;">${escapeHtml(feedbackText || 'Javoblar saqlandi.')}</div>
        <div style="display: flex; gap: 10px;">
          <button class="btn btn-primary" onclick="renderIeltsHistoryView()">IELTS Tarixini Ko‘rish</button>
          <button class="btn btn-outline" onclick="renderIeltsOverview()">Bosh sahifaga qaytish</button>
        </div>
      </div>
    `;
  };

  renderCurrentSubTest();

  state.activeTimer = setInterval(() => {
    state.timerSecondsLeft--;
    state.timerElapsed++;
    const clockEl = document.getElementById('ieltsSessionClock');
    if (clockEl) {
      clockEl.textContent = formatClock(state.timerSecondsLeft);
      if (state.timerSecondsLeft <= 60) clockEl.classList.add('urgent');
    }
    if (state.timerSecondsLeft <= 0) {
      window._finishIeltsSession(true);
    }
  }, 1000);
}

function renderAiEvalHtml(ev) {
  const isWriting = ev.taskAchievement !== undefined;
  const subBoxes = isWriting
    ? `
      <div class="band-box"><div class="val">${ev.overallBand}</div><div class="lbl">Overall Band</div></div>
      <div class="band-box"><div class="val">${ev.taskAchievement}</div><div class="lbl">Task Achievement</div></div>
      <div class="band-box"><div class="val">${ev.coherenceCohesion}</div><div class="lbl">Coherence</div></div>
      <div class="band-box"><div class="val">${ev.lexicalResource}</div><div class="lbl">Lexical</div></div>
      <div class="band-box"><div class="val">${ev.grammaticalRange}</div><div class="lbl">Grammar</div></div>
    `
    : `
      <div class="band-box"><div class="val">${ev.overallBand}</div><div class="lbl">Overall Band</div></div>
      <div class="band-box"><div class="val">${ev.fluencyCoherence}</div><div class="lbl">Fluency</div></div>
      <div class="band-box"><div class="val">${ev.lexicalResource}</div><div class="lbl">Lexical</div></div>
      <div class="band-box"><div class="val">${ev.grammaticalRange}</div><div class="lbl">Grammar</div></div>
      <div class="band-box"><div class="val">${ev.pronunciation}</div><div class="lbl">Pronunciation</div></div>
    `;

  const strengths = (ev.strengths || []).map((s) => `<li>${escapeHtml(s)}</li>`).join('');
  const improvements = (ev.improvements || []).map((s) => `<li>${escapeHtml(s)}</li>`).join('');
  const sampleText = ev.sampleUpgrade || ev.band8Sample || '';

  return `
    <div class="ai-report">
      <div style="font-weight: 800; color: var(--accent-primary); margin-bottom: 6px;">🤖 Gemini 3 Flash AI Examiner Tahlili</div>
      <div class="band-grid">${subBoxes}</div>
      <p style="font-size: 0.92rem; margin-bottom: 10px;">${escapeHtml(ev.summaryUz || '')}</p>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; font-size: 0.86rem; margin-bottom: 10px;">
        <div><strong>Kuchli tomonlar:</strong><ul style="padding-left: 18px; margin-top: 4px;">${strengths}</ul></div>
        <div><strong>Tavsiyalar:</strong><ul style="padding-left: 18px; margin-top: 4px;">${improvements}</ul></div>
      </div>
      ${
        sampleText
          ? `<div style="background: var(--bg-surface); padding: 10px; border-radius: 6px; font-size: 0.85rem;"><strong>Band 8.5 Namuna:</strong><br/><em>${escapeHtml(sampleText)}</em></div>`
          : ''
      }
    </div>
  `;
}

// ==================== DIGITAL SAT (BLUEBOOK) WORKSPACE ====================
function renderSatOverview() {
  clearActiveTimer();
  const satHist = state.history.filter((h) => h.exam === 'SAT');
  document.getElementById('satWorkspaceContent').innerHTML = `
    <div class="card">
      <span class="exam-tag tag-sat">College Board Bluebook Interface</span>
      <h1 style="font-size: 1.6rem; font-weight: 800; margin-bottom: 8px;">Digital SAT Bluebook Simulyatori</h1>
      <p style="color: var(--text-secondary); margin-bottom: 18px;">
        Reading &amp; Writing (Module 1 &amp; 2 — 32 daqiqadan) va Math (Module 1 &amp; 2 — 35 daqiqadan) bo‘limlari. Ichki ilmiy kalkulyator, formulalar jadvali va javoblarni istisno qilish (Option Eliminator) vositalari bilan.
      </p>
      <div style="display: flex; flex-wrap: wrap; gap: 12px;">
        <button class="btn btn-sat" onclick="openSatStrictMockHub()">⏱️ SAT Strict Mock Boshlash</button>
        <button class="btn btn-outline" onclick="openSatMixedPracticeBuilder()">🧩 SAT Mixed Practise</button>
      </div>
    </div>

    <div class="card">
      <h3 style="font-size: 1.1rem; font-weight: 700; margin-bottom: 12px;">SAT Imtihonlar Tarixi</h3>
      ${buildHistoryTableHtml(satHist.slice(0, 8), 'Hali SAT bo‘limidan test ishlanmagan.')}
    </div>
  `;
}

function renderSatHistoryView() {
  clearActiveTimer();
  const satHist = state.history.filter((h) => h.exam === 'SAT');
  document.getElementById('satWorkspaceContent').innerHTML = `
    <div class="card">
      <h2 style="font-size: 1.35rem; font-weight: 800; margin-bottom: 6px;">Digital SAT Natijalar Tarixi</h2>
      <p style="color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 16px;">Barcha topshirilgan SAT modullari va umumiy mock imtihonlari sanasi bilan.</p>
      ${buildHistoryTableHtml(satHist, 'SAT tarixi bo‘sh.')}
    </div>
  `;
}

function openSatStrictMockHub() {
  clearActiveTimer();
  document.getElementById('satWorkspaceContent').innerHTML = `
    <div class="card">
      <span class="strict-badge">Bluebook Strict Timer</span>
      <h2 style="font-size: 1.45rem; font-weight: 800; margin: 8px 0;">Digital SAT Strict Mock</h2>
      <p style="color: var(--text-secondary); margin-bottom: 20px;">
        Haqiqiy Bluebook standartidagi vaqt cheklovi: Reading &amp; Writing har bir modul uchun 32 daqiqa, Math har bir modul uchun 35 daqiqa.
      </p>
      <div class="exam-grid">
        <div class="card" style="margin:0;">
          <h3>📚 Reading &amp; Writing Strict Mock</h3>
          <p style="font-size: 0.88rem; color: var(--text-secondary); margin: 8px 0 14px;">Module 1 + Module 2 | 64 daqiqa strict | 200–800 shkala</p>
          <button class="btn btn-sat" onclick="startSatStrictSection('Reading & Writing', 64)">Boshlash (64 min)</button>
        </div>
        <div class="card" style="margin:0;">
          <h3>📐 Math Strict Mock</h3>
          <p style="font-size: 0.88rem; color: var(--text-secondary); margin: 8px 0 14px;">Module 1 + Module 2 | 70 daqiqa strict | 200–800 shkala</p>
          <button class="btn btn-sat" onclick="startSatStrictSection('Math', 70)">Boshlash (70 min)</button>
        </div>
      </div>
    </div>
  `;
}

function startSatStrictSection(section, minutes) {
  const mods = state.tests.filter((t) => t.exam === 'SAT' && t.section === section);
  if (mods.length === 0) {
    alert(`${section} uchun savollar topilmadi.`);
    return;
  }
  const combinedQuestions = mods.flatMap((m) =>
    (m.questions || []).map((q) => ({ ...q, _moduleLabel: m.part }))
  );
  launchBluebookEngine({
    mode: 'Strict Mock',
    section,
    part: 'Full Section',
    title: `Digital SAT ${section} Strict Mock`,
    questions: combinedQuestions,
    minutes,
    strict: true
  });
}

function startSatModule(section, part, strict = false) {
  const mod = state.tests.find(
    (t) => t.exam === 'SAT' && t.section === section && t.part === part
  );
  if (!mod) {
    alert(`${section} ${part} topilmadi.`);
    return;
  }
  launchBluebookEngine({
    mode: strict ? 'Strict Mock' : 'Practice',
    section,
    part,
    title: mod.title,
    questions: mod.questions || [],
    minutes: mod.durationMinutes || (section === 'Math' ? 35 : 32),
    strict
  });
}

function openSatMixedPracticeBuilder() {
  clearActiveTimer();
  const satTests = state.tests.filter((t) => t.exam === 'SAT');
  const checks = satTests
    .map(
      (t) => `
      <label class="option-row" style="justify-content: flex-start; gap: 12px;">
        <input type="checkbox" class="mixed-sat-cb" value="${escapeHtml(t.id)}" checked />
        <div><strong>${escapeHtml(t.section)} — ${escapeHtml(t.part)}</strong>: ${escapeHtml(t.title)}</div>
      </label>
    `
    )
    .join('');

  document.getElementById('satWorkspaceContent').innerHTML = `
    <div class="card">
      <span class="practice-badge">SAT Mixed Practise</span>
      <h2 style="font-size: 1.4rem; font-weight: 800; margin: 8px 0;">Digital SAT Aralash Mashg‘ulot</h2>
      <p style="color: var(--text-secondary); margin-bottom: 16px;">Reading &amp; Writing va Math modullarini aralashtirib ishlang.</p>
      <div style="margin-bottom: 18px;">${checks}</div>
      <button class="btn btn-sat" onclick="startSelectedSatMixed()">Tanlangan modullarni boshlash</button>
    </div>
  `;
}

function startSelectedSatMixed() {
  const ids = Array.from(document.querySelectorAll('.mixed-sat-cb:checked')).map((el) => el.value);
  if (ids.length === 0) {
    alert('Kamida bitta modulni tanlang.');
    return;
  }
  const mods = state.tests.filter((t) => ids.includes(t.id));
  const questions = mods.flatMap((m) =>
    (m.questions || []).map((q) => ({ ...q, _moduleLabel: `${m.section} ${m.part}` }))
  );
  const totalMins = mods.reduce((acc, m) => acc + (m.durationMinutes || 32), 0);
  launchBluebookEngine({
    mode: 'Practice',
    section: 'Mixed SAT',
    part: `${mods.length} modul`,
    title: `Digital SAT Mixed Practice (${mods.length} modul)`,
    questions,
    minutes: totalMins,
    strict: false
  });
}

// Bluebook Interactive Exam Engine
function launchBluebookEngine({ mode, section, part, title, questions, minutes, strict }) {
  clearActiveTimer();
  const root = document.getElementById('satWorkspaceContent');
  if (!questions || questions.length === 0) {
    root.innerHTML = `<div class="card"><p>Ushbu modulda savollar mavjud emas.</p></div>`;
    return;
  }

  let qIdx = 0;
  let timerHidden = false;
  const answers = {};
  const eliminated = {}; // qIdx -> Set of option codes
  const flagged = new Set();

  state.timerSecondsLeft = minutes * 60;
  state.timerElapsed = 0;

  function renderBluebook() {
    const q = questions[qIdx];
    const elimSet = eliminated[qIdx] || new Set();
    const isFlagged = flagged.has(qIdx);

    const optsHtml = (q.options || [])
      .map((opt) => {
        const code = opt.includes('.') ? opt.split('.')[0].trim() : opt.trim();
        const isSel = answers[qIdx] === code;
        const isElim = elimSet.has(code);
        return `
          <div class="option-row ${isSel ? 'selected' : ''} ${isElim ? 'eliminated' : ''}" onclick="window._bbChoose('${escapeHtml(code)}')">
            <span>${escapeHtml(opt)}</span>
            <button type="button" class="elim-btn" onclick="event.stopPropagation(); window._bbToggleElim('${escapeHtml(code)}')" title="Javobni chizib tashlash">
              ${isElim ? 'Tiklash' : 'ABC̶'}
            </button>
          </div>
        `;
      })
      .join('');

    const navPills = questions
      .map((_, idx) => {
        const cls = [
          'q-pill',
          idx === qIdx ? 'current' : '',
          answers[idx] ? 'answered' : '',
          flagged.has(idx) ? 'flagged' : ''
        ]
          .filter(Boolean)
          .join(' ');
        return `<button type="button" class="${cls}" onclick="window._bbJump(${idx})">${idx + 1}</button>`;
      })
      .join('');

    root.innerHTML = `
      <div class="bluebook-shell">
        <div class="bluebook-header">
          <div>
            <div style="font-size: 0.78rem; color: #94a3b8; font-weight: 700;">${escapeHtml(mode.toUpperCase())} • ${escapeHtml(section)}</div>
            <div style="font-size: 1.05rem; font-weight: 800;">${escapeHtml(title)}</div>
          </div>

          <div style="text-align: center;">
            <div id="bbTimerDisplay" style="font-family: var(--font-mono); font-size: 1.35rem; font-weight: 800; ${timerHidden ? 'visibility: hidden;' : ''}">
              ${formatClock(state.timerSecondsLeft)}
            </div>
            <button type="button" class="bb-tool-btn" style="padding: 2px 8px; font-size: 0.72rem; margin-top: 2px;" onclick="window._bbToggleTimerHide()">
              ${timerHidden ? 'Taymerni ko‘rsatish' : 'Yashirish'}
            </button>
          </div>

          <div class="bluebook-tools">
            <button type="button" class="bb-tool-btn" onclick="window._openSatCalculator()">🧮 Kalkulyator</button>
            <button type="button" class="bb-tool-btn" onclick="window._openSatReference()">📐 Formulalar (Reference)</button>
          </div>
        </div>

        <div class="bluebook-body">
          <div class="bb-pane-left">
            ${q._moduleLabel ? `<div style="font-family: var(--font-sans); font-size: 0.78rem; font-weight: 700; color: var(--accent-sat); margin-bottom: 8px;">${escapeHtml(q._moduleLabel)}</div>` : ''}
            <div style="white-space: pre-wrap;">${escapeHtml(q.passage || 'Berilgan shart asosida savolni yeching.')}</div>
          </div>

          <div class="bb-pane-right">
            <div style="display: flex; justify-content: space-between; align-items: center; background: var(--bg-subtle); padding: 8px 12px; border-radius: 6px; margin-bottom: 14px;">
              <strong>Savol ${qIdx + 1} / ${questions.length}</strong>
              <button type="button" class="btn btn-outline btn-sm" onclick="window._bbToggleFlag()">
                ${isFlagged ? '🚩 Belgilangan' : '🏳️ Ko‘rib chiqish uchun belgilash'}
              </button>
            </div>
            <div style="font-weight: 700; font-size: 1.02rem; margin-bottom: 14px;">${escapeHtml(q.prompt)}</div>
            <div>${optsHtml}</div>
          </div>
        </div>

        <div class="bluebook-footer">
          <div class="q-nav-pills">${navPills}</div>
          <div style="display: flex; gap: 10px;">
            <button type="button" class="btn btn-outline" ${qIdx === 0 ? 'disabled' : ''} onclick="window._bbJump(${qIdx - 1})">← Orqaga</button>
            ${
              qIdx < questions.length - 1
                ? `<button type="button" class="btn btn-sat" onclick="window._bbJump(${qIdx + 1})">Keyingi →</button>`
                : `<button type="button" class="btn btn-primary" onclick="window._finishBluebook(false)">Imtihonni Yakunlash</button>`
            }
          </div>
        </div>
      </div>
    `;
  }

  window._bbChoose = (code) => {
    answers[qIdx] = code;
    renderBluebook();
  };

  window._bbToggleElim = (code) => {
    if (!eliminated[qIdx]) eliminated[qIdx] = new Set();
    if (eliminated[qIdx].has(code)) eliminated[qIdx].delete(code);
    else eliminated[qIdx].add(code);
    renderBluebook();
  };

  window._bbToggleFlag = () => {
    if (flagged.has(qIdx)) flagged.delete(qIdx);
    else flagged.add(qIdx);
    renderBluebook();
  };

  window._bbJump = (idx) => {
    if (idx >= 0 && idx < questions.length) {
      qIdx = idx;
      renderBluebook();
    }
  };

  window._bbToggleTimerHide = () => {
    timerHidden = !timerHidden;
    renderBluebook();
  };

  window._finishBluebook = async (autoSubmitted = false) => {
    clearActiveTimer();
    let correct = 0;
    const details = questions.map((q, idx) => {
      const chosen = answers[idx] || 'Belgilanmagan';
      const ok = chosen.toUpperCase() === String(q.answer).toUpperCase();
      if (ok) correct++;
      return `Savol ${idx + 1}: ${q.prompt}\nSizning javob: ${chosen} | To‘g‘ri javob: ${q.answer} (${ok ? 'To‘g‘ri' : 'Xato'})\nIzoh: ${q.explanation || ''}`;
    });

    // Scaled SAT Section Score (200 - 800)
    const scaled = Math.round((200 + (correct / questions.length) * 600) / 10) * 10;
    const scoreDisplay = `${scaled} / 800 (${correct}/${questions.length})`;
    const feedback = details.join('\n\n------------------------\n\n');

    try {
      await apiFetch('/api/history', {
        method: 'POST',
        body: JSON.stringify({
          exam: 'SAT',
          section,
          part,
          mode,
          title,
          scoreDisplay,
          rawScore: correct,
          totalQuestions: questions.length,
          durationSeconds: state.timerElapsed,
          feedback
        })
      });
      await refreshAllData();
    } catch (e) {
      console.error('SAT history error:', e);
    }

    root.innerHTML = `
      <div class="card">
        <span class="exam-tag tag-sat">${autoSubmitted ? 'Vaqt tugadi — Yakunlandi' : 'Bluebook Natijasi'}</span>
        <h2 style="font-size: 1.5rem; font-weight: 800; margin: 8px 0;">${escapeHtml(title)}</h2>
        <div style="font-size: 2rem; font-weight: 900; color: var(--accent-sat); margin: 12px 0;">${escapeHtml(scoreDisplay)}</div>
        <div style="white-space: pre-wrap; background: var(--bg-subtle); padding: 16px; border-radius: 8px; font-size: 0.9rem; line-height: 1.6; max-height: 420px; overflow-y: auto; margin-bottom: 16px;">${escapeHtml(feedback)}</div>
        <div style="display: flex; gap: 10px;">
          <button class="btn btn-sat" onclick="renderSatHistoryView()">SAT Tarixini Ko‘rish</button>
          <button class="btn btn-outline" onclick="renderSatOverview()">SAT Bosh sahifasi</button>
        </div>
      </div>
    `;
  };

  renderBluebook();

  state.activeTimer = setInterval(() => {
    state.timerSecondsLeft--;
    state.timerElapsed++;
    const el = document.getElementById('bbTimerDisplay');
    if (el) el.textContent = formatClock(state.timerSecondsLeft);
    if (state.timerSecondsLeft <= 0) {
      window._finishBluebook(true);
    }
  }, 1000);
}

// SAT Calculator & Reference Sheet Modals
window._openSatReference = () => {
  openModal(`
    <h3 style="font-size: 1.2rem; font-weight: 800; margin-bottom: 12px;">Digital SAT Math Reference Sheet</h3>
    <div style="font-size: 0.92rem; line-height: 1.7; background: var(--bg-subtle); padding: 16px; border-radius: 8px;">
      <p><strong>Doira (Circle):</strong> A = πr², C = 2πr (360° = 2π radian)</p>
      <p><strong>To‘rtburchak (Rectangle):</strong> A = lw</p>
      <p><strong>Uchburchak (Triangle):</strong> A = ½bh | Ichki burchaklar yig‘indisi = 180°</p>
      <p><strong>Pifagor teoremasi:</strong> c² = a² + b²</p>
      <p><strong>Maxsus uchburchaklar:</strong> 30°-60°-90° (x, x√3, 2x) | 45°-45°-90° (x, x, x√2)</p>
      <p><strong>Hajmlar:</strong> Parallelepiped V = lwh | Silindr V = πr²h | Sfera V = (4/3)πr³ | Konus V = (1/3)πr²h | Piramida V = (1/3)lwh</p>
    </div>
    <div style="text-align: right; margin-top: 14px;">
      <button class="btn btn-primary" onclick="closeModal()">Yopish</button>
    </div>
  `);
};

window._openSatCalculator = () => {
  openModal(`
    <h3 style="font-size: 1.15rem; font-weight: 800; margin-bottom: 10px;">SAT Ilmiy Kalkulyator</h3>
    <input type="text" class="input" id="satCalcScreen" style="font-family: var(--font-mono); font-size: 1.3rem; text-align: right;" placeholder="0" />
    <div class="calc-grid">
      ${['7','8','9','/','4','5','6','*','1','2','3','-','0','.','=','+','(',')','√(','^','π','⌫','C']
        .map(
          (k) => `<button type="button" class="calc-btn" onclick="window._calcPress('${k}')">${k}</button>`
        )
        .join('')}
    </div>
    <div style="text-align: right; margin-top: 14px;">
      <button class="btn btn-outline" onclick="closeModal()">Yopish</button>
    </div>
  `);
};

window._calcPress = (key) => {
  const screen = document.getElementById('satCalcScreen');
  if (!screen) return;
  if (key === 'C') {
    screen.value = '';
  } else if (key === '⌫') {
    screen.value = screen.value.slice(0, -1);
  } else if (key === '=') {
    try {
      const raw = screen.value.trim();
      if (!/^[0-9+\-*/().^√π\s]+$/.test(raw)) {
        screen.value = 'Error';
        return;
      }
      const expr = raw
        .replace(/\^/g, '**')
        .replace(/√\(/g, 'Math.sqrt(')
        .replace(/π/g, 'Math.PI');
      // eslint-disable-next-line no-new-func
      const res = Function(`"use strict"; return (${expr})`)();
      screen.value = Number.isFinite(res) ? String(Number(res.toFixed(8))) : 'Error';
    } catch {
      screen.value = 'Error';
    }
  } else {
    screen.value += key;
  }
};

// ==================== PROFILE VIEW ====================
function renderProfileView() {
  if (!state.user) return;
  document.getElementById('profNameInput').value = state.user.name || '';
  document.getElementById('profEmailInput').value = state.user.email || '';
  document.getElementById('profIeltsTarget').value = state.user.targetIelts || '8.0';
  document.getElementById('profSatTarget').value = state.user.targetSat || '1520';

  const ieltsCount = state.history.filter((h) => h.exam === 'IELTS').length;
  const satCount = state.history.filter((h) => h.exam === 'SAT').length;
  const strictCount = state.history.filter((h) => h.mode === 'Strict Mock').length;

  document.getElementById('profileStatsGrid').innerHTML = `
    <div class="band-box"><div class="val">${state.history.length}</div><div class="lbl">Jami Testlar</div></div>
    <div class="band-box"><div class="val">${ieltsCount}</div><div class="lbl">IELTS Urinishlar</div></div>
    <div class="band-box"><div class="val">${satCount}</div><div class="lbl">SAT Urinishlar</div></div>
    <div class="band-box"><div class="val">${strictCount}</div><div class="lbl">Strict Mock</div></div>
  `;

  document.getElementById('fullHistoryTableWrap').innerHTML = buildHistoryTableHtml(state.history);
}

document.getElementById('profileForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    const data = await apiFetch('/api/auth/profile', {
      method: 'PATCH',
      body: JSON.stringify({
        name: document.getElementById('profNameInput').value,
        targetIelts: document.getElementById('profIeltsTarget').value,
        targetSat: document.getElementById('profSatTarget').value
      })
    });
    state.user = data.user;
    updateShellForUser();
    const msg = document.getElementById('profSavedMsg');
    msg.classList.remove('hidden');
    setTimeout(() => msg.classList.add('hidden'), 2500);
  } catch (err) {
    alert(err.message);
  }
});

// ==================== ADMIN STUDIO (ONLY rozimatovdoniyor4@gmail.com) ====================
const ADMIN_STRUCTURE = {
  IELTS: {
    Reading: ['Passage 1', 'Passage 2', 'Passage 3'],
    Listening: ['Part 1', 'Part 2', 'Part 3', 'Part 4'],
    Writing: ['Task 1', 'Task 2'],
    Speaking: ['Part 1', 'Part 2', 'Part 3']
  },
  SAT: {
    'Reading & Writing': ['Module 1', 'Module 2'],
    Math: ['Module 1', 'Module 2']
  }
};

function syncAdminDropdowns() {
  const examEl = document.getElementById('adminExamSelect');
  const secEl = document.getElementById('adminSectionSelect');
  const partEl = document.getElementById('adminPartSelect');
  if (!examEl || !secEl || !partEl) return;

  const exam = examEl.value;
  const sections = Object.keys(ADMIN_STRUCTURE[exam]);
  if (!sections.includes(secEl.value)) {
    secEl.innerHTML = sections.map((s) => `<option value="${s}">${s}</option>`).join('');
  }
  const parts = ADMIN_STRUCTURE[exam][secEl.value] || [];
  partEl.innerHTML = parts.map((p) => `<option value="${p}">${p}</option>`).join('');
}

document.getElementById('adminExamSelect').addEventListener('change', () => {
  const exam = document.getElementById('adminExamSelect').value;
  const secEl = document.getElementById('adminSectionSelect');
  const sections = Object.keys(ADMIN_STRUCTURE[exam]);
  secEl.innerHTML = sections.map((s) => `<option value="${s}">${s}</option>`).join('');
  syncAdminDropdowns();
});

document.getElementById('adminSectionSelect').addEventListener('change', syncAdminDropdowns);

document.getElementById('adminImportForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const statusBox = document.getElementById('adminImportStatus');
  const btn = document.getElementById('adminImportBtn');

  const formData = new FormData();
  formData.append('exam', document.getElementById('adminExamSelect').value);
  formData.append('section', document.getElementById('adminSectionSelect').value);
  formData.append('part', document.getElementById('adminPartSelect').value);
  formData.append('durationMinutes', document.getElementById('adminDurationInput').value);
  formData.append('customTitle', document.getElementById('adminTitleInput').value);
  formData.append('rawTextFallback', document.getElementById('adminRawTextInput').value);

  const pdfFile = document.getElementById('adminPdfInput').files[0];
  const audioFile = document.getElementById('adminAudioInput').files[0];
  if (pdfFile) formData.append('pdfFile', pdfFile);
  if (audioFile) formData.append('audioFile', audioFile);

  btn.disabled = true;
  btn.textContent = '⏳ Gemini 3 Flash PDF/Audio faylni testga aylantirmoqda...';
  statusBox.classList.remove('hidden');
  statusBox.style.background = 'var(--accent-soft)';
  statusBox.style.color = 'var(--accent-primary)';
  statusBox.textContent = 'AI Assistent hujjatni tahlil qilmoqda, iltimos kuting...';

  try {
    const res = await apiFetch('/api/admin/import-test', {
      method: 'POST',
      body: formData
    });
    statusBox.style.background = 'var(--success-soft)';
    statusBox.style.color = 'var(--success)';
    statusBox.textContent = res.message;
    document.getElementById('adminImportForm').reset();
    syncAdminDropdowns();
    await refreshAllData();
    renderAdminTestsTable();
  } catch (err) {
    statusBox.style.background = 'var(--danger-soft)';
    statusBox.style.color = 'var(--danger)';
    statusBox.textContent = err.message;
  } finally {
    btn.disabled = false;
    btn.textContent = '🤖 AI Assistent orqali Testga Aylantirish va Saqlash';
  }
});

async function renderAdminTestsTable() {
  const wrap = document.getElementById('adminTestsListWrap');
  if (!wrap) return;
  try {
    const data = await apiFetch('/api/admin/tests');
    const tests = data.tests || [];
    wrap.innerHTML = `
      <div style="overflow-x: auto;">
        <table class="data-table">
          <thead>
            <tr>
              <th>Imtihon</th>
              <th>Bo‘lim / Qism</th>
              <th>Sarlavha</th>
              <th>Savollar</th>
              <th>Amal</th>
            </tr>
          </thead>
          <tbody>
            ${tests
              .map(
                (t) => `
              <tr>
                <td><strong>${escapeHtml(t.exam)}</strong></td>
                <td>${escapeHtml(t.section)} — ${escapeHtml(t.part)}</td>
                <td>${escapeHtml(t.title)}</td>
                <td>${(t.questions || []).length} ta</td>
                <td><button class="btn btn-danger btn-sm" onclick="deleteAdminTest('${escapeHtml(t.id)}')">O‘chirish</button></td>
              </tr>
            `
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;
  } catch (err) {
    wrap.innerHTML = `<p style="color: var(--danger);">${escapeHtml(err.message)}</p>`;
  }
}

window.deleteAdminTest = async (id) => {
  if (!confirm('Ushbu testni o‘chirishni tasdiqlaysizmi?')) return;
  try {
    await apiFetch(`/api/admin/tests/${id}`, { method: 'DELETE' });
    await refreshAllData();
    renderAdminTestsTable();
  } catch (err) {
    alert(err.message);
  }
};

// ==================== BOOTSTRAP ====================
(async function init() {
  applyTheme(state.theme);
  syncAdminDropdowns();

  if (state.token) {
    try {
      const me = await apiFetch('/api/auth/me');
      state.user = me.user;
      updateShellForUser();
      await refreshAllData();
      navigateTo('hub');
      return;
    } catch {
      localStorage.removeItem('peakmock_token');
      state.token = null;
    }
  }
  hideAllViews();
  document.getElementById('authView').classList.remove('hidden');
})();
