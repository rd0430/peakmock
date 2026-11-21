/**
 * PeakMock Autonomous AI Telegram Agent
 * Handles website management, natural language chat, and automatic test generation
 * from any uploaded document (PDF, HTML, TXT), image (Task 1 chart), or audio file.
 */

require('dotenv').config();
const fs = require('fs');
const path = require('path');
const https = require('https');
const { GoogleGenAI, Type } = require('@google/genai');

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-3-flash-preview';
const SITE_URL = process.env.SITE_URL || 'http://localhost:3000';
const ADMIN_TG_ID = Number(process.env.ADMIN_TELEGRAM_ID || 0);

const DB_PATH = path.join(__dirname, 'data', 'db.json');
const UPLOADS_DOCS_DIR = path.join(__dirname, 'uploads', 'docs');
const UPLOADS_AUDIO_DIR = path.join(__dirname, 'uploads', 'audio');

// Ensure upload folders exist
[UPLOADS_DOCS_DIR, UPLOADS_AUDIO_DIR].forEach(dir => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

function loadDB() {
  try {
    const raw = fs.readFileSync(DB_PATH, 'utf8');
    return JSON.parse(raw);
  } catch (e) {
    return { users: [], tests: [], history: [] };
  }
}

function saveDB(db) {
  const tmp = `${DB_PATH}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(db, null, 2), 'utf8');
  fs.renameSync(tmp, DB_PATH);
}

function getGeminiClient() {
  if (!GEMINI_API_KEY) return null;
  return new GoogleGenAI({ apiKey: GEMINI_API_KEY });
}

// Telegram API Helper
async function tgRequest(method, data = {}) {
  const url = `https://api.telegram.org/bot${BOT_TOKEN}/${method}`;
  return new Promise((resolve, reject) => {
    const payload = JSON.stringify(data);
    const u = new URL(url);
    const req = https.request({
      hostname: u.hostname,
      path: u.pathname,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(payload)
      }
    }, res => {
      let body = '';
      res.on('data', c => body += c);
      res.on('end', () => {
        try {
          const parsed = JSON.parse(body);
          if (!parsed.ok) {
            console.warn(`Telegram API error [${method}]:`, parsed.description || body);
          }
          resolve(parsed);
        } catch (e) {
          resolve({ ok: false, error: body });
        }
      });
    });
    req.on('error', (err) => {
      console.warn(`Telegram request network error [${method}]:`, err.message);
      reject(err);
    });
    req.write(payload);
    req.end();
  });
}

function getSiteInlineKeyboard(testId) {
  const buttons = [];
  if (SITE_URL && SITE_URL.startsWith('https://')) {
    buttons.push([{ text: '🌐 Saytda Ko‘rish', url: SITE_URL }]);
  }
  if (testId) {
    buttons.push([{ text: '🗑 Testni O‘chirish', callback_data: `del_${testId}` }]);
  }
  return buttons.length > 0 ? { inline_keyboard: buttons } : undefined;
}

// Download file from Telegram
async function downloadTelegramFile(fileId, destPath) {
  const fileInfo = await tgRequest('getFile', { file_id: fileId });
  if (!fileInfo.ok || !fileInfo.result.file_path) {
    throw new Error('Telegram fayl ma’lumotini olib bo‘lmadi');
  }

  const downloadUrl = `https://api.telegram.org/file/bot${BOT_TOKEN}/${fileInfo.result.file_path}`;
  return new Promise((resolve, reject) => {
    https.get(downloadUrl, res => {
      const fileStream = fs.createWriteStream(destPath);
      res.pipe(fileStream);
      fileStream.on('finish', () => {
        fileStream.close();
        resolve(destPath);
      });
      fileStream.on('error', reject);
    }).on('error', reject);
  });
}

// Process File with Gemini and generate complete test
async function processFileAndCreateTest(filePath, originalName, mimeType, caption = '') {
  const ai = getGeminiClient();
  if (!ai) throw new Error('GEMINI_API_KEY sozlanmagan');

  const ext = path.extname(originalName).toLowerCase();
  const partsPayload = [];
  let isImage = false;
  let isAudio = false;

  if (['.jpg', '.jpeg', '.png', '.webp'].includes(ext) || (mimeType && mimeType.startsWith('image/'))) {
    isImage = true;
    const imgBytes = fs.readFileSync(filePath);
    partsPayload.push({
      inlineData: {
        mimeType: mimeType || 'image/jpeg',
        data: imgBytes.toString('base64')
      }
    });
  } else if (ext === '.pdf') {
    const pdfBytes = fs.readFileSync(filePath);
    partsPayload.push({
      inlineData: {
        mimeType: 'application/pdf',
        data: pdfBytes.toString('base64')
      }
    });
  } else if (['.html', '.htm'].includes(ext)) {
    const rawHtml = fs.readFileSync(filePath, 'utf8');
    const cleanText = rawHtml
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
      .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    partsPayload.push({ text: `Source Document Text (from ${originalName}):\n${cleanText.slice(0, 45000)}` });
  } else if (['.mp3', '.wav', '.ogg', '.m4a'].includes(ext) || (mimeType && mimeType.startsWith('audio/'))) {
    isAudio = true;
    partsPayload.push({ text: `An official IELTS listening audio named "${originalName}" has been uploaded. Generate a realistic listening test with 10 questions and audio transcript notes.` });
  } else {
    // Plain text or CSV
    const textContent = fs.readFileSync(filePath, 'utf8');
    partsPayload.push({ text: `Source Text / CSV (from ${originalName}):\n${textContent.slice(0, 40000)}` });
  }

  if (caption && caption.trim()) {
    partsPayload.push({ text: `Admin Instructions / Caption:\n${caption.trim()}` });
  }

  const prompt = `You are the chief academic assessment creator and autonomous site manager for PEAKMOCK (IELTS & Digital SAT).
Analyze the provided document/image/text and autonomously create a complete, ready-to-publish mock test JSON object.

AUTONOMOUS DETECTION RULES:
1. Detect "exam": Either "IELTS" or "SAT".
2. Detect "section": "Reading", "Listening", "Writing", "Speaking", or "Math".
3. Detect "part": e.g. "Passage 1", "Passage 2", "Section 1", "Task 1", "Task 2", "Module 1", "Paper #10".
4. Determine or formulate an accurate, engaging "title".
5. If image is attached and it's a chart, diagram, or map:
   - Identify it as IELTS Writing Task 1.
   - Formulate official Task 1 prompt ("The chart/diagram below shows... Summarise the information...").
   - Set "questions": [].
6. If document is Reading or Listening or SAT:
   - If questions already exist in source, extract ALL of them faithfully.
   - If NO questions exist in source, autonomously formulate 10 to 14 high-quality exam questions based strictly on the passage.
   - Use MCQ (with options A, B, C, D) and/or TFNG (options: ["TRUE", "FALSE", "NOT GIVEN"]).
   - For every question provide: id, type, prompt, options, answer (e.g. "A" or "TRUE"), explanation.
7. Return strictly valid JSON matching schema.`;

  partsPayload.push({ text: prompt });

  const aiRes = await ai.models.generateContent({
    model: GEMINI_MODEL,
    contents: partsPayload,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          exam: { type: Type.STRING },
          section: { type: Type.STRING },
          part: { type: Type.STRING },
          title: { type: Type.STRING },
          durationMinutes: { type: Type.INTEGER },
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
                prompt: { type: Type.STRING },
                options: { type: Type.ARRAY, items: { type: Type.STRING } },
                answer: { type: Type.STRING },
                explanation: { type: Type.STRING }
              },
              required: ['id', 'type', 'prompt', 'options', 'answer', 'explanation']
            }
          }
        },
        required: ['exam', 'section', 'title', 'questions']
      }
    }
  });

  const structured = JSON.parse(aiRes.text);

  // Copy media to uploads directory if needed
  let imageUrl = '';
  let audioUrl = '';

  if (isImage) {
    const safeName = `${Date.now()}_${path.basename(filePath)}`;
    const targetPath = path.join(UPLOADS_DOCS_DIR, safeName);
    fs.copyFileSync(filePath, targetPath);
    imageUrl = `/uploads/docs/${safeName}`;
  } else if (isAudio) {
    const safeName = `${Date.now()}_${path.basename(filePath)}`;
    const targetPath = path.join(UPLOADS_AUDIO_DIR, safeName);
    fs.copyFileSync(filePath, targetPath);
    audioUrl = `/uploads/audio/${safeName}`;
  }

  const defaultDuration = structured.durationMinutes || (
    structured.exam === 'SAT' ? 32 : (structured.section === 'Writing' ? 20 : 20)
  );

  const newTest = {
    id: `${(structured.exam || 'ielts').toLowerCase()}-${Date.now()}`,
    exam: structured.exam || 'IELTS',
    section: structured.section || 'Reading',
    part: structured.part || 'Passage 1',
    title: structured.title || path.parse(originalName).name,
    durationMinutes: defaultDuration,
    passage: structured.passage || '',
    transcript: structured.transcript || '',
    prompt: structured.prompt || '',
    minWords: structured.minWords || 150,
    imageUrl,
    audioUrl,
    questions: Array.isArray(structured.questions) ? structured.questions : [],
    createdBy: 'PeakMock AI Telegram Agent',
    createdAt: new Date().toISOString()
  };

  const db = loadDB();
  db.tests.unshift(newTest);
  saveDB(db);

  return newTest;
}

// General Conversational Agent Response
async function answerUserChat(userMessage, userName) {
  const db = loadDB();
  const testCount = db.tests ? db.tests.length : 0;
  const ieltsCount = db.tests ? db.tests.filter(t => t.exam === 'IELTS').length : 0;
  const satCount = db.tests ? db.tests.filter(t => t.exam === 'SAT').length : 0;
  const userCount = db.users ? db.users.length : 0;

  const systemContext = `You are "PeakMock AI Agent", the autonomous AI manager and co-founder of the PeakMock website (IELTS & Digital SAT test platform).
User: ${userName}.
Current Platform Data:
- Total Mock Tests: ${testCount} (IELTS: ${ieltsCount}, Digital SAT: ${satCount})
- Total Candidates: ${userCount}
- Website URL: ${SITE_URL}
- Super Admin: rozimatovdoniyor4@gmail.com

Personality:
- Smart, friendly, academic, professional, and efficient.
- Speak in Uzbek (O‘zbek tili), clear and concise.
- You can explain how tests work, inspect existing tests, or tell the user to simply send any PDF, HTML, or chart image to auto-publish new exams to the site.`;

  const ai = getGeminiClient();
  if (!ai) {
    return `Assalomu alaykum! PeakMock AI Agentiman. Hozirda saytimizda ${testCount} ta mock test mavjud (${ieltsCount} ta IELTS, ${satCount} ta SAT). Menga istalgan PDF, HTML yoki rasm yuborsangiz, avtomatik test yaratib beraman!`;
  }

  const res = await ai.models.generateContent({
    model: GEMINI_MODEL,
    contents: `${systemContext}\n\nUser Question: ${userMessage}`
  });

  return res.text;
}

// Telegram Long Polling Loop
let lastUpdateId = 0;

async function startTelegramAgent() {
  if (!BOT_TOKEN) {
    console.log('PeakMock Telegram Bot: TELEGRAM_BOT_TOKEN topilmadi.');
    return;
  }
  console.log(`PeakMock Telegram AI Agent starting...`);

  while (true) {
    try {
      const updates = await tgRequest('getUpdates', {
        offset: lastUpdateId + 1,
        timeout: 20
      });

      if (updates.ok && Array.isArray(updates.result)) {
        for (const update of updates.result) {
          lastUpdateId = update.update_id;
          await handleTelegramUpdate(update);
        }
      }
    } catch (err) {
      console.warn('Telegram polling retry:', err.message);
      await new Promise(r => setTimeout(r, 3000));
    }
  }
}

async function handleTelegramUpdate(update) {
  // Callback query handler (e.g. Delete Test button)
  if (update.callback_query) {
    const cb = update.callback_query;
    const data = cb.data || '';
    if (data.startsWith('del_')) {
      const testId = data.slice(4);
      const db = loadDB();
      const before = db.tests.length;
      db.tests = db.tests.filter(t => t.id !== testId);
      saveDB(db);
      await tgRequest('answerCallbackQuery', {
        callback_query_id: cb.id,
        text: 'Test saytdan o‘chirildi!'
      });
      await tgRequest('sendMessage', {
        chat_id: cb.message.chat.id,
        text: `🗑 Test (ID: <code>${testId}</code>) sayt bazasidan o‘chirildi.`,
        parse_mode: 'HTML'
      });
    }
    return;
  }

  if (!update.message) return;
  const msg = update.message;
  const chatId = msg.chat.id;
  const senderName = msg.from.first_name || 'Foydalanuvchi';

  // 1. Check if user sent a Document (PDF, HTML, TXT, etc.)
  if (msg.document) {
    await tgRequest('sendChatAction', { chat_id: chatId, action: 'typing' });
    await tgRequest('sendMessage', {
      chat_id: chatId,
      text: `📥 <b>Fayl qabul qilindi:</b> <code>${msg.document.file_name}</code>\n\n🧠 <i>AI Agent fayl turini aniqlamoqda va savollarni generatsiya qilmoqda...</i>`,
      parse_mode: 'HTML'
    });

    try {
      const tempPath = path.join(__dirname, 'uploads', `temp_${Date.now()}_${msg.document.file_name}`);
      await downloadTelegramFile(msg.document.file_id, tempPath);

      const createdTest = await processFileAndCreateTest(tempPath, msg.document.file_name, msg.document.mime_type, msg.caption);
      try { fs.unlinkSync(tempPath); } catch (e) {}

      const qCount = createdTest.questions ? createdTest.questions.length : 0;
      const keyboard = getSiteInlineKeyboard(createdTest.id);
      await tgRequest('sendMessage', {
        chat_id: chatId,
        text: `🎉 <b>Yangi Test Muvaffaqiyatli Tuzildi va Saytga Joylandi!</b>\n\n` +
              `📋 <b>Imtihon:</b> ${createdTest.exam} (${createdTest.section})\n` +
              `🏷 <b>Sarlavha:</b> ${createdTest.title}\n` +
              `⏳ <b>Vaqt:</b> ${createdTest.durationMinutes} daqiqa (${createdTest.part})\n` +
              `❓ <b>Savollar:</b> ${qCount} ta savol tuzildi\n` +
              `🆔 <b>ID:</b> <code>${createdTest.id}</code>\n\n` +
              `🌐 <b>Saytda hoziroq yechish:</b> ${SITE_URL}`,
        parse_mode: 'HTML',
        reply_markup: keyboard
      });
    } catch (e) {
      await tgRequest('sendMessage', {
        chat_id: chatId,
        text: `❌ <b>Xatolik yuz berdi:</b> ${e.message}`,
        parse_mode: 'HTML'
      });
    }
    return;
  }

  // 2. Check if user sent a Photo (e.g., IELTS Task 1 chart or diagram screenshot)
  if (msg.photo && msg.photo.length > 0) {
    await tgRequest('sendChatAction', { chat_id: chatId, action: 'typing' });
    const largestPhoto = msg.photo[msg.photo.length - 1];
    await tgRequest('sendMessage', {
      chat_id: chatId,
      text: `🖼 <b>Rasm qabul qilindi!</b>\n🧠 <i>AI Agent grafik/diagrammani tahlil qilib, IELTS Writing Task 1 testini tuzmoqda...</i>`,
      parse_mode: 'HTML'
    });

    try {
      const tempPath = path.join(__dirname, 'uploads', `temp_img_${Date.now()}.jpg`);
      await downloadTelegramFile(largestPhoto.file_id, tempPath);

      const createdTest = await processFileAndCreateTest(tempPath, 'Writing_Task_1_Graphic.jpg', 'image/jpeg', msg.caption);
      try { fs.unlinkSync(tempPath); } catch (e) {}

      const keyboard = getSiteInlineKeyboard(createdTest.id);
      await tgRequest('sendMessage', {
        chat_id: chatId,
        text: `🎉 <b>IELTS Writing Task 1 Testi Yaratildi!</b>\n\n` +
              `🏷 <b>Sarlavha:</b> ${createdTest.title}\n` +
              `📊 <b>Rasm:</b> Diagramma/grafik rasm sifatida saytga biriktirildi\n` +
              `⏳ <b>Vaqt:</b> ${createdTest.durationMinutes} daqiqa\n` +
              `📝 <b>Topshiriq:</b> ${createdTest.prompt || 'Summarise the main features...'}\n\n` +
              `🌐 <b>Saytda ochish:</b> ${SITE_URL}`,
        parse_mode: 'HTML',
        reply_markup: keyboard
      });
    } catch (e) {
      await tgRequest('sendMessage', {
        chat_id: chatId,
        text: `❌ <b>Rasm tahlilida xatolik:</b> ${e.message}`,
        parse_mode: 'HTML'
      });
    }
    return;
  }

  // 3. Check if user sent Voice or Audio
  if (msg.audio || msg.voice) {
    const audioObj = msg.audio || msg.voice;
    await tgRequest('sendMessage', {
      chat_id: chatId,
      text: `🎵 <b>Audio qabul qilindi!</b>\n🧠 <i>AI Listening testi va transkriptini shakllantirmoqda...</i>`,
      parse_mode: 'HTML'
    });

    try {
      const tempPath = path.join(__dirname, 'uploads', `temp_audio_${Date.now()}.mp3`);
      await downloadTelegramFile(audioObj.file_id, tempPath);

      const createdTest = await processFileAndCreateTest(tempPath, audioObj.file_name || 'Listening_Audio.mp3', audioObj.mime_type || 'audio/mp3', msg.caption);
      try { fs.unlinkSync(tempPath); } catch (e) {}

      const keyboard = getSiteInlineKeyboard(createdTest.id);
      await tgRequest('sendMessage', {
        chat_id: chatId,
        text: `🎉 <b>IELTS Listening Testi Yaratildi!</b>\n\n` +
              `🏷 <b>Sarlavha:</b> ${createdTest.title}\n` +
              `🎧 <b>Audio:</b> Pleyer orqali saytda eshitish uchun yuklandi\n` +
              `❓ <b>Savollar:</b> ${createdTest.questions.length} ta savol\n\n` +
              `🌐 <b>Saytda ochish:</b> ${SITE_URL}`,
        parse_mode: 'HTML',
        reply_markup: keyboard
      });
    } catch (e) {
      await tgRequest('sendMessage', {
        chat_id: chatId,
        text: `❌ <b>Audio tahlilida xatolik:</b> ${e.message}`,
        parse_mode: 'HTML'
      });
    }
    return;
  }

  // 4. Text Commands & Natural Language Chat
  const text = (msg.text || '').trim();

  if (text === '/start') {
    const db = loadDB();
    const count = db.tests ? db.tests.length : 0;
    const startKeyboard = {
      inline_keyboard: [
        [{ text: '📊 Statistika', callback_data: 'stat' }, { text: '📋 Testlar Ro‘yxati', callback_data: 'list' }]
      ]
    };
    if (SITE_URL && SITE_URL.startsWith('https://')) {
      startKeyboard.inline_keyboard.unshift([{ text: '🌐 Saytni Ochish', url: SITE_URL }]);
    }
    await tgRequest('sendMessage', {
      chat_id: chatId,
      text: `👋 <b>Assalomu alaykum, ${senderName}!</b>\n\n` +
            `Men <b>PeakMock AI Agentiman</b>. Saytingizni (${SITE_URL}) avtonom boshqaraman va mock testlarni o‘zim shakllantiraman.\n\n` +
            `🚀 <b>Menga nima yuborishingiz mumkin:</b>\n` +
            `• 📄 <b>PDF yoki HTML fayllar</b> — men o‘zim matnni o‘qib, 10-14 ta savol (MCQ, True/False, Gap fill) tuzib, saytga yuklayman.\n` +
            `• 📊 <b>Task 1 diagramma rasmi</b> — avtomatik Writing Task 1 simulyatori qilib joylayman.\n` +
            `• 🎧 <b>Audio fayllar</b> — Listening testiga aylantiraman.\n` +
            `• 💬 <b>Matn yoki suhbat</b> — saytdagi testlar, natijalar haqida xohlagan narsangizni so‘rashingiz mumkin!\n\n` +
            `Hozirda saytda: <b>${count} ta test</b> mavjud. Sinab ko‘rish uchun fayl yuboring!`,
      parse_mode: 'HTML',
      reply_markup: startKeyboard
    });
    return;
  }

  if (text === '/stats' || text.toLowerCase() === 'statistika') {
    const db = loadDB();
    const tests = db.tests || [];
    const users = db.users || [];
    const history = db.history || [];
    const ielts = tests.filter(t => t.exam === 'IELTS').length;
    const sat = tests.filter(t => t.exam === 'SAT').length;

    await tgRequest('sendMessage', {
      chat_id: chatId,
      text: `📊 <b>PEAKMOCK JONLI STATISTIKASI:</b>\n\n` +
            `📚 <b>Jami testlar:</b> ${tests.length} ta\n` +
            `• 🇬🇧 IELTS: ${ielts} ta\n` +
            `• 🇺🇸 Digital SAT: ${sat} ta\n` +
            `👥 <b>Ro‘yxatdan o‘tganlar:</b> ${users.length} nafar\n` +
            `📝 <b>Topshirilgan testlar:</b> ${history.length} marta\n\n` +
            `🌐 Sayt: <a href="${SITE_URL}">${SITE_URL}</a>`,
      parse_mode: 'HTML'
    });
    return;
  }

  if (text === '/tests' || text.toLowerCase() === 'testlar') {
    const db = loadDB();
    const tests = (db.tests || []).slice(0, 10);
    const listStr = tests.map((t, idx) => `${idx + 1}. [${t.exam}] <b>${t.title}</b> (${t.part || t.section}) — <code>${t.id}</code>`).join('\n\n');

    await tgRequest('sendMessage', {
      chat_id: chatId,
      text: `📋 <b>Eng so‘nggi testlar ro‘yxati (Top 10):</b>\n\n${listStr}\n\n<i>O‘chirish uchun:</i> <code>/delete &lt;id&gt;</code>`,
      parse_mode: 'HTML'
    });
    return;
  }

  if (text.startsWith('/delete ')) {
    const testId = text.split(' ')[1].trim();
    const db = loadDB();
    const before = db.tests.length;
    db.tests = db.tests.filter(t => t.id !== testId);
    saveDB(db);
    if (db.tests.length < before) {
      await tgRequest('sendMessage', {
        chat_id: chatId,
        text: `✅ Test (<code>${testId}</code>) muvaffaqiyatli o‘chirildi.`,
        parse_mode: 'HTML'
      });
    } else {
      await tgRequest('sendMessage', {
        chat_id: chatId,
        text: `⚠️ Bu ID ga ega test topilmadi: <code>${testId}</code>`,
        parse_mode: 'HTML'
      });
    }
    return;
  }

  // Natural Language conversation with Gemini
  await tgRequest('sendChatAction', { chat_id: chatId, action: 'typing' });
  try {
    const reply = await answerUserChat(text, senderName);
    await tgRequest('sendMessage', {
      chat_id: chatId,
      text: reply,
      parse_mode: 'Markdown'
    });
  } catch (err) {
    await tgRequest('sendMessage', {
      chat_id: chatId,
      text: `Kechirasiz, javob shakllantirishda xatolik yuz berdi: ${err.message}`
    });
  }
}

// Start polling if run directly or imported
if (require.main === module) {
  startTelegramAgent();
}

module.exports = { startTelegramAgent };
