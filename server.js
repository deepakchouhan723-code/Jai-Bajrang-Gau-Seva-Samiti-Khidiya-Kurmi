/* ==========================================================================
   जय बजरंग गौ-सेवा समिति, खिड़िया कुर्मी — Backend Server
   - Express static hosting for bilingual website + /admin panel
   - MongoDB Atlas persistence for Contact Us messages (Mongoose)
   - Secure scrypt-verified Admin login with signed HttpOnly cookie
   - In-memory rate limiting & strict input validation
   ========================================================================== */

"use strict";

require("dotenv").config();

const path = require("path");
const crypto = require("crypto");
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
app.disable("x-powered-by");

// Trust first proxy when deployed on Render / Railway / Fly.io
app.set("trust proxy", 1);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === "production";
const MONGODB_URI = process.env.MONGODB_URI || "";
const MONGODB_DB_NAME = process.env.MONGODB_DB_NAME || "gaushala";
const SESSION_SECRET = process.env.SESSION_SECRET || "";
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || "admin";
const ADMIN_PASSWORD_HASH = process.env.ADMIN_PASSWORD_HASH || "";
const SESSION_COOKIE = "jbgs_admin_session";
const SESSION_TTL_MS = 8 * 60 * 60 * 1000; // 8 hours

if (!MONGODB_URI) {
  console.error("[FATAL] Missing MONGODB_URI in .env");
  process.exit(1);
}
if (!SESSION_SECRET || SESSION_SECRET.length < 32) {
  console.error("[FATAL] Missing or weak SESSION_SECRET (min 32 chars) in .env");
  process.exit(1);
}
if (!ADMIN_PASSWORD_HASH || !ADMIN_PASSWORD_HASH.includes(":")) {
  console.error("[FATAL] Missing or invalid ADMIN_PASSWORD_HASH (expected salt:hash) in .env");
  process.exit(1);
}

// Security Headers
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "same-origin");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  next();
});

// CORS Configuration (allows same-origin + configured GitHub Pages origin)
const allowedOrigins = (process.env.ALLOWED_ORIGINS || "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, cb) {
      if (!origin) return cb(null, true);
      if (allowedOrigins.includes(origin)) return cb(null, true);
      if (/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) return cb(null, true);
      return cb(null, false);
    },
    credentials: true
  })
);

app.use(express.json({ limit: "32kb" }));

// Block accidental static access to dotfiles & backend code
app.use((req, res, next) => {
  const blocked = [
    "/server.js",
    "/package.json",
    "/package-lock.json",
    "/.env",
    "/.env.example",
    "/.gitignore"
  ];
  const p = req.path.toLowerCase();
  if (
    blocked.includes(p) ||
    p.endsWith(".env") ||
    p.startsWith("/.git") ||
    p.startsWith("/scripts") ||
    p.startsWith("/node_modules") ||
    p.startsWith("/.env")
  ) {
    return res.status(404).end();
  }
  return next();
});

// Mongoose Schema & Model
const contactMessageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    village: { type: String, default: "", trim: true, maxlength: 120 },
    phone: { type: String, default: "", trim: true, maxlength: 25 },
    message: { type: String, required: true, trim: true, maxlength: 2000 },
    status: {
      type: String,
      enum: ["new", "reviewed", "resolved"],
      default: "new"
    },
    note: { type: String, default: "", trim: true, maxlength: 500 },
    sourceIp: { type: String, default: "", maxlength: 64 }
  },
  { timestamps: true }
);

contactMessageSchema.index({ createdAt: -1 });
contactMessageSchema.index({ status: 1 });

const ContactMessage = mongoose.model("ContactMessage", contactMessageSchema);

// Rate Limiter Helper (in-memory sliding window)
function createRateLimiter({ windowMs, max, message }) {
  const hits = new Map();
  setInterval(() => {
    const now = Date.now();
    for (const [key, entry] of hits.entries()) {
      if (now > entry.resetAt) hits.delete(key);
    }
  }, Math.min(windowMs, 60000)).unref();

  return (req, res, next) => {
    const ip = req.ip || req.socket.remoteAddress || "unknown";
    const now = Date.now();
    let entry = hits.get(ip);
    if (!entry || now > entry.resetAt) {
      entry = { count: 0, resetAt: now + windowMs };
      hits.set(ip, entry);
    }
    entry.count += 1;
    if (entry.count > max) {
      const retrySec = Math.ceil((entry.resetAt - now) / 1000);
      res.setHeader("Retry-After", String(retrySec));
      return res.status(429).json({ ok: false, error: message });
    }
    return next();
  };
}

const contactLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: "बहुत अधिक प्रयास। कृपया कुछ मिनट बाद पुनः प्रयास करें। / Too many submissions. Please try again later."
});

const loginLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 6,
  message: "लॉगिन प्रयास सीमा पार हो गई। कृपया 15 मिनट बाद पुनः प्रयास करें। / Too many login attempts. Please wait 15 minutes."
});

// Password & Session Cookie Helpers
function verifyPassword(plainPassword, storedHash) {
  const [salt, keyHex] = storedHash.split(":");
  if (!salt || !keyHex) return false;
  try {
    const derived = crypto.scryptSync(String(plainPassword), salt, 64);
    const expected = Buffer.from(keyHex, "hex");
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

function safeEqualText(a, b) {
  const bufA = Buffer.from(String(a));
  const bufB = Buffer.from(String(b));
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function signSession(username) {
  const payload = Buffer.from(
    JSON.stringify({ u: username, exp: Date.now() + SESSION_TTL_MS })
  ).toString("base64url");
  const sig = crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

function parseCookies(header) {
  const out = {};
  if (!header) return out;
  header.split(";").forEach((part) => {
    const idx = part.indexOf("=");
    if (idx === -1) return;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    out[key] = decodeURIComponent(val);
  });
  return out;
}

function verifySession(req) {
  const cookies = parseCookies(req.headers.cookie);
  const token = cookies[SESSION_COOKIE];
  if (!token || !token.includes(".")) return null;
  const [payload, sig] = token.split(".");
  const expectedSig = crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(payload)
    .digest("base64url");
  if (!safeEqualText(sig, expectedSig)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (!data || !data.u || typeof data.exp !== "number" || Date.now() > data.exp) {
      return null;
    }
    return data;
  } catch {
    return null;
  }
}

function setSessionCookie(res, token) {
  const attrs = [
    `${SESSION_COOKIE}=${encodeURIComponent(token)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    `Max-Age=${Math.floor(SESSION_TTL_MS / 1000)}`
  ];
  if (IS_PROD) attrs.push("Secure");
  res.setHeader("Set-Cookie", attrs.join("; "));
}

function clearSessionCookie(res) {
  const attrs = [
    `${SESSION_COOKIE}=`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    "Max-Age=0"
  ];
  if (IS_PROD) attrs.push("Secure");
  res.setHeader("Set-Cookie", attrs.join("; "));
}

function requireAdmin(req, res, next) {
  const session = verifySession(req);
  if (!session) {
    return res.status(401).json({ ok: false, error: "Unauthorized. Please log in." });
  }
  req.admin = session;
  return next();
}

function sanitizeText(val, maxLen) {
  return String(val || "")
    .replace(/\u0000/g, "")
    .trim()
    .slice(0, maxLen);
}

// Serverless-safe cached MongoDB connection (works both locally and on Vercel)
let dbConnectPromise = null;
async function connectDB() {
  if (mongoose.connection.readyState === 1) return mongoose.connection;
  if (!dbConnectPromise) {
    dbConnectPromise = mongoose
      .connect(MONGODB_URI, {
        dbName: MONGODB_DB_NAME,
        serverSelectionTimeoutMS: 10000
      })
      .catch((err) => {
        dbConnectPromise = null;
        throw err;
      });
  }
  return dbConnectPromise;
}

// Ensure DB connection before API routes run (handles Vercel cold starts)
app.use("/api", async (req, res, next) => {
  try {
    await connectDB();
  } catch (err) {
    console.error("[DB] Connection error:", err.message);
    if (req.path !== "/health") {
      return res.status(503).json({
        ok: false,
        error: "डेटाबेस से कनेक्ट नहीं हो सका। / Database temporarily unavailable."
      });
    }
  }
  return next();
});

// ==========================================================================
// Public API Routes
// ==========================================================================

app.get("/api/health", (req, res) => {
  res.json({
    ok: true,
    dbState: mongoose.connection.readyState === 1 ? "connected" : "disconnected"
  });
});

// Submit Contact Form Message -> Saved in MongoDB
app.post("/api/contact", contactLimiter, async (req, res) => {
  try {
    const name = sanitizeText(req.body.name, 120);
    const village = sanitizeText(req.body.village, 120);
    const phone = sanitizeText(req.body.phone, 25);
    const message = sanitizeText(req.body.message, 2000);

    if (!name || name.length < 2) {
      return res.status(400).json({
        ok: false,
        error: "कृपया अपना सही नाम दर्ज करें। / Please enter your name."
      });
    }
    if (!message || message.length < 3) {
      return res.status(400).json({
        ok: false,
        error: "कृपया अपना संदेश लिखें। / Please enter your message."
      });
    }
    if (phone && !/^[0-9+\-\s()]{7,20}$/.test(phone)) {
      return res.status(400).json({
        ok: false,
        error: "कृपया सही मोबाइल नंबर दर्ज करें। / Please enter a valid phone number."
      });
    }

    const saved = await ContactMessage.create({
      name,
      village,
      phone,
      message,
      sourceIp: sanitizeText(req.ip || "", 64)
    });

    return res.status(201).json({
      ok: true,
      id: saved._id,
      ref: String(saved._id).slice(-6).toUpperCase(),
      createdAt: saved.createdAt
    });
  } catch (err) {
    console.error("[POST /api/contact] Error:", err.message);
    return res.status(500).json({
      ok: false,
      error: "संदेश सहेजने में समस्या आई। कृपया पुनः प्रयास करें। / Could not save message. Please try again."
    });
  }
});

// ==========================================================================
// Secure Admin Auth Routes
// ==========================================================================

app.post("/api/admin/login", loginLimiter, (req, res) => {
  const username = sanitizeText(req.body.username, 64);
  const password = String(req.body.password || "");

  const userOk = safeEqualText(username, ADMIN_USERNAME);
  const passOk = verifyPassword(password, ADMIN_PASSWORD_HASH);

  if (!userOk || !passOk) {
    return res.status(401).json({
      ok: false,
      error: "गलत यूज़रनेम या पासवर्ड। / Invalid username or password."
    });
  }

  const token = signSession(ADMIN_USERNAME);
  setSessionCookie(res, token);
  return res.json({ ok: true, username: ADMIN_USERNAME });
});

app.post("/api/admin/logout", (req, res) => {
  clearSessionCookie(res);
  return res.json({ ok: true });
});

app.get("/api/admin/me", requireAdmin, (req, res) => {
  res.json({ ok: true, username: req.admin.u });
});

// ==========================================================================
// Protected Admin Message Management Routes
// ==========================================================================

app.get("/api/admin/messages", requireAdmin, async (req, res) => {
  try {
    const statusFilter = sanitizeText(req.query.status, 20);
    const search = sanitizeText(req.query.q, 100);
    const query = {};

    if (["new", "reviewed", "resolved"].includes(statusFilter)) {
      query.status = statusFilter;
    }
    if (search) {
      const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const rx = new RegExp(escaped, "i");
      query.$or = [{ name: rx }, { village: rx }, { phone: rx }, { message: rx }];
    }

    const [messages, allCounts] = await Promise.all([
      ContactMessage.find(query)
        .select("name village phone message status note createdAt updatedAt")
        .sort({ createdAt: -1 })
        .limit(500)
        .lean(),
      ContactMessage.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }])
    ]);

    const stats = { total: 0, new: 0, reviewed: 0, resolved: 0 };
    allCounts.forEach((row) => {
      if (row._id in stats) stats[row._id] = row.count;
      stats.total += row.count;
    });

    return res.json({ ok: true, stats, messages });
  } catch (err) {
    console.error("[GET /api/admin/messages] Error:", err.message);
    return res.status(500).json({ ok: false, error: "Failed to load messages." });
  }
});

app.patch("/api/admin/messages/:id", requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ ok: false, error: "Invalid message ID." });
    }
    const update = {};
    if (req.body.status !== undefined) {
      const st = sanitizeText(req.body.status, 20);
      if (!["new", "reviewed", "resolved"].includes(st)) {
        return res.status(400).json({ ok: false, error: "Invalid status value." });
      }
      update.status = st;
    }
    if (req.body.note !== undefined) {
      update.note = sanitizeText(req.body.note, 500);
    }

    const updated = await ContactMessage.findByIdAndUpdate(id, update, {
      new: true,
      runValidators: true
    })
      .select("name village phone message status note createdAt updatedAt")
      .lean();

    if (!updated) {
      return res.status(404).json({ ok: false, error: "Message not found." });
    }
    return res.json({ ok: true, message: updated });
  } catch (err) {
    console.error("[PATCH /api/admin/messages/:id] Error:", err.message);
    return res.status(500).json({ ok: false, error: "Failed to update message." });
  }
});

app.delete("/api/admin/messages/:id", requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ ok: false, error: "Invalid message ID." });
    }
    const deleted = await ContactMessage.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ ok: false, error: "Message not found." });
    }
    return res.json({ ok: true });
  } catch (err) {
    console.error("[DELETE /api/admin/messages/:id] Error:", err.message);
    return res.status(500).json({ ok: false, error: "Failed to delete message." });
  }
});

// Friendly /admin route
app.get("/admin", (req, res) => {
  res.sendFile(path.join(__dirname, "admin.html"));
});

// Static Website Assets
app.use(express.static(path.join(__dirname), { extensions: ["html"] }));

// Start Server Locally (on Vercel, api/index.js exports the Express app)
async function start() {
  try {
    await connectDB();
    console.log(`[DB] Connected to MongoDB database: ${MONGODB_DB_NAME}`);
  } catch (err) {
    console.error("[DB] MongoDB connection warning:", err.message);
    console.error("[DB] Ensure your current IP is allowlisted in MongoDB Atlas Network Access.");
  }

  app.listen(PORT, "127.0.0.1", () => {
    console.log(`[SERVER] Gaushala website running at http://127.0.0.1:${PORT}/`);
    console.log(`[ADMIN]  Secure Admin Panel at  http://127.0.0.1:${PORT}/admin`);
  });
}

if (require.main === module) {
  start();
}

module.exports = app;
