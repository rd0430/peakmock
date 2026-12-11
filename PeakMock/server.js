require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const { GoogleGenAI, Type } = require('@google/genai');
const { SEED_TESTS: LEGACY_SEED } = require('./data/seed');
const OPEN_CONTENT = require('./data/open-content');
const { checkAnswers, publicTest } = require('./scoring');
const { GOOGLE_CLIENT_ID, verifyGoogleLogin } = require('./googleAuth');
const SEED_TESTS = OPEN_CONTENT;
// The first short demo tests are no longer offered (see mergeSeedContent)
const RETIRED_SEED_IDS = new Set(LEGACY_SEED.map((t) => t.id));

const app = express();
const PORT = process.env.PORT || 3000;
// Without JWT_SECRET a random one is used, so sessions end when the server restarts
const JWT_SECRET = process.env.JWT_SECRET || require('crypto').randomBytes(32).toString('hex');
const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || 'rozimatovdoniyor4@gmail.com').toLowerCase().trim();
const GEMINI_MODEL = 'gemini-3-flash-preview';

// Security Headers Middleware
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

app.use(cors());
app.use(express.json({ limit: '15mb' }));
app.use(express.urlencoded({ extended: true, limit: '15mb' }));

// Simple In-Memory Rate Limiter for Auth & AI Endpoints
const rateMap = new Map();
function rateLimit(windowMs, maxHits) {
  return (req, res, next) => {
    const key = `${req.ip}:${req.path}`;
    const now = Date.now();
    const record = rateMap.get(key) || { count: 0, resetAt: now + windowMs };
    if (now > record.resetAt) {
      record.count = 0;
      record.resetAt = now + windowMs;
    }
    record.count += 1;
    rateMap.set(key, record);
    if (record.count > maxHits) {
      return res.status(429).json({ error: 'Juda ko‘p so‘rov yuborildi. Birozdan so‘ng qayta urinib ko‘ring.' });
    }
    next();
  };
}

// Ensure directories exist
const { DB_PATH, UPLOADS_DIR, BUNDLED_UPLOADS_DIR } = require('./storage');
const UPLOADS_AUDIO_DIR = path.join(UPLOADS_DIR, 'audio');
const UPLOADS_DOCS_DIR = path.join(UPLOADS_DIR, 'docs');
[UPLOADS_AUDIO_DIR, UPLOADS_DOCS_DIR].forEach((dir) => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

app.use('/uploads', express.static(UPLOADS_DIR));
// Files shipped with the project stay reachable when UPLOADS_DIR is a Volume
app.use('/uploads', express.static(BUNDLED_UPLOADS_DIR));
app.use(express.static(path.join(__dirname, 'public')));

// Atomic JSON Datastore
function loadDB() {
  if (!fs.existsSync(DB_PATH)) {
    const initial = { users: [], tests: SEED_TESTS.map((t) => ({ ...t })), history: [], deletedSeedIds: [] };
    fs.writeFileSync(DB_PATH, JSON.stringify(initial, null, 2), 'utf-8');
    return initial;
  }
  try {
    const raw = fs.readFileSync(DB_PATH, 'utf-8');
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.users)) parsed.users = [];
    if (!Array.isArray(parsed.tests)) parsed.tests = [];
    if (!Array.isArray(parsed.history)) parsed.history = [];
    if (!Array.isArray(parsed.deletedSeedIds)) parsed.deletedSeedIds = [];
    return parsed;
  } catch (err) {
    console.error('DB read error, reinitializing:', err);
    return { users: [], tests: SEED_TESTS.map((t) => ({ ...t })), history: [], deletedSeedIds: [] };
  }
}

// Brings the built-in materials in the database up to date: removes retired demo
// tests, replaces copies older than the shipped contentVersion and adds missing
// tests. Tests the admin deleted are not brought back, and tests the admin edited
// (updatedAt) or imported/created (createdBy) are left as they are.
function mergeSeedContent() {
  const db = loadDB();
  const deleted = new Set(db.deletedSeedIds);

  // Each id is retired once, so an admin can still import one of them again later.
  // The removed copies are kept in db.retiredTests.
  const retired = db.tests.filter((t) => RETIRED_SEED_IDS.has(t.id) && !deleted.has(t.id));
  if (retired.length) {
    db.tests = db.tests.filter((t) => !retired.includes(t));
    db.retiredTests = [...(db.retiredTests || []), ...retired];
    db.deletedSeedIds.push(...new Set(retired.map((t) => t.id)));
  }

  const seedById = new Map(SEED_TESTS.map((t) => [t.id, t]));
  let updated = 0;
  db.tests = db.tests.map((t) => {
    const seed = seedById.get(t.id);
    if (!seed || t.updatedAt || t.createdBy) return t;
    if ((seed.contentVersion || 0) <= (t.contentVersion || 0)) return t;
    updated += 1;
    return { ...seed };
  });

  const existing = new Set(db.tests.map((t) => t.id));
  const missing = SEED_TESTS.filter((t) => !existing.has(t.id) && !deleted.has(t.id));
  db.tests.push(...missing.map((t) => ({ ...t })));

  if (retired.length || updated || missing.length) {
    saveDB(db);
    console.log(`Seed content: added ${missing.length}, updated ${updated}, retired ${retired.length} built-in tests.`);
  }
}

function saveDB(db) {
  const tmpPath = `${DB_PATH}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(db, null, 2), 'utf-8');
  fs.renameSync(tmpPath, DB_PATH);
}

mergeSeedContent();

function getGeminiClient(customKey) {
  const apiKey = customKey || process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({ apiKey });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (file.mimetype.startsWith('audio/')) {
      cb(null, UPLOADS_AUDIO_DIR);
    } else {
      cb(null, UPLOADS_DOCS_DIR);
    }
  },
  filename: (req, file, cb) => {
    const safeName = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_');
    cb(null, `${Date.now()}_${safeName}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 }
});

function isAdminEmail(email) {
  return typeof email === 'string' && email.toLowerCase().trim() === ADMIN_EMAIL;
}

// Sanitize user object so passwordHash is NEVER exposed.
// googleVerified: this session was confirmed by Google. Only such sessions can be admin.
function sanitizeUser(user, googleVerified = false) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    provider: user.provider || 'local',
    targetIelts: user.targetIelts || '8.0',
    targetSat: user.targetSat || '1520',
    isAdmin: googleVerified && isAdminEmail(user.email),
    createdAt: user.createdAt
  };
}

function signToken(user, googleVerified = false) {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      name: user.name,
      provider: user.provider || 'local',
      googleVerified
    },
    JWT_SECRET,
    { expiresIn: '14d' }
  );
}

function authenticate(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: 'Avtorizatsiya talab qilinadi.' });
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    // Tokens issued before Google logins were verified carry no googleVerified field
    if (typeof decoded.googleVerified !== 'boolean') throw new Error('Outdated session');
    decoded.isAdmin = decoded.googleVerified && isAdminEmail(decoded.email);
    req.user = decoded;
    next();
  } catch (e) {
    return res.status(401).json({ error: 'Sessiya muddati tugagan. Qayta kiring.' });
  }
}

function requireAdmin(req, res, next) {
  if (!req.user || !req.user.isAdmin) {
    return res.status(403).json({ error: 'Ruxsat etilmagan: faqat bosh administrator uchun.' });
  }
  next();
}

// ================= HEALTH & PUBLIC CONFIG =================
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'PeakMock',
    aiModel: GEMINI_MODEL,
    aiConfigured: Boolean(process.env.GEMINI_API_KEY),
    timestamp: new Date().toISOString()
  });
});

app.get('/api/config', (req, res) => {
  res.json({
    googleClientId: GOOGLE_CLIENT_ID
  });
});

// ================= AUTH ROUTES =================
app.post('/api/auth/register', rateLimit(60 * 1000, 15), async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Ism, email va parol kiritilishi shart.' });
    }
    if (password.length < 6) {
      return res.status(400).json({ error: 'Parol kamida 6 ta belgidan iborat bo‘lishi kerak.' });
    }
    const normalizedEmail = email.toLowerCase().trim();
    const db = loadDB();
    if (db.users.some((u) => u.email === normalizedEmail)) {
      return res.status(409).json({ error: 'Ushbu email allaqachon ro‘yxatdan o‘tgan.' });
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const newUser = {
      id: `usr_${Date.now()}`,
      name: name.trim(),
      email: normalizedEmail,
      passwordHash,
      provider: 'local',
      targetIelts: '8.0',
      targetSat: '1520',
      createdAt: new Date().toISOString()
    };
    db.users.push(newUser);
    saveDB(db);

    const token = signToken(newUser);
    res.json({ token, user: sanitizeUser(newUser) });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ error: 'Ro‘yxatdan o‘tishda xatolik yuz berdi.' });
  }
});

app.post('/api/auth/login', rateLimit(60 * 1000, 20), async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email va parolni kiriting.' });
    }
    const normalizedEmail = email.toLowerCase().trim();
    const db = loadDB();
    const user = db.users.find((u) => u.email === normalizedEmail);
    if (!user) {
      return res.status(401).json({ error: 'Email yoki parol noto‘g‘ri.' });
    }
    if (!user.passwordHash) {
      return res.status(400).json({
        error: `Bu hisob ${user.provider.toUpperCase()} orqali yaratilgan. Shu tugma orqali kiring.`
      });
    }
    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      return res.status(401).json({ error: 'Email yoki parol noto‘g‘ri.' });
    }
    const token = signToken(user);
    res.json({ token, user: sanitizeUser(user) });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Kirishda xatolik yuz berdi.' });
  }
});

app.post('/api/auth/oauth', rateLimit(60 * 1000, 30), async (req, res) => {
  let profile;
  try {
    const { credential, accessToken } = req.body || {};
    profile = await verifyGoogleLogin({ credential, accessToken });
  } catch (err) {
    console.warn('Google login rejected:', err.message);
    return res.status(401).json({ error: 'Google hisobingizni tasdiqlab bo‘lmadi. Google tugmasi orqali qayta kiring.' });
  }

  try {
    const normalizedEmail = profile.email;
    const userPicture = profile.picture;
    const cleanName = profile.name || normalizedEmail.split('@')[0];
    const db = loadDB();
    let user = db.users.find((u) => u.email === normalizedEmail);
    if (!user) {
      user = {
        id: `usr_${Date.now()}`,
        name: cleanName,
        email: normalizedEmail,
        picture: userPicture || '',
        provider: 'google',
        targetIelts: '8.0',
        targetSat: '1520',
        createdAt: new Date().toISOString()
      };
      db.users.push(user);
    } else {
      if (cleanName && (!user.name || user.name === user.email.split('@')[0])) {
        user.name = cleanName;
      }
      if (userPicture) user.picture = userPicture;
    }
    saveDB(db);

    const token = signToken(user, true);
    res.json({ token, user: sanitizeUser(user, true) });
  } catch (err) {
    console.error('OAuth error:', err);
    res.status(500).json({ error: 'OAuth avtorizatsiyada xatolik.' });
  }
});

app.get('/api/auth/me', authenticate, (req, res) => {
  const db = loadDB();
  const user = db.users.find((u) => u.id === req.user.id);
  if (!user) {
    return res.json({ user: sanitizeUser(req.user, req.user.googleVerified) });
  }
  res.json({ user: sanitizeUser(user, req.user.googleVerified) });
});

app.patch('/api/auth/profile', authenticate, (req, res) => {
  const { name, targetIelts, targetSat } = req.body;
  const db = loadDB();
  const user = db.users.find((u) => u.id === req.user.id);
  if (!user) return res.status(404).json({ error: 'Foydalanuvchi topilmadi.' });
  if (name && name.trim()) user.name = name.trim();
  if (targetIelts) user.targetIelts = String(targetIelts);
  if (targetSat) user.targetSat = String(targetSat);
  saveDB(db);
  res.json({ user: sanitizeUser(user, req.user.googleVerified) });
});

// ================= TESTS ROUTES =================
app.get('/api/tests', (req, res) => {
  const { exam, section, part } = req.query;
  const db = loadDB();
  let list = db.tests;
  if (exam) list = list.filter((t) => t.exam.toLowerCase() === exam.toLowerCase());
  if (section) list = list.filter((t) => t.section.toLowerCase() === section.toLowerCase());
  if (part) list = list.filter((t) => t.part.toLowerCase() === part.toLowerCase());
  res.json({ tests: list.map(publicTest) });
});

app.get('/api/tests/:id', (req, res) => {
  const db = loadDB();
  const test = db.tests.find((t) => t.id === req.params.id);
  if (!test) return res.status(404).json({ error: 'Test topilmadi.' });
  res.json({ test: publicTest(test) });
});

// Scores a finished attempt and returns the correct answers with explanations
app.post('/api/tests/:id/check', rateLimit(60 * 1000, 120), (req, res) => {
  const db = loadDB();
  const test = db.tests.find((t) => t.id === req.params.id);
  if (!test) return res.status(404).json({ error: 'Test topilmadi.' });
  res.json(checkAnswers(test, req.body && req.body.answers));
});

// ================= HISTORY ROUTES =================
app.get('/api/history', authenticate, (req, res) => {
  const { exam, section } = req.query;
  const db = loadDB();
  let items = db.history.filter((h) => h.userEmail === req.user.email);
  if (exam) items = items.filter((h) => h.exam.toLowerCase() === exam.toLowerCase());
  if (section) items = items.filter((h) => h.section.toLowerCase() === section.toLowerCase());
  items.sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt));
  res.json({ history: items });
});

app.post('/api/history', authenticate, (req, res) => {
  const { exam, section, part, mode, title, scoreDisplay, rawScore, totalQuestions, durationSeconds, feedback } = req.body;
  const db = loadDB();
  const entry = {
    id: `hist_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    userId: req.user.id,
    userEmail: req.user.email,
    exam: exam || 'IELTS',
    section: section || 'General',
    part: part || 'Full',
    mode: mode || 'Practice',
    title: title || `${exam} ${section}`,
    scoreDisplay: scoreDisplay || 'N/A',
    rawScore: rawScore ?? null,
    totalQuestions: totalQuestions ?? null,
    durationSeconds: durationSeconds || 0,
    feedback: feedback || null,
    completedAt: new Date().toISOString()
  };
  db.history.push(entry);
  saveDB(db);
  res.json({ entry });
});

// ================= AI EVALUATION ROUTES (GEMINI 3 FLASH) =================
app.post('/api/ai/evaluate-writing', authenticate, rateLimit(60 * 1000, 12), async (req, res) => {
  try {
    const { taskType, prompt, responseText } = req.body;
    if (!responseText || responseText.trim().length < 20) {
      return res.status(400).json({ error: 'Baholash uchun kamida 20 ta belgi yozing.' });
    }
    const wordCount = responseText.trim().split(/\s+/).length;
    const ai = getGeminiClient();

    if (!ai) {
      const minTarget = taskType === 'Task 1' ? 150 : 250;
      const baseBand = wordCount >= minTarget ? 6.5 : 5.5;
      return res.json({
        evaluation: {
          overallBand: baseBand,
          taskAchievement: baseBand,
          coherenceCohesion: baseBand,
          lexicalResource: baseBand,
          grammaticalRange: baseBand,
          wordCount,
          summaryUz: `GEMINI_API_KEY hali Railway o‘zgaruvchilariga qo‘shilmagan. Dastlabki so‘z soni tahlili: ${wordCount} ta so‘z (talab: ${minTarget}+). To‘liq AI baholash uchun GEMINI_API_KEY ni kiriting.`,
          strengths: ['Mavzu doirasida yozilgan', `So‘zlar soni: ${wordCount}`],
          improvements: ['Railway Variables bo‘limida GEMINI_API_KEY ni sozlang'],
          sampleUpgrade: responseText.slice(0, 220) + '...'
        }
      });
    }

    const systemInstruction = `You are a certified senior IELTS Writing Examiner. Evaluate the candidate's ${taskType || 'Task 2'} essay strictly according to official IELTS Band Descriptors (0.0 to 9.0 in 0.5 increments). Provide constructive, academic feedback in Uzbek language for 'summaryUz', 'strengths', and 'improvements', while keeping 'sampleUpgrade' in high-band (Band 8.5) academic English.`;

    const result = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: `Task Prompt:\n${prompt}\n\nCandidate Response (${wordCount} words):\n${responseText}`,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            overallBand: { type: Type.NUMBER },
            taskAchievement: { type: Type.NUMBER },
            coherenceCohesion: { type: Type.NUMBER },
            lexicalResource: { type: Type.NUMBER },
            grammaticalRange: { type: Type.NUMBER },
            summaryUz: { type: Type.STRING },
            strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
            improvements: { type: Type.ARRAY, items: { type: Type.STRING } },
            sampleUpgrade: { type: Type.STRING }
          },
          required: [
            'overallBand',
            'taskAchievement',
            'coherenceCohesion',
            'lexicalResource',
            'grammaticalRange',
            'summaryUz',
            'strengths',
            'improvements',
            'sampleUpgrade'
          ]
        }
      }
    });

    const parsed = JSON.parse(result.text);
    parsed.wordCount = wordCount;
    res.json({ evaluation: parsed });
  } catch (err) {
    console.error('AI Writing eval error:', err);
    res.status(500).json({ error: 'AI Writing baholashda xatolik: ' + err.message });
  }
});

app.post('/api/ai/evaluate-speaking', authenticate, rateLimit(60 * 1000, 12), async (req, res) => {
  try {
    const { part, prompt, transcript } = req.body;
    if (!transcript || transcript.trim().length < 15) {
      return res.status(400).json({ error: 'Speaking javobingizni kiriting yoki mikrofonda gapiring.' });
    }
    const ai = getGeminiClient();
    if (!ai) {
      return res.json({
        evaluation: {
          overallBand: 6.5,
          fluencyCoherence: 6.5,
          lexicalResource: 6.5,
          grammaticalRange: 6.5,
          pronunciation: 6.5,
          summaryUz: 'GEMINI_API_KEY sozlanmagan. To‘liq AI Speaking tahlili uchun Railway Variables ga GEMINI_API_KEY qo‘shing.',
          strengths: ['Javob mantiqiy tuzilgan'],
          improvements: ['Murakkab bog‘lovchilar va idiomatik iboralardan ko‘proq foydalaning'],
          band8Sample: 'In my view, integrating structured digital tools into daily study routines significantly enhances long-term retention...'
        }
      });
    }

    const systemInstruction = `You are a certified senior IELTS Speaking Examiner. Evaluate the candidate's spoken transcript for IELTS Speaking ${part || 'Part 2'} on the official 0.0–9.0 scale (0.5 increments) across Fluency & Coherence, Lexical Resource, Grammatical Range & Accuracy, and Pronunciation clarity indicators. Write 'summaryUz', 'strengths', and 'improvements' in clear Uzbek, and provide a natural Band 8.5 English model answer in 'band8Sample'.`;

    const result = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: `Examiner Prompt:\n${prompt}\n\nCandidate Spoken Transcript:\n${transcript}`,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            overallBand: { type: Type.NUMBER },
            fluencyCoherence: { type: Type.NUMBER },
            lexicalResource: { type: Type.NUMBER },
            grammaticalRange: { type: Type.NUMBER },
            pronunciation: { type: Type.NUMBER },
            summaryUz: { type: Type.STRING },
            strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
            improvements: { type: Type.ARRAY, items: { type: Type.STRING } },
            band8Sample: { type: Type.STRING }
          },
          required: [
            'overallBand',
            'fluencyCoherence',
            'lexicalResource',
            'grammaticalRange',
            'pronunciation',
            'summaryUz',
            'strengths',
            'improvements',
            'band8Sample'
          ]
        }
      }
    });

    const parsed = JSON.parse(result.text);
    res.json({ evaluation: parsed });
  } catch (err) {
    console.error('AI Speaking eval error:', err);
    res.status(500).json({ error: 'AI Speaking baholashda xatolik: ' + err.message });
  }
});

// ================= ADMIN STUDIO ROUTES =================
app.get('/api/admin/tests', authenticate, requireAdmin, (req, res) => {
  const db = loadDB();
  res.json({ tests: db.tests });
});

const SEED_IDS = new Set(SEED_TESTS.map((t) => t.id));
const QUESTION_TYPES = ['mcq', 'tfng', 'ynng', 'gap', 'gap_fill', 'matching', 'spr'];

function cleanQuestion(q, idx) {
  const type = QUESTION_TYPES.includes(String(q.type || '').toLowerCase()) ? String(q.type).toLowerCase() : 'mcq';
  let options = Array.isArray(q.options) ? q.options.map((o) => String(o).trim()).filter(Boolean) : [];
  if (type === 'tfng' && options.length === 0) options = ['TRUE', 'FALSE', 'NOT GIVEN'];
  if (type === 'ynng' && options.length === 0) options = ['YES', 'NO', 'NOT GIVEN'];
  if (type === 'gap' || type === 'gap_fill' || type === 'spr') options = [];
  return {
    id: String(q.id || `q${idx + 1}`),
    type: type === 'gap_fill' ? 'gap' : type,
    category: q.category ? String(q.category) : undefined,
    passage: q.passage ? String(q.passage) : '',
    prompt: String(q.prompt || '').trim(),
    options,
    answer: String(q.answer == null ? '' : q.answer).trim(),
    explanation: String(q.explanation || '').trim()
  };
}

// Builds a clean test object from admin input. Unknown fields are dropped.
function buildTestFromInput(body, base = {}) {
  const pick = (k, d) => (body[k] !== undefined ? body[k] : base[k] !== undefined ? base[k] : d);
  const exam = String(pick('exam', 'IELTS')).toUpperCase() === 'SAT' ? 'SAT' : 'IELTS';
  const section = String(pick('section', exam === 'SAT' ? 'Math' : 'Reading'));
  const questions = Array.isArray(body.questions) ? body.questions : base.questions || [];
  const src = pick('source', null);
  return {
    ...base,
    exam,
    section,
    part: String(pick('part', 'Section 1')),
    title: String(pick('title', '')).trim(),
    category: pick('category', ''),
    difficulty: pick('difficulty', 'Medium'),
    badge: pick('badge', exam === 'SAT' ? 'Non-Adaptive' : ''),
    paperNumber: pick('paperNumber', undefined) ? Number(pick('paperNumber')) : undefined,
    durationMinutes: Number(pick('durationMinutes', 20)) || 20,
    passage: String(pick('passage', '') || ''),
    transcript: String(pick('transcript', '') || ''),
    instructions: String(pick('instructions', '') || ''),
    prompt: String(pick('prompt', '') || ''),
    minWords: Number(pick('minWords', 0)) || undefined,
    audioUrl: String(pick('audioUrl', '') || ''),
    imageUrl: String(pick('imageUrl', '') || ''),
    useTts: Boolean(pick('useTts', false)),
    source: src && (src.name || src.url) ? { name: String(src.name || ''), url: String(src.url || ''), license: String(src.license || '') } : undefined,
    questions: questions.map(cleanQuestion).filter((q) => q.prompt)
  };
}

app.post('/api/admin/tests', authenticate, requireAdmin, (req, res) => {
  const { exam, section, title } = req.body;
  if (!exam || !section || !title) {
    return res.status(400).json({ error: 'Imtihon turi, bo‘lim va sarlavha kiritilishi shart.' });
  }
  const db = loadDB();
  const newTest = buildTestFromInput(req.body, {
    id: `${String(exam).toLowerCase()}-${String(section).toLowerCase().replace(/[^a-z]/g, '').slice(0, 3)}-${Date.now()}`,
    createdBy: req.user.email,
    createdAt: new Date().toISOString()
  });
  db.tests.unshift(newTest);
  saveDB(db);
  res.json({ success: true, test: newTest });
});

app.put('/api/admin/tests/:id', authenticate, requireAdmin, (req, res) => {
  const db = loadDB();
  const idx = db.tests.findIndex((t) => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Test topilmadi.' });
  const updated = buildTestFromInput(req.body, db.tests[idx]);
  if (!updated.title) return res.status(400).json({ error: 'Sarlavha bo‘sh bo‘lmasin.' });
  updated.id = db.tests[idx].id;
  updated.updatedAt = new Date().toISOString();
  updated.updatedBy = req.user.email;
  db.tests[idx] = updated;
  saveDB(db);
  res.json({ success: true, test: updated });
});

app.delete('/api/admin/tests/:id', authenticate, requireAdmin, (req, res) => {
  const db = loadDB();
  const before = db.tests.length;
  db.tests = db.tests.filter((t) => t.id !== req.params.id);
  if (db.tests.length === before) {
    return res.status(404).json({ error: 'Test topilmadi.' });
  }
  if (SEED_IDS.has(req.params.id) && !db.deletedSeedIds.includes(req.params.id)) {
    db.deletedSeedIds.push(req.params.id);
  }
  saveDB(db);
  res.json({ success: true });
});

// Download every test as one JSON file (backup, or to move content between servers).
app.get('/api/admin/export', authenticate, requireAdmin, (req, res) => {
  const db = loadDB();
  res.setHeader('Content-Disposition', `attachment; filename="peakmock-tests-${new Date().toISOString().slice(0, 10)}.json"`);
  res.json({ exportedAt: new Date().toISOString(), tests: db.tests });
});

// Import a JSON file of tests. Tests with an existing id are replaced, new ones are added.
app.post('/api/admin/import-json', authenticate, requireAdmin, (req, res) => {
  const incoming = Array.isArray(req.body) ? req.body : Array.isArray(req.body.tests) ? req.body.tests : req.body.test ? [req.body.test] : null;
  if (!incoming || incoming.length === 0) {
    return res.status(400).json({ error: 'JSON ichida "tests" massivi topilmadi.' });
  }
  const db = loadDB();
  let added = 0;
  let replaced = 0;
  const errors = [];
  incoming.forEach((raw, i) => {
    if (!raw || !raw.title || !raw.exam || !raw.section) {
      errors.push(`#${i + 1}: exam, section va title majburiy`);
      return;
    }
    const id = raw.id ? String(raw.id) : `${String(raw.exam).toLowerCase()}-import-${Date.now()}-${i}`;
    const test = buildTestFromInput(raw, { id, createdBy: req.user.email, createdAt: raw.createdAt || new Date().toISOString() });
    test.id = id;
    const idx = db.tests.findIndex((t) => t.id === id);
    if (idx >= 0) {
      db.tests[idx] = test;
      replaced++;
    } else {
      db.tests.unshift(test);
      added++;
    }
  });
  saveDB(db);
  res.json({ success: true, added, replaced, errors });
});

// Fetch the plain text of a Wikipedia article (an open CC BY-SA source) so the
// admin can use it as a reading passage. Accepts a title or a full article URL.
app.get('/api/admin/wiki', authenticate, requireAdmin, async (req, res) => {
  try {
    let input = String(req.query.q || '').trim();
    if (!input) return res.status(400).json({ error: 'Maqola nomi yoki havolasini kiriting.' });
    let lang = 'en';
    const m = input.match(/^https?:\/\/([a-z-]+)\.(?:m\.)?wikipedia\.org\/wiki\/([^?#]+)/i);
    if (m) {
      lang = m[1].toLowerCase();
      input = decodeURIComponent(m[2]);
    }
    const title = input.replace(/ /g, '_');
    const api = `https://${lang}.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&exsectionformat=plain&redirects=1&format=json&titles=${encodeURIComponent(title)}`;
    const r = await fetch(api, { headers: { 'User-Agent': 'PeakMock/1.0 (educational test builder)' } });
    if (!r.ok) return res.status(502).json({ error: `Wikipedia javob bermadi (${r.status}).` });
    const data = await r.json();
    const page = Object.values((data.query && data.query.pages) || {})[0];
    if (!page || page.missing !== undefined || !page.extract) {
      return res.status(404).json({ error: 'Bunday maqola topilmadi.' });
    }
    const cutAt = page.extract.search(/\n(See also|References|Notes|External links|Further reading|Bibliography)\n/);
    const text = (cutAt > 0 ? page.extract.slice(0, cutAt) : page.extract).replace(/\n{3,}/g, '\n\n').trim();
    res.json({
      title: page.title,
      text,
      wordCount: text.split(/\s+/).length,
      source: {
        name: `Wikipedia — ${page.title}`,
        url: `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(page.title.replace(/ /g, '_'))}`,
        license: 'CC BY-SA 4.0'
      }
    });
  } catch (err) {
    res.status(500).json({ error: 'Wikipedia’dan olishda xatolik: ' + err.message });
  }
});

// Upload an audio file (listening) or an image (writing task 1) and get its URL.
const mediaUpload = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => {
      const dir = file.mimetype.startsWith('audio/') ? UPLOADS_AUDIO_DIR : path.join(UPLOADS_DIR, 'images');
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      cb(null, dir);
    },
    filename: (req, file, cb) => cb(null, `${Date.now()}_${file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_')}`)
  }),
  limits: { fileSize: 60 * 1024 * 1024 },
  fileFilter: (req, file, cb) => cb(null, /^(audio|image)\//.test(file.mimetype))
});

app.post('/api/admin/upload-media', authenticate, requireAdmin, mediaUpload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'Faqat audio yoki rasm fayl yuklash mumkin.' });
  const folder = req.file.mimetype.startsWith('audio/') ? 'audio' : 'images';
  res.json({ success: true, url: `/uploads/${folder}/${req.file.filename}` });
});

app.post(
  '/api/admin/import-test',
  authenticate,
  requireAdmin,
  upload.fields([
    { name: 'pdfFile', maxCount: 1 },
    { name: 'htmlFile', maxCount: 1 },
    { name: 'imageFile', maxCount: 1 },
    { name: 'audioFile', maxCount: 1 }
  ]),
  async (req, res) => {
    try {
      const { exam, section, part, customTitle, durationMinutes, rawTextFallback, model, apiKey } = req.body;
      if (!exam || !section) {
        return res.status(400).json({ error: 'Imtihon turi (IELTS/SAT) va bo‘limni tanlang.' });
      }

      const pdfFile = req.files && req.files.pdfFile ? req.files.pdfFile[0] : null;
      const htmlFile = req.files && req.files.htmlFile ? req.files.htmlFile[0] : null;
      const imageFile = req.files && req.files.imageFile ? req.files.imageFile[0] : null;
      const audioFile = req.files && req.files.audioFile ? req.files.audioFile[0] : null;

      if (!pdfFile && !htmlFile && !rawTextFallback && !imageFile) {
        return res.status(400).json({ error: 'Iltimos, PDF, HTML, Rasm yuklang yoki matn/CSV kiriting.' });
      }

      const audioUrl = audioFile ? `/uploads/audio/${audioFile.filename}` : '';
      const imageUrl = imageFile ? `/uploads/docs/${imageFile.filename}` : '';
      
      const ai = getGeminiClient(apiKey);
      if (!ai) {
        return res.status(400).json({
          error: 'GEMINI_API_KEY topilmadi. Admin paneldagi API Key maydoniga Gemini API kalitingizni kiriting yoki .env / Railway Variables ga GEMINI_API_KEY ni qo‘shing.'
        });
      }

      const chosenModel = model || 'gemini-2.5-flash';
      const partsPayload = [];

      // 1. PDF Handler
      if (pdfFile) {
        const pdfBytes = fs.readFileSync(pdfFile.path);
        partsPayload.push({
          inlineData: {
            mimeType: 'application/pdf',
            data: pdfBytes.toString('base64')
          }
        });
      }

      // 2. HTML Handler
      let parsedHtmlText = '';
      if (htmlFile) {
        const rawHtml = fs.readFileSync(htmlFile.path, 'utf8');
        parsedHtmlText = rawHtml
          .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
          .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '')
          .replace(/<[^>]+>/g, ' ')
          .replace(/\s+/g, ' ')
          .trim();
        partsPayload.push({ text: `Source Document Text (extracted from ${htmlFile.originalname}):\n${parsedHtmlText.slice(0, 45000)}` });
      }

      // 3. Image Handler (Task 1 chart/diagram/map)
      if (imageFile) {
        const imgBytes = fs.readFileSync(imageFile.path);
        const mime = imageFile.mimetype || 'image/jpeg';
        partsPayload.push({
          inlineData: {
            mimeType: mime,
            data: imgBytes.toString('base64')
          }
        });
      }

      // 4. Raw Text or CSV Handler
      if (rawTextFallback && rawTextFallback.trim()) {
        partsPayload.push({ text: `Additional Source Text / CSV data:\n${rawTextFallback.trim()}` });
      }

      const instructionPrompt = `You are a world-class academic exam digitizer and creator for PEAKMOCK (IELTS & Digital SAT).
Convert or generate an authentic, fully complete ${exam} ${section} (${part || 'Part 1'}) mock test JSON object based on the provided material.

CRITICAL RULES:
1. Title: Provide an academic title (e.g. "${customTitle || ''}") or determine the authentic passage title.
2. Passage: Provide the full, cohesive reading passage or transcript. If the user only gave a topic or partial text, expand it into a high-quality academic passage (650-900 words for IELTS Reading; 350-500 words for SAT R&W).
3. Questions:
   - If questions already exist in the source material, extract ALL of them faithfully.
   - If no questions are present (or only a passage is provided), generate 10 to 14 realistic, challenging IELTS/SAT questions based STRICTLY on the passage.
   - Mix question types appropriately: Multiple Choice (A, B, C, D), True/False/Not Given (options: ["TRUE", "FALSE", "NOT GIVEN"]), or Gap Fill.
   - Each question MUST have: id (e.g., "q1", "q2"), type ("MCQ", "TFNG", "GAP_FILL"), prompt (clear question text), options (array of strings, e.g. ["A. ...", "B. ...", "C. ...", "D. ..."] for MCQ, or ["TRUE", "FALSE", "NOT GIVEN"] for TFNG), answer (exact correct key like "A", "B", "TRUE", etc.), and explanation (explaining why based on the text).
4. If this is IELTS Writing Task 1:
   - Provide the task prompt (e.g., "The graph/chart below shows... Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.")
   - Set questions to [].
5. Output ONLY valid JSON matching the exact schema.`;

      partsPayload.push({ text: instructionPrompt });

      const aiResponse = await ai.models.generateContent({
        model: chosenModel,
        contents: partsPayload,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              passage: { type: Type.STRING },
              transcript: { type: Type.STRING },
              prompt: { type: Type.STRING },
              minWords: { type: Type.INTEGER },
              questions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    type: { type: Type.STRING },
                    passage: { type: Type.STRING },
                    prompt: { type: Type.STRING },
                    options: { type: Type.ARRAY, items: { type: Type.STRING } },
                    answer: { type: Type.STRING },
                    explanation: { type: Type.STRING }
                  },
                  required: ['id', 'type', 'prompt', 'options', 'answer', 'explanation']
                }
              }
            },
            required: ['title', 'questions']
          }
        }
      });

      const structured = JSON.parse(aiResponse.text);
      const defaultDur =
        Number(durationMinutes) ||
        (exam === 'SAT'
          ? section === 'Math'
            ? 35
            : 32
          : section === 'Reading'
          ? 20
          : section === 'Writing'
          ? part === 'Task 1'
            ? 20
            : 40
          : 10);

      const newTest = {
        id: `${exam.toLowerCase()}-${Date.now()}`,
        exam,
        section,
        part: part || 'Section 1',
        title: customTitle || structured.title || `${exam} ${section} — ${part || 'Section 1'}`,
        durationMinutes: defaultDur,
        passage: structured.passage || '',
        transcript: structured.transcript || '',
        prompt: structured.prompt || '',
        minWords: structured.minWords || (part === 'Task 1' ? 150 : 250),
        audioUrl,
        imageUrl,
        questions: Array.isArray(structured.questions) ? structured.questions : [],
        createdBy: req.user.email,
        createdAt: new Date().toISOString()
      };

      const db = loadDB();
      db.tests.unshift(newTest);
      saveDB(db);

      res.json({
        success: true,
        message: `${chosenModel.toUpperCase()} AI tomonidan test muvaffaqiyatli yaratildi va bazaga saqlandi!`,
        test: newTest
      });
    } catch (err) {
      console.error('Admin import error:', err);
      res.status(500).json({ error: 'AI orqali test yaratishda xatolik yuz berdi: ' + err.message });
    }
  }
);

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`PeakMock server running on port ${PORT} | AI Model: ${GEMINI_MODEL}`);
  
  // Launch autonomous PeakMock Telegram Bot AI Agent
  try {
    const { startTelegramAgent } = require('./bot');
    startTelegramAgent();
  } catch (botErr) {
    console.warn('Telegram AI Agent could not start:', botErr.message);
  }
});
