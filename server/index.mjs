import express from 'express';
import cors from 'cors';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, 'data');
const DB_PATH = path.join(DATA_DIR, 'db.json');

const JWT_SECRET = process.env.JWT_SECRET || 'awm-dev-secret-change-in-production';
const COOKIE_NAME = 'awm_token';

function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

function verifyPassword(password, stored) {
  const [salt, originalHash] = stored.split(':');
  if (!salt || !originalHash) return false;
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return crypto.timingSafeEqual(Buffer.from(hash, 'hex'), Buffer.from(originalHash, 'hex'));
}

function signJwt(payload, expiresInSeconds = 60 * 60 * 24 * 7) {
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const body = Buffer.from(
    JSON.stringify({ ...payload, exp: Math.floor(Date.now() / 1000) + expiresInSeconds }),
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', JWT_SECRET).update(`${header}.${body}`).digest('base64url');
  return `${header}.${body}.${sig}`;
}

function verifyJwt(token) {
  try {
    const parts = String(token).split('.');
    if (parts.length !== 3) return null;
    const [header, body, sig] = parts;
    const expected = crypto
      .createHmac('sha256', JWT_SECRET)
      .update(`${header}.${body}`)
      .digest('base64url');
    if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
    const decoded = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    if (decoded.exp && decoded.exp < Math.floor(Date.now() / 1000)) return null;
    return decoded;
  } catch {
    return null;
  }
}

function parseCookies(cookieHeader) {
  const out = {};
  if (!cookieHeader) return out;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = decodeURIComponent(part.slice(idx + 1).trim());
    out[key] = val;
  }
  return out;
}

function setAuthCookie(res, user) {
  const token = signJwt({
    id: user.id,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName || '',
    role: user.role || 'member',
  });
  res.cookie(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: '/',
  });
}

const DEFAULT_DB = {
  users: [
    {
      id: 'usr-admin',
      firstName: 'Admin',
      lastName: 'KV',
      email: 'admin@KindredVow.com',
      gender: 'Female',
      mobile: '9999999999',
      role: 'admin',
      passwordHash: hashPassword('Admin@123'),
      plan: 'Platinum Bespoke',
      createdAt: '2026-12-01T00:00:00.000Z',
    },
  ],
  submissions: [],
  decisions: { m1: 'interested' },
  chats: {
    m1: [
      {
        id: 'c1',
        sender: 'them',
        text: 'Hi! Saw we share a 94% compatibility score and both love trekking. How has your week been?',
        timestamp: '10:30 AM',
      },
    ],
    m2: [
      {
        id: 'c2',
        sender: 'them',
        text: 'Hello! Loved reading your profile on KindredVow. Would be great to connect.',
        timestamp: 'Yesterday',
      },
    ],
  },
  verifications: {
    'demo@KindredVow.com': {
      status: 'pending',
      idType: 'Aadhaar / National ID',
      lastFour: '4829',
      submittedAt: new Date().toISOString(),
    },
  },
  orders: [],
  reports: [],
  preferences: {},
  referrals: {
    code: 'KV-PARTNER26',
    clicks: 48,
    signups: 14,
    verified: 9,
    earningsInr: 4500,
    history: [
      { id: 'ref-1', name: 'Rohan M.', status: 'Verified', rewardInr: 500, date: '2026-12-02' },
      { id: 'ref-2', name: 'Kavita S.', status: 'Verified', rewardInr: 500, date: '2026-12-05' },
      { id: 'ref-3', name: 'Vikram D.', status: 'Pending KYC', rewardInr: 0, date: '2026-12-08' },
    ],
  },
};

function readDb() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify(DEFAULT_DB, null, 2), 'utf8');
    return structuredClone(DEFAULT_DB);
  }
  try {
    return JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
  } catch {
    return structuredClone(DEFAULT_DB);
  }
}

function writeDb(db) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), 'utf8');
}

const app = express();
const PORT = Number(process.env.PORT) || 4000;

app.use(cors({ origin: true, credentials: true }));
app.use(express.json());

// Basic security headers
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// Simple in-memory rate limiter for auth routes
const authHits = new Map();
function authRateLimit(req, res, next) {
  const key = req.ip || 'local';
  const now = Date.now();
  const entry = authHits.get(key) || { count: 0, resetAt: now + 60_000 };
  if (now > entry.resetAt) {
    entry.count = 0;
    entry.resetAt = now + 60_000;
  }
  entry.count += 1;
  authHits.set(key, entry);
  if (entry.count > 40) {
    return res.status(429).json({ error: 'Too many auth requests. Please wait a minute.' });
  }
  return next();
}

function attachUser(req, _res, next) {
  const cookies = parseCookies(req.headers.cookie);
  const token = cookies[COOKIE_NAME];
  req.authUser = token ? verifyJwt(token) : null;
  next();
}

function requireAuth(req, res, next) {
  if (!req.authUser) {
    return res.status(401).json({ error: 'Authentication required.' });
  }
  return next();
}

function requireAdmin(req, res, next) {
  if (!req.authUser) {
    return res.status(401).json({ error: 'Authentication required.' });
  }
  if (req.authUser.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required.' });
  }
  return next();
}

app.use(attachUser);

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'KindredVow-api' });
});

// Auth endpoints
app.get('/api/auth/me', (req, res) => {
  if (!req.authUser) {
    return res.status(401).json({ error: 'Not authenticated.' });
  }
  return res.json({ user: req.authUser });
});

app.post('/api/auth/logout', (_req, res) => {
  res.clearCookie(COOKIE_NAME, { path: '/' });
  return res.json({ ok: true });
});

app.post('/api/auth/demo-login', authRateLimit, (req, res) => {
  const role = req.body?.role === 'admin' ? 'admin' : 'member';
  const user =
    role === 'admin'
      ? {
          id: 'usr-admin',
          firstName: 'Admin',
          lastName: 'KV',
          email: 'admin@KindredVow.com',
          role: 'admin',
        }
      : {
          id: 'usr-demo',
          firstName: 'Demo',
          lastName: 'Member',
          email: 'demo@KindredVow.com',
          role: 'member',
        };
  setAuthCookie(res, user);
  return res.json({ user });
});

app.post('/api/auth/signup', authRateLimit, (req, res) => {
  const { firstName, lastName, email, password, gender, mobile } = req.body ?? {};
  if (!firstName || !lastName || !email || !password) {
    return res.status(400).json({ error: 'Missing required fields.' });
  }
  const db = readDb();
  const normalizedEmail = String(email).trim().toLowerCase();
  if (db.users.some((u) => u.email === normalizedEmail)) {
    return res.status(409).json({ error: 'An account with this email already exists.' });
  }
  const user = {
    id: `usr-${Date.now()}`,
    firstName: String(firstName).trim(),
    lastName: String(lastName).trim(),
    email: normalizedEmail,
    gender: gender || 'Male',
    mobile: mobile || '',
    role: 'member',
    passwordHash: hashPassword(String(password)),
    plan: 'Explorer',
    createdAt: new Date().toISOString(),
  };
  db.users.push(user);
  writeDb(db);
  const publicUser = {
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    gender: user.gender,
    role: user.role,
    plan: user.plan,
  };
  setAuthCookie(res, publicUser);
  return res.status(201).json({ user: publicUser });
});

app.post('/api/auth/login', authRateLimit, (req, res) => {
  const { email, password } = req.body ?? {};
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }
  const db = readDb();
  const normalizedEmail = String(email).trim().toLowerCase();
  const found = db.users.find((u) => u.email === normalizedEmail);
  if (!found || !verifyPassword(String(password), found.passwordHash)) {
    return res.status(401).json({ error: 'Invalid email or password.' });
  }
  const publicUser = {
    id: found.id,
    firstName: found.firstName,
    lastName: found.lastName,
    email: found.email,
    gender: found.gender,
    role: found.role || 'member',
    plan: found.plan ?? 'Explorer',
  };
  setAuthCookie(res, publicUser);
  return res.json({ user: publicUser });
});

app.post('/api/auth/reset-password', authRateLimit, (req, res) => {
  const { mobile, newPassword } = req.body ?? {};
  if (!mobile || !newPassword || String(newPassword).length < 6) {
    return res.status(400).json({ error: 'Valid mobile and password (6+ chars) required.' });
  }
  const db = readDb();
  const user = db.users.find((u) => u.mobile === String(mobile).trim());
  if (user) {
    user.passwordHash = hashPassword(String(newPassword));
    writeDb(db);
  }
  return res.json({ ok: true });
});

// Public form submissions
app.get('/api/submissions', requireAuth, (_req, res) => {
  const db = readDb();
  res.json({ submissions: db.submissions });
});

app.post('/api/submissions', (req, res) => {
  const { type, payload } = req.body ?? {};
  if (!type || !payload) {
    return res.status(400).json({ error: 'type and payload are required.' });
  }
  const db = readDb();
  const entry = {
    id: `${type}-${Date.now()}`,
    type,
    payload,
    createdAt: new Date().toISOString(),
  };
  db.submissions.unshift(entry);
  writeDb(db);
  res.status(201).json({ submission: entry });
});

// Protected Member Portal endpoints
app.get('/api/portal', requireAuth, (_req, res) => {
  const db = readDb();
  res.json({
    decisions: db.decisions,
    chats: db.chats,
    verifications: db.verifications,
    orders: db.orders,
    reports: db.reports ?? [],
    preferences: db.preferences ?? {},
  });
});

app.post('/api/matches/:id/decision', requireAuth, (req, res) => {
  const { id } = req.params;
  const { decision } = req.body ?? {};
  if (!['pending', 'interested', 'passed'].includes(decision)) {
    return res.status(400).json({ error: 'Invalid decision.' });
  }
  const db = readDb();
  db.decisions[id] = decision;
  writeDb(db);
  res.json({ decisions: db.decisions });
});

app.post('/api/matches/:id/report', requireAuth, (req, res) => {
  const { id } = req.params;
  const { reason, matchName } = req.body ?? {};
  const db = readDb();
  db.reports = db.reports ?? [];
  const report = {
    id: `rep-${Date.now()}`,
    matchId: id,
    matchName: matchName || id,
    reason: reason || 'User blocked / reported profile',
    status: 'open',
    createdAt: new Date().toISOString(),
  };
  db.reports.unshift(report);
  db.decisions[id] = 'passed';
  writeDb(db);
  res.status(201).json({ report, decisions: db.decisions });
});

app.post('/api/messages/:matchId', requireAuth, (req, res) => {
  const { matchId } = req.params;
  const { text } = req.body ?? {};
  if (!text || !String(text).trim()) {
    return res.status(400).json({ error: 'Message text is required.' });
  }
  const db = readDb();
  const msg = {
    id: `msg-${Date.now()}`,
    sender: 'me',
    text: String(text).trim(),
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };
  db.chats[matchId] = [...(db.chats[matchId] ?? []), msg];
  writeDb(db);
  res.status(201).json({ message: msg, messages: db.chats[matchId] });
});

app.post('/api/verification', requireAuth, (req, res) => {
  const { email, idType, idNumber } = req.body ?? {};
  if (!email || !idType || !idNumber) {
    return res.status(400).json({ error: 'Verification fields are required.' });
  }
  const db = readDb();
  db.verifications[email] = {
    status: 'verified',
    idType,
    lastFour: String(idNumber).slice(-4),
    verifiedAt: new Date().toISOString(),
  };
  writeDb(db);
  res.json({ verification: db.verifications[email] });
});

app.post('/api/preferences', requireAuth, (req, res) => {
  const { email, blurPhotos, confidentialMode, coreValues, dealBreakers } = req.body ?? {};
  if (!email) {
    return res.status(400).json({ error: 'Email is required.' });
  }
  const db = readDb();
  db.preferences = db.preferences ?? {};
  db.preferences[email] = {
    blurPhotos: Boolean(blurPhotos),
    confidentialMode: Boolean(confidentialMode),
    coreValues: coreValues || '',
    dealBreakers: dealBreakers || '',
    updatedAt: new Date().toISOString(),
  };
  writeDb(db);
  res.json({ preferences: db.preferences[email] });
});

app.post('/api/packages/checkout', requireAuth, (req, res) => {
  const { email, planId, planName, billingCycle, amount } = req.body ?? {};
  if (!email || !planId || !planName) {
    return res.status(400).json({ error: 'Checkout details are required.' });
  }
  const db = readDb();
  const order = {
    id: `ord-${Date.now()}`,
    email,
    planId,
    planName,
    billingCycle: billingCycle || 'annual',
    amount: Number(amount) || 0,
    status: 'active',
    createdAt: new Date().toISOString(),
  };
  db.orders.unshift(order);
  const user = db.users.find((u) => u.email === String(email).toLowerCase());
  if (user) {
    user.plan = planName;
  }
  writeDb(db);
  res.status(201).json({ order });
});

// Influencer referral endpoints
app.get('/api/influencer/stats', (_req, res) => {
  const db = readDb();
  res.json({ referrals: db.referrals ?? DEFAULT_DB.referrals });
});

app.post('/api/influencer/refer', (req, res) => {
  const { friendName } = req.body ?? {};
  if (!friendName || !String(friendName).trim()) {
    return res.status(400).json({ error: 'Friend name is required.' });
  }
  const db = readDb();
  db.referrals = db.referrals ?? structuredClone(DEFAULT_DB.referrals);
  const entry = {
    id: `ref-${Date.now()}`,
    name: String(friendName).trim(),
    status: 'Invited',
    rewardInr: 0,
    date: new Date().toISOString().slice(0, 10),
  };
  db.referrals.clicks += 1;
  db.referrals.history.unshift(entry);
  writeDb(db);
  res.status(201).json({ referrals: db.referrals });
});

// Admin operations endpoints (Protected by requireAdmin)
app.get('/api/admin/overview', requireAdmin, (_req, res) => {
  const db = readDb();
  res.json({
    usersCount: db.users.length,
    submissions: db.submissions,
    verifications: db.verifications,
    reports: db.reports ?? [],
    orders: db.orders,
  });
});

app.post('/api/admin/verifications/:email', requireAdmin, (req, res) => {
  const email = decodeURIComponent(req.params.email);
  const { status } = req.body ?? {};
  if (!['verified', 'rejected', 'pending'].includes(status)) {
    return res.status(400).json({ error: 'Invalid verification status.' });
  }
  const db = readDb();
  if (!db.verifications[email]) {
    db.verifications[email] = { idType: 'National ID', lastFour: '0000' };
  }
  db.verifications[email].status = status;
  db.verifications[email].reviewedAt = new Date().toISOString();
  writeDb(db);
  res.json({ verifications: db.verifications });
});

app.listen(PORT, () => {
  console.log(`KindredVow API server running on http://localhost:${PORT}`);
});
