"use strict";
// Kalıcı veriler (tahta, ders geçmişi, sohbet dosyaları). Veritabanı gerekmez, düz dosya.
// Railway'de servise Volume bağlanınca RAILWAY_VOLUME_MOUNT_PATH kendiliğinden gelir.
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const DIR = path.resolve(
  process.env.DATA_DIR ||
    process.env.RAILWAY_VOLUME_MOUNT_PATH ||
    path.join(__dirname, "data"),
);
const BOARDS = path.join(DIR, "boards");
const FILES = path.join(DIR, "files");
const HISTORY = path.join(DIR, "history.json");
const BOARD_KEEP_MS = Number(process.env.BOARD_KEEP_DAYS || 90) * 86400000;
const FILE_KEEP_MS = Number(process.env.FILE_KEEP_DAYS || 30) * 86400000;
const FILES_MAX = Number(process.env.FILES_MAX_MB || 200) * 1024 * 1024;

try {
  fs.mkdirSync(BOARDS, { recursive: true });
  fs.mkdirSync(FILES, { recursive: true });
} catch (e) {
  console.error("Veri klasörü açılamadı:", DIR, e.message);
}

function write(file, data) {
  try {
    fs.writeFileSync(file + ".tmp", data);
    fs.renameSync(file + ".tmp", file); // yarım yazılmış dosya kalmasın
    return true;
  } catch (e) {
    console.error("Kaydedilemedi:", file, e.message);
    return false;
  }
}
function readJson(file, fallback) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (e) {
    if (e.code !== "ENOENT") console.error("Okunamadı:", file, e.message);
    return fallback;
  }
}
const remove = (file) => {
  try {
    fs.unlinkSync(file);
  } catch {}
};

/* ---------- tahta: çizimler ve belge sayfaları ayrı dosyada (belge büyük, seyrek değişir) ---------- */
const boardFile = (room, kind) => path.join(BOARDS, `${room}.${kind}.json`);
function saveDraw(room, wb) {
  const layers = [...wb.layers].filter(([k, v]) => k !== "ann" && v.length);
  if (!layers.length && wb.pages <= 1) return remove(boardFile(room, "draw"));
  write(
    boardFile(room, "draw"),
    JSON.stringify({
      page: wb.page,
      pages: wb.pages,
      layers,
      docs: [...wb.bgDoc],
    }),
  );
}
function saveBg(room, wb) {
  if (!wb.bg.size) return remove(boardFile(room, "bg"));
  write(boardFile(room, "bg"), JSON.stringify([...wb.bg]));
}
function loadBoard(room) {
  const d = readJson(boardFile(room, "draw"), null);
  const bg = readJson(boardFile(room, "bg"), null);
  return {
    page: (d && d.page) || 1,
    pages: (d && d.pages) || 1,
    layers: new Map((d && d.layers) || []),
    bg: new Map(bg || []),
    bgDoc: new Map((d && d.docs) || []),
  };
}

/* ---------- ders geçmişi ---------- */
let lessons = readJson(HISTORY, []);
const saveHistory = () => write(HISTORY, JSON.stringify(lessons));
function upsertLesson(rec) {
  const i = lessons.findIndex((l) => l.id === rec.id);
  if (i >= 0) lessons[i] = rec;
  else lessons.push(rec);
  if (lessons.length > 5000) lessons = lessons.slice(-5000);
  saveHistory();
}
function deleteLesson(id) {
  lessons = lessons.filter((l) => l.id !== id);
  saveHistory();
}
const listLessons = () => [...lessons].sort((a, b) => b.start - a.start);

/* ---------- sohbet dosyaları ---------- */
const fileIdOk = (id) => /^[a-f0-9]{32}$/.test(id);
function imageType(b) {
  if (b.length < 12) return null;
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (b.subarray(0, 4).toString("hex") === "89504e47") return "image/png";
  if (b.subarray(0, 4).toString() === "GIF8") return "image/gif";
  if (
    b.subarray(0, 4).toString() === "RIFF" &&
    b.subarray(8, 12).toString() === "WEBP"
  )
    return "image/webp";
  return null;
}
// süresi dolanları sil; toplam sınır aşılıyorsa en eskilerden başla
function pruneFiles(incoming = 0) {
  let list = [];
  try {
    list = fs
      .readdirSync(FILES)
      .filter(fileIdOk)
      .map((id) => ({ id, st: fs.statSync(path.join(FILES, id)) }))
      .sort((a, b) => a.st.mtimeMs - b.st.mtimeMs);
  } catch {
    return;
  }
  let total = list.reduce((n, f) => n + f.st.size, incoming);
  for (const f of list) {
    if (total <= FILES_MAX && Date.now() - f.st.mtimeMs < FILE_KEEP_MS)
      continue;
    total -= f.st.size;
    remove(path.join(FILES, f.id));
    remove(path.join(FILES, f.id + ".json"));
  }
}
function saveFile(name, buf) {
  pruneFiles(buf.length);
  const id = crypto.randomBytes(16).toString("hex");
  const type = imageType(buf);
  const meta = { id, name, size: buf.length, image: !!type, type };
  if (!write(path.join(FILES, id), buf)) return null;
  write(path.join(FILES, id + ".json"), JSON.stringify(meta));
  return meta;
}
function getFile(id) {
  if (!fileIdOk(id)) return null;
  const meta = readJson(path.join(FILES, id + ".json"), null);
  return meta && { ...meta, path: path.join(FILES, id) };
}

function cleanup() {
  pruneFiles();
  try {
    for (const f of fs.readdirSync(BOARDS)) {
      const p = path.join(BOARDS, f);
      if (Date.now() - fs.statSync(p).mtimeMs > BOARD_KEEP_MS) remove(p);
    }
  } catch {}
}
cleanup();
setInterval(cleanup, 6 * 3600 * 1000).unref();

module.exports = {
  DIR,
  saveDraw,
  saveBg,
  loadBoard,
  upsertLesson,
  deleteLesson,
  listLessons,
  saveFile,
  getFile,
};
