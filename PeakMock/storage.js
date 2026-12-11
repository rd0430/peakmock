// Storage locations shared by server.js and bot.js.
// On Railway, point DB_DIR and UPLOADS_DIR at folders inside a Volume.
const fs = require('fs');
const path = require('path');

const BUNDLED_DB_PATH = path.join(__dirname, 'data', 'db.json');
const BUNDLED_UPLOADS_DIR = path.join(__dirname, 'uploads');

const DB_DIR = path.resolve(process.env.DB_DIR || path.join(__dirname, 'data'));
const UPLOADS_DIR = path.resolve(process.env.UPLOADS_DIR || BUNDLED_UPLOADS_DIR);
const DB_PATH = path.join(DB_DIR, 'db.json');

[DB_DIR, UPLOADS_DIR].forEach((dir) => fs.mkdirSync(dir, { recursive: true }));

// First start on an empty Volume: copy the bundled database there once.
if (!fs.existsSync(DB_PATH) && fs.existsSync(BUNDLED_DB_PATH)) {
  const tmpPath = `${DB_PATH}.init`;
  fs.copyFileSync(BUNDLED_DB_PATH, tmpPath);
  fs.renameSync(tmpPath, DB_PATH);
  console.log(`Database initialised in ${DB_DIR} from data/db.json`);
}

module.exports = { DB_PATH, UPLOADS_DIR, BUNDLED_UPLOADS_DIR };
