const express = require('express');
const path = require('path');
const fs = require('fs/promises');

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Admin@2026';
const DATA_FILE = path.join(__dirname, 'data', 'employees.json');

app.use(express.json());
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// --- storage helpers -------------------------------------------------

async function readAll() {
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    if (err.code === 'ENOENT') return [];
    throw err;
  }
}

async function writeAll(list) {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(list, null, 2), 'utf8');
}

function requireAdmin(req, res, next) {
  const pw = req.get('x-admin-password') || '';
  if (pw !== ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'unauthorized' });
  }
  next();
}

// --- routes ------------------------------------------------------------

// Employee registers (or re-registers with the same username, which
// overwrites their previous entry).
app.post('/api/register', async (req, res) => {
  const username = String(req.body?.username || '').trim();
  const password = String(req.body?.password || '');
  if (!username || !password) {
    return res.status(400).json({ error: 'missing_fields' });
  }
  const list = await readAll();
  const entry = { username, password, savedAt: new Date().toISOString() };
  const idx = list.findIndex(e => e.username === username);
  if (idx >= 0) list[idx] = entry; else list.push(entry);
  await writeAll(list);
  res.json({ ok: true });
});

// Admin checks the password once; the browser then sends it with every
// admin request (simple fit for an internal tool, not bank-grade auth).
app.post('/api/admin/login', (req, res) => {
  const pw = String(req.body?.password || '');
  if (pw !== ADMIN_PASSWORD) return res.status(401).json({ error: 'wrong_password' });
  res.json({ ok: true });
});

app.get('/api/admin/list', requireAdmin, async (req, res) => {
  const list = await readAll();
  list.sort((a, b) => (b.savedAt || '').localeCompare(a.savedAt || ''));
  res.json({ entries: list });
});

app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

app.listen(PORT, () => {
  console.log(`Employee portal running on http://localhost:${PORT}`);
  console.log(`Admin page: http://localhost:${PORT}/admin`);
});
