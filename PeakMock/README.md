# PeakMock — IELTS & Digital SAT Mock & Practice Platform

PeakMock is a full-stack exam preparation platform featuring strict-timed Mock exams, flexible Mixed Practice mode, a Bluebook-style Digital SAT interface, AI-powered IELTS Writing & Speaking evaluation, and an AI-assisted Admin Test Importer powered by **Gemini 3 Flash (`gemini-3-flash-preview`)**.

## Railway Deployment Guide

1. Push this folder to a GitHub repository.
2. Open [Railway](https://railway.app) -> **New Project** -> **Deploy from GitHub repo**.
3. Go to **Variables** in your Railway service and add:
   - `GEMINI_API_KEY`: Your Google AI Studio API key.
   - `JWT_SECRET`: A strong random string.
   - `ADMIN_EMAIL`: `rozimatovdoniyor4@gmail.com` (default).
   - *(Optional)* `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REDIRECT_URI` for live Google OAuth.
   - *(Optional)* `APPLE_CLIENT_ID`, `APPLE_REDIRECT_URI` for live Apple/iCloud OAuth.
4. Railway will automatically run `npm install` and `npm start` on the assigned `$PORT`.

## Admin Panel Access
- Log in or register using `rozimatovdoniyor4@gmail.com` (or click **Continue with Google** and enter `rozimatovdoniyor4@gmail.com` when OAuth keys are not configured).
- The **Admin Studio** tab appears exclusively for `rozimatovdoniyor4@gmail.com`, while preserving full student test-taking access.

## Materiallar (ochiq manbalar)
`data/open-content/` papkasida tayyor materiallar bor. Server ishga tushganda bazada yo‘q bo‘lganlari avtomatik qo‘shiladi (admin o‘chirgan yoki tahrirlaganlari qayta tiklanmaydi). Materiallarni o‘zgartirsangiz, `data/open-content/index.js` ichidagi `CONTENT_VERSION` raqamini oshiring — shunda bazadagi eski nusxalar yangilanadi (admin tahrirlaganlaridan tashqari). Eski 18 ta qisqa demo test (`data/seed.js`) saytdan olib tashlangan; nusxalari bazada `retiredTests` ichida saqlanadi.

| Bo‘lim | Soni | Manba |
|---|---|---|
| IELTS Reading | 7 passage, 93 savol (Passage 1–2: 13 tadan, Passage 3: 14 tadan) | Wikipedia maqolalari asosida yozilgan (CC BY-SA 4.0), har testda manba havolasi |
| IELTS Listening | 4 section, 40 savol | PeakMock original skriptlar; audio brauzer ovozida o‘qiladi, xohlasangiz MP3 yuklaysiz |
| IELTS Writing | 3 ta Task 1 (grafik), 8 ta Task 2 | UN DESA, Wikipedia ma’lumotlari + original topshiriqlar |
| IELTS Speaking | 4 ta to‘liq Part 1–3 to‘plam | Original |
| Digital SAT | 2 R&W (27 tadan) + 2 Math modul (22 tadan), 98 savol | Public domain matnlar (Project Gutenberg) + original savollar |

## Admin panel — material qo‘shish
- **Qo‘lda (Manual Studio)**: bo‘limni tanlang — kerakli maydonlar o‘zi chiqadi (Reading: matn, Listening: audio/skript, Writing: topshiriq + rasm).
- **Wikipedia’dan olish**: maqola nomi yoki havolasini yozing (o‘zbekcha `uz.wikipedia.org` ham ishlaydi) — matn va manba avtomatik to‘ldiriladi.
- **⚡ Tez qo‘shish**: savollarni oddiy matn ko‘rinishida joylang, AI kerak emas:
  ```
  1. Savol matni
  A) variant
  B) variant
  Answer: B
  Explanation: ixtiyoriy

  2. TRUE/FALSE/NOT GIVEN savol
  Answer: NOT GIVEN

  3. Bo‘sh joyli savol ______
  Answer: two|2
  ```
- **Tahrirlash / O‘chirish**: “Barcha testlar” ro‘yxatida.
- **JSON zaxira / import**: barcha testlarni bitta faylga yuklab olish va boshqa serverga qaytarish.

> ⚠️ Railway’da fayl tizimi doimiy emas: qayta deploy bo‘lganda `data/db.json` va yuklangan fayllar o‘chib ketishi mumkin. Railway’da **Volume** ulang (mount path: `/data`) va **Variables** bo‘limiga `DB_DIR=/data/db` hamda `UPLOADS_DIR=/data/uploads` qo‘shing. Volume’ni `/app/data` ga ulamang: u yerda testlar kodi bor, server ishga tushmay qoladi. Muntazam “JSON zaxira” ham oling.
