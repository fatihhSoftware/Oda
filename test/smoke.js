"use strict";
// Hızlı duman testi: sunucuyu ayrı bir portta başlatır, temel kuralları kontrol eder.  Çalıştır: npm test
const { spawn } = require("child_process");
const path = require("path");
const WebSocket = require("ws");

const PORT = 4300 + Math.floor(Math.random() * 500);
const KEY = "test-anahtari-123";
const BASE = `http://127.0.0.1:${PORT}`;
let passed = 0,
  failed = 0;
const DATA = require("fs").mkdtempSync(
  path.join(require("os").tmpdir(), "oda-test-"),
);
const post = (url, body, headers = { "content-type": "application/json" }) =>
  fetch(BASE + url, { method: "POST", headers, body });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
function check(name, ok, extra = "") {
  if (ok) passed++;
  else failed++;
  console.log(`${ok ? "  ✓" : "  ✗"} ${name}${ok ? "" : "  " + extra}`);
}

// ws istemcisi: ilk "joined" ya da ret mesajını döndürür
function join(room, name, key) {
  return new Promise((resolve) => {
    const ws = new WebSocket(`ws://127.0.0.1:${PORT}/ws`);
    const log = [];
    ws.log = log;
    ws.on("open", () =>
      ws.send(JSON.stringify({ type: "join", room, name, key, state: {} })),
    );
    ws.on("message", (m) => {
      const o = JSON.parse(m);
      log.push(o);
      if (
        ["joined", "wait", "bad-key", "blocked", "locked", "full"].includes(
          o.type,
        )
      )
        resolve({ ws, first: o, log });
    });
    ws.on("close", () =>
      resolve({ ws, first: log[0] || { type: "closed" }, log }),
    );
  });
}
const send = (ws, o) => ws.send(JSON.stringify(o));
const has = (ws, type) => ws.log.some((o) => o.type === type);
const JPG = "data:image/jpeg;base64," + Buffer.alloc(200).toString("base64");

async function main() {
  const srv = spawn(
    process.execPath,
    [path.join(__dirname, "..", "server.js")],
    {
      env: {
        ...process.env,
        PORT: String(PORT),
        TEACHER_KEY: KEY,
        GRACE_MS: "400",
        KEY_FAIL_LIMIT: "3",
        DATA_DIR: DATA,
        LESSON_MIN_MS: "100",
        LESSON_GAP_MS: "600",
      },
      stdio: "ignore",
    },
  );
  try {
    for (let i = 0; i < 40; i++) {
      try {
        if ((await fetch(BASE + "/health")).ok) break;
      } catch {}
      await sleep(150);
    }

    console.log("HTTP");
    const home = await fetch(BASE + "/");
    check("ana sayfa açılıyor", home.status === 200);
    check(
      "CSP başlığı var",
      /default-src 'self'/.test(
        home.headers.get("content-security-policy") || "",
      ),
    );
    check(
      "nosniff + X-Frame-Options",
      home.headers.get("x-content-type-options") === "nosniff" &&
        home.headers.get("x-frame-options") === "DENY",
    );
    check(
      "arama motoru engeli",
      /noindex/.test(home.headers.get("x-robots-tag") || ""),
    );
    check(
      "uygulama dosyaları her seferinde kontrol edilir",
      /no-cache/.test(
        (await fetch(BASE + "/app.js")).headers.get("cache-control") || "",
      ),
    );
    check(
      "PDF bileşeni önbelleğe alınır",
      /immutable/.test(
        (await fetch(BASE + "/vendor/pdf.min.js")).headers.get(
          "cache-control",
        ) || "",
      ),
    );
    const nf = await fetch(BASE + "/yok-boyle-sayfa");
    check(
      "404 sayfası",
      nf.status === 404 && /Sayfa bulunamadı/.test(await nf.text()),
    );
    check(
      "sağlık kontrolü",
      (await (await fetch(BASE + "/health")).text()) === "ok",
    );

    console.log("Oda açma ve yönetici");
    check(
      "öğrenci oda açamaz",
      (await join("a1", "Ali", "")).first.type === "wait",
    );
    const t = await join("a1", "Hoca", KEY);
    check(
      "öğretmen anahtarla oda açar",
      t.first.type === "joined" && t.first.host === t.first.id,
    );
    const s = await join("a1", "Ali", "");
    check(
      "öğrenci mevcut odaya girer, yönetici değildir",
      s.first.type === "joined" && s.first.host === t.first.id,
    );
    t.ws.terminate();
    await sleep(900);
    check(
      "öğretmen düşünce yönetici öğrenciye geçmez",
      s.log.some((o) => o.type === "peer-left" && o.host === null),
    );
    send(s.ws, { type: "wb-open", open: true });
    await sleep(200);
    check("öğrenci tahtayı açamaz", !has(s.ws, "wb-open"));
    const t2 = await join("a1", "Hoca", KEY);
    await sleep(200);
    check(
      "öğretmen dönünce yönetici olur",
      s.log.some((o) => o.type === "peer-joined" && o.host === t2.first.id),
    );

    console.log("Belge yükleme yetkisi");
    send(s.ws, { type: "wb-bg", page: 1, data: JPG });
    await sleep(200);
    check("öğrenci belge yükleyemez", !has(t2.ws, "wb-bg"));
    send(t2.ws, { type: "wb-bg", page: 1, data: "data:text/html;base64,AAAA" });
    await sleep(200);
    check("JPEG olmayan veri reddedilir", !has(s.ws, "wb-bg"));
    send(t2.ws, { type: "wb-bg", page: 3, data: JPG });
    await sleep(200);
    check(
      "öğretmenin belgesi öğrenciye ulaşır",
      s.log.some((o) => o.type === "wb-bg" && o.page === 3 && o.pages === 3),
    );
    send(t2.ws, { type: "wb-bg-clear" });
    await sleep(200);
    check(
      "belge kaldırılınca boş sayfalar silinir",
      s.log.some((o) => o.type === "wb-bg-clear" && o.pages === 1),
    );

    console.log("Çok sayfalı belge birlikte kaldırılır");
    for (const n of [1, 2, 3])
      send(t2.ws, { type: "wb-bg", page: n, data: JPG, doc: "pdfaaa11" });
    send(t2.ws, { type: "wb-bg", page: 4, data: JPG, doc: "imgbbb22" });
    await sleep(200);
    check(
      "belge kimliği öğrenciye iletilir",
      s.log.some(
        (o) => o.type === "wb-bg" && o.page === 2 && o.doc === "pdfaaa11",
      ),
    );
    send(t2.ws, { type: "wb-bg-clear", list: [1, 2, 3] });
    await sleep(200);
    check(
      "PDF'nin 3 sayfası birlikte silinir, diğer belge kalır",
      s.log.some(
        (o) =>
          o.type === "wb-bg-clear" &&
          o.list &&
          o.list.length === 3 &&
          o.drop.length === 3 &&
          o.pages === 1,
      ),
    );
    send(t2.ws, { type: "wb-bg-clear", list: [1] });
    await sleep(200);
    check(
      "son belge gidince sondaki boş sayfalar da kalkar",
      s.log.some(
        (o) =>
          o.type === "wb-bg-clear" &&
          o.list &&
          o.list[0] === 1 &&
          o.pages === 1,
      ),
    );

    console.log("Sayfalar ve döndürme");
    send(t2.ws, { type: "wb-bg", page: 1, data: JPG });
    send(t2.ws, { type: "wb-bg", page: 3, data: JPG });
    const txt = {
      id: "r1",
      t: "text",
      c: "#111111",
      w: 20,
      text: "a",
      pts: [[100, 50]],
    };
    send(t2.ws, { type: "wb-add", layer: "p3", obj: txt });
    await sleep(100);
    send(t2.ws, {
      type: "wb-rotate",
      page: 3,
      data: JPG,
      w: 1600,
      h: 900,
      w2: 506,
      h2: 900,
    });
    await sleep(200);
    const rot = s.log.find((o) => o.type === "wb-rotate");
    check(
      "döndürünce çizim de döner",
      !!rot &&
        rot.objs[0].r === 90 &&
        Math.abs(rot.objs[0].pts[0][0] - 477.9) < 0.2 &&
        rot.objs[0].pts[0][1] === 56.3,
    );
    send(t2.ws, { type: "wb-bg-clear", page: 3 });
    await sleep(200);
    check(
      "tek belge kaldırılır",
      s.log.some((o) => o.type === "wb-bg-clear" && o.only === 3),
    );
    send(t2.ws, { type: "wb-clear", layer: "p3" });
    send(t2.ws, { type: "wb-page", page: 1 });
    await sleep(100);

    console.log("Oda kilidi ve dersi bitirme");
    send(t2.ws, { type: "lock", locked: true });
    await sleep(200);
    check(
      "kilit herkese bildirilir",
      s.log.some((o) => o.type === "lock" && o.locked === true),
    );
    check(
      "kilitli odaya öğrenci giremez",
      (await join("a1", "Veli", "")).first.type === "locked",
    );
    check(
      "kilitli odaya öğretmen girebilir",
      (await join("a1", "Hoca2", KEY)).first.type === "joined",
    );
    send(s.ws, { type: "lock", locked: false });
    await sleep(100);
    check(
      "öğrenci kilidi açamaz",
      (await join("a1", "Veli", "")).first.type === "locked",
    );
    send(t2.ws, { type: "lock", locked: false });
    await sleep(100);
    const v = await join("a1", "Veli", "");
    check("kilit açılınca öğrenci girer", v.first.type === "joined");
    send(s.ws, { type: "end" });
    await sleep(200);
    check(
      "öğrenci dersi bitiremez",
      !has(t2.ws, "ended") && !has(v.ws, "ended"),
    );
    send(t2.ws, { type: "end" });
    await sleep(300);
    check(
      "öğretmen dersi herkes için bitirir",
      has(s.ws, "ended") && has(v.ws, "ended"),
    );
    check(
      "bitince oda kapanır",
      (await join("a1", "Ali", "")).first.type === "wait",
    );

    console.log("Ders süresi");
    const lt = await join("s1", "Hoca", KEY);
    check("öğretmen tekken süre başlamaz", lt.first.lesson === null);
    await sleep(120);
    const ls = await join("s1", "Ali", "");
    await sleep(100);
    check("öğrenci girince süre başlar", ls.first.lesson < 100);
    check("öğretmene süre bildirilir", has(lt.ws, "lesson"));
    await sleep(150);
    const ls2 = await join("s1", "Veli", "");
    check("sonradan giren aynı süreyi görür", ls2.first.lesson >= 200);

    console.log("Kalıcı tahta ve görünüm");
    const bt = await join("k1", "Hoca", KEY);
    const bs = await join("k1", "Ali", "");
    const obj = { id: "o1", t: "pen", c: "#111111", w: 3, pts: [[1, 1]] };
    send(bt.ws, { type: "wb-bg", page: 1, data: JPG });
    send(bt.ws, { type: "wb-add", layer: "p1", obj });
    send(bs.ws, { type: "wb-view", rect: [0, 0, 0.5, 0.5] });
    await sleep(80);
    check("öğrenci görünümü değiştiremez", !has(bt.ws, "wb-view"));
    send(bt.ws, { type: "wb-view", rect: [0, 0, 0.5, 0.5] });
    await sleep(80);
    check("öğretmenin görünümü öğrenciye gider", has(bs.ws, "wb-view"));
    send(bt.ws, { type: "end" });
    await sleep(200);
    const bt2 = await join("k1", "Hoca", KEY);
    check(
      "tahta sonraki derste geri gelir",
      bt2.first.wb.layers.p1?.length === 1 && bt2.first.wb.bg["1"] === JPG,
    );

    console.log("Dosya gönderme");
    const bs2 = await join("k1", "Ali", "");
    const hdr = { "x-peer-id": bs2.first.id, "x-peer-token": bs2.first.token };
    check(
      "odada olmayan yükleyemez",
      (await post("/api/files?room=k1&name=a.txt", "x", {})).status === 403,
    );
    const up = await post("/api/files?room=k1&name=ödev.html", "<b>x</b>", hdr);
    const file = (await up.json()).file;
    check("dosya yüklenir", up.status === 200 && file.name === "ödev.html");
    await sleep(80);
    check(
      "öğretmene dosya mesajı gider",
      bt2.ws.log.some((o) => o.file && o.file.id === file.id),
    );
    const dl = await fetch(BASE + "/f/" + file.id);
    check(
      "html dosyası indirilir, çalıştırılmaz",
      (await dl.text()) === "<b>x</b>" &&
        /attachment/.test(dl.headers.get("content-disposition")) &&
        dl.headers.get("content-type") === "application/octet-stream",
    );
    check(
      "büyük dosya reddedilir",
      (await post("/api/files?room=k1&name=b", Buffer.alloc(11e6), hdr))
        .status === 413,
    );

    console.log("Ders geçmişi");
    await sleep(200);
    bs2.ws.close();
    await sleep(600);
    check(
      "anahtarsız geçmiş görülmez",
      (await post("/api/history", '{"key":"x"}')).status === 403,
    );
    const h = await (
      await post("/api/history", JSON.stringify({ key: KEY }))
    ).json();
    const rec = h.lessons.find((l) => l.room === "k1" && l.ms > 250);
    check("ders kaydedilir", !!rec && rec.students.includes("Ali"));
    check("öğrenci çıktıktan sonraki süre sayılmaz", !!rec && rec.ms < 800);
    await post("/api/history/delete", JSON.stringify({ key: KEY, id: rec.id }));
    const h2 = await (
      await post("/api/history", JSON.stringify({ key: KEY }))
    ).json();
    check("kayıt silinir", !h2.lessons.some((l) => l.id === rec.id));
    const again = await join("k1", "Veli", "");
    check("uzun aradan sonra yeni ders başlar", again.first.lesson < 100);

    console.log("Hatalı anahtar sınırı");
    check(
      "yanlış anahtar 1",
      (await join("b1", "x", "yanlis")).first.type === "bad-key",
    );
    check(
      "yanlış anahtar 2",
      (await join("b1", "x", "yanlis")).first.type === "bad-key",
    );
    check(
      "yanlış anahtar 3",
      (await join("b1", "x", "yanlis")).first.type === "bad-key",
    );
    check(
      "çok denemeden sonra engellenir",
      (await join("b1", "x", "yanlis")).first.type === "blocked",
    );
    check(
      "engelliyken doğru anahtar da bekletilir",
      (await join("b1", "x", KEY)).first.type === "blocked",
    );
  } finally {
    srv.kill();
    require("fs").rmSync(DATA, { recursive: true, force: true });
  }
  console.log(`\n${passed} başarılı, ${failed} başarısız`);
  process.exit(failed ? 1 : 0);
}
main().catch((e) => {
  console.error(e);
  process.exit(1);
});
