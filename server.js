"use strict";
const fs = require("fs");
const path = require("path");
const http = require("http");
const https = require("https");
const crypto = require("crypto");
const express = require("express");
const { WebSocketServer } = require("ws");
const store = require("./store");

const PORT = process.env.PORT || 3000;
const MAX_PEERS = Number(process.env.MAX_PEERS || 8); // mesh mimarisinde 6-8 kişi idealdir
const TEACHER_KEY = process.env.TEACHER_KEY || "";
if (!TEACHER_KEY)
  console.warn("UYARI: TEACHER_KEY tanımlı değil, kimse yeni oda açamaz!");
const keyOk = (k) => {
  const a = crypto
    .createHash("sha256")
    .update(String(k || ""))
    .digest();
  const b = crypto.createHash("sha256").update(TEACHER_KEY).digest();
  return !!TEACHER_KEY && crypto.timingSafeEqual(a, b);
};
const GRACE_MS = Number(process.env.GRACE_MS || 60000); // kopan kişi bu süre içinde geri dönerse aynı oturumdan devam eder

process.on("uncaughtException", (e) => console.error("Beklenmeyen hata:", e));
process.on("unhandledRejection", (e) =>
  console.error("Beklenmeyen söz hatası:", e),
);

/* ================= HTTP ================= */
const app = express();
app.disable("x-powered-by");

// Güvenlik başlıkları (CSP: sadece kendi dosyaların; WebSocket ve PDF bileşeni için gerekenler açık)
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "media-src 'self' blob:",
  "font-src 'self' data: blob:",
  "connect-src 'self' ws: wss:",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");
app.use((req, res, next) => {
  res.set({
    "Content-Security-Policy": CSP,
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "no-referrer",
    "Permissions-Policy":
      "camera=(self), microphone=(self), display-capture=(self), geolocation=(), payment=()",
    "X-Robots-Tag": "noindex, nofollow",
  });
  if (req.headers["x-forwarded-proto"] === "https")
    res.set("Strict-Transport-Security", "max-age=31536000");
  next();
});
// PDF bileşeni sürümlüdür: uzun süre önbellekte kalabilir. Uygulama dosyaları her seferinde kontrol edilir (güncelleme hemen görünür)
app.use(
  "/vendor",
  express.static(path.join(__dirname, "public", "vendor"), {
    maxAge: "7d",
    immutable: true,
  }),
);
app.use(
  express.static(path.join(__dirname, "public"), {
    setHeaders: (res) => res.set("Cache-Control", "no-cache"),
  }),
);

// TURN bilgileri. Sırayla denenir:
//  1) Cloudflare Realtime TURN (CF_TURN_KEY_ID + CF_TURN_API_TOKEN): kısa ömürlü kimlik bilgisi üretir
//  2) TURN_API_URL: sağlayıcının ICE listesi veren adresi
//  3) TURN_URL + TURN_USER + TURN_PASS: sabit bilgiler
const noPort53 = (u) => !/:53(\?|$)/.test(String(u)); // 53 numaralı port tarayıcılarda engelli
const normalize = (list) =>
  []
    .concat(list || [])
    .map((sv) => ({ ...sv, urls: [].concat(sv.urls || []).filter(noPort53) }))
    .filter((sv) => sv.urls.length);

let cfCache = { at: 0, list: [] };
async function cloudflareTurn() {
  const id = process.env.CF_TURN_KEY_ID,
    token = process.env.CF_TURN_API_TOKEN;
  if (!id || !token) {
    if (!cloudflareTurn.warned) {
      cloudflareTurn.warned = true;
      console.warn(
        "CF_TURN_KEY_ID / CF_TURN_API_TOKEN tanımlı değil, TURN yok!",
      );
    }
    return null;
  }
  if (cfCache.list.length && Date.now() - cfCache.at < 6 * 3600 * 1000)
    return cfCache.list;
  try {
    const r = await fetch(
      `https://rtc.live.cloudflare.com/v1/turn/keys/${id}/credentials/generate-ice-servers`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ttl: 86400 }),
        signal: AbortSignal.timeout(5000),
      },
    );
    const j = await r.json().catch(() => ({}));
    const list = normalize(j.iceServers);
    if (list.length) {
      cfCache = { at: Date.now(), list };
      return list;
    }
    console.error(
      "Cloudflare TURN beklenmeyen yanıt verdi:",
      r.status,
      JSON.stringify(j).slice(0, 300),
    );
  } catch (e) {
    console.error("Cloudflare TURN hatası:", e.message);
  }
  return cfCache.list.length ? cfCache.list : null;
}

let turnCache = { at: 0, list: [] };
async function getTurnServers() {
  const cf = await cloudflareTurn();
  if (cf) return cf;
  if (process.env.TURN_API_URL) {
    if (turnCache.list.length && Date.now() - turnCache.at < 10 * 60 * 1000)
      return turnCache.list;
    try {
      const r = await fetch(process.env.TURN_API_URL, {
        signal: AbortSignal.timeout(5000),
      });
      const list = normalize(await r.json());
      if (list.length) turnCache = { at: Date.now(), list };
      else console.error("TURN API beklenmeyen yanıt verdi");
    } catch (e) {
      console.error("TURN API hatası:", e.message);
    }
    return turnCache.list;
  }
  if (process.env.TURN_URL) {
    return [
      {
        urls: process.env.TURN_URL.split(",")
          .map((u) => u.trim())
          .filter(Boolean),
        username: process.env.TURN_USER,
        credential: process.env.TURN_PASS,
      },
    ];
  }
  return [];
}

app.get("/api/config", async (req, res) => {
  const iceServers = [
    { urls: "stun:stun.l.google.com:19302" },
    { urls: "stun:stun1.l.google.com:19302" },
    ...(await getTurnServers()),
  ];
  res.set("Cache-Control", "no-store");
  res.json({ iceServers, maxPeers: MAX_PEERS });
});

/* ---------- ders geçmişi (sadece öğretmen anahtarıyla) ---------- */
const jsonBody = express.json({ limit: "2kb" });
function teacherOnly(req, res, next) {
  const ip = clientIp(req);
  if (keyBlocked(ip)) return res.status(429).json({ error: "blocked" });
  if (!keyOk(req.body && req.body.key)) {
    noteKeyFail(ip);
    return res.status(403).json({ error: "bad-key" });
  }
  keyFails.delete(ip);
  res.set("Cache-Control", "no-store");
  next();
}
app.post("/api/history", jsonBody, teacherOnly, (req, res) => {
  saveAllLessons(); // süren ders de güncel görünsün
  res.json({ lessons: store.listLessons() });
});
app.post("/api/history/delete", jsonBody, teacherOnly, (req, res) => {
  const id = String(req.body.id || "");
  for (const r of rooms.values()) if (r.lessonId === id) r.noRecord = true;
  store.deleteLesson(id);
  res.json({ ok: true });
});

/* ---------- sohbetten dosya gönderme ---------- */
const MAX_FILE = Number(process.env.MAX_FILE_MB || 10) * 1024 * 1024;
// önce kimlik denetlenir, sonra gövde okunur: odada olmayan kimse yükleyemez
function roomMember(req, res, next) {
  const room = rooms.get(String(req.query.room || ""));
  const p = room && room.peers.get(String(req.get("x-peer-id") || ""));
  if (!p || p.gone || p.token !== req.get("x-peer-token"))
    return res.status(403).json({ error: "auth" });
  const now = Date.now();
  p.uploads = (p.uploads || []).filter((t) => now - t < 10 * 60 * 1000);
  if (p.uploads.length >= 20) return res.status(429).json({ error: "rate" });
  p.uploads.push(now);
  req.member = { room, peer: p };
  next();
}
app.post(
  "/api/files",
  roomMember,
  express.raw({ type: () => true, limit: MAX_FILE }),
  (req, res) => {
    const name =
      String(req.query.name || "")
        .replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069\\/]/g, "")
        .trim()
        .slice(-120) || "dosya";
    if (!Buffer.isBuffer(req.body) || !req.body.length)
      return res.status(400).json({ error: "empty" });
    const meta = store.saveFile(name, req.body);
    if (!meta) return res.status(507).json({ error: "disk" });
    const file = {
      id: meta.id,
      name: meta.name,
      size: meta.size,
      image: meta.image,
    };
    const { room, peer } = req.member;
    broadcast(
      room,
      {
        type: "chat",
        from: peer.id,
        name: peer.name,
        text: "",
        file,
        ts: Date.now(),
      },
      peer.id,
    );
    res.json({ file });
  },
);
app.get("/f/:id", (req, res, next) => {
  const f = store.getFile(req.params.id);
  if (!f) return next();
  const safe = encodeURIComponent(f.name).replace(
    /['()*]/g,
    (c) => "%" + c.charCodeAt(0).toString(16),
  );
  // resim dışındaki her şey indirilir; tarayıcı içinde çalıştırılamaz
  res.set({
    "Content-Type": f.type || "application/octet-stream",
    "Content-Disposition": `${f.image ? "inline" : "attachment"}; filename*=UTF-8''${safe}`,
    "Content-Security-Policy": "default-src 'none'; sandbox",
    "Cache-Control": "private, max-age=3600",
  });
  res.sendFile(f.path, { dotfiles: "allow" }, (e) => e && next());
});

app.get("/health", (req, res) => res.send("ok"));
app.get("/r/:room", (req, res) =>
  res.sendFile(path.join(__dirname, "public", "index.html")),
);

app.use((req, res) => {
  res
    .status(404)
    .type("html")
    .send(
      '<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sayfa bulunamadı</title>' +
        '<body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#0f131c;color:#e8ebf3;font:16px system-ui,sans-serif;text-align:center">' +
        '<div><h1 style="margin:0 0 8px">Sayfa bulunamadı</h1><p style="color:#8b93a7;margin:0 0 20px">Aradığın adres yok ya da değişmiş olabilir.</p>' +
        '<a href="/" style="color:#0f131c;background:#f2b84b;padding:10px 18px;border-radius:10px;text-decoration:none;font-weight:600">Ana sayfaya dön</a></div>',
    );
});

app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  const code = err.status || 500;
  res.status(code).json({ error: code === 413 ? "too-big" : "error" });
});

const useTLS = process.env.SSL_KEY && process.env.SSL_CERT;
const server = useTLS
  ? https.createServer(
      {
        key: fs.readFileSync(process.env.SSL_KEY),
        cert: fs.readFileSync(process.env.SSL_CERT),
      },
      app,
    )
  : http.createServer(app);

/* ================= Oda durumu ================= */
const wss = new WebSocketServer({
  server,
  path: "/ws",
  maxPayload: 512 * 1024,
});
const rooms = new Map(); // roomId -> { id, host, peers: Map, wb }

const isOpen = (ws) => !!ws && ws.readyState === 1;
const sendWs = (ws, obj) => {
  if (isOpen(ws)) ws.send(JSON.stringify(obj));
};

// Bağlantısı geçici kopmuş kişiye giden sinyal ve sohbet mesajları sıraya alınır
function toPeer(p, obj) {
  if (isOpen(p.ws)) return p.ws.send(JSON.stringify(obj));
  if ((obj.type === "signal" || obj.type === "chat") && p.queue.length < 200)
    p.queue.push(obj);
}
const broadcast = (room, obj, exceptId) => {
  for (const [id, p] of room.peers) if (id !== exceptId) toPeer(p, obj);
};

const pub = (p) => ({ id: p.id, name: p.name, state: p.state });
const cleanName = (s) =>
  String(s || "Misafir")
    .trim()
    .slice(0, 40) || "Misafir";
const bool = (v) => v === true;
const cleanState = (s = {}) => ({
  mic: bool(s.mic),
  cam: bool(s.cam),
  hand: bool(s.hand),
  screen: bool(s.screen),
});

function removePeer(room, peer) {
  if (!room.peers.has(peer.id) || peer.gone) return;
  if (touchLesson(room)) saveLesson(room);
  peer.gone = true;
  clearTimeout(peer.timer);
  room.peers.delete(peer.id);
  if (peer.state && peer.state.screen && room.peers.size) clearAnn(room);
  if (room.peers.size === 0) {
    flushBoard(room);
    rooms.delete(room.id);
    return;
  }
  if (room.host === peer.id) {
    // yöneticilik asla öğrenciye geçmez; öğretmen yoksa boş kalır, öğretmen dönünce alır
    const ts = [...room.peers.values()].filter((p) => p.teacher);
    const t = ts.find((p) => isOpen(p.ws)) || ts[0];
    room.host = t ? t.id : null;
  }
  broadcast(room, { type: "peer-left", id: peer.id, host: room.host });
}

/* ---------- Hatalı öğretmen anahtarı denemelerini sınırla ---------- */
const keyFails = new Map(); // ip -> { n, first, until }
const FAIL_LIMIT = Number(process.env.KEY_FAIL_LIMIT || 8);
const clientIp = (req) =>
  String(req.headers["x-forwarded-for"] || req.socket.remoteAddress || "")
    .split(",")[0]
    .trim();
const keyBlocked = (ip) => {
  const f = keyFails.get(ip);
  return !!f && f.until > Date.now();
};
const noteKeyFail = (ip) => {
  const now = Date.now();
  let f = keyFails.get(ip);
  if (!f || now - f.first > 10 * 60 * 1000) f = { n: 0, first: now, until: 0 };
  f.n++;
  if (f.n >= FAIL_LIMIT) f.until = now + 10 * 60 * 1000;
  keyFails.set(ip, f);
};
setInterval(
  () => {
    const now = Date.now();
    for (const [k, f] of keyFails)
      if (now - f.first > 20 * 60 * 1000 && f.until < now) keyFails.delete(k);
  },
  5 * 60 * 1000,
).unref();

/* ---------- Beyaz tahta yardımcıları ---------- */
const TOOLS = new Set([
  "pen",
  "hl",
  "line",
  "arrow",
  "rect",
  "ellipse",
  "text",
]);
const layerOk = (l) => l === "ann" || /^p\d{1,3}$/.test(String(l)); // p1..p60: tahta sayfaları, ann: ekran üzerindeki kalem
const brkLeft = (room) => {
  if (!room.brk) return 0;
  const left = room.brk.endsAt - Date.now();
  if (left <= 0) {
    room.brk = null;
    return 0;
  }
  return left;
};
const clearAnn = (room) => {
  room.wb.layers.set("ann", []);
  broadcast(room, { type: "wb-clear", layer: "ann" });
};
// sayfaları sil ve sonrakileri yukarı kaydır (belge, çizim ve sayfa sayısı birlikte)
function dropPagesRoom(room, drop) {
  if (!drop.length) return;
  const mp = (n) => n - drop.filter((d) => d < n).length;
  const W = room.wb;
  const bg = new Map(),
    bgDoc = new Map(),
    layers = new Map();
  for (const [k, v] of W.bg) if (!drop.includes(k)) bg.set(mp(k), v);
  for (const [k, v] of W.bgDoc) if (!drop.includes(k)) bgDoc.set(mp(k), v);
  for (const [k, v] of W.layers) {
    const m = /^p(\d+)$/.exec(k);
    if (!m) layers.set(k, v);
    else if (!drop.includes(+m[1])) layers.set("p" + mp(+m[1]), v);
  }
  W.bg = bg;
  W.bgDoc = bgDoc;
  W.layers = layers;
  W.pages = Math.max(1, W.pages - drop.length);
  W.page = Math.min(Math.max(1, mp(W.page)), W.pages);
}
const snapshot = (room) => ({
  open: room.wb.open,
  allow: room.wb.allow,
  page: room.wb.page,
  pages: room.wb.pages,
  view: room.wb.view,
  layers: Object.fromEntries(room.wb.layers),
  bg: Object.fromEntries(room.wb.bg),
  bgDoc: Object.fromEntries(room.wb.bgDoc),
});
const jpegOk = (d) =>
  typeof d === "string" &&
  d.length <= 480000 &&
  /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(d);

function cleanObj(o, by) {
  if (
    !o ||
    typeof o.id !== "string" ||
    !TOOLS.has(o.t) ||
    !Array.isArray(o.pts)
  )
    return null;
  const pts = o.pts
    .slice(0, 4000)
    .map((p) => [Number(p && p[0]), Number(p && p[1])])
    .filter((p) => isFinite(p[0]) && isFinite(p[1]));
  if (!pts.length) return null;
  return {
    id: o.id.slice(0, 40),
    t: o.t,
    c: /^#[0-9a-fA-F]{6}$/.test(o.c) ? o.c : "#111111",
    w: Math.min(Math.max(Number(o.w) || 4, 1), 100),
    pts,
    text: o.t === "text" ? String(o.text || "").slice(0, 200) : undefined,
    r: o.t === "text" && [90, 180, 270].includes(o.r) ? o.r : undefined,
    by,
  };
}

/* ---------- ders süresi: öğretmen ve en az bir öğrenci aynı anda odadayken başlar ---------- */
const LESSON_GAP_MS = Number(process.env.LESSON_GAP_MS || 10 * 60 * 1000); // bu kadar ayrı kalınırsa yeni ders sayılır
const LESSON_MIN_MS = Number(process.env.LESSON_MIN_MS || 60 * 1000); // daha kısası geçmişe yazılmaz
const lessonMs = (room) =>
  room.startedAt ? Date.now() - room.startedAt : null; // null: henüz başlamadı
const onlinePeers = (room) =>
  [...room.peers.values()].filter((p) => !p.gone && isOpen(p.ws));
const together = (list) =>
  list.some((p) => p.teacher) && list.some((p) => !p.teacher);
// birlikte geçirilen son anı ve katılan isimleri güncelle
// leaving: bağlantısı tam şu an kapanan kişi (o ana kadar derste sayılır)
function touchLesson(room, leaving) {
  const online = onlinePeers(room);
  if (leaving && !online.includes(leaving)) online.push(leaving);
  if (!room.startedAt || !together(online)) return false;
  room.lastTogether = Date.now();
  for (const p of online)
    if (p.teacher) room.teacherName = p.name;
    else room.students.add(p.name);
  return true;
}
// geçmişe yazılan süre: başlangıçtan, ikisinin birlikte olduğu son ana kadar
function saveLesson(room) {
  if (!room.startedAt || room.noRecord) return;
  const ms = room.lastTogether - room.startedAt;
  if (ms < LESSON_MIN_MS) return;
  store.upsertLesson({
    id: room.lessonId,
    room: room.id,
    start: room.startedAt,
    ms,
    teacher: room.teacherName,
    students: [...room.students],
  });
}
function saveAllLessons() {
  for (const r of rooms.values()) if (touchLesson(r)) saveLesson(r);
}
setInterval(saveAllLessons, 10000).unref();

function startLesson(room, joinerId) {
  if (!together(onlinePeers(room))) return;
  if (room.startedAt && Date.now() - room.lastTogether <= LESSON_GAP_MS) {
    touchLesson(room);
    return;
  }
  room.startedAt = Date.now();
  room.lessonId = crypto.randomBytes(8).toString("hex");
  room.students = new Set();
  room.noRecord = false;
  touchLesson(room);
  // katılan kişi süreyi "joined" mesajında alır, diğerlerine ayrıca bildirilir
  broadcast(room, { type: "lesson", ms: 0 }, joinerId);
}

/* ---------- tahtayı diske yaz (kısa gecikmeyle, toplu) ---------- */
function markBoard(room, kind) {
  room.dirty.add(kind);
  if (!room.saveTimer)
    room.saveTimer = setTimeout(() => flushBoard(room), 3000);
}
function flushBoard(room) {
  clearTimeout(room.saveTimer);
  room.saveTimer = null;
  if (room.dirty.has("draw")) store.saveDraw(room.id, room.wb);
  if (room.dirty.has("bg")) store.saveBg(room.id, room.wb);
  room.dirty.clear();
}

/* ================= WebSocket ================= */
wss.on("connection", (ws, req) => {
  const ip = clientIp(req);
  let me = null;
  let room = null;

  ws.isAlive = true;
  ws.on("pong", () => (ws.isAlive = true));
  ws.on("error", () => {});

  // basit taşkın koruması: saniyede en fazla 250 mesaj
  let count = 0;
  const rl = setInterval(() => (count = 0), 1000);

  function handleJoin(msg) {
    if (me) return;
    const roomId = String(msg.room || "")
      .replace(/[^a-zA-Z0-9_-]/g, "")
      .slice(0, 64);
    if (!roomId) return;
    const state = cleanState(msg.state);

    // 1) Önceki oturuma devam: aynı kimlik + gizli anahtar
    const rs = msg.resume;
    if (rs && typeof rs.id === "string" && typeof rs.token === "string") {
      const r = rooms.get(roomId);
      const p = r && r.peers.get(rs.id);
      if (p && !p.gone && p.token === rs.token) {
        clearTimeout(p.timer);
        p.timer = null;
        const old = p.ws;
        p.ws = ws;
        if (old && old !== ws) {
          try {
            old.terminate();
          } catch {}
        }
        p.name = cleanName(msg.name);
        p.state = state;
        me = p;
        room = r;
        startLesson(r, p.id);
        sendWs(ws, {
          type: "joined",
          resumed: true,
          id: p.id,
          token: p.token,
          host: r.host,
          locked: !!r.locked,
          peers: [...r.peers.values()].filter((x) => x.id !== p.id).map(pub),
          wb: snapshot(r),
          brk: brkLeft(r),
          lesson: lessonMs(r),
        });
        const q = p.queue;
        p.queue = [];
        q.forEach((o) => sendWs(ws, o));
        broadcast(r, { type: "state", id: p.id, state: p.state }, p.id);
        return;
      }
    }

    // 2) Yeni katılım
    // Dönen kullanıcı eski (ölü) oturumunu da kapatmak isteyebilir: kimlik + gizli anahtar tutarsa hemen kaldır
    const rp = msg.replace;
    if (rp && typeof rp.id === "string" && typeof rp.token === "string") {
      const r0 = rooms.get(roomId);
      const old = r0 && r0.peers.get(rp.id);
      if (old && !old.gone && old.token === rp.token) {
        const oldWs = old.ws;
        removePeer(r0, old);
        try {
          oldWs && oldWs.terminate();
        } catch {}
      }
    }
    if (msg.key) {
      if (keyBlocked(ip)) {
        sendWs(ws, { type: "blocked" });
        return ws.close();
      }
      if (!keyOk(msg.key)) {
        noteKeyFail(ip);
        sendWs(ws, { type: "bad-key" });
        return ws.close();
      }
      keyFails.delete(ip);
    }
    let r = rooms.get(roomId);
    if (!r && !keyOk(msg.key)) {
      // oda yok: sadece öğretmen anahtarı olan oda açabilir
      sendWs(ws, { type: "wait" });
      return ws.close();
    }
    if (r && r.locked && !keyOk(msg.key)) {
      sendWs(ws, { type: "locked" });
      return ws.close();
    }
    if (r && r.peers.size >= MAX_PEERS) {
      sendWs(ws, { type: "full", max: MAX_PEERS });
      return ws.close();
    }
    if (!r) {
      const saved = store.loadBoard(roomId); // önceki dersten kalan tahta
      r = {
        id: roomId,
        host: null,
        peers: new Map(),
        wb: {
          open: false,
          allow: false,
          page: saved.page,
          pages: saved.pages,
          layers: saved.layers,
          bg: saved.bg, // sayfa no -> JPEG data URL (öğretmenin yüklediği PDF/resim)
          bgDoc: saved.bgDoc, // sayfa no -> belge kimliği (aynı PDF'nin sayfaları birlikte kaldırılır)
          view: null, // öğretmenin eşitlenen görünümü
        },
        dirty: new Set(),
        saveTimer: null,
        lastTogether: 0,
        brk: null,
        startedAt: null,
        locked: false,
      };
      rooms.set(roomId, r);
    }
    room = r;
    me = {
      id: crypto.randomBytes(6).toString("hex"),
      token: crypto.randomBytes(16).toString("hex"),
      name: cleanName(msg.name),
      ws,
      state,
      queue: [],
      timer: null,
      gone: false,
      teacher: keyOk(msg.key),
    };
    if (me.teacher && !room.host) room.host = me.id;
    const others = [...room.peers.values()].map(pub);
    room.peers.set(me.id, me);
    startLesson(room, me.id);
    sendWs(ws, {
      type: "joined",
      id: me.id,
      token: me.token,
      host: room.host,
      locked: !!room.locked,
      peers: others,
      wb: snapshot(room),
      brk: brkLeft(room),
      lesson: lessonMs(room),
    });
    broadcast(
      room,
      { type: "peer-joined", peer: pub(me), host: room.host },
      me.id,
    );
  }

  ws.on("message", (raw) => {
    if (++count > 250) return;
    let msg;
    try {
      msg = JSON.parse(raw);
    } catch {
      return;
    }
    if (!msg || typeof msg.type !== "string") return;

    if (msg.type === "ping") return sendWs(ws, { type: "pong" });
    if (msg.type === "join") return handleJoin(msg);
    if (!me || !room || me.gone) return;

    const isHost = room.host === me.id;
    const canDraw = isHost || room.wb.allow;
    // ekran üzerindeki kalem: öğretmen, ekranı paylaşan kişi veya izin açıksa herkes
    const canDrawL = (layer) =>
      layer === "ann" ? isHost || me.state.screen || room.wb.allow : canDraw;

    switch (msg.type) {
      case "signal": {
        const target = room.peers.get(msg.to);
        if (target)
          toPeer(target, { type: "signal", from: me.id, data: msg.data });
        break;
      }
      case "state": {
        const prev = me.state;
        me.state = cleanState(msg.state);
        broadcast(room, { type: "state", id: me.id, state: me.state }, me.id);
        if (prev.screen !== me.state.screen) clearAnn(room);
        break;
      }
      case "chat": {
        const text = String(msg.text || "").slice(0, 2000);
        if (!text.trim()) break;
        broadcast(
          room,
          { type: "chat", from: me.id, name: me.name, text, ts: Date.now() },
          me.id,
        );
        break;
      }
      case "reaction": {
        broadcast(
          room,
          {
            type: "reaction",
            id: me.id,
            emoji: String(msg.emoji || "").slice(0, 8),
          },
          me.id,
        );
        break;
      }
      case "leave": {
        // kasıtlı ayrılma: bekleme süresi olmadan hemen çıkar
        removePeer(room, me);
        try {
          ws.close();
        } catch {}
        break;
      }
      case "mute-all": {
        if (isHost) broadcast(room, { type: "force-mute" }, me.id);
        break;
      }
      case "lock": {
        if (!isHost) break;
        room.locked = !!msg.locked;
        broadcast(room, { type: "lock", locked: room.locked }, me.id);
        break;
      }
      case "end": {
        // dersi herkes için bitir
        if (!isHost) break;
        if (touchLesson(room)) saveLesson(room);
        flushBoard(room);
        const all = [...room.peers.values()];
        rooms.delete(room.id);
        for (const p of all) {
          p.gone = true;
          clearTimeout(p.timer);
          if (p.id !== me.id) {
            sendWs(p.ws, { type: "ended" });
            try {
              p.ws && p.ws.close();
            } catch {}
          }
        }
        room.peers.clear();
        break;
      }
      case "kick": {
        if (!isHost) break;
        const target = room.peers.get(msg.to);
        if (target && target.id !== me.id) {
          sendWs(target.ws, { type: "kicked" });
          removePeer(room, target);
          try {
            target.ws && target.ws.close();
          } catch {}
        }
        break;
      }
      case "wb-open": {
        if (!isHost) break;
        room.wb.open = !!msg.open;
        broadcast(room, { type: "wb-open", open: room.wb.open }, me.id);
        break;
      }
      case "wb-bg": {
        // belge/resim arka planı: sadece öğretmen
        if (!isHost) break;
        const pg = parseInt(msg.page, 10);
        const d = msg.data;
        if (!(pg >= 1 && pg <= 60)) break;
        if (!jpegOk(d)) break;
        let total = d.length;
        for (const [k, v] of room.wb.bg) if (k !== pg) total += v.length;
        if (total > 32e6) break;
        const doc =
          typeof msg.doc === "string" && /^[a-z0-9]{4,24}$/.test(msg.doc)
            ? msg.doc
            : null;
        room.wb.bg.set(pg, d);
        if (doc) room.wb.bgDoc.set(pg, doc);
        else room.wb.bgDoc.delete(pg);
        room.wb.pages = Math.max(room.wb.pages, pg);
        markBoard(room, "bg");
        markBoard(room, "draw");
        broadcast(
          room,
          { type: "wb-bg", page: pg, data: d, doc, pages: room.wb.pages },
          me.id,
        );
        break;
      }
      case "wb-bg-clear": {
        if (!isHost) break;
        // belirli sayfaların belgesi (bir PDF'nin tüm sayfaları gibi); diğer belgeler değişmez
        if (Array.isArray(msg.list)) {
          const list = [
            ...new Set(
              msg.list
                .map((n) => parseInt(n, 10))
                .filter((n) => n >= 1 && n <= 60),
            ),
          ].slice(0, 60);
          const gone = list.filter((n) => room.wb.bg.delete(n));
          list.forEach((n) => room.wb.bgDoc.delete(n));
          if (!gone.length) break;
          // belgesi giden ve üstünde çizim kalmayan sayfalar tamamen silinir, sonrakiler yukarı kayar
          const drop = gone
            .filter((n) => !(room.wb.layers.get("p" + n) || []).length)
            .sort((x, y) => x - y);
          dropPagesRoom(room, drop);
          markBoard(room, "bg");
          markBoard(room, "draw");
          broadcast(
            room,
            {
              type: "wb-bg-clear",
              list: gone,
              drop,
              pages: room.wb.pages,
              page: room.wb.page,
            },
            me.id,
          );
          break;
        }
        if (msg.page !== undefined) {
          // yalnız bir sayfanın belgesi; sayfa sayısı ve diğerleri değişmez
          const only = parseInt(msg.page, 10);
          if (!room.wb.bg.delete(only)) break;
          room.wb.bgDoc.delete(only);
          markBoard(room, "bg");
          markBoard(room, "draw");
          broadcast(room, { type: "wb-bg-clear", only }, me.id);
          break;
        }
        room.wb.bg.clear();
        room.wb.bgDoc.clear();
        // belgeyle gelen boş sayfalar kalmasın: çizim olan en yüksek sayfaya kadar tut
        let used = 1;
        for (const [k, v] of room.wb.layers) {
          const m = /^p(\d+)$/.exec(k);
          if (m && v.length) used = Math.max(used, +m[1]);
        }
        room.wb.pages = used;
        if (room.wb.page > used) room.wb.page = used;
        markBoard(room, "bg");
        markBoard(room, "draw");
        broadcast(
          room,
          { type: "wb-bg-clear", pages: used, page: room.wb.page },
          me.id,
        );
        break;
      }
      case "wb-rotate": {
        // belge 90° saat yönünde döner; o sayfadaki çizimler de birlikte döner
        if (!isHost) break;
        const pg = parseInt(msg.page, 10);
        const { data: d, w, h, w2, h2 } = msg;
        if (!room.wb.bg.has(pg) || !jpegOk(d)) break;
        if (![w, h, w2, h2].every((n) => n >= 1 && n <= 5000)) break;
        room.wb.bg.set(pg, d);
        const scale = h2 / w;
        const objs = (room.wb.layers.get("p" + pg) || []).map((o) => ({
          ...o,
          pts: o.pts.map(([x, y]) => [
            Math.round((1 - y / h) * w2 * 10) / 10,
            Math.round((x / w) * h2 * 10) / 10,
          ]),
          w: Math.min(Math.max(o.w * scale, 1), 100),
          r: o.t === "text" ? ((o.r || 0) + 90) % 360 || undefined : undefined,
        }));
        if (objs.length) room.wb.layers.set("p" + pg, objs);
        markBoard(room, "bg");
        markBoard(room, "draw");
        // gönderen de dahil herkes aynı sonucu sunucudan alır
        broadcast(room, { type: "wb-rotate", page: pg, data: d, objs });
        break;
      }
      case "wb-allow": {
        if (!isHost) break;
        room.wb.allow = !!msg.allow;
        broadcast(room, { type: "wb-allow", allow: room.wb.allow }, me.id);
        break;
      }
      case "wb-page": {
        if (!isHost) break;
        const pg = Math.min(Math.max(parseInt(msg.page, 10) || 1, 1), 60);
        room.wb.page = pg;
        room.wb.pages = Math.max(room.wb.pages, pg);
        markBoard(room, "draw");
        broadcast(
          room,
          { type: "wb-page", page: pg, pages: room.wb.pages },
          me.id,
        );
        break;
      }
      case "wb-add": {
        if (!layerOk(msg.layer) || !canDrawL(msg.layer)) break;
        const obj = cleanObj(msg.obj, me.id);
        if (!obj) break;
        const arr = (room.wb.layers.get(msg.layer) || []).filter(
          (o) => o.id !== obj.id,
        );
        if (arr.length >= 5000) break;
        arr.push(obj);
        room.wb.layers.set(msg.layer, arr);
        markBoard(room, "draw");
        broadcast(room, { type: "wb-add", layer: msg.layer, obj }, me.id);
        break;
      }
      case "wb-live": {
        if (!layerOk(msg.layer) || !canDrawL(msg.layer)) break;
        const obj = cleanObj(msg.obj, me.id);
        if (obj)
          broadcast(room, { type: "wb-live", layer: msg.layer, obj }, me.id);
        break;
      }
      case "wb-del": {
        if (
          !layerOk(msg.layer) ||
          !canDrawL(msg.layer) ||
          !Array.isArray(msg.ids)
        )
          break;
        const ids = new Set(msg.ids.slice(0, 200).map(String));
        const removed = [];
        const keep = (room.wb.layers.get(msg.layer) || []).filter((o) => {
          if (ids.has(o.id) && (isHost || o.by === me.id)) {
            removed.push(o.id);
            return false;
          }
          return true;
        });
        room.wb.layers.set(msg.layer, keep);
        markBoard(room, "draw");
        if (removed.length)
          broadcast(
            room,
            { type: "wb-del", layer: msg.layer, ids: removed },
            me.id,
          );
        break;
      }
      case "wb-clear": {
        if (
          !layerOk(msg.layer) ||
          !(isHost || (msg.layer === "ann" && me.state.screen))
        )
          break;
        room.wb.layers.set(msg.layer, []);
        markBoard(room, "draw");
        broadcast(room, { type: "wb-clear", layer: msg.layer }, me.id);
        break;
      }
      case "wb-view": {
        // öğretmenin baktığı bölge (sayfaya göre 0..1); null: eşitleme kapalı
        if (!isHost) break;
        const r = msg.rect;
        room.wb.view =
          Array.isArray(r) &&
          r.length === 4 &&
          r.every((n) => typeof n === "number" && n >= 0 && n <= 1) &&
          r[2] > r[0] &&
          r[3] > r[1]
            ? r
            : null;
        broadcast(room, { type: "wb-view", rect: room.wb.view }, me.id);
        break;
      }
      case "wb-reset": {
        // kayıtlı tahtayı tamamen sıfırla
        if (!isHost) break;
        room.wb.layers.clear();
        room.wb.bg.clear();
        room.wb.bgDoc.clear();
        room.wb.page = room.wb.pages = 1;
        markBoard(room, "bg");
        markBoard(room, "draw");
        broadcast(room, { type: "wb-reset" }, me.id);
        break;
      }
      case "wb-ptr": {
        if (!layerOk(msg.layer) || !canDrawL(msg.layer)) break;
        broadcast(
          room,
          {
            type: "wb-ptr",
            id: me.id,
            layer: msg.layer,
            x: Number(msg.x) || 0,
            y: Number(msg.y) || 0,
            off: !!msg.off,
          },
          me.id,
        );
        break;
      }
      case "break-start": {
        if (!isHost) break;
        const ms = Math.min(
          Math.max(Number(msg.ms) || 0, 10000),
          2 * 60 * 60 * 1000,
        );
        room.brk = { endsAt: Date.now() + ms };
        broadcast(room, { type: "break", ms }, me.id);
        break;
      }
      case "break-end": {
        if (!isHost) break;
        room.brk = null;
        broadcast(room, { type: "break", ms: 0 }, me.id);
        break;
      }
    }
  });

  ws.on("close", () => {
    clearInterval(rl);
    // Soket başka bir bağlantı tarafından devralındıysa veya kişi zaten çıkarıldıysa bir şey yapma
    if (!me || !room || me.gone || me.ws !== ws) return;
    if (touchLesson(room, me)) saveLesson(room);
    me.ws = null;
    // Kısa bir süre bekle: kişi geri dönerse aynı oturumdan devam eder, kimse "ayrıldı" görmez
    const peer = me,
      r = room;
    peer.timer = setTimeout(() => removePeer(r, peer), GRACE_MS);
  });
});

// Sessizce ölen (yarı açık) bağlantıları temizle; aynı zamanda aracı sunucuların boşta kapatmasını önler
const heartbeat = setInterval(() => {
  for (const ws of wss.clients) {
    if (!ws.isAlive) {
      ws.terminate();
      continue;
    }
    ws.isAlive = false;
    try {
      ws.ping();
    } catch {}
  }
}, 25000);

/* ================= Başlat / kapat ================= */
server.listen(PORT, "0.0.0.0", () => {
  console.log(`Oda çalışıyor: ${useTLS ? "https" : "http"}://0.0.0.0:${PORT}`);
});

function shutdown() {
  console.log("Kapanıyor, istemcilere haber veriliyor…");
  clearInterval(heartbeat);
  saveAllLessons();
  for (const r of rooms.values()) flushBoard(r);
  for (const ws of wss.clients) {
    try {
      ws.close(1012, "restart");
    } catch {}
  }
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(0), 3000);
}
process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
