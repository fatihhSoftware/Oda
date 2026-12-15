(() => {
  "use strict";

  /* ================= yardımcılar ================= */
  const $ = (s, r = document) => r.querySelector(s);
  const ICONS = {
    file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',
    ok: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    warn: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    err: '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    share:
      '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>',
    filedown:
      '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M12 18v-6"/><path d="m9 15 3 3 3-3"/>',
    mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>',
    "mic-off":
      '<line x1="2" x2="22" y1="2" y2="22"/><path d="M18.89 13.23A7.12 7.12 0 0 0 19 12v-2"/><path d="M5 10v2a7 7 0 0 0 12 5"/><path d="M15 9.34V5a3 3 0 0 0-5.68-1.33"/><path d="M9 9v3a3 3 0 0 0 5.12 2.12"/><line x1="12" x2="12" y1="19" y2="22"/>',
    video:
      '<path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2" ry="2"/>',
    "video-off":
      '<path d="M10.66 6H14a2 2 0 0 1 2 2v2.5l5.248-3.062A.5.5 0 0 1 22 7.87v8.196"/><path d="M16 16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2"/><path d="m2 2 20 20"/>',
    monitor:
      '<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',
    hand: '<path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',
    smile:
      '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/>',
    message:
      '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    users:
      '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    "phone-off":
      '<path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67m-2.67-3.34a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91"/><line x1="22" x2="2" y1="2" y2="22"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    filex:
      '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m9.5 12.5 5 5"/><path d="m14.5 12.5-5 5"/>',
    fileplus:
      '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M12 12v6"/><path d="M9 15h6"/>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    pin: '<line x1="12" x2="12" y1="17" y2="22"/><path d="M5 17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1v4.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24Z"/>',
    pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    highlighter:
      '<path d="m9 11-6 6v3h9l3-3"/><path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"/>',
    eraser:
      '<path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"/><path d="M22 21H7"/><path d="m5 11 9 9"/>',
    line: '<path d="M5 19 19 5"/>',
    arrow: '<path d="M7 17 17 7"/><path d="M7 7h10v10"/>',
    square: '<rect width="18" height="18" x="3" y="3" rx="2"/>',
    circle: '<circle cx="12" cy="12" r="10"/>',
    type: '<polyline points="4 7 4 4 20 4 20 7"/><line x1="9" x2="15" y1="20" y2="20"/><line x1="12" x2="12" y1="4" y2="20"/>',
    pointer:
      '<path d="M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z"/>',
    undo: '<path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/>',
    redo: '<path d="M21 7v6h-6"/><path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7"/>',
    trash:
      '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
    download:
      '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
    "chev-l": '<path d="m15 18-6-6 6-6"/>',
    "chev-r": '<path d="m9 18 6-6-6-6"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    "zoom-in":
      '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M11 8v6"/><path d="M8 11h6"/>',
    "zoom-out":
      '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M8 11h6"/>',
    clip: '<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',
    rotate:
      '<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>',
    move: '<path d="M12 2v20"/><path d="M2 12h20"/><path d="m15 19-3 3-3-3"/><path d="m19 9 3 3-3 3"/><path d="m5 9-3 3 3 3"/><path d="m9 5 3-3 3 3"/>',
    presentation:
      '<path d="M2 3h20"/><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"/><path d="m7 21 5-5 5 5"/>',
    coffee:
      '<path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/>',
    sliders:
      '<line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    maximize:
      '<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>',
  };
  const icon = (n, s = 20) =>
    `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;
  document
    .querySelectorAll("[data-i]")
    .forEach((el) => (el.innerHTML = icon(el.dataset.i, +el.dataset.s || 20)));

  /* ---- koyu / aydınlık tema ---- */
  function applyTheme(t, save) {
    document.documentElement.setAttribute("data-theme", t);
    if (save)
      try {
        localStorage.setItem("oda-theme", t);
      } catch {}
    const m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", t === "light" ? "#F2F4F8" : "#10131A");
    document.querySelectorAll(".theme-btn").forEach((b) => {
      b.innerHTML = icon(t === "light" ? "moon" : "sun", 18);
      const tip = t === "light" ? "Koyu temaya geç" : "Aydınlık temaya geç";
      b.title = tip;
      b.setAttribute("aria-label", tip);
    });
  }
  const curTheme = () =>
    document.documentElement.getAttribute("data-theme") === "light"
      ? "light"
      : "dark";
  document.querySelectorAll(".theme-btn").forEach((b) => {
    b.onclick = () =>
      applyTheme(curTheme() === "light" ? "dark" : "light", true);
  });
  applyTheme(curTheme(), false);

  const initials = (n) =>
    (
      n
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((w) => w[0])
        .join("") || "?"
    ).toUpperCase();
  const hue = (s) => {
    let h = 0;
    for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 360;
    return h;
  };
  const avatarColor = (s) => `hsl(${hue(s)} 38% 40%)`;
  const stopStream = (s) => s && s.getTracks().forEach((t) => t.stop());

  const KIND_COLOR = {
    ok: "#3FBF7F",
    warn: "#F2B84B",
    err: "#FF6B63",
    info: "#6FA8FF",
  };

  /* Bildirim: kind = ok | warn | err | info. key verilirse aynı anahtarlı bildirim yerinde güncellenir. */
  function toast(text, kind = "info", key) {
    const box = $("#toasts");
    let t = key ? box.querySelector(`[data-key="${key}"]`) : null;
    if (!t) {
      t = document.createElement("div");
      if (key) t.dataset.key = key;
      t.onclick = () => dismissToast(t);
      t.innerHTML = '<span class="ti"></span><span class="tx"></span>';
      box.append(t);
      while (box.children.length > 4) box.firstChild.remove();
    }
    t.className = "toast tk-" + kind;
    t.setAttribute("role", kind === "err" ? "alert" : "status");
    $(".ti", t).innerHTML = icon(kind, 18);
    $(".tx", t).textContent = text;
    clearTimeout(t._t);
    t._t = setTimeout(
      () => dismissToast(t),
      kind === "err" || kind === "warn" ? 5500 : 3200,
    );
  }
  function dismissToast(t) {
    if (!t.isConnected) return;
    t.classList.add("out");
    setTimeout(() => t.remove(), 200);
  }

  /* Diyalog: alert/confirm/prompt yerine. Seçilen düğmenin value değerini döner (Esc/dışarı tıklama = cancelValue). */
  function askDialog({
    title,
    text = "",
    kind = "info",
    buttons,
    input = null,
    cancelValue = null,
  }) {
    buttons = buttons || [{ label: "Tamam", value: true, style: "primary" }];
    return new Promise((resolve) => {
      const prev = document.activeElement;
      const back = document.createElement("div");
      back.className = "dlg-back";
      back.innerHTML = `<div class="dlg" role="alertdialog" aria-modal="true" aria-labelledby="dlg-t">
      <div class="dlg-h" style="--tc:${KIND_COLOR[kind] || KIND_COLOR.info}"><span class="ti">${icon(kind, 22)}</span><h3 id="dlg-t"></h3></div>
      <p class="dlg-p"></p><div class="dlg-in"></div><div class="dlg-b"></div></div>`;
      $("h3", back).textContent = title;
      const p = $(".dlg-p", back);
      if (text) p.textContent = text;
      else p.remove();
      let inp = null;
      if (input) {
        inp = document.createElement("input");
        Object.entries(input).forEach(([k, v]) => inp.setAttribute(k, v));
        $(".dlg-in", back).append(inp);
      } else $(".dlg-in", back).remove();
      function onKey(e) {
        if (e.key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          done(cancelValue);
        } else if (e.key === "Enter" && inp && document.activeElement === inp) {
          e.preventDefault();
          e.stopPropagation();
          main && main.click();
        }
      }
      function done(v) {
        document.removeEventListener("keydown", onKey, true);
        back.remove();
        try {
          prev && prev.focus && prev.focus();
        } catch {}
        resolve(v);
      }
      const btns = buttons.map((b) => {
        const el = document.createElement("button");
        el.type = "button";
        el.className = "db-" + (b.style || "ghost");
        el.textContent = b.label;
        el.onclick = () =>
          done(b.value === "input" && inp ? inp.value : b.value);
        $(".dlg-b", back).append(el);
        return el;
      });
      if (buttons.length > 2) $(".dlg-b", back).classList.add("many");
      const main =
        btns.find((e) => e.className === "db-primary") ||
        btns.find((e) => e.className === "db-danger");
      document.addEventListener("keydown", onKey, true);
      back.addEventListener("mousedown", (e) => {
        if (e.target === back) done(cancelValue);
      });
      document.body.append(back);
      const first =
        inp || btns.find((e) => e.className === "db-primary") || btns[0];
      first.focus();
      if (inp) inp.select();
    });
  }
  const notice = (title, text, kind = "info") =>
    askDialog({ title, text, kind });
  const confirmDialog = (
    title,
    text,
    okLabel,
    danger = false,
    cancelLabel = "Vazgeç",
  ) =>
    askDialog({
      title,
      text,
      kind: "warn",
      cancelValue: false,
      buttons: [
        { label: cancelLabel, value: false, style: "ghost" },
        { label: okLabel, value: true, style: danger ? "danger" : "primary" },
      ],
    });
  // Sunucu bizi dışarı attığında: yeniden bağlanmayı durdur, mesajı göster, sonra çık
  function freezeSession() {
    S.leaving = true;
    clearTimeout(S.rt);
    clearInterval(S.hb);
  }

  /* ================= durum ================= */
  const S = {
    ws: null,
    id: null,
    token: null,
    host: null,
    name: "",
    room: "",
    ice: [],
    joined: false,
    retry: 0,
    rt: null,
    hb: null,
    lastPong: 0,
    annMode: false,
    brk: null,
    localStream: null,
    screenStream: null,
    mic: true,
    cam: true,
    hand: false,
    sharing: false,
    hasAudio: false,
    hasVideo: false,
    devices: { audio: "", video: "", speaker: "" },
    peers: new Map(), // id -> peer
    tiles: new Map(), // 'me' | id -> { el, video }
    pinned: null,
    started: 0,
    wb: {
      open: false,
      allow: false,
      page: 1,
      pages: 1,
      layers: {},
      bg: {},
      bgDoc: {}, // sayfa -> belge kimliği (aynı PDF'nin sayfaları)
      bgImg: {},
      live: new Map(),
      lasers: new Map(),
      tool: "pen",
      color: "#111111",
      size: 3,
      undo: [],
      redo: [],
      cur: null,
      curSf: null,
      erasing: false,
      lasering: false,
      sync: true, // öğretmen: görünümüm öğrencilere yansısın
      hostView: null,
      follow: true,
    },
    unread: 0,
    tab: "chat",
    leaving: false,
  };
  const REACTIONS = ["👍", "👏", "❤️", "😂", "🎉", "😮"];

  /* ================= ses seviyesi (konuşan kişi) ================= */
  let ac = null;
  const meters = new Map(); // id -> { an, buf, last }
  function ctx() {
    if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
    return ac;
  }
  function watch(id, stream) {
    try {
      if (!stream.getAudioTracks().length) return;
      const an = ctx().createAnalyser();
      an.fftSize = 512;
      ctx().createMediaStreamSource(stream).connect(an);
      meters.set(id, { an, buf: new Uint8Array(an.fftSize), last: 0 });
    } catch (e) {
      console.warn("ses ölçer", e);
    }
  }
  function level(m) {
    m.an.getByteTimeDomainData(m.buf);
    let sum = 0;
    for (const v of m.buf) {
      const d = (v - 128) / 128;
      sum += d * d;
    }
    return Math.sqrt(sum / m.buf.length);
  }
  setInterval(() => {
    const now = Date.now();
    const lob = meters.get("lobby");
    if (lob && !$("#lobby").hidden) {
      $("#l-meter").style.width = Math.min(100, level(lob) * 400) + "%";
    }
    for (const [id, m] of meters) {
      if (id === "lobby") continue;
      const l = level(m);
      const active =
        id === "me"
          ? S.mic && S.hasAudio
          : !!(S.peers.get(id) && S.peers.get(id).state.mic);
      if (l > 0.025 && active) m.last = now;
      const t = S.tiles.get(id);
      if (t) t.el.classList.toggle("speaking", now - m.last < 450);
    }
  }, 120);
  document.addEventListener(
    "pointerdown",
    () => ac && ac.state === "suspended" && ac.resume(),
    { once: false },
  );

  /* ================= giriş ekranı ================= */
  const rand = (n) =>
    Array.from(
      crypto.getRandomValues(new Uint8Array(n)),
      (b) => "abcdefghijkmnpqrstuvwxyz23456789"[b % 32],
    ).join("");
  const newCode = () => `${rand(3)}-${rand(4)}-${rand(3)}`;
  const urlRoom = (location.pathname.match(/^\/r\/([\w-]+)/) || [])[1];
  $("#room").value = urlRoom || newCode();
  $("#name").value = localStorage.getItem("oda-name") || "";
  $("#new-code").onclick = () => ($("#room").value = newCode());

  /* --- öğrenci / öğretmen giriş görünümü --- */
  function joinMsg(text, kind) {
    const el = $("#join-msg");
    el.hidden = !text;
    if (!text) {
      el.textContent = "";
      return;
    }
    const k =
      kind === true || kind === "info" ? "info" : kind === "ok" ? "ok" : "err";
    el.className = "lmsg " + k;
    el.innerHTML = `<span class="ti">${icon(k, 18)}</span><span class="lt"></span>`;
    $(".lt", el).textContent = text;
    try {
      el.scrollIntoView({ block: "center", behavior: "smooth" });
    } catch {} // telefonda aşağıda kalmasın
  }
  function showTeacher(on) {
    $("#teacher-box").hidden = !on;
    $("#teacher-toggle").textContent = on
      ? "Öğretmen girişini kapat"
      : "Öğretmen girişi";
    if (!on) $("#key").value = "";
    syncHistoryBtn();
  }
  // ders geçmişi düğmesi yalnız anahtar yazılınca görünür (anahtarı sunucu zaten doğrular)
  function syncHistoryBtn() {
    $("#l-history").hidden = !$("#key").value.trim();
  }
  $("#key").addEventListener("input", syncHistoryBtn);
  $("#key").addEventListener("change", syncHistoryBtn);
  $("#teacher-toggle").onclick = () => {
    showTeacher($("#teacher-box").hidden);
    if (!$("#teacher-box").hidden) $("#key").focus();
  };
  if (urlRoom) {
    // öğrenci bağlantısı: sade ekran
    $("#new-code").hidden = true;
    $("#room").readOnly = true;
    $("#join-title").textContent = "Derse katıl";
    $("#join").textContent = "Derse katıl";
    $("#join-hint").textContent =
      "Öğretmenin gönderdiği bağlantıyla geldin. Adını yazıp katılman yeterli.";
  } else {
    showTeacher(true); // ana sayfa: öğretmen anahtarı açık
  }
  $("#key").addEventListener(
    "keydown",
    (e) => e.key === "Enter" && $("#join").click(),
  );
  try {
    // adını hatırla; dersten yeni çıktıysa kısa bir özet göster
    const nm = localStorage.getItem("oda-name");
    if (nm && !$("#name").value) $("#name").value = nm;
    const last = JSON.parse(sessionStorage.getItem("oda-last") || "null");
    sessionStorage.removeItem("oda-last");
    if (last && last.room === urlRoom) {
      if (last.teacher) showTeacher(true);
      if (last.reason === "ended")
        joinMsg(
          `Ders sona erdi.${last.mins ? ` Süre: ${last.mins} dk.` : ""}`,
          "ok",
        );
      else if (last.reason !== "kicked")
        joinMsg(
          `Dersten ayrıldın.${last.mins ? ` Süre: ${last.mins} dk.` : ""} İstersen aynı odaya tekrar girebilirsin.`,
          "ok",
        );
    }
  } catch {}
  if (!("setSinkId" in HTMLMediaElement.prototype))
    $("#speaker-wrap").hidden = true;

  function warn(text) {
    const w = $("#l-warn");
    w.textContent = text;
    w.hidden = !text;
  }

  async function refreshDevices() {
    const list = await navigator.mediaDevices.enumerateDevices();
    const fill = (sel, kind, current, label) => {
      const items = list.filter((d) => d.kind === kind);
      sel.innerHTML = "";
      if (!items.length) {
        sel.add(new Option("Bulunamadı", ""));
        sel.disabled = true;
        return;
      }
      sel.disabled = false;
      items.forEach((d, i) =>
        sel.add(new Option(d.label || `${label} ${i + 1}`, d.deviceId)),
      );
      sel.value = items.some((d) => d.deviceId === current)
        ? current
        : items[0].deviceId;
    };
    fill($("#sel-video"), "videoinput", S.devices.video, "Kamera");
    fill($("#sel-audio"), "audioinput", S.devices.audio, "Mikrofon");
    fill($("#sel-speaker"), "audiooutput", S.devices.speaker, "Hoparlör");
  }

  async function startMedia() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      warn(
        "Kamera ve mikrofon için sayfayı localhost veya HTTPS üzerinden açmalısın.",
      );
      S.localStream = new MediaStream();
      applyToggles();
      return;
    }
    stopStream(S.localStream);
    meters.delete("lobby");
    const audio = {
      echoCancellation: true,
      noiseSuppression: true,
      autoGainControl: true,
    };
    if (S.devices.audio) audio.deviceId = { exact: S.devices.audio };
    const video = {
      width: { ideal: 1280 },
      height: { ideal: 720 },
      frameRate: { ideal: 30 },
    };
    if (S.devices.video) video.deviceId = { exact: S.devices.video };

    let stream = null;
    for (const c of [
      { audio, video },
      { audio, video: false },
      { audio: false, video },
    ]) {
      try {
        stream = await navigator.mediaDevices.getUserMedia(c);
        break;
      } catch (e) {
        /* sıradakini dene */
      }
    }
    warn(
      stream
        ? ""
        : "Kamera veya mikrofona erişilemedi. Tarayıcı izinlerini kontrol et; yine de katılabilirsin.",
    );
    S.localStream = stream || new MediaStream();

    const a = S.localStream.getAudioTracks()[0],
      v = S.localStream.getVideoTracks()[0];
    if (a) S.devices.audio = a.getSettings().deviceId || S.devices.audio;
    if (v) S.devices.video = v.getSettings().deviceId || S.devices.video;
    applyToggles();
    await refreshDevices();
    $("#l-video").srcObject = S.localStream;
    watch("lobby", S.localStream);
  }

  function applyToggles() {
    const a = S.localStream.getAudioTracks(),
      v = S.localStream.getVideoTracks();
    S.hasAudio = a.length > 0;
    S.hasVideo = v.length > 0;
    a.forEach((t) => (t.enabled = S.mic));
    v.forEach((t) => (t.enabled = S.cam));
    refreshControls();
  }

  $("#sel-video").onchange = (e) => {
    S.devices.video = e.target.value;
    startMedia();
  };
  $("#sel-audio").onchange = (e) => {
    S.devices.audio = e.target.value;
    startMedia();
  };
  $("#sel-speaker").onchange = (e) => {
    S.devices.speaker = e.target.value;
    S.tiles.forEach(
      (t, id) =>
        id !== "me" &&
        t.video.setSinkId &&
        t.video.setSinkId(S.devices.speaker).catch(() => {}),
    );
  };

  const myState = () => ({
    mic: S.mic && S.hasAudio,
    cam: S.cam && S.hasVideo,
    hand: S.hand,
    screen: S.sharing,
  });
  const sendState = () => send({ type: "state", state: myState() });

  function paint(btn, name, off) {
    if (!btn) return;
    btn.classList.toggle("off", off);
    btn.querySelector(".ic").innerHTML = icon(name);
  }
  function refreshControls() {
    const st = myState();
    for (const id of ["l-mic", "c-mic"])
      paint($("#" + id), st.mic ? "mic" : "mic-off", !st.mic);
    for (const id of ["l-cam", "c-cam"])
      paint($("#" + id), st.cam ? "video" : "video-off", !st.cam);
    $("#l-off").hidden = st.cam;
    $("#c-share").classList.toggle("active", S.sharing);
    $("#c-share .lb").textContent = S.sharing
      ? "Paylaşımı durdur"
      : "Ekran paylaş";
    $("#c-hand").classList.toggle("active", S.hand);
    $("#c-hand .lb").textContent = S.hand ? "Eli indir" : "El kaldır";
    $("#c-chat").classList.toggle(
      "active",
      !$("#panel").hidden && S.tab === "chat",
    );
    $("#c-people").classList.toggle(
      "active",
      !$("#panel").hidden && S.tab === "people",
    );
    if (S.tiles.has("me")) updateTile("me");
  }

  function toggleMic() {
    if (!S.hasAudio)
      return toast(
        "Mikrofon bulunamadı. Cihazı takıp tarayıcıdan mikrofon iznini kontrol et.",
        "err",
      );
    S.mic = !S.mic;
    applyToggles();
    if (S.ws) sendState();
    renderPeople();
  }
  function toggleCam() {
    if (!S.hasVideo)
      return toast(
        "Kamera bulunamadı. Cihazı takıp tarayıcıdan kamera iznini kontrol et.",
        "err",
      );
    S.cam = !S.cam;
    applyToggles();
    if (S.ws) sendState();
    renderPeople();
  }
  $("#l-mic").onclick = toggleMic;
  $("#l-cam").onclick = toggleCam;
  $("#c-mic").onclick = toggleMic;
  $("#c-cam").onclick = toggleCam;

  /* ================= bağlantı ================= */
  const send = (obj) => {
    if (S.ws && S.ws.readyState === 1) {
      S.ws.send(JSON.stringify(obj));
      return true;
    }
    return false;
  };
  const wsUrl = () =>
    `${location.protocol === "https:" ? "wss" : "ws"}://${location.host}/ws`;

  async function loadIce() {
    try {
      const r = await fetch("/api/config", { cache: "no-store" });
      const j = await r.json();
      if (Array.isArray(j.iceServers) && j.iceServers.length)
        S.ice = j.iceServers;
    } catch {
      if (!S.ice.length) S.ice = [{ urls: "stun:stun.l.google.com:19302" }];
    }
  }

  $("#join").onclick = async () => {
    const room = $("#room")
      .value.trim()
      .replace(/[^a-zA-Z0-9_-]/g, "");
    if (!room) return $("#room").focus();
    S.room = room;
    S.name = $("#name").value.trim() || "Misafir";
    S.key = $("#key").value.trim();
    try {
      localStorage.setItem("oda-name", S.name);
    } catch {}
    clearTimeout(S.waitTimer);
    joinMsg("");
    localStorage.setItem("oda-name", S.name);
    if (ac) ac.resume();
    $("#join").disabled = true;
    await loadIce();
    connect();
  };

  /* ---- bağlantı: otomatik yeniden bağlanma, oturuma devam, kalp atışı ---- */
  function connect() {
    clearTimeout(S.rt);
    S.rt = null;
    if (S.ws) {
      S.ws.onclose = null;
      S.ws.onmessage = null;
      try {
        S.ws.close();
      } catch {}
    }
    const ws = new WebSocket(wsUrl());
    S.ws = ws;
    ws.onopen = () => {
      send({
        type: "join",
        room: S.room,
        name: S.name,
        key: S.key,
        state: myState(),
        resume: S.id ? { id: S.id, token: S.token } : undefined, // varsa eski oturuma devam et
        replace: S.replace || undefined, // yeni kimlikle gir, eski oturumu kapat
      });
    };
    ws.onmessage = (e) => {
      S.lastPong = Date.now();
      let m;
      try {
        m = JSON.parse(e.data);
      } catch {
        return;
      }
      onMessage(m);
    };
    ws.onclose = () => {
      if (S.ws === ws) onDisconnect();
    };
    ws.onerror = () => {};
  }

  function onDisconnect() {
    clearInterval(S.hb);
    if (S.leaving || S.sentLeave) return;
    if (!S.joined) {
      $("#join").disabled = false;
      return;
    } // henüz girmemişti
    if (S.rt) return; // zaten yeniden deneme planlı
    showBanner(
      S.waitTeacher
        ? "Öğretmenin dönmesi bekleniyor…"
        : "Bağlantı koptu, yeniden bağlanılıyor…",
    );
    const delay = Math.min(800 * 2 ** S.retry, 8000) + Math.random() * 400;
    S.retry++;
    S.rt = setTimeout(async () => {
      await loadIce();
      connect();
    }, delay);
  }

  function dropSocket() {
    // yarı açık (sessizce ölmüş) soketi at
    const w = S.ws;
    S.ws = null;
    if (w) {
      w.onclose = null;
      w.onmessage = null;
      try {
        w.close();
      } catch {}
    }
    onDisconnect();
  }

  function startHeartbeat() {
    clearInterval(S.hb);
    S.lastPong = Date.now();
    S.hb = setInterval(() => {
      if (!S.ws || S.ws.readyState !== 1) return;
      send({ type: "ping" });
      if (!document.hidden && Date.now() - S.lastPong > 45000) dropSocket();
    }, 15000);
  }

  function reconnectNow() {
    if (!S.joined || S.leaving) return;
    if (S.ws && S.ws.readyState === 1) {
      // açık görünüyor: gerçekten canlı mı?
      const t = Date.now();
      send({ type: "ping" });
      setTimeout(() => {
        if (S.lastPong < t && S.ws && S.ws.readyState === 1) dropSocket();
      }, 5000);
      return;
    }
    if (S.ws && S.ws.readyState === 0) return; // bağlanıyor
    clearTimeout(S.rt);
    S.rt = null;
    S.retry = 0;
    loadIce().then(connect);
  }

  function showBanner(text) {
    $("#banner-text").textContent = text;
    $("#banner").hidden = false;
  }
  function hideBanner() {
    $("#banner").hidden = true;
  }
  $("#banner-retry").onclick = reconnectNow;
  window.addEventListener("online", reconnectNow);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      S.hiddenAt = Date.now();
      return;
    }
    if (S.sentLeave) return rejoinFresh(); // sayfa gizlenirken oturumu kapatmıştık
    if (Date.now() - (S.hiddenAt || Date.now()) > 8000)
      S.boostUntil = Date.now() + 25000; // uzun süre arkada kaldı: bozuk bağlantıları çabuk yenile
    reconnectNow();
    S.peers.forEach((p) => {
      if (["disconnected", "failed"].includes(p.pc.connectionState))
        p.pc.restartIce();
    });
  });

  /* ---- sayfa yaşam döngüsü: telefonda geri tuşu / sekme dondurma sonrası temiz dönüş ---- */
  window.addEventListener("pagehide", () => {
    if (!S.joined || S.leaving) return;
    send({ type: "leave" }); // sunucu hemen çıkarsın, karşı taraf eski kutuyu bekletmesin
    S.sentLeave = true;
    try {
      S.ws && S.ws.close();
    } catch {}
  });
  window.addEventListener("pageshow", () => {
    if (S.sentLeave && S.joined && !S.leaving) rejoinFresh();
  });

  // Eski oturumu bırakıp yeni kimlikle, tüm bağlantıları sıfırdan kurarak odaya dön ("dersten ayrıl, geri gel" ile aynı sonuç)
  function rejoinFresh() {
    if (!S.joined || S.leaving) return;
    S.sentLeave = false;
    clearTimeout(S.rt);
    S.rt = null;
    clearInterval(S.hb);
    const w = S.ws;
    S.ws = null;
    if (w) {
      w.onclose = null;
      w.onmessage = null;
      try {
        w.close();
      } catch {}
    }
    S.replace = S.id ? { id: S.id, token: S.token } : null;
    [...S.peers.keys()].forEach(removePeer);
    S.id = null;
    S.token = null;
    showBanner("Bağlantı yenileniyor…");
    loadIce().then(connect);
  }

  // Tek bir kişiyle bağlantıyı sıfırdan kur (karşı tarafa da haber ver)
  function resetPeer(id, notify = true) {
    const old = S.peers.get(id);
    if (!old || Date.now() - old.lastReset < 5000) return;
    const info = { id, name: old.name, state: old.state };
    const pinned = S.pinned === id;
    if (notify) send({ type: "signal", to: id, data: { reset: true } });
    removePeer(id);
    addPeer(info);
    const np = S.peers.get(id);
    if (np) np.lastReset = Date.now();
    if (pinned) S.pinned = id;
    updateAllTiles();
    layout();
    renderPeople();
  }

  // Bekçi: kopuk/hiç kurulamayan bağlantıları kendiliğinden sıfırlar
  function startWatchdog() {
    if (S.wd) return;
    S.stt = setInterval(sampleStats, 5000);
    S.wd = setInterval(() => {
      if (
        !S.joined ||
        S.leaving ||
        document.hidden ||
        !S.ws ||
        S.ws.readyState !== 1
      )
        return;
      const now = Date.now(),
        boost = now < (S.boostUntil || 0);
      S.peers.forEach((p, id) => {
        const st = p.pc.connectionState;
        let limit = 0;
        if (st === "closed") limit = 1000;
        else if (st === "failed") limit = boost ? 2000 : 8000;
        else if (st === "disconnected") limit = boost ? 4000 : 14000;
        else if (st !== "connected") limit = 25000;
        if (!limit) {
          p.badSince = 0;
          return;
        }
        if (!p.badSince) p.badSince = now;
        if (now - p.badSince >= limit && now - p.born > 5000) resetPeer(id);
      });
    }, 2000);
  }

  // Telefonda geri tuşu: yanlışlıkla dersten çıkmayı önle
  function armBackGuard() {
    try {
      history.pushState({ oda: 1 }, "", location.href);
    } catch {}
  }
  window.addEventListener("popstate", async () => {
    if (!S.joined || S.leaving) return;
    armBackGuard();
    if (S.backAsk) return;
    S.backAsk = true;
    const ok = await confirmDialog(
      "Toplantıdan ayrılmak istiyor musun?",
      "Geri tuşuna bastın. Ayrılırsan aynı bağlantıyla tekrar girebilirsin.",
      "Ayrıl",
      true,
      "Derste kal",
    );
    S.backAsk = false;
    if (ok) leave();
  });

  function onJoined(m) {
    const first = !S.joined,
      same = S.id === m.id;
    S.locked = !!m.locked;
    S.waitTeacher = false;
    S.retry = 0;
    S.replace = null;
    hideBanner();
    if (!first && !same) {
      // sunucu oturumu tanımadı (yeniden başlamış olabilir)
      [...S.peers.keys()].forEach((id) => removePeer(id));
      S.pinned = null;
    }
    S.id = m.id;
    S.token = m.token;
    S.host = m.host;
    S.joined = true;
    if (first) enterMeeting();

    const ids = new Set(m.peers.map((p) => p.id));
    [...S.peers.keys()].forEach((id) => {
      if (!ids.has(id)) removePeer(id);
    });
    m.peers.forEach((p) => {
      const ex = S.peers.get(p.id);
      if (ex) {
        ex.name = p.name;
        ex.state = p.state || {};
        updateTile(p.id);
        if (["failed", "disconnected"].includes(ex.pc.connectionState))
          ex.pc.restartIce();
      } else addPeer(p);
    });
    setLesson(m.lesson);
    initBoard(m.wb);
    setBreak(m.brk || 0, true);
    startHeartbeat();
    startWatchdog();
    if (!first) {
      toast("Bağlantı yeniden kuruldu", "ok");
      sendState();
    }
    updateAllTiles();
    layout();
    renderPeople();
  }

  $("#room").addEventListener(
    "keydown",
    (e) => e.key === "Enter" && $("#join").click(),
  );
  $("#name").addEventListener(
    "keydown",
    (e) => e.key === "Enter" && $("#join").click(),
  );

  function onMessage(m) {
    switch (m.type) {
      case "joined":
        onJoined(m);
        break;
      case "pong":
        break;
      case "break":
        setBreak(m.ms);
        break;
      case "peer-joined":
        if (m.host !== undefined) S.host = m.host;
        addPeer(m.peer);
        toast(`${m.peer.name} katıldı`, "info");
        sysMsg(`${m.peer.name} katıldı`);
        layout();
        renderPeople();
        updateAllTiles();
        updateBoardUI();
        break;
      case "peer-left": {
        const p = S.peers.get(m.id);
        if (p) {
          toast(`${p.name} ayrıldı`, "info");
          sysMsg(`${p.name} ayrıldı`);
        }
        removePeer(m.id);
        S.host = m.host;
        layout();
        renderPeople();
        updateAllTiles();
        updateBoardUI();
        redraw();
        break;
      }
      case "signal":
        onSignal(m.from, m.data);
        break;
      case "state": {
        const p = S.peers.get(m.id);
        if (!p) break;
        if (!p.state.hand && m.state.hand)
          toast(`${p.name} elini kaldırdı`, "info");
        p.state = m.state;
        updateTile(m.id);
        layout();
        renderPeople();
        break;
      }
      case "chat":
        chatMsg(m.name, m.text, false, m.file);
        break;
      case "reaction":
        floatReaction(m.id, m.emoji);
        break;
      case "force-mute":
        if (S.mic) {
          S.mic = false;
          applyToggles();
          sendState();
          renderPeople();
          toast("Öğretmen herkesi sessize aldı", "info");
        }
        break;
      case "kicked":
        freezeSession();
        notice(
          "Toplantıdan çıkarıldın",
          "Öğretmen seni bu toplantıdan çıkardı.",
          "warn",
        ).then(() => leave("kicked"));
        break;
      case "wait":
        if (S.joined) {
          // sunucu yeniden başladı ya da öğretmen henüz dönmedi: ders ekranında kal, kendiliğinden tekrar dene
          S.waitTeacher = true;
          showBanner("Öğretmenin dönmesi bekleniyor…");
          break;
        }
        $("#join").disabled = false;
        joinMsg(
          "Öğretmen henüz derse girmedi. Girdiği anda otomatik olarak katılacaksın, bu sayfayı açık bırak.",
          true,
        );
        S.waitTimer = setTimeout(() => $("#join").click(), 4000); // oda açılınca kendiliğinden gir
        break;
      case "locked":
        $("#join").disabled = false;
        joinMsg("Bu ders şu an kilitli. Öğretmenden odayı açmasını iste.");
        break;
      case "blocked":
        $("#join").disabled = false;
        showTeacher(true);
        joinMsg(
          "Çok fazla hatalı deneme yapıldı. 10 dakika sonra tekrar dene.",
        );
        break;
      case "lock":
        S.locked = !!m.locked;
        renderPeople();
        break;
      case "ended":
        freezeSession();
        notice(
          "Ders sona erdi",
          "Öğretmen dersi herkes için bitirdi.",
          "info",
        ).then(() => leave("ended"));
        break;
      case "bad-key":
        if (S.joined) {
          freezeSession();
          notice(
            "Anahtar geçersiz",
            "Öğretmen anahtarı doğrulanamadı. Yeniden giriş yap.",
            "err",
          ).then(leave);
          break;
        }
        $("#join").disabled = false;
        showTeacher(true);
        joinMsg("Öğretmen anahtarı yanlış, tekrar dene.");
        $("#key").select();
        break;
      case "full":
        notice(
          "Oda dolu",
          "Bu odada yer kalmadı. Öğretmenden yer açmasını iste.",
          "warn",
        );
        $("#join").disabled = false;
        break;
      case "lesson":
        setLesson(m.ms);
        break;
      default:
        if (String(m.type).startsWith("wb-")) wbMessage(m);
    }
  }

  /* ================= toplantı ekranı ================= */
  function enterMeeting() {
    armBackGuard();
    $("#lobby").hidden = true;
    $("#meeting").hidden = false;
    $("#l-video").srcObject = null;
    meters.delete("lobby");
    $("#room-label").textContent = S.room;
    makeTile("me", S.name, true);
    S.tiles.get("me").video.srcObject = S.localStream;
    watch("me", S.localStream);
    setInterval(renderTimer, 500);
    refreshControls();
  }

  /* ---- ders süresi: başlangıcı sunucu belirler (öğretmen + öğrenci odadayken) ---- */
  function setLesson(ms) {
    S.started = typeof ms === "number" ? Date.now() - ms : null;
    renderTimer();
  }
  function renderTimer() {
    const el = $("#timer"),
      s = S.started ? Math.floor((Date.now() - S.started) / 1000) : 0,
      h = Math.floor(s / 3600),
      m = Math.floor((s % 3600) / 60);
    const pad = (n) => String(n).padStart(2, "0");
    el.textContent = (h ? h + ":" : "") + pad(m) + ":" + pad(s % 60);
    el.classList.toggle("waiting", !S.started);
    el.title = S.started
      ? "Ders süresi"
      : "Süre, öğrenci derse katılınca başlar";
  }

  function makeTile(id, name, isLocal) {
    const el = document.createElement("div");
    el.className =
      "tile" + (isLocal ? " local" : "") + (isLocal ? "" : " connecting");
    el.innerHTML = `
    <video autoplay playsinline></video>
    <div class="avatar"><span></span></div>
    <div class="selfnote">Ekranını paylaşıyorsun</div>
    <div class="badges"><span class="badge-hand">${icon("hand", 16)}</span></div>
    <div class="meta"><span class="mic-ic">${icon("mic-off", 14)}</span><span class="nm"></span></div>
    <button class="pin" type="button" aria-label="Sabitle">${icon("pin", 15)}</button>
    <div class="reactions"></div>
    <span class="qi" hidden aria-hidden="true"><i></i><i></i><i></i></span>
    <div class="conn">Bağlanıyor…</div>`;
    const video = $("video", el);
    video.addEventListener("loadedmetadata", () => fitAnn());
    video.addEventListener("resize", () => fitAnn());
    if (isLocal) video.muted = true;
    else if (S.devices.speaker && video.setSinkId)
      video.setSinkId(S.devices.speaker).catch(() => {});
    $(".pin", el).onclick = () => {
      S.pinned = S.pinned === id ? null : id;
      layout();
    };
    S.tiles.set(id, { el, video, name });
    updateTile(id);
    return el;
  }

  function updateTile(id) {
    const t = S.tiles.get(id);
    if (!t) return;
    const isLocal = id === "me";
    const p = isLocal ? null : S.peers.get(id);
    const st = isLocal ? myState() : p ? p.state : {};
    const name = isLocal ? S.name : p ? p.name : "";
    const el = t.el;
    el.classList.toggle(
      "novideo",
      !(st.cam || (st.screen && (!isLocal || S.annMode))),
    );
    el.classList.toggle("selfshare", isLocal && S.sharing && !S.annMode);
    if (isLocal) setLocalVideoSource();
    el.classList.toggle("screen", !!st.screen);
    el.classList.toggle("muted", !st.mic);
    el.classList.toggle("hand", !!st.hand);
    el.classList.toggle("pinned", S.pinned === id);
    $(".nm", el).textContent =
      name +
      (isLocal ? " (Sen)" : "") +
      (id === S.host || (isLocal && S.id === S.host) ? " • Öğretmen" : "");
    const av = $(".avatar span", el);
    av.textContent = initials(name);
    av.style.background = avatarColor(name);
  }
  const updateAllTiles = () => S.tiles.forEach((_, id) => updateTile(id));

  function layout() {
    const grid = $("#grid");
    const ids = ["me", ...S.peers.keys()];
    const n = ids.length;
    $("#count").textContent = n;

    ids.forEach((id) => {
      const t = S.tiles.get(id);
      if (t && t.el.parentNode !== grid) grid.append(t.el);
    });

    let spot = S.pinned && ids.includes(S.pinned) ? S.pinned : null;
    if (!spot && S.sharing && S.annMode) spot = "me";
    if (!spot)
      for (const [id, p] of S.peers)
        if (p.state.screen) {
          spot = id;
          break;
        }
    if (n < 2) spot = null;

    S.tiles.forEach((t, id) => {
      t.el.classList.toggle("spot", id === spot);
      t.el.classList.toggle("pinned", S.pinned === id);
    });

    if (spot) {
      grid.classList.add("spot");
      grid.style.setProperty("--rows", n - 1);
      grid.style.removeProperty("--cols");
    } else {
      grid.classList.remove("spot");
      const narrow = window.innerWidth < 720;
      const cols = narrow
        ? n <= 4
          ? 1
          : 2
        : n <= 1
          ? 1
          : n <= 4
            ? 2
            : n <= 9
              ? 3
              : 4;
      grid.style.setProperty("--cols", cols);
      grid.style.setProperty("--rows", Math.ceil(n / cols));
    }
    attachAnn();
    updateBoardUI();
  }
  window.addEventListener("resize", () => !$("#meeting").hidden && layout());

  /* ================= WebRTC (perfect negotiation) ================= */
  const currentVideoTrack = () =>
    S.sharing && S.screenStream
      ? S.screenStream.getVideoTracks()[0]
      : S.localStream.getVideoTracks()[0] || null;

  /* ---- ekran paylaşımının sesi: mikrofonla karıştırılıp aynı ses kanalından gönderilir ---- */
  const outgoingAudio = () =>
    S.mix ? S.mix.track : S.localStream.getAudioTracks()[0];
  const sendAudio = () => {
    const t = outgoingAudio() || null;
    S.peers.forEach((p) => p.senders.audio.replaceTrack(t).catch(() => {}));
  };
  function mixMic() {
    if (!S.mix) return;
    if (S.mix.mic) S.mix.mic.disconnect();
    S.mix.mic = null;
    const t = S.localStream.getAudioTracks()[0];
    if (!t) return;
    S.mix.mic = ctx().createMediaStreamSource(new MediaStream([t]));
    S.mix.mic.connect(S.mix.dest);
  }
  function startMix(screenAudio) {
    try {
      const dest = ctx().createMediaStreamDestination();
      const screen = ctx().createMediaStreamSource(
        new MediaStream([screenAudio]),
      );
      screen.connect(dest);
      S.mix = {
        dest,
        screen,
        mic: null,
        track: dest.stream.getAudioTracks()[0],
      };
      mixMic(); // mikrofon kapatılınca yalnızca kendi sesin susar, paylaşımın sesi devam eder
      ctx().resume();
      sendAudio();
    } catch (e) {
      console.warn("paylaşım sesi", e);
      S.mix = null;
    }
  }
  function stopMix() {
    if (!S.mix) return;
    const m = S.mix;
    S.mix = null;
    m.screen.disconnect();
    if (m.mic) m.mic.disconnect();
    m.track.stop();
    sendAudio();
  }

  function addPeer(info) {
    if (S.peers.has(info.id)) return;
    const peer = {
      id: info.id,
      name: info.name,
      state: info.state || {},
      pc: new RTCPeerConnection({ iceServers: S.ice }),
      stream: new MediaStream(),
      senders: {},
      polite: S.id < info.id,
      makingOffer: false,
      ignoreOffer: false,
      queue: Promise.resolve(),
      born: Date.now(),
      badSince: 0,
      lastReset: 0,
    };
    S.peers.set(info.id, peer);
    const pc = peer.pc;

    const at = outgoingAudio();
    const vt = currentVideoTrack();
    peer.senders.audio = pc.addTransceiver(at || "audio", {
      direction: "sendrecv",
      streams: [S.localStream],
    }).sender;
    peer.senders.video = pc.addTransceiver(vt || "video", {
      direction: "sendrecv",
      streams: [S.localStream],
    }).sender;

    pc.onicecandidate = (e) => {
      if (!e.candidate) return;
      console.log(
        "ICE adayı:",
        e.candidate.type || e.candidate.candidate.split(" ")[7],
      );
      send({ type: "signal", to: peer.id, data: { candidate: e.candidate } });
    };
    const hasTurn = S.ice.some((i) =>
      [].concat(i.urls).some((u) => String(u).startsWith("turn")),
    );
    const setConn = (text) => {
      const t = S.tiles.get(peer.id);
      if (t) $(".conn", t.el).textContent = text;
    };
    const failText = hasTurn
      ? "Bağlantı kurulamadı. TURN ayarlı görünüyor; kullanıcı adı/parola ve adresi kontrol et."
      : "Bağlantı kurulamadı. Farklı ağlar için TURN sunucusu gerekiyor (TURN ayarlı değil).";
    setTimeout(() => {
      if (pc.connectionState !== "connected" && S.peers.has(peer.id))
        setConn(failText);
    }, 15000);
    pc.oniceconnectionstatechange = () => {
      console.log("ICE durumu:", pc.iceConnectionState);
      if (pc.iceConnectionState === "failed") setConn(failText);
      else if (pc.iceConnectionState === "disconnected")
        setConn("Bağlantı zayıf, yeniden deneniyor…");
      else setConn("Bağlanıyor…");
    };
    pc.onnegotiationneeded = async () => {
      try {
        peer.makingOffer = true;
        await pc.setLocalDescription();
        send({
          type: "signal",
          to: peer.id,
          data: { description: pc.localDescription },
        });
      } catch (e) {
        console.error(e);
      } finally {
        peer.makingOffer = false;
      }
    };
    pc.ontrack = (e) => {
      if (!peer.stream.getTracks().includes(e.track))
        peer.stream.addTrack(e.track);
      if (e.track.kind === "audio") watch(peer.id, new MediaStream([e.track]));
    };
    pc.onconnectionstatechange = () => {
      const t = S.tiles.get(peer.id);
      if (t)
        t.el.classList.toggle("connecting", pc.connectionState !== "connected");
      if (pc.connectionState === "connected" && S.sharing) {
        tuneVideoSenders(true);
        nudgeShare();
      }
      if (pc.connectionState === "failed") pc.restartIce();
      if (pc.connectionState === "disconnected")
        setTimeout(() => {
          if (S.peers.has(peer.id) && pc.connectionState === "disconnected")
            pc.restartIce();
        }, 4000);
    };

    const tile = makeTile(peer.id, peer.name, false);
    S.tiles.get(peer.id).video.srcObject = peer.stream;
    return tile;
  }

  function onSignal(from, data) {
    const peer = S.peers.get(from);
    if (!peer) return;
    if (data.reset) {
      // karşı taraf bağlantıyı sıfırdan kuruyor
      if (Date.now() - peer.born > 3000) resetPeer(from, false); // biz de yeni kurduysak (aynı anda sıfırlama) tekrar kurma
      return;
    }
    // Mesajlar sırayla işlenmeli: aksi halde ICE adayları uzak tanım ayarlanmadan eklenmeye çalışılıp kaybolur
    peer.queue = peer.queue.then(() => handleSignal(peer, data));
  }

  async function handleSignal(peer, data) {
    const from = peer.id;
    const pc = peer.pc;
    try {
      if (data.description) {
        const d = data.description;
        const collision =
          d.type === "offer" &&
          (peer.makingOffer || pc.signalingState !== "stable");
        peer.ignoreOffer = !peer.polite && collision;
        if (peer.ignoreOffer) return;
        await pc.setRemoteDescription(d);
        if (d.type === "offer") {
          await pc.setLocalDescription();
          send({
            type: "signal",
            to: from,
            data: { description: pc.localDescription },
          });
        }
      } else if (data.candidate) {
        try {
          await pc.addIceCandidate(data.candidate);
        } catch (e) {
          if (!peer.ignoreOffer) throw e;
        }
      }
    } catch (e) {
      console.error("sinyal hatası", e);
    }
  }

  function removePeer(id) {
    const peer = S.peers.get(id);
    if (peer) peer.pc.close();
    S.peers.delete(id);
    meters.delete(id);
    const t = S.tiles.get(id);
    if (t) t.el.remove();
    S.tiles.delete(id);
    if (S.pinned === id) S.pinned = null;
  }

  /* ================= ekran paylaşımı ================= */
  async function toggleShare() {
    if (S.sharing) return stopShare();
    if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia)
      return toast(
        "Bu tarayıcı ekran paylaşımını desteklemiyor. Güncel Chrome, Edge veya Firefox kullan.",
        "err",
      );
    const gdm = (o) => navigator.mediaDevices.getDisplayMedia(o);
    try {
      // selfBrowserSurface: Oda sekmesi seçenek listesinde çıkmaz (odanın kendi üstünde görünmesi biter)
      // surfaceSwitching: paylaşırken tarayıcının "sekmeyi değiştir" düğmesi çıkar
      S.screenStream = await gdm({
        video: { frameRate: { ideal: 30, max: 30 }, cursor: "always" },
        // sekme sesi (video, dinleme parçası): ses işleme filtreleri kapalı ki bozulmasın
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
        },
        selfBrowserSurface: "exclude",
        surfaceSwitching: "include",
        systemAudio: "exclude",
        monitorTypeSurfaces: "include",
      });
    } catch (e) {
      if (e && (e.name === "NotAllowedError" || e.name === "AbortError"))
        return; // iptal etti
      try {
        S.screenStream = await gdm({ video: true, audio: false });
      } catch {
        return;
      }
    }
    const track = S.screenStream.getVideoTracks()[0];
    try {
      track.contentHint = "detail";
    } catch {} // PDF/yazı/foto: çözünürlük korunsun, bulanıklaşmasın
    track.onended = stopShare;
    S.sharing = true;
    const screenAudio = S.screenStream.getAudioTracks()[0];
    if (screenAudio) startMix(screenAudio);
    const surf =
      (track.getSettings && track.getSettings().displaySurface) || "";
    Promise.all(
      [...S.peers.values()].map((p) =>
        p.senders.video.replaceTrack(track).catch(() => {}),
      ),
    ).then(() => {
      tuneVideoSenders(true);
      nudgeShare();
    });
    S.annMode = true; // paylaşım başlayınca kalem otomatik aktif
    S.wb.layers.ann = [];
    refreshControls();
    sendState();
    renderPeople();
    layout();
    if (S.mix) toast("Paylaşımın sesi de öğrenciye gidiyor", "ok");
    else if (surf === "browser")
      toast(
        "Ses gitmiyor. Ses için paylaşırken “Sekme sesini de paylaş” seçeneğini aç.",
        "info",
      );
    if (surf === "monitor")
      toast(
        "Tüm ekran paylaşılıyor. Oda penceresi görünürse öğrenci kendini iç içe görür; küçültme, yanda aç.",
        "warn",
      );
    else
      toast(
        "Kalem açık. Çizimler izleyenlerde ekranın üstünde görünür",
        "info",
      );
  }

  /* Paylaşımda gönderim ayarı + durağan içerik (PDF/foto) için kare tazeleme */
  async function tuneVideoSenders(sharing) {
    for (const p of S.peers.values()) {
      const s = p.senders.video;
      if (!s || !s.getParameters) continue;
      try {
        const prm = s.getParameters();
        if (!prm.encodings || !prm.encodings.length) prm.encodings = [{}];
        prm.encodings[0].maxBitrate = sharing ? 3000000 : 1500000;
        prm.encodings[0].maxFramerate = 30;
        await s.setParameters(prm);
      } catch {}
    }
  }
  // Durağan sayfa (PDF, foto) yeni kare üretmediği için karşı taraf ilk görüntüyü ancak
  // sayfa değişince görebiliyor. Kaynağı gönderene kısa süre ayırıp geri takmak yeni kare ister.
  function nudgeShare() {
    [400, 2500].forEach((ms) =>
      setTimeout(async () => {
        if (!S.sharing || !S.screenStream) return;
        const tr = S.screenStream.getVideoTracks()[0];
        if (!tr || tr.readyState !== "live") return;
        for (const p of S.peers.values()) {
          const s = p.senders.video;
          if (!s) continue;
          try {
            await s.replaceTrack(null);
            await s.replaceTrack(tr);
          } catch {}
        }
      }, ms),
    );
  }
  function stopShare() {
    if (!S.sharing) return;
    stopMix();
    stopStream(S.screenStream);
    S.screenStream = null;
    S.sharing = false;
    const cam = S.localStream.getVideoTracks()[0] || null;
    Promise.all(
      [...S.peers.values()].map((p) =>
        p.senders.video.replaceTrack(cam).catch(() => {}),
      ),
    ).then(() => tuneVideoSenders(false));
    S.annMode = false;
    S.wb.layers.ann = [];
    refreshControls();
    sendState();
    renderPeople();
    layout();
  }
  $("#c-share").onclick = toggleShare;

  /* ================= el kaldır, tepkiler ================= */
  function toggleHand() {
    S.hand = !S.hand;
    refreshControls();
    sendState();
    renderPeople();
  }
  $("#c-hand").onclick = toggleHand;

  const pop = $("#react-pop");
  REACTIONS.forEach((emo) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = emo;
    b.onclick = () => {
      send({ type: "reaction", emoji: emo });
      floatReaction("me", emo);
      pop.hidden = true;
    };
    pop.append(b);
  });
  $("#c-react").onclick = (e) => {
    e.stopPropagation();
    pop.hidden = !pop.hidden;
  };
  document.addEventListener("click", (e) => {
    if (!pop.contains(e.target)) pop.hidden = true;
  });

  function floatReaction(id, emoji) {
    const t = S.tiles.get(id);
    if (!t) return;
    const s = document.createElement("span");
    s.textContent = emoji;
    s.style.left = 20 + Math.random() * 55 + "%";
    $(".reactions", t.el).append(s);
    setTimeout(() => s.remove(), 2500);
  }

  /* ================= yan panel: sohbet + katılımcılar ================= */
  function openPanel(tab) {
    const panel = $("#panel");
    if (!panel.hidden && S.tab === tab) {
      panel.hidden = true;
      refreshControls();
      return;
    }
    S.tab = tab;
    panel.hidden = false;
    $("#tab-chat").classList.toggle("on", tab === "chat");
    $("#tab-people").classList.toggle("on", tab === "people");
    $("#view-chat").hidden = tab !== "chat";
    $("#view-people").hidden = tab !== "people";
    if (tab === "chat") {
      S.unread = 0;
      $("#badge").hidden = true;
      $("#chat-in").focus();
      const m = $("#msgs");
      m.scrollTop = m.scrollHeight;
    }
    refreshControls();
  }
  $("#c-chat").onclick = () => openPanel("chat");
  $("#c-people").onclick = () => openPanel("people");
  $("#tab-chat").onclick = () => openPanel("chat");
  $("#tab-people").onclick = () => openPanel("people");
  $("#panel-close").onclick = () => {
    $("#panel").hidden = true;
    refreshControls();
  };

  function pushMsg(node) {
    const box = $("#msgs");
    const empty = $(".empty", box);
    if (empty) empty.remove();
    box.append(node);
    box.scrollTop = box.scrollHeight;
  }
  const URL_RE = /(https?:\/\/[^\s<>"'`]+)/g;
  function richText(parent, text) {
    // güvenli: innerHTML yok, sadece düğüm ekleme
    const parts = text.split(/(```[\s\S]*?```)/g);
    parts.forEach((part, i) => {
      const m = /^```([A-Za-z0-9+#.-]{0,20})\n?([\s\S]*?)\n?```$/.exec(part);
      if (m && part.length >= 6) {
        parent.append(codeBlock(m[1], m[2]));
        return;
      }
      let t = part;
      if (i > 0) t = t.replace(/^\n/, ""); // kod bloğunun hemen çevresindeki satır sonları fazladan boşluk bırakmasın
      if (i < parts.length - 1) t = t.replace(/\n$/, "");
      if (t) richInline(parent, t);
    });
  }
  function richInline(parent, text) {
    text.split(/(`[^`\n]+`)/g).forEach((seg) => {
      if (seg.length > 2 && seg[0] === "`" && seg.endsWith("`")) {
        const c = document.createElement("code");
        c.textContent = seg.slice(1, -1);
        parent.append(c);
        return;
      }
      seg.split(URL_RE).forEach((s, i) => {
        if (i % 2 === 0) {
          if (s) parent.append(document.createTextNode(s));
          return;
        }
        let url = s,
          tail = "";
        while (/[.,;:!?)\]]$/.test(url)) {
          tail = url.slice(-1) + tail;
          url = url.slice(0, -1);
        }
        const a = document.createElement("a");
        a.href = url;
        a.textContent = url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        parent.append(a);
        if (tail) parent.append(document.createTextNode(tail));
      });
    });
  }
  function codeBlock(lang, code) {
    const box = document.createElement("div");
    box.className = "code";
    const head = document.createElement("div");
    head.className = "code-h";
    const l = document.createElement("span");
    l.textContent = lang || "kod";
    const b = document.createElement("button");
    b.type = "button";
    b.className = "code-copy";
    b.textContent = "Kopyala";
    b.onclick = async () => {
      b.textContent = (await copyText(code)) ? "Kopyalandı" : "Kopyalanamadı";
      setTimeout(() => (b.textContent = "Kopyala"), 1500);
    };
    head.append(l, b);
    const pre = document.createElement("pre"),
      c = document.createElement("code");
    c.textContent = code;
    pre.append(c);
    box.append(head, pre);
    return box;
  }
  const fileSize = (n) =>
    n < 1024 * 1024
      ? Math.max(1, Math.round(n / 1024)) + " KB"
      : (n / 1048576).toFixed(1).replace(".", ",") + " MB";
  function fileCard(f) {
    const a = document.createElement("a");
    a.className = "file";
    a.href = "/f/" + encodeURIComponent(f.id);
    a.target = "_blank"; // aynı sekmede açılırsa dersten çıkılır
    a.rel = "noopener";
    if (f.image) {
      const im = document.createElement("img");
      im.src = a.href;
      im.alt = f.name;
      im.onload = () => ($("#msgs").scrollTop = $("#msgs").scrollHeight);
      a.append(im);
    } else a.download = f.name;
    const cap = document.createElement("span");
    cap.textContent = `${f.name} (${fileSize(f.size)})`;
    a.append(cap);
    return a;
  }
  const MAX_FILE_MB = 10;
  async function sendFile(f) {
    if (!f) return;
    if (f.size > MAX_FILE_MB * 1024 * 1024)
      return toast(`Dosya çok büyük (en fazla ${MAX_FILE_MB} MB)`, "err");
    if (!f.size) return toast("Dosya boş", "err");
    toast("Dosya gönderiliyor…", "info", "up");
    try {
      const r = await fetch(
        `/api/files?room=${encodeURIComponent(S.room)}&name=${encodeURIComponent(f.name)}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/octet-stream",
            "x-peer-id": S.id,
            "x-peer-token": S.token,
          },
          body: f,
        },
      );
      const j = await r.json().catch(() => ({}));
      if (!r.ok)
        throw new Error(
          r.status === 413
            ? "Dosya çok büyük"
            : r.status === 429
              ? "Çok fazla dosya gönderdin, biraz bekle"
              : "Dosya gönderilemedi",
        );
      chatMsg(S.name, "", true, j.file);
      toast("Dosya gönderildi", "ok", "up");
    } catch (e) {
      toast(
        e instanceof TypeError ? "Bağlantı hatası, dosya gitmedi" : e.message,
        "err",
        "up",
      );
    }
  }
  $("#chat-attach").onclick = () => $("#chat-file").click();
  $("#chat-file").onchange = (e) => {
    const f = e.target.files[0];
    e.target.value = "";
    sendFile(f);
  };

  function chatMsg(name, text, mine, file) {
    const d = document.createElement("div");
    d.className = "msg" + (mine ? " me" : "");
    const who = document.createElement("div");
    who.className = "who";
    who.textContent = mine ? "Sen" : name;
    const tx = document.createElement("div");
    tx.className = "tx";
    if (file) tx.append(fileCard(file));
    else richText(tx, text);
    d.append(who, tx);
    pushMsg(d);
    if (!mine && ($("#panel").hidden || S.tab !== "chat")) {
      S.unread++;
      $("#badge").textContent = S.unread;
      $("#badge").hidden = false;
    }
  }
  function sysMsg(text) {
    const d = document.createElement("div");
    d.className = "sys";
    d.textContent = text;
    pushMsg(d);
  }
  function sendChat() {
    const inp = $("#chat-in");
    const text = inp.value.trim();
    if (!text) return;
    if (!send({ type: "chat", text }))
      return toast(
        "Bağlantı yok, mesaj gönderilemedi. Birazdan tekrar dene.",
        "err",
      );
    chatMsg(S.name, text, true);
    inp.value = "";
    autoGrowChat();
  }
  function autoGrowChat() {
    const t = $("#chat-in");
    t.style.height = "auto";
    t.style.height = Math.min(t.scrollHeight, 120) + "px";
  }
  $("#chat-send").onclick = sendChat;
  $("#chat-in").addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      sendChat();
    }
  });
  $("#chat-in").addEventListener("input", autoGrowChat);

  function renderPeople() {
    const ul = $("#people");
    if (!ul) return;
    const iAmHost = S.id && S.id === S.host;
    $("#host-tools").hidden = !iAmHost;
    $("#mute-all").hidden = S.peers.size === 0;
    $("#lock-room").textContent = S.locked ? "Kilidi aç" : "Odayı kilitle";
    $("#lock-room").classList.toggle("on", !!S.locked);
    ul.innerHTML = "";
    const rows = [
      { id: S.id, name: S.name, state: myState(), me: true },
      ...[...S.peers.values()],
    ];
    rows.forEach((p) => {
      const li = document.createElement("li");
      li.className = "person";
      const av = document.createElement("div");
      av.className = "av";
      av.textContent = initials(p.name);
      av.style.background = avatarColor(p.name);
      const nm = document.createElement("div");
      nm.className = "nm";
      nm.textContent = p.name + (p.me ? " (Sen)" : "");
      if (p.id === S.host) {
        const t = document.createElement("span");
        t.className = "tag";
        t.textContent = "Öğretmen";
        nm.append(t);
      }
      const st = document.createElement("div");
      st.className = "st";
      if (p.state.hand)
        st.insertAdjacentHTML(
          "beforeend",
          `<span style="color:var(--accent)">${icon("hand", 16)}</span>`,
        );
      if (p.state.screen)
        st.insertAdjacentHTML("beforeend", icon("monitor", 16));
      st.insertAdjacentHTML(
        "beforeend",
        `<span class="${p.state.mic ? "" : "bad"}">${icon(p.state.mic ? "mic" : "mic-off", 16)}</span>`,
      );
      st.insertAdjacentHTML(
        "beforeend",
        `<span class="${p.state.cam ? "" : "bad"}">${icon(p.state.cam ? "video" : "video-off", 16)}</span>`,
      );
      li.append(av, nm, st);
      if (iAmHost && !p.me) {
        const k = document.createElement("button");
        k.type = "button";
        k.className = "kick";
        k.textContent = "Çıkar";
        k.onclick = async () => {
          if (
            await confirmDialog(
              "Katılımcı çıkarılsın mı?",
              `${p.name} toplantıdan çıkarılacak.`,
              "Çıkar",
              true,
            )
          )
            send({ type: "kick", to: p.id });
        };
        li.append(k);
      }
      ul.append(li);
    });
  }
  $("#lock-room").onclick = () => {
    S.locked = !S.locked;
    send({ type: "lock", locked: S.locked });
    renderPeople();
    toast(
      S.locked ? "Oda kilitlendi. Yeni öğrenci giremez." : "Oda kilidi açıldı",
      S.locked ? "ok" : "info",
    );
  };
  $("#end-all").onclick = async () => {
    if (
      !(await confirmDialog(
        "Ders herkes için bitirilsin mi?",
        "Tüm katılımcılar odadan çıkarılır ve oda kapanır.",
        "Dersi bitir",
        true,
      ))
    )
      return;
    send({ type: "end" });
    leave("ended");
  };
  $("#mute-all").onclick = () => {
    send({ type: "mute-all" });
    toast("Herkes sessize alındı", "ok");
  };

  /* ================= davet, tam ekran, ayrıl, kısayollar ================= */
  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.append(ta);
      ta.select();
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch {}
      ta.remove();
      return ok;
    }
  }
  const roomUrl = () => `${location.origin}/r/${S.room}`;
  $("#copy-link").onclick = async () => {
    if (await copyText(roomUrl())) toast("Davet bağlantısı kopyalandı", "ok");
    else
      toast(
        "Bağlantı kopyalanamadı. Adres çubuğundan kopyalayabilirsin.",
        "err",
      );
  };
  if (navigator.share) $("#share-link").hidden = false;
  $("#share-link").onclick = () =>
    navigator
      .share({
        title: "Ders bağlantısı",
        text: "Derse bu bağlantıyla katıl:",
        url: roomUrl(),
      })
      .catch(() => {});
  $("#fs").onclick = () =>
    document.fullscreenElement
      ? document.exitFullscreen()
      : document.documentElement.requestFullscreen();

  function leave(reason) {
    const wasTeacher = isHost();
    S.leaving = true;
    clearInterval(S.hb);
    clearTimeout(S.rt);
    send({ type: "leave" }); // sunucu hemen çıkarsın, 60 sn beklemesin
    try {
      S.ws && S.ws.close();
    } catch {}
    S.peers.forEach((p) => p.pc.close());
    stopStream(S.localStream);
    stopStream(S.screenStream);
    // ders hiç başlamadıysa (öğrenci gelmediyse) süre gösterilmez
    const mins = S.started
      ? Math.max(1, Math.round((Date.now() - S.started) / 60000))
      : 0;
    try {
      sessionStorage.setItem(
        "oda-last",
        JSON.stringify({
          room: S.room,
          mins,
          reason: typeof reason === "string" ? reason : "",
          teacher: wasTeacher,
        }),
      );
    } catch {}
    location.href = S.room ? "/r/" + encodeURIComponent(S.room) : "/";
  }
  $("#c-leave").onclick = async () => {
    if (isHost() && S.peers.size > 0) {
      const c = await askDialog({
        title: "Dersten ayrılıyorsun",
        kind: "warn",
        cancelValue: null,
        text: "Sadece kendin mi ayrılacaksın, yoksa dersi herkes için mi bitireceksin?",
        buttons: [
          { label: "Vazgeç", value: null, style: "ghost" },
          { label: "Dersi herkes için bitir", value: "end", style: "danger" },
          { label: "Sadece ben ayrılayım", value: "me", style: "primary" },
        ],
      });
      if (!c) return;
      if (c === "end") {
        send({ type: "end" });
        return leave("ended");
      }
    }
    leave();
  };

  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || $("#meeting").hidden) return;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName))
      return;
    const k = e.key.toLowerCase();
    if (k === "m") toggleMic();
    else if (k === "v") toggleCam();
    else if (k === "h") toggleHand();
    else if (k === "s") toggleShare();
    else if (k === "c") openPanel("chat");
    else if (k === "p") openPanel("people");
    else if (k === "w" && isHost()) toggleBoard();
    else if (k === "k" && !$("#c-pen").hidden) $("#c-pen").click();
  });

  /* ================= beyaz tahta + ekran üzerine kalem ================= */
  const BW = 1600,
    BH = 900; // mantıksal genişlik/yükseklik (tüm cihazlarda aynı koordinat sistemi)
  const SIZES = [1, 2, 3, 6, 12], // en ince … kalın
    TEXT_SIZES = [18, 22, 28, 44, 72];
  const isHost = () => !!S.id && S.id === S.host;
  const r1 = (n) => Math.round(n * 10) / 10;
  const pad2 = (n) => String(n).padStart(2, "0");
  const layerArr = (l) => (S.wb.layers[l] = S.wb.layers[l] || []);

  // İki çizim yüzeyi: "board" (beyaz tahta) ve "ann" (paylaşılan ekranın üstündeki şeffaf kalem katmanı)
  // Tahta, sayfadaki belgenin oranına uyar (dikey PDF'te dar ve uzun, yatay resimde geniş). Belge yoksa 16:9.
  const MAX_PAGES = 60;
  const dimsFor = (r) =>
    r >= BW / BH
      ? { W: BW, H: Math.round(BW / r) }
      : { W: Math.round(BH * r), H: BH };
  function boardDims(page) {
    const im = S.wb.bgImg[page];
    if (im && im.complete && im.naturalWidth) {
      return dimsFor(im.naturalWidth / im.naturalHeight);
    }
    return { W: BW, H: BH };
  }
  const board = {
    name: "board",
    cv: $("#bc"),
    layer: () => "p" + S.wb.page,
    bg: "#fff",
    get W() {
      return boardDims(S.wb.page).W;
    },
    H: () => boardDims(S.wb.page).H,
  };
  const ann = {
    name: "ann",
    cv: $("#ac"),
    layer: () => "ann",
    W: BW,
    H: () => annH(),
    bg: null,
  };
  board.ctx = board.cv.getContext("2d");
  ann.ctx = ann.cv.getContext("2d");

  // Ekranı paylaşan kişinin kutusu (ben paylaşıyorsam 'me')
  function annTargetId() {
    if (S.sharing) return "me";
    for (const [id, p] of S.peers) if (p.state.screen) return id;
    return null;
  }
  function annVideo() {
    const id = annTargetId(),
      t = id && S.tiles.get(id);
    return t ? t.video : null;
  }
  function annH() {
    const v = annVideo();
    return v && v.videoWidth ? (BW * v.videoHeight) / v.videoWidth : BH;
  }

  const modeSurface = () =>
    S.wb.open ? board : S.annMode && annTargetId() ? ann : null;
  const canDrawOn = (sf) =>
    sf === board ? isHost() || S.wb.allow : isHost() || S.sharing || S.wb.allow;

  function setLocalVideoSource() {
    const t = S.tiles.get("me");
    if (!t) return;
    const want =
      S.sharing && S.annMode && S.screenStream ? S.screenStream : S.localStream;
    if (t.video.srcObject !== want) t.video.srcObject = want;
  }

  function initBoard(snap) {
    if (snap) {
      S.wb.open = !!snap.open;
      S.wb.allow = !!snap.allow;
      S.wb.page = snap.page || 1;
      S.wb.pages = snap.pages || 1;
      S.wb.layers = snap.layers || {};
      S.wb.hostView = snap.view || null;
      S.wb.follow = true;
      viewSent = "";
      S.wb.bg = {};
      S.wb.bgImg = {};
      S.wb.bgDoc = {};
      Object.entries(snap.bg || {}).forEach(([pg, d]) =>
        setBg(Number(pg), d, (snap.bgDoc || {})[pg]),
      );
    }
    applyBoard();
    refit();
  }
  function applyBoard() {
    $("#board").hidden = !S.wb.open;
    $(".stage").classList.toggle("boardmode", S.wb.open);
    updateBoardUI();
    redraw();
  }

  function syncToolbar(sf) {
    const bar = $("#btools");
    if (sf === ann) {
      if (bar.parentNode !== $("#annbar")) $("#annbar").append(bar);
      $("#annbar").hidden = false;
    } else {
      $("#annbar").hidden = true;
      if (bar.parentNode !== $("#board"))
        $("#board").insertBefore(bar, $("#bwrap"));
    }
  }

  function updateBoardUI() {
    const W = S.wb,
      host = isHost(),
      tgt = annTargetId();
    if (!tgt) S.annMode = false;
    const sf = modeSurface();
    const draw = sf ? canDrawOn(sf) : false;
    syncToolbar(sf);

    document.querySelectorAll(".hostonly").forEach((el) => (el.hidden = !host));
    $("#c-board").hidden = !host;
    $("#b-docoff").hidden = $("#b-rotate").hidden = !(host && W.bg[W.page]);
    $("#c-break").hidden = !host;
    $("#c-board").classList.toggle("active", W.open);
    $("#c-pen").hidden = !(tgt && (host || S.sharing || W.allow));
    $("#c-pen").classList.toggle("active", !!(S.annMode && tgt));
    $("#b-clear").hidden = sf === ann ? !(host || S.sharing) : !host;
    $("#b-allow-wrap").hidden = !host;
    $("#b-allow").checked = W.allow;
    $("#b-sync").checked = W.sync;
    $("#b-ro").hidden = draw || !sf;
    $("#btools").classList.toggle("ann", sf === ann);
    $("#btools").classList.toggle("ro", !draw);
    board.cv.className = "bc" + (sf === board && draw ? " t-" + W.tool : " ro");
    ann.cv.className = "ac" + (sf === ann && draw ? " t-" + W.tool : " ro");

    document
      .querySelectorAll(".tb[data-tool]")
      .forEach((b) =>
        b.classList.toggle(
          "on",
          b.dataset.tool === W.tool && !(sf === board && view.hand),
        ),
      );
    document
      .querySelectorAll(".sw")
      .forEach((b) => b.classList.toggle("on", b.dataset.c === W.color));
    document
      .querySelectorAll(".sz")
      .forEach((b) => b.classList.toggle("on", +b.dataset.s === W.size));
    $("#b-page").textContent = `${W.page} / ${W.pages}`;
    $("#b-prev").disabled = !host || W.page <= 1;
    $("#b-next").disabled = !host || W.page >= W.pages;
    $("#b-add").disabled = W.pages >= MAX_PAGES;
    const L = sf ? sf.layer() : "";
    $("#b-undo").disabled = !W.undo.some((u) => u.layer === L);
    $("#b-redo").disabled = !W.redo.some((u) => u.layer === L);
    syncZoomUI();
  }

  function toggleBoard() {
    S.wb.open = !S.wb.open;
    send({ type: "wb-open", open: S.wb.open });
    applyBoard();
  }
  $("#c-board").onclick = toggleBoard;
  $("#b-close").onclick = toggleBoard;

  function setAnnMode(on) {
    if (on && S.wb.open)
      return toast("Ekran kalemi için önce beyaz tahtayı kapat", "warn");
    S.annMode = !!on && !!annTargetId();
    refreshControls();
    layout();
  }
  $("#c-pen").onclick = () => setAnnMode(!S.annMode);
  $("#b-annoff").onclick = () => setAnnMode(false);

  /* ---- ekran kalemi katmanı: paylaşılan videonun üstüne hizala ---- */
  const annRO = new ResizeObserver(() => fitAnn());
  function attachAnn() {
    const id = annTargetId(),
      t = id && S.tiles.get(id),
      c = ann.cv;
    if (!t) {
      c.hidden = true;
      annRO.disconnect();
      return;
    }
    if (c.parentNode !== t.el) t.el.append(c);
    annRO.disconnect();
    annRO.observe(t.el);
    fitAnn();
  }
  function fitAnn() {
    const id = annTargetId(),
      t = id && S.tiles.get(id),
      c = ann.cv;
    const v = t && t.video;
    // Kendi ekranımın önizlemesi yalnızca kalem açıkken görünür; o zaman en-boy oranı doğrudur
    if (!t || !v || !v.videoWidth || (id === "me" && !S.annMode)) {
      c.hidden = true;
      return;
    }
    c.hidden = false;
    const tw = t.el.clientWidth,
      th = t.el.clientHeight,
      va = v.videoWidth / v.videoHeight;
    let w, h;
    if (tw / th > va) {
      h = th;
      w = th * va;
    } else {
      w = tw;
      h = tw / va;
    }
    const dpr = window.devicePixelRatio || 1;
    c.style.left = (tw - w) / 2 + "px";
    c.style.top = (th - h) / 2 + "px";
    c.style.width = w + "px";
    c.style.height = h + "px";
    c.width = Math.max(1, Math.round(w * dpr));
    c.height = Math.max(1, Math.round(h * dpr));
    redraw();
  }

  /* ---- çizim ---- */
  function drawObj(c, o) {
    const p = o.pts;
    if (!p || !p.length) return;
    c.save();
    c.lineCap = "round";
    c.lineJoin = "round";
    c.strokeStyle = o.c;
    c.fillStyle = o.c;
    c.lineWidth = o.w;
    if (o.t === "pen" || o.t === "hl") {
      if (o.t === "hl") {
        c.globalAlpha = 0.4;
        c.lineWidth = o.w * 4;
        c.globalCompositeOperation = "multiply";
      }
      if (p.length === 1) {
        c.beginPath();
        c.arc(p[0][0], p[0][1], c.lineWidth / 2, 0, Math.PI * 2);
        c.fill();
      } else {
        c.beginPath();
        c.moveTo(p[0][0], p[0][1]);
        for (let i = 1; i < p.length - 1; i++) {
          c.quadraticCurveTo(
            p[i][0],
            p[i][1],
            (p[i][0] + p[i + 1][0]) / 2,
            (p[i][1] + p[i + 1][1]) / 2,
          );
        }
        c.lineTo(p[p.length - 1][0], p[p.length - 1][1]);
        c.stroke();
      }
    } else if (o.t === "line" || o.t === "arrow") {
      const [a, b] = [p[0], p[1] || p[0]];
      c.beginPath();
      c.moveTo(a[0], a[1]);
      c.lineTo(b[0], b[1]);
      c.stroke();
      if (o.t === "arrow") {
        const ang = Math.atan2(b[1] - a[1], b[0] - a[0]),
          h = Math.max(16, o.w * 4);
        c.beginPath();
        c.moveTo(b[0], b[1]);
        c.lineTo(
          b[0] - h * Math.cos(ang - 0.45),
          b[1] - h * Math.sin(ang - 0.45),
        );
        c.moveTo(b[0], b[1]);
        c.lineTo(
          b[0] - h * Math.cos(ang + 0.45),
          b[1] - h * Math.sin(ang + 0.45),
        );
        c.stroke();
      }
    } else if (o.t === "rect") {
      const [a, b] = [p[0], p[1] || p[0]];
      c.strokeRect(
        Math.min(a[0], b[0]),
        Math.min(a[1], b[1]),
        Math.abs(b[0] - a[0]),
        Math.abs(b[1] - a[1]),
      );
    } else if (o.t === "ellipse") {
      const [a, b] = [p[0], p[1] || p[0]];
      const rx = Math.abs(b[0] - a[0]) / 2,
        ry = Math.abs(b[1] - a[1]) / 2;
      c.beginPath();
      c.ellipse(
        (a[0] + b[0]) / 2,
        (a[1] + b[1]) / 2,
        Math.max(rx, 0.5),
        Math.max(ry, 0.5),
        0,
        0,
        Math.PI * 2,
      );
      c.stroke();
    } else if (o.t === "text") {
      c.font = `600 ${o.w}px "Plus Jakarta Sans", "Segoe UI", sans-serif`;
      c.textBaseline = "top";
      c.translate(p[0][0], p[0][1]);
      if (o.r) c.rotate((o.r * Math.PI) / 180); // sayfa döndürülünce yazı da döner
      c.fillText(o.text || "", 0, 0);
    }
    c.restore();
  }

  let dirty = false;
  function redraw() {
    if (dirty) return;
    dirty = true;
    requestAnimationFrame(() => {
      dirty = false;
      if (S.wb.open) {
        if (view.page !== S.wb.page) {
          // sayfa (ya da belge) değişti: görünümü sığdırılmış hale döndür
          resetView();
          refit();
          return;
        }
        const d = boardDims(S.wb.page);
        if (board._dk !== d.W + "x" + d.H) {
          fitBoard();
          return;
        } // sayfa/belge oranı değişti: tuvali yeniden boyutla
      }
      let more = false;
      if (S.wb.open) more = paintSurface(board) || more;
      more = paintSurface(ann) || more;
      if (more) redraw();
    });
  }
  function paintSurface(sf) {
    const cv = sf.cv,
      c = sf.ctx,
      W = S.wb;
    if (cv.hidden || !cv.width) return false;
    const s = cv.width / sf.W,
      now = Date.now(),
      L = sf.layer();
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, cv.width, cv.height);
    c.setTransform(s, 0, 0, s, 0, 0);
    if (sf.bg) {
      c.fillStyle = sf.bg;
      c.fillRect(0, 0, sf.W, sf.H());
    }
    if (sf === board) drawBg(c, W.page);
    (W.layers[L] || []).forEach((o) => drawObj(c, o));
    W.live.forEach((v, id) => {
      if (now - v.t > 4000) return W.live.delete(id);
      if (v.layer === L) drawObj(c, v.obj);
    });
    if (W.cur && W.curSf === sf) drawObj(c, W.cur);
    let active = W.live.size > 0;
    W.lasers.forEach((l, id) => {
      const age = now - l.t;
      if (age > 1400) return W.lasers.delete(id);
      if (l.layer !== L) return;
      active = true;
      c.save();
      c.globalAlpha = 1 - age / 1400;
      const g = c.createRadialGradient(l.x, l.y, 0, l.x, l.y, 26);
      g.addColorStop(0, "rgba(229,83,75,.9)");
      g.addColorStop(1, "rgba(229,83,75,0)");
      c.fillStyle = g;
      c.beginPath();
      c.arc(l.x, l.y, 26, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = "#E5534B";
      c.beginPath();
      c.arc(l.x, l.y, 7, 0, Math.PI * 2);
      c.fill();
      if (l.name) {
        c.font = '600 22px "Plus Jakarta Sans", sans-serif';
        c.textBaseline = "top";
        c.fillText(l.name, l.x + 14, l.y + 10);
      }
      c.restore();
    });
    return active;
  }
  /* ---- yakınlaştırma / kaydırma (herkesin kendi görünümü; çizim koordinatları değişmez) ---- */
  const ZMIN = 0.5,
    ZMAX = 4;
  // z: sığdırılmış boyuta göre oran · x,y: ortadan kayma (ekran pikseli)
  const view = { z: 1, x: 0, y: 0, page: 1, hand: false };
  let sharpTimer = 0;
  function resetView() {
    view.z = 1;
    view.x = view.y = 0;
    view.page = S.wb.page;
    view.hand = false;
    syncZoomUI();
  }
  function syncZoomUI() {
    $("#b-zfit").textContent = "%" + Math.round(view.z * 100);
    $("#b-zout").disabled = view.z <= ZMIN + 0.001;
    $("#b-zin").disabled = view.z >= ZMAX - 0.001;
    $("#b-hand").classList.toggle("on", view.hand);
    $("#bwrap").classList.toggle("pannable", view.hand);
    $("#b-follow").hidden = isHost() || !S.wb.hostView || S.wb.follow;
  }
  // soft: hareket sürerken sadece boyutu değiştir, netleştirmeyi sonraya bırak (telefonda akıcı olsun)
  function fitBoard(soft) {
    const cv = board.cv,
      wrap = $("#bwrap"),
      r = wrap.getBoundingClientRect();
    if (r.width < 20 || r.height < 20) return;
    const d = boardDims(S.wb.page),
      pad = 16,
      k = Math.min((r.width - pad) / d.W, (r.height - pad) / d.H) * view.z;
    const cssW = Math.floor(d.W * k),
      cssH = Math.floor(d.H * k);
    // sayfa kenarı ekranın içine kaçmasın
    const mx = Math.max(0, (cssW + pad - wrap.clientWidth) / 2),
      my = Math.max(0, (cssH + pad - wrap.clientHeight) / 2);
    view.x = Math.min(mx, Math.max(-mx, view.x));
    view.y = Math.min(my, Math.max(-my, view.y));
    cv.style.width = cssW + "px";
    cv.style.height = cssH + "px";
    cv.style.left = Math.round((wrap.clientWidth - cssW) / 2 + view.x) + "px";
    cv.style.top = Math.round((wrap.clientHeight - cssH) / 2 + view.y) + "px";
    clearTimeout(sharpTimer);
    if (soft === true) {
      sharpTimer = setTimeout(fitBoard, 180);
      return;
    }
    // çok büyük tuval telefonda belleği tüketir: piksel sayısını sınırla
    const dpr = Math.min(
      window.devicePixelRatio || 1,
      Math.sqrt(8e6 / (cssW * cssH)),
      4096 / cssW,
      4096 / cssH,
    );
    board._dk = d.W + "x" + d.H;
    const pw = Math.round(cssW * dpr),
      ph = Math.round(cssH * dpr);
    if (cv.width !== pw || cv.height !== ph) {
      cv.width = pw;
      cv.height = ph;
    }
    redraw();
    queueView();
  }
  new ResizeObserver(() => refit()).observe($("#bwrap"));

  /* ---- görünüm eşitleme: öğretmen baktığı bölgeyi yollar, öğrenci kendi ekranına sığdırır ---- */
  let viewTimer = 0,
    viewSent = "";
  function queueView() {
    if (viewTimer || !isHost() || !S.wb.open) return;
    viewTimer = setTimeout(() => {
      viewTimer = 0;
      if (!isHost() || !S.wb.open) return;
      const w = $("#bwrap").getBoundingClientRect(),
        c = board.cv.getBoundingClientRect();
      if (!c.width || !c.height) return;
      const n = (v) => Math.round(Math.min(1, Math.max(0, v)) * 1e4) / 1e4;
      const rect = S.wb.sync
        ? [
            n((w.left - c.left) / c.width),
            n((w.top - c.top) / c.height),
            n((w.right - c.left) / c.width),
            n((w.bottom - c.top) / c.height),
          ]
        : null;
      const key = JSON.stringify(rect);
      if (key !== viewSent && send({ type: "wb-view", rect })) viewSent = key;
    }, 80);
  }
  // öğrenci kendi yakınlaştırmasını yaparsa takip durur ("Takip et" ile geri döner)
  function stopFollow() {
    if (isHost() || !S.wb.hostView || !S.wb.follow) return;
    S.wb.follow = false;
    syncZoomUI();
  }
  function applyFollow() {
    const r = S.wb.hostView;
    if (isHost() || !r || !S.wb.follow || !S.wb.open) return false;
    const wr = $("#bwrap").getBoundingClientRect();
    if (wr.width < 20 || wr.height < 20) return false;
    finishText(true);
    const d = boardDims(S.wb.page),
      fit = Math.min((wr.width - 16) / d.W, (wr.height - 16) / d.H),
      full = r[0] === 0 && r[1] === 0 && r[2] === 1 && r[3] === 1,
      need = Math.min(
        (wr.width - 16) / ((r[2] - r[0]) * d.W),
        (wr.height - 16) / ((r[3] - r[1]) * d.H),
      );
    view.z = full ? 1 : Math.min(ZMAX, Math.max(ZMIN, need / fit));
    view.x = (0.5 - (r[0] + r[2]) / 2) * d.W * fit * view.z;
    view.y = (0.5 - (r[1] + r[3]) / 2) * d.H * fit * view.z;
    view.page = S.wb.page;
    fitBoard();
    syncZoomUI();
    return true;
  }
  function refit() {
    if (!applyFollow()) fitBoard();
  }
  $("#b-follow").onclick = () => {
    S.wb.follow = true;
    applyFollow();
    syncZoomUI();
  };
  $("#b-sync").onchange = (e) => {
    S.wb.sync = e.target.checked;
    queueView();
    toast(
      S.wb.sync
        ? "Öğrenciler baktığın yeri görüyor"
        : "Görünüm eşitleme kapatıldı",
      "info",
    );
  };

  // (cx, cy) noktasındaki yer sabit kalacak şekilde yakınlaştır; verilmezse ekranın ortası
  function zoomTo(z, cx, cy) {
    finishText(true);
    stopFollow();
    const wr = $("#bwrap").getBoundingClientRect();
    if (cx === undefined) {
      cx = wr.left + wr.width / 2;
      cy = wr.top + wr.height / 2;
    }
    const a = board.cv.getBoundingClientRect(),
      fx = (cx - a.left) / a.width,
      fy = (cy - a.top) / a.height;
    view.z = Math.min(ZMAX, Math.max(ZMIN, z));
    if (Math.abs(view.z - 1) < 0.03) view.z = 1;
    fitBoard(true);
    const b = board.cv.getBoundingClientRect();
    view.x += cx - (b.left + fx * b.width);
    view.y += cy - (b.top + fy * b.height);
    fitBoard(true);
    syncZoomUI();
  }
  function panBy(dx, dy) {
    finishText(true);
    stopFollow();
    view.x += dx;
    view.y += dy;
    fitBoard(true);
  }
  function fitView() {
    finishText(true);
    stopFollow();
    resetView();
    fitBoard();
    updateBoardUI();
  }
  $("#b-zin").onclick = () => zoomTo(view.z * 1.25);
  $("#b-zout").onclick = () => zoomTo(view.z / 1.25);
  $("#b-zfit").onclick = fitView;
  $("#b-hand").onclick = () => {
    view.hand = !view.hand;
    updateBoardUI();
  };
  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || !S.wb.open) return;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName))
      return;
    if (e.key === "+" || e.key === "=") zoomTo(view.z * 1.25);
    else if (e.key === "-") zoomTo(view.z / 1.25);
    else if (e.key === "0") fitView();
  });

  (function bindZoomGestures() {
    const wrap = $("#bwrap"),
      pts = new Map(); // pointerId -> {x, y}
    let mode = null, // "pinch" | "pan" | "tap" (izleyici)
      last = null,
      moved = 0;
    const two = () => {
      const [a, b] = [...pts.values()];
      return {
        x: (a.x + b.x) / 2,
        y: (a.y + b.y) / 2,
        d: Math.hypot(a.x - b.x, a.y - b.y) || 1,
      };
    };
    // ilk parmağın başlattığı çizim/yazı iptal
    const cancelStroke = () => {
      const W = S.wb;
      W.cur = null;
      W.curSf = null;
      W.erasing = false;
      if (W.lasering) sendLaser(board, 0, 0, true);
      W.lasering = false;
      finishText(false);
      redraw();
    };
    wrap.addEventListener(
      "wheel",
      (e) => {
        const unit = e.deltaMode === 1 ? 32 : 1,
          dx = e.deltaX * unit,
          dy = e.deltaY * unit;
        if (e.ctrlKey || e.metaKey) {
          // Ctrl + tekerlek ve touchpad sıkıştırma
          e.preventDefault();
          const step = Math.max(-25, Math.min(25, dy));
          zoomTo(view.z * Math.exp(-step * 0.01), e.clientX, e.clientY);
        } else if (view.z > 1) {
          e.preventDefault();
          if (e.shiftKey && !dx) panBy(-dy, 0);
          else panBy(-dx, -dy);
        }
      },
      { passive: false },
    );
    // yakalama aşaması: hareket yakınlaştırma/kaydırma ise tuvale (çizime) ulaşmasın
    wrap.addEventListener(
      "pointerdown",
      (e) => {
        if (e.target === $("#btext") || e.target === $("#b-follow")) return;
        if (e.isPrimary) {
          pts.clear();
          mode = null;
        }
        pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pts.size >= 2) {
          if (mode !== "pinch") cancelStroke();
          mode = "pinch";
          last = two();
        } else if (e.button === 1 || (view.hand && e.button === 0)) {
          mode = "pan";
          last = { x: e.clientX, y: e.clientY };
        } else if (!canDrawOn(board) && e.button === 0) {
          mode = "tap";
          moved = 0;
          last = { x: e.clientX, y: e.clientY };
        } else return;
        e.preventDefault();
        e.stopPropagation();
        try {
          wrap.setPointerCapture(e.pointerId);
        } catch {}
        if (mode === "pan") wrap.classList.add("panning");
      },
      true,
    );
    wrap.addEventListener(
      "pointermove",
      (e) => {
        if (!mode || !pts.has(e.pointerId)) return;
        e.stopPropagation();
        pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (mode === "pinch") {
          if (pts.size < 2) return;
          const n = two();
          panBy(n.x - last.x, n.y - last.y);
          zoomTo(view.z * (n.d / last.d), n.x, n.y);
          last = n;
        } else {
          const dx = e.clientX - last.x,
            dy = e.clientY - last.y;
          moved += Math.abs(dx) + Math.abs(dy);
          last = { x: e.clientX, y: e.clientY };
          panBy(dx, dy);
        }
      },
      true,
    );
    const up = (e) => {
      if (!pts.delete(e.pointerId) || !mode) return;
      e.stopPropagation();
      if (pts.size) return; // diğer parmak kalkana kadar çizim başlamasın
      if (mode === "tap" && moved < 8 && e.type === "pointerup")
        toast(
          "Çizim izni öğretmende. Öğretmen izin verince çizebilirsin.",
          "warn",
        );
      mode = null;
      wrap.classList.remove("panning");
    };
    wrap.addEventListener("pointerup", up, true);
    wrap.addEventListener("pointercancel", up, true);
  })();

  /* ---- isabet testi (silgi) ---- */
  function segDist(px, py, a, b) {
    const dx = b[0] - a[0],
      dy = b[1] - a[1],
      l2 = dx * dx + dy * dy;
    let t = l2 ? ((px - a[0]) * dx + (py - a[1]) * dy) / l2 : 0;
    t = Math.max(0, Math.min(1, t));
    return Math.hypot(px - (a[0] + t * dx), py - (a[1] + t * dy));
  }
  function hit(o, x, y, r) {
    const p = o.pts,
      rr = r + (o.t === "hl" ? o.w * 2 : o.t === "text" ? 0 : o.w / 2);
    if (o.t === "pen" || o.t === "hl") {
      if (p.length === 1) return Math.hypot(x - p[0][0], y - p[0][1]) <= rr;
      for (let i = 0; i < p.length - 1; i++)
        if (segDist(x, y, p[i], p[i + 1]) <= rr) return true;
      return false;
    }
    if (o.t === "line" || o.t === "arrow")
      return p[1] ? segDist(x, y, p[0], p[1]) <= rr : false;
    if (o.t === "rect" && p[1]) {
      const x1 = Math.min(p[0][0], p[1][0]),
        x2 = Math.max(p[0][0], p[1][0]);
      const y1 = Math.min(p[0][1], p[1][1]),
        y2 = Math.max(p[0][1], p[1][1]);
      return [
        [
          [x1, y1],
          [x2, y1],
        ],
        [
          [x2, y1],
          [x2, y2],
        ],
        [
          [x2, y2],
          [x1, y2],
        ],
        [
          [x1, y2],
          [x1, y1],
        ],
      ].some(([a, b]) => segDist(x, y, a, b) <= rr);
    }
    if (o.t === "ellipse" && p[1]) {
      const cx = (p[0][0] + p[1][0]) / 2,
        cy = (p[0][1] + p[1][1]) / 2;
      const rx = Math.abs(p[1][0] - p[0][0]) / 2,
        ry = Math.abs(p[1][1] - p[0][1]) / 2;
      if (!rx || !ry) return false;
      return (
        Math.abs(Math.hypot((x - cx) / rx, (y - cy) / ry) - 1) *
          Math.min(rx, ry) <=
        rr
      );
    }
    if (o.t === "text") {
      const w = (o.text || "").length * o.w * 0.58,
        dx = x - p[0][0],
        dy = y - p[0][1];
      // noktayı yazının kendi (döndürülmemiş) eksenine çevir
      const [lx, ly] =
        o.r === 90
          ? [dy, -dx]
          : o.r === 180
            ? [-dx, -dy]
            : o.r === 270
              ? [-dy, dx]
              : [dx, dy];
      return lx >= -r && lx <= w + r && ly >= -r && ly <= o.w * 1.25 + r;
    }
    return false;
  }
  function eraseAt(sf, x, y) {
    const L = sf.layer(),
      arr = layerArr(L),
      ids = [];
    for (const o of arr)
      if ((isHost() || o.by === S.id) && hit(o, x, y, 14)) ids.push(o.id);
    if (!ids.length) return;
    S.wb.layers[L] = arr.filter((o) => !ids.includes(o.id));
    send({ type: "wb-del", layer: L, ids });
    redraw();
  }

  /* ---- işaretçi olayları (iki yüzey için ortak) ---- */
  let lastLive = 0,
    lastPtr = 0,
    tdrag = null; // sürüklenen yazı: {sf, o, sx, sy, p0, moved, t}
  const newId = () =>
    S.id +
    "-" +
    Date.now().toString(36) +
    Math.random().toString(36).slice(2, 5);
  function liveSend(sf, o) {
    const n = Date.now();
    if (n - lastLive < 60) return;
    lastLive = n;
    send({ type: "wb-live", layer: sf.layer(), obj: o });
  }
  function sendLaser(sf, x, y, off) {
    const n = Date.now();
    if (!off && n - lastPtr < 40) return;
    lastPtr = n;
    send({ type: "wb-ptr", layer: sf.layer(), x, y, off: !!off });
    if (off) S.wb.lasers.delete("me");
    else S.wb.lasers.set("me", { x, y, t: n, name: "", layer: sf.layer() });
    redraw();
  }
  function commit(sf, o) {
    const L = sf.layer();
    layerArr(L).push(o);
    send({ type: "wb-add", layer: L, obj: o });
    S.wb.undo.push({ layer: L, id: o.id });
    S.wb.redo = [];
    updateBoardUI();
    redraw();
  }

  function bindSurface(sf) {
    const cv = sf.cv;
    const pos = (e) => {
      const r = cv.getBoundingClientRect();
      return [
        r1(((e.clientX - r.left) / r.width) * sf.W),
        r1(((e.clientY - r.top) / r.height) * sf.H()),
      ];
    };
    const end = (e) => {
      const W = S.wb;
      if (tdrag && tdrag.sf === sf) {
        // yazı sürükleme bitti: taşındıysa son konumu gönder, taşınmadıysa düzenle
        const d = tdrag;
        tdrag = null;
        cv.style.cursor = "";
        if (d.moved) {
          send({ type: "wb-add", layer: sf.layer(), obj: d.o });
          updateBoardUI();
          redraw();
        } else if (!(e && e.type === "pointercancel") && !d.o.r)
          openText(sf, d.o.pts[0][0], d.o.pts[0][1], d.o);
        return;
      }
      W.erasing = false;
      W.lasering = false;
      const c = W.cur;
      if (!c || W.curSf !== sf) return;
      W.cur = null;
      W.curSf = null;
      const shape = !(c.t === "pen" || c.t === "hl");
      if (
        shape &&
        Math.hypot(c.pts[1][0] - c.pts[0][0], c.pts[1][1] - c.pts[0][1]) < 3
      ) {
        redraw();
        return;
      }
      commit(sf, c);
    };

    cv.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      const W = S.wb;
      if (modeSurface() !== sf) return;
      if (!canDrawOn(sf))
        return toast(
          "Çizim izni öğretmende. Öğretmen izin verince çizebilirsin.",
          "warn",
        );
      const [x, y] = pos(e);
      if (W.tool === "text") {
        e.preventDefault();
        const o = textAt(sf, x, y);
        if (!o) return openText(sf, x, y);
        // var olan yazı: sürükle = taşı, tıkla = düzenle
        finishText(true);
        cv.setPointerCapture(e.pointerId);
        tdrag = {
          sf,
          o,
          sx: x,
          sy: y,
          p0: o.pts[0].slice(),
          moved: false,
          t: 0,
        };
        return;
      }
      cv.setPointerCapture(e.pointerId);
      if (W.tool === "eraser") {
        W.erasing = true;
        return eraseAt(sf, x, y);
      }
      if (W.tool === "laser") {
        W.lasering = true;
        return sendLaser(sf, x, y);
      }
      W.curSf = sf;
      W.cur = {
        id: newId(),
        t: W.tool,
        c: W.color,
        w: SIZES[W.size],
        pts: [[x, y]],
        by: S.id,
      };
      if (!(W.tool === "pen" || W.tool === "hl")) W.cur.pts.push([x, y]);
      redraw();
    });
    cv.addEventListener("pointermove", (e) => {
      const W = S.wb;
      if (modeSurface() !== sf || !canDrawOn(sf)) return;
      const [x, y] = pos(e);
      if (tdrag && tdrag.sf === sf) {
        const dx = x - tdrag.sx,
          dy = y - tdrag.sy;
        if (!tdrag.moved && Math.hypot(dx, dy) < 4) return;
        tdrag.moved = true;
        cv.style.cursor = "grabbing";
        const nx = Math.min(Math.max(tdrag.p0[0] + dx, 0), sf.W - 10),
          ny = Math.min(Math.max(tdrag.p0[1] + dy, 0), sf.H() - 10);
        tdrag.o.pts[0] = [r1(nx), r1(ny)];
        const n = Date.now();
        if (n - tdrag.t > 60) {
          tdrag.t = n;
          send({ type: "wb-add", layer: sf.layer(), obj: tdrag.o });
        }
        return redraw();
      }
      if (W.tool === "text") cv.style.cursor = textAt(sf, x, y) ? "grab" : "";
      else if (cv.style.cursor) cv.style.cursor = "";
      if (W.tool === "laser") return sendLaser(sf, x, y);
      if (W.erasing) return eraseAt(sf, x, y);
      const c = W.cur;
      if (!c || W.curSf !== sf) return;
      if (c.t === "pen" || c.t === "hl") {
        const l = c.pts[c.pts.length - 1];
        if (Math.hypot(x - l[0], y - l[1]) >= 1.5) c.pts.push([x, y]);
      } else c.pts[1] = [x, y];
      liveSend(sf, c);
      redraw();
    });
    cv.addEventListener("pointerup", end);
    cv.addEventListener("pointercancel", end);
    cv.addEventListener("pointerleave", () => {
      if (S.wb.tool === "laser" && modeSurface() === sf && canDrawOn(sf))
        sendLaser(sf, 0, 0, true);
    });
  }
  bindSurface(board);
  bindSurface(ann);

  /* ---- yazı aracı ---- */
  let textDone = true,
    textEx = null; // düzenlenen mevcut yazı
  const tctx = document.createElement("canvas").getContext("2d");
  // kutu, yazıya göre büyüyüp küçülsün
  function fitText() {
    const inp = $("#btext"),
      fs = parseFloat(inp.style.fontSize) || 16;
    tctx.font = `600 ${fs}px ${getComputedStyle(inp).fontFamily}`;
    inp.style.width =
      Math.ceil(tctx.measureText(inp.value || "M").width + 18) + "px";
  }
  // imlecin altındaki, taşıyabileceğin yazı
  function textAt(sf, x, y) {
    const arr = layerArr(sf.layer());
    for (let i = arr.length - 1; i >= 0; i--) {
      const o = arr[i];
      if (o.t === "text" && (isHost() || o.by === S.id) && hit(o, x, y, 6))
        return o;
    }
    return null;
  }
  function openText(sf, x, y, ex) {
    finishText(true);
    const inp = $("#btext"),
      W = S.wb;
    sf.cv.parentNode.append(inp);
    const k = sf.cv.getBoundingClientRect().width / sf.W;
    inp.hidden = false;
    inp.value = ex ? ex.text || "" : "";
    textDone = false;
    textEx = ex || null;
    if (ex) {
      // düzenlerken asıl yazı gizlensin (iptalde geri konur)
      const arr = layerArr(sf.layer()),
        i = arr.findIndex((o) => o.id === ex.id);
      if (i >= 0) arr.splice(i, 1);
      redraw();
    }
    inp.style.left = sf.cv.offsetLeft + x * k + "px";
    inp.style.top = sf.cv.offsetTop + y * k + "px";
    inp.style.fontSize = (ex ? ex.w : TEXT_SIZES[W.size]) * k + "px";
    inp.style.color = ex ? ex.c : W.color;
    inp.dataset.x = x;
    inp.dataset.y = y;
    inp.dataset.sf = sf.name;
    fitText();
    setTimeout(() => {
      inp.focus();
      if (ex) inp.select();
    }, 0);
  }
  function finishText(save) {
    if (textDone) return;
    textDone = true;
    const inp = $("#btext"),
      v = inp.value.trim(),
      ex = textEx;
    textEx = null;
    inp.hidden = true;
    const sf = inp.dataset.sf === "ann" ? ann : board;
    if (ex) {
      const L = sf.layer(),
        arr = layerArr(L),
        j = arr.findIndex((o) => o.id === ex.id);
      if (save && v) {
        const o = { ...ex, text: v };
        if (j >= 0) arr[j] = o;
        else arr.push(o);
        send({ type: "wb-add", layer: L, obj: o });
      } else if (save) {
        // yazı tamamen silindiyse nesne de kalkar
        send({ type: "wb-del", layer: L, ids: [ex.id] });
      } else if (j < 0) arr.push(ex); // Esc: eski haline dön
      updateBoardUI();
      redraw();
      return;
    }
    if (save && v) {
      commit(sf, {
        id: newId(),
        t: "text",
        c: S.wb.color,
        w: TEXT_SIZES[S.wb.size],
        pts: [[+inp.dataset.x, +inp.dataset.y]],
        text: v,
        by: S.id,
      });
    }
  }
  $("#btext").addEventListener("input", fitText);
  $("#btext").addEventListener("keydown", (e) => {
    if (e.key === "Enter") finishText(true);
    else if (e.key === "Escape") finishText(false);
  });
  $("#btext").addEventListener("blur", () => finishText(true));

  /* ---- araç çubuğu ---- */
  document.querySelectorAll(".tb[data-tool]").forEach(
    (b) =>
      (b.onclick = () => {
        S.wb.tool = b.dataset.tool;
        view.hand = false;
        updateBoardUI();
      }),
  );
  document.querySelectorAll(".sw").forEach(
    (b) =>
      (b.onclick = () => {
        S.wb.color = b.dataset.c;
        if (S.wb.tool === "eraser" || S.wb.tool === "laser") S.wb.tool = "pen";
        view.hand = false;
        updateBoardUI();
      }),
  );
  document.querySelectorAll(".sz").forEach(
    (b) =>
      (b.onclick = () => {
        S.wb.size = +b.dataset.s;
        updateBoardUI();
      }),
  );

  function undo() {
    const sf = modeSurface(),
      W = S.wb;
    if (!sf) return;
    const L = sf.layer();
    for (let i = W.undo.length - 1; i >= 0; i--) {
      const u = W.undo[i];
      if (u.layer !== L) continue;
      W.undo.splice(i, 1);
      const arr = layerArr(L),
        j = arr.findIndex((o) => o.id === u.id);
      if (j < 0) continue; // başkası silmiş, bir öncekine bak
      const [o] = arr.splice(j, 1);
      W.redo.push({ layer: L, obj: o });
      send({ type: "wb-del", layer: L, ids: [o.id] });
      break;
    }
    updateBoardUI();
    redraw();
  }
  function redo() {
    const sf = modeSurface(),
      W = S.wb;
    if (!sf) return;
    const L = sf.layer();
    for (let i = W.redo.length - 1; i >= 0; i--) {
      if (W.redo[i].layer !== L) continue;
      const [r] = W.redo.splice(i, 1);
      layerArr(L).push(r.obj);
      send({ type: "wb-add", layer: L, obj: r.obj });
      W.undo.push({ layer: L, id: r.obj.id });
      break;
    }
    updateBoardUI();
    redraw();
  }
  $("#b-undo").onclick = undo;
  $("#b-redo").onclick = redo;
  document.addEventListener("keydown", (e) => {
    const sf = modeSurface();
    if (!(e.ctrlKey || e.metaKey) || !sf || !canDrawOn(sf)) return;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName))
      return;
    const k = e.key.toLowerCase();
    if (k === "z") {
      e.preventDefault();
      e.shiftKey ? redo() : undo();
    } else if (k === "y") {
      e.preventDefault();
      redo();
    }
  });

  /* ---------- belge / resim (PDF ve fotoğraf doğrudan tahtaya) ---------- */
  function setBg(page, data, doc) {
    S.wb.bg[page] = data;
    if (doc) S.wb.bgDoc[page] = doc;
    else delete S.wb.bgDoc[page];
    const im = new Image();
    im.onload = () => {
      if (page === S.wb.page) refit();
      else redraw();
    };
    im.src = data;
    S.wb.bgImg[page] = im;
  }
  function drawBg(c, page) {
    const im = S.wb.bgImg[page];
    if (!im || !im.complete || !im.naturalWidth) return;
    const d = boardDims(page);
    c.drawImage(im, 0, 0, d.W, d.H);
  }
  // tek sayfa en çok ~470 KB olmalı (sunucu mesaj sınırı 512 KB)
  function cappedJpeg(src) {
    let cv = src,
      q = 0.85;
    for (let i = 0; i < 10; i++) {
      const url = cv.toDataURL("image/jpeg", q);
      if (url.length <= 470000) return url;
      q -= 0.1;
      if (q < 0.5) {
        q = 0.75;
        const c2 = document.createElement("canvas");
        c2.width = Math.round(cv.width * 0.8);
        c2.height = Math.round(cv.height * 0.8);
        c2.getContext("2d").drawImage(cv, 0, 0, c2.width, c2.height);
        cv = c2;
      }
    }
    throw new Error("Sayfa çok büyük");
  }
  function fitCanvas(w, h) {
    const k = Math.min(2400 / w, 2400 / h, 4); // yakınlaştırınca net kalsın
    const cv = document.createElement("canvas");
    cv.width = Math.max(1, Math.round(w * k));
    cv.height = Math.max(1, Math.round(h * k));
    return { cv, k };
  }
  async function imageToPage(file) {
    const url = URL.createObjectURL(file);
    try {
      const im = await new Promise((res, rej) => {
        const i = new Image();
        i.onload = () => res(i);
        i.onerror = () => rej(new Error("Resim açılamadı"));
        i.src = url;
      });
      const { cv } = fitCanvas(im.naturalWidth, im.naturalHeight);
      const x = cv.getContext("2d");
      x.fillStyle = "#fff";
      x.fillRect(0, 0, cv.width, cv.height);
      x.drawImage(im, 0, 0, cv.width, cv.height);
      return cappedJpeg(cv);
    } finally {
      URL.revokeObjectURL(url);
    }
  }
  let pdfJsReady = null;
  function loadPdfJs() {
    if (window.pdfjsLib) return Promise.resolve();
    if (!pdfJsReady)
      pdfJsReady = new Promise((res, rej) => {
        const s = document.createElement("script");
        s.src = "/vendor/pdf.min.js";
        s.onload = () => {
          window.pdfjsLib.GlobalWorkerOptions.workerSrc =
            "/vendor/pdf.worker.min.js";
          res();
        };
        s.onerror = () => {
          pdfJsReady = null;
          rej(new Error("PDF bileşeni yüklenemedi"));
        };
        document.head.append(s);
      });
    return pdfJsReady;
  }
  async function pdfToPages(file, onProgress) {
    await loadPdfJs();
    const pdf = await window.pdfjsLib.getDocument({
      data: await file.arrayBuffer(),
    }).promise;
    const n = Math.min(pdf.numPages, 60),
      out = [];
    for (let i = 1; i <= n; i++) {
      onProgress && onProgress(i, n);
      const page = await pdf.getPage(i);
      const vp1 = page.getViewport({ scale: 1 });
      const { cv, k } = fitCanvas(vp1.width, vp1.height);
      const x = cv.getContext("2d");
      x.fillStyle = "#fff";
      x.fillRect(0, 0, cv.width, cv.height);
      await page.render({
        canvasContext: x,
        viewport: page.getViewport({ scale: k }),
      }).promise;
      out.push(cappedJpeg(cv));
    }
    if (pdf.numPages > n)
      toast(`PDF çok uzun, ilk ${n} sayfa yüklendi`, "warn");
    return out;
  }
  async function loadDocument(file) {
    if (!file || !isHost()) return;
    try {
      toast("Belge hazırlanıyor…", "info", "doc");
      const isPdf =
        file.type === "application/pdf" || /\.pdf$/i.test(file.name);
      const pages = isPdf
        ? await pdfToPages(
            file,
            (i, n) =>
              n > 1 && toast(`Sayfa ${i}/${n} hazırlanıyor…`, "info", "doc"),
          )
        : [await imageToPage(file)];
      // Diğer sayfalara dokunma: bulunduğun sayfa(lar) boşsa oraya, değilse sona ekle
      const used = (i) =>
        !!S.wb.bg[i] || (S.wb.layers["p" + i] || []).length > 0;
      let start = S.wb.page;
      if (pages.some((_, i) => used(start + i))) {
        start = MAX_PAGES;
        while (start > 0 && !used(start)) start--;
        start++;
      }
      const room = MAX_PAGES - start + 1;
      if (room < 1)
        return toast(`Sayfa sınırı (${MAX_PAGES}) doldu`, "err", "doc");
      if (pages.length > room) {
        pages.length = room;
        toast(`Sayfa sınırı: dosyanın ilk ${room} sayfası eklendi`, "warn");
      }
      // sunucu bu sınırı aşan sayfayı kaydetmez; sessizce kaybolmasın
      const size = [...Object.values(S.wb.bg), ...pages].reduce(
        (n, d) => n + d.length,
        0,
      );
      if (size > 32e6)
        return toast(
          "Tahtada belge için yer kalmadı. Bir belgeyi kaldır ya da tahtayı sıfırla.",
          "err",
          "doc",
        );
      if (!S.ws || S.ws.readyState !== 1)
        return toast("Bağlantı yok, birazdan tekrar dene.", "err", "doc");
      view.page = null;
      const docId =
        Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
      pages.forEach((d, i) => {
        setBg(start + i, d, docId);
        send({ type: "wb-bg", page: start + i, data: d, doc: docId });
      });
      S.wb.pages = Math.max(S.wb.pages, start + pages.length - 1);
      if (!S.wb.open) {
        S.wb.open = true;
        send({ type: "wb-open", open: true });
        applyBoard();
      }
      gotoPage(start);
      toast(
        pages.length > 1
          ? `Dosya ${start}-${start + pages.length - 1}. sayfalara eklendi`
          : `Dosya ${start}. sayfaya eklendi`,
        "ok",
        "doc",
      );
    } catch (e) {
      toast(
        "Dosya açılamadı" +
          (e && e.message ? ": " + e.message : "") +
          ". PDF veya JPG/PNG resim dene.",
        "err",
        "doc",
      );
    }
  }
  $("#b-doc").onclick = () => $("#b-file").click();
  $("#b-file").onchange = (e) => {
    const f = e.target.files[0];
    e.target.value = "";
    loadDocument(f);
  };
  // bulunduğun sayfadaki belgenin tüm sayfaları (aynı PDF = tek belge)
  function docPagesOf(pg) {
    const id = S.wb.bgDoc[pg];
    if (!id) return S.wb.bg[pg] ? [pg] : [];
    return Object.keys(S.wb.bg)
      .map(Number)
      .filter((n) => S.wb.bgDoc[n] === id)
      .sort((x, y) => x - y);
  }
  // sayfaları sil, sonrakileri yukarı kaydır (sunucudaki kuralın aynısı)
  function dropPages(drop) {
    if (!drop || !drop.length) return;
    const W = S.wb,
      ds = [...drop].sort((x, y) => x - y);
    const mp = (n) => n - ds.filter((d) => d < n).length;
    const remap = (o) => {
      const r = {};
      Object.keys(o).forEach((k) => {
        if (!ds.includes(+k)) r[mp(+k)] = o[k];
      });
      return r;
    };
    W.bg = remap(W.bg);
    W.bgDoc = remap(W.bgDoc);
    W.bgImg = remap(W.bgImg);
    const layers = {};
    Object.keys(W.layers).forEach((k) => {
      const m = /^p(\d+)$/.exec(k);
      if (!m) layers[k] = W.layers[k];
      else if (!ds.includes(+m[1])) layers["p" + mp(+m[1])] = W.layers[k];
    });
    W.layers = layers;
    const hist = (arr) =>
      arr
        .map((u) => {
          const m = /^p(\d+)$/.exec(u.layer);
          if (!m) return u;
          return ds.includes(+m[1]) ? null : { ...u, layer: "p" + mp(+m[1]) };
        })
        .filter(Boolean);
    W.undo = hist(W.undo);
    W.redo = hist(W.redo);
    W.pages = Math.max(1, W.pages - ds.length);
    W.page = Math.min(Math.max(1, mp(W.page)), W.pages);
  }
  function removeDocument(withDrawings) {
    const list = docPagesOf(S.wb.page);
    if (!list.length) return;
    if (!S.ws || S.ws.readyState !== 1)
      return toast("Bağlantı yok, birazdan tekrar dene.", "err");
    if (withDrawings)
      list.forEach((n) => {
        const L = "p" + n;
        S.wb.layers[L] = [];
        send({ type: "wb-clear", layer: L });
        dropHistory(L);
      });
    send({ type: "wb-bg-clear", list });
    list.forEach((n) => {
      delete S.wb.bg[n];
      delete S.wb.bgDoc[n];
      delete S.wb.bgImg[n];
    });
    // belgesi giden ve çizimi kalmayan sayfalar silinir; çizimi olan sayfa kalır
    dropPages(list.filter((n) => !(S.wb.layers["p" + n] || []).length));
    view.page = null;
    updateBoardUI();
    refit();
    redraw();
    toast(
      list.length > 1
        ? `Belge kaldırıldı (${list.length} sayfa silindi)`
        : "Belge kaldırıldı",
      "ok",
    );
  }
  function dropHistory(L) {
    S.wb.undo = S.wb.undo.filter((u) => u.layer !== L);
    S.wb.redo = S.wb.redo.filter((u) => u.layer !== L);
  }
  $("#b-docoff").onclick = async () => {
    const n = docPagesOf(S.wb.page).length;
    if (!n) return;
    const c = await askDialog({
      title:
        n > 1
          ? `Bu belge kaldırılsın mı? (${n} sayfa)`
          : "Bu belge kaldırılsın mı?",
      kind: "warn",
      cancelValue: null,
      text:
        (n > 1 ? `Bu belgenin ${n} sayfasının hepsi kaldırılır. ` : "") +
        "Tahtadaki diğer belgelere dokunulmaz. Üstüne yaptığın çizimleri tutabilir ya da onları da silebilirsin.",
      buttons: [
        { label: "Vazgeç", value: null, style: "ghost" },
        { label: "Belgeyi ve çizimleri sil", value: "all", style: "danger" },
        { label: "Sadece belgeyi kaldır", value: "doc", style: "primary" },
      ],
    });
    if (c) removeDocument(c === "all");
  };

  /* ---- sayfadaki belgeyi 90° döndür; üstündeki çizimleri sunucu birlikte döndürür ---- */
  let rotating = 0; // üst üste basılınca aynı görüntü iki kez işlenmesin
  $("#b-rotate").onclick = () => {
    const page = S.wb.page,
      im = S.wb.bgImg[page];
    if (rotating || !isHost() || !im || !im.complete || !im.naturalWidth)
      return;
    finishText(true);
    const cv = document.createElement("canvas");
    cv.width = im.naturalHeight;
    cv.height = im.naturalWidth;
    const x = cv.getContext("2d");
    x.translate(cv.width, 0);
    x.rotate(Math.PI / 2);
    x.drawImage(im, 0, 0);
    const d = boardDims(page),
      d2 = dimsFor(cv.width / cv.height);
    let data;
    try {
      data = cappedJpeg(cv);
    } catch (e) {
      return toast(e.message, "err");
    }
    const msg = { type: "wb-rotate", page, data, w: d.W, h: d.H };
    if (!send({ ...msg, w2: d2.W, h2: d2.H }))
      return toast("Bağlantı yok, birazdan tekrar dene.", "err");
    rotating = setTimeout(() => (rotating = 0), 5000);
  };

  function clearBoard() {
    const W = S.wb;
    W.layers = {};
    W.bg = {};
    W.bgDoc = {};
    W.bgImg = {};
    W.page = W.pages = 1;
    W.undo = [];
    W.redo = [];
    W.live.clear();
    view.page = null;
    updateBoardUI();
    redraw();
  }
  $("#reset-board").onclick = async () => {
    if (
      !(await confirmDialog(
        "Tahta sıfırlansın mı?",
        "Bu odanın tüm sayfaları, belgesi ve çizimleri kalıcı olarak silinir.",
        "Sıfırla",
        true,
      ))
    )
      return;
    if (!send({ type: "wb-reset" }))
      return toast("Bağlantı yok, birazdan tekrar dene.", "err");
    clearBoard();
    toast("Tahta sıfırlandı", "ok");
  };

  function gotoPage(n) {
    const W = S.wb;
    W.page = n;
    W.pages = Math.max(W.pages, n);
    W.live.clear();
    send({ type: "wb-page", page: n });
    updateBoardUI();
    redraw();
  }
  $("#b-prev").onclick = () => S.wb.page > 1 && gotoPage(S.wb.page - 1);
  $("#b-next").onclick = () =>
    S.wb.page < S.wb.pages && gotoPage(S.wb.page + 1);
  $("#b-add").onclick = () => gotoPage(S.wb.pages + 1);
  $("#b-clear").onclick = async () => {
    const sf = modeSurface();
    if (!sf) return;
    if (
      !(await confirmDialog(
        sf === ann
          ? "Ekrandaki çizimler silinsin mi?"
          : "Sayfadaki çizimler silinsin mi?",
        "Bu işlem geri alınamaz.",
        "Çizimleri sil",
        true,
      ))
    )
      return;
    const L = sf.layer();
    S.wb.layers[L] = [];
    S.wb.undo = S.wb.undo.filter((u) => u.layer !== L);
    S.wb.redo = S.wb.redo.filter((u) => u.layer !== L);
    send({ type: "wb-clear", layer: L });
    updateBoardUI();
    redraw();
  };
  $("#b-allow").onchange = (e) => {
    S.wb.allow = e.target.checked;
    send({ type: "wb-allow", allow: S.wb.allow });
    toast(
      S.wb.allow ? "Öğrenciler artık çizebilir" : "Öğrenci çizimi kapatıldı",
      "info",
    );
    updateBoardUI();
  };
  $("#b-save").onclick = () => {
    const d = boardDims(S.wb.page),
      Z = 2;
    const c = document.createElement("canvas");
    c.width = d.W * Z;
    c.height = d.H * Z;
    const x = c.getContext("2d");
    x.scale(Z, Z);
    x.fillStyle = "#fff";
    x.fillRect(0, 0, d.W, d.H);
    drawBg(x, S.wb.page);
    (S.wb.layers[board.layer()] || []).forEach((o) => drawObj(x, o));
    c.toBlob((b) => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(b);
      a.download = `tahta-${S.room}-sayfa-${S.wb.page}.png`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1500);
    });
  };

  /* ---- sunucudan gelen tahta/kalem mesajları ---- */
  function wbMessage(m) {
    const W = S.wb;
    switch (m.type) {
      case "wb-open":
        W.open = m.open;
        applyBoard();
        layout();
        break;
      case "wb-view":
        if (!W.hostView && m.rect) W.follow = true;
        W.hostView = m.rect;
        applyFollow();
        syncZoomUI();
        break;
      case "wb-reset":
        clearBoard();
        break;
      case "wb-allow":
        W.allow = m.allow;
        toast(
          m.allow ? "Öğretmen çizim iznini açtı" : "Çizim izni kapatıldı",
          "info",
        );
        updateBoardUI();
        break;
      case "wb-page":
        W.page = m.page;
        W.pages = m.pages;
        W.live.clear();
        updateBoardUI();
        redraw();
        break;
      case "wb-add": {
        const arr = layerArr(m.layer),
          i = arr.findIndex((o) => o.id === m.obj.id);
        if (i >= 0) arr[i] = m.obj;
        else arr.push(m.obj);
        W.live.delete(m.obj.id);
        redraw();
        break;
      }
      case "wb-live":
        W.live.set(m.obj.id, { obj: m.obj, layer: m.layer, t: Date.now() });
        redraw();
        break;
      case "wb-del": {
        const ids = new Set(m.ids);
        W.layers[m.layer] = layerArr(m.layer).filter((o) => !ids.has(o.id));
        redraw();
        break;
      }
      case "wb-bg":
        setBg(m.page, m.data, m.doc);
        W.pages = Math.max(W.pages, m.pages || m.page);
        updateBoardUI();
        break;
      case "wb-bg-clear":
        if (m.list) {
          m.list.forEach((n) => {
            delete W.bg[n];
            delete W.bgDoc[n];
            delete W.bgImg[n];
          });
          dropPages(m.drop);
          if (m.pages) W.pages = m.pages;
          if (m.page) W.page = m.page;
        } else if (m.only) {
          delete W.bg[m.only];
          delete W.bgDoc[m.only];
          delete W.bgImg[m.only];
        } else {
          W.bg = {};
          W.bgDoc = {};
          W.bgImg = {};
          if (m.pages) W.pages = m.pages;
          if (m.page) W.page = m.page;
        }
        view.page = null;
        updateBoardUI();
        redraw();
        break;
      case "wb-rotate": {
        clearTimeout(rotating);
        rotating = 0;
        const L = "p" + m.page;
        W.layers[L] = m.objs;
        dropHistory(L); // eski konumlara ait geri alma kayıtları geçersiz
        setBg(m.page, m.data);
        view.page = null;
        updateBoardUI();
        redraw();
        break;
      }
      case "wb-clear":
        W.layers[m.layer] = [];
        W.undo = W.undo.filter((u) => u.layer !== m.layer);
        W.redo = W.redo.filter((u) => u.layer !== m.layer);
        updateBoardUI();
        redraw();
        break;
      case "wb-ptr": {
        if (m.off) W.lasers.delete(m.id);
        else {
          const p = S.peers.get(m.id);
          W.lasers.set(m.id, {
            x: m.x,
            y: m.y,
            t: Date.now(),
            name: p ? p.name : "",
            layer: m.layer,
          });
        }
        redraw();
        break;
      }
    }
  }

  /* ================= ders geçmişi (öğretmen) ================= */
  async function historyApi(path, body) {
    const r = await fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!r.ok)
      throw new Error(
        r.status === 403
          ? "Öğretmen anahtarı yanlış"
          : r.status === 429
            ? "Çok fazla hatalı deneme. 10 dakika sonra tekrar dene."
            : "Geçmiş alınamadı",
      );
    return r.json();
  }
  const trDate = (t) =>
    new Date(t).toLocaleString("tr-TR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  const minutes = (ms) => Math.round(ms / 60000);
  const hm = (min) =>
    min < 60 ? `${min} dk` : `${Math.floor(min / 60)} sa ${min % 60} dk`;
  const monthKey = (t) => {
    const d = new Date(t);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
  };
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  };
  function downloadCsv(rows) {
    // "=", "+" gibi başlayan isimler Excel'de formül sayılmasın
    const cell = (v) =>
      `"${String(v)
        .replace(/^([=+\-@])/, "'$1")
        .replace(/"/g, '""')}"`;
    const csv = [["Tarih", "Öğrenci", "Süre (dk)", "Oda"]]
      .concat(
        rows.map((l) => [
          trDate(l.start),
          l.students.join(", "),
          minutes(l.ms),
          l.room,
        ]),
      )
      .map((r) => r.map(cell).join(";"))
      .join("\r\n");
    const a = el("a");
    a.href = URL.createObjectURL(
      new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }),
    );
    a.download = "ders-gecmisi.csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  }
  async function openHistory(key) {
    if (!key) return toast("Önce öğretmen anahtarını yaz", "warn");
    let lessons;
    try {
      lessons = (await historyApi("/api/history", { key })).lessons;
    } catch (e) {
      return toast(e.message, "err");
    }
    const back = el("div", "hist-back"),
      box = el("div", "hist");
    const head = el("div", "hist-h"),
      month = el("select"),
      csv = el("button", "ghost sm", "Excel için indir (CSV)"),
      close = el("button", "ghost sm", "Kapat"),
      body = el("div", "hist-body");
    head.append(el("h3", "", "Ders geçmişi"), month, csv, close);
    box.append(head, body);
    back.append(box);
    document.body.append(back);
    close.onclick = () => back.remove();

    month.add(new Option("Tüm zamanlar", ""));
    [...new Set(lessons.map((l) => monthKey(l.start)))].forEach((k) => {
      const [y, m] = k.split("-");
      month.add(
        new Option(
          new Date(y, m - 1).toLocaleString("tr-TR", {
            month: "long",
            year: "numeric",
          }),
          k,
        ),
      );
    });
    const shown = () =>
      lessons.filter((l) => !month.value || monthKey(l.start) === month.value);
    function render() {
      body.textContent = "";
      const rows = shown();
      csv.disabled = !rows.length;
      if (!rows.length) {
        body.append(
          el(
            "p",
            "empty",
            "Henüz kayıtlı ders yok. 1 dakikadan kısa dersler kaydedilmez.",
          ),
        );
        return;
      }
      const totals = new Map();
      for (const l of rows) {
        const name = l.students.join(", "),
          k = name.toLocaleLowerCase("tr-TR");
        const t = totals.get(k) || { name, n: 0, min: 0 };
        t.n++;
        t.min += minutes(l.ms);
        totals.set(k, t);
      }
      const sum = el("div", "hist-sum");
      for (const t of totals.values())
        sum.append(el("span", "chip", `${t.name}: ${t.n} ders, ${hm(t.min)}`));
      body.append(sum);
      const table = el("table");
      for (const l of rows) {
        const tr = el("tr"),
          del = el("button", "linkbtn", "Sil");
        del.onclick = async () => {
          if (
            !(await confirmDialog(
              "Kayıt silinsin mi?",
              `${trDate(l.start)}, ${l.students.join(", ")}`,
              "Sil",
              true,
            ))
          )
            return;
          try {
            await historyApi("/api/history/delete", { key, id: l.id });
          } catch (e) {
            return toast(e.message, "err");
          }
          lessons = lessons.filter((x) => x.id !== l.id);
          render();
        };
        tr.append(
          el("td", "", trDate(l.start)),
          el("td", "", l.students.join(", ")),
          el("td", "", hm(minutes(l.ms))),
          el("td"),
        );
        tr.lastChild.append(del);
        table.append(tr);
      }
      body.append(table);
    }
    month.onchange = render;
    csv.onclick = () => downloadCsv(shown());
    render();
  }
  $("#l-history").onclick = () => openHistory($("#key").value.trim());
  $("#m-history").onclick = () => openHistory(S.key);

  /* ================= mola modu ================= */
  function beep() {
    try {
      const c = ctx(),
        o = c.createOscillator(),
        g = c.createGain();
      o.frequency.value = 660;
      g.gain.value = 0.08;
      o.connect(g);
      g.connect(c.destination);
      o.start();
      o.stop(c.currentTime + 0.35);
    } catch {}
  }
  function tickBreak() {
    if (!S.brk) return;
    const left = S.brk.endsAt - Date.now();
    if (left <= 0) {
      if (isHost()) send({ type: "break-end" });
      setBreak(0);
      return;
    }
    const sec = Math.ceil(left / 1000);
    $("#b-time").textContent =
      pad2(Math.floor(sec / 60)) + ":" + pad2(sec % 60);
  }
  function setBreak(ms, quiet) {
    if (ms > 0) {
      const starting = !S.brk;
      S.brk = { endsAt: Date.now() + ms };
      $("#break").hidden = false;
      const t = new Date(S.brk.endsAt).toLocaleTimeString("tr-TR", {
        hour: "2-digit",
        minute: "2-digit",
      });
      $("#b-until").textContent = `Saat ${t}'te devam ediyoruz`;
      tickBreak();
      if (starting && !quiet) {
        toast("Mola başladı", "info");
        beep();
        if (!isHost() && S.mic) {
          S.mic = false;
          applyToggles();
          sendState();
          renderPeople();
        } // öğrencilerin mikrofonu kapanır
      }
    } else if (S.brk) {
      S.brk = null;
      $("#break").hidden = true;
      if (!quiet) {
        toast("Mola bitti, ders devam ediyor", "ok");
        beep();
      }
    }
    $("#c-break").classList.toggle("active", !!S.brk);
  }
  setInterval(tickBreak, 250);

  const breakPop = $("#break-pop");
  function startBreak(min) {
    const ms = Math.round(Math.min(Math.max(min, 0.5), 120) * 60000);
    send({ type: "break-start", ms });
    setBreak(ms);
  }
  $("#c-break").onclick = (e) => {
    e.stopPropagation();
    if (S.brk) {
      send({ type: "break-end" });
      setBreak(0);
      return;
    } // mola sürüyorsa bitir
    breakPop.hidden = !breakPop.hidden;
  };
  breakPop.querySelectorAll("button").forEach(
    (b) =>
      (b.onclick = async () => {
        breakPop.hidden = true;
        let m = +b.dataset.m;
        if (!m) {
          const v = await askDialog({
            title: "Mola süresi",
            text: "Kaç dakika mola verilsin?",
            kind: "info",
            cancelValue: null,
            input: {
              type: "number",
              value: "10",
              min: "1",
              max: "180",
              inputmode: "decimal",
            },
            buttons: [
              { label: "Vazgeç", value: null, style: "ghost" },
              { label: "Molayı başlat", value: "input", style: "primary" },
            ],
          });
          if (v == null) return;
          m = parseFloat(String(v).replace(",", "."));
        }
        if (m > 0) startBreak(m);
      }),
  );
  $("#b-plus").onclick = () => {
    if (!S.brk) return;
    const ms = S.brk.endsAt - Date.now() + 5 * 60000;
    send({ type: "break-start", ms });
    setBreak(ms);
  };
  $("#b-stop").onclick = () => {
    send({ type: "break-end" });
    setBreak(0);
  };
  document.addEventListener("click", (e) => {
    if (!breakPop.contains(e.target)) breakPop.hidden = true;
  });

  /* ================= toplantı içinde cihaz değiştirme ================= */
  const devPop = $("#dev-pop");
  if (!("setSinkId" in HTMLMediaElement.prototype))
    $("#dspeaker-wrap").hidden = true;
  if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia)
    $("#c-share").hidden = true; // örn. telefonlar

  async function fillDevPop() {
    let list = [];
    try {
      list = await navigator.mediaDevices.enumerateDevices();
    } catch {}
    const fill = (sel, kind, cur, label) => {
      const items = list.filter((d) => d.kind === kind);
      sel.innerHTML = "";
      if (!items.length) {
        sel.add(new Option("Bulunamadı", ""));
        sel.disabled = true;
        return;
      }
      sel.disabled = false;
      items.forEach((d, i) =>
        sel.add(new Option(d.label || `${label} ${i + 1}`, d.deviceId)),
      );
      sel.value = items.some((d) => d.deviceId === cur)
        ? cur
        : items[0].deviceId;
    };
    fill($("#dsel-video"), "videoinput", S.devices.video, "Kamera");
    fill($("#dsel-audio"), "audioinput", S.devices.audio, "Mikrofon");
    fill($("#dsel-speaker"), "audiooutput", S.devices.speaker, "Hoparlör");
  }
  $("#devbtn").onclick = async (e) => {
    e.stopPropagation();
    devPop.hidden = !devPop.hidden;
    if (!devPop.hidden) await fillDevPop();
  };
  document.addEventListener("click", (e) => {
    if (!devPop.hidden && !devPop.contains(e.target)) devPop.hidden = true;
  });

  async function switchDevice(kind, deviceId) {
    if (!deviceId || !navigator.mediaDevices) return;
    const c =
      kind === "audio"
        ? {
            audio: {
              deviceId: { exact: deviceId },
              echoCancellation: true,
              noiseSuppression: true,
              autoGainControl: true,
            },
          }
        : {
            video: {
              deviceId: { exact: deviceId },
              width: { ideal: 1280 },
              height: { ideal: 720 },
              frameRate: { ideal: 30 },
            },
          };
    let ns;
    try {
      ns = await navigator.mediaDevices.getUserMedia(c);
    } catch {
      return toast(
        "Cihaz açılamadı. Başka bir uygulama kullanıyor olabilir.",
        "err",
      );
    }
    const nt = ns.getTracks()[0];
    const old =
      kind === "audio"
        ? S.localStream.getAudioTracks()[0]
        : S.localStream.getVideoTracks()[0];
    if (old) {
      S.localStream.removeTrack(old);
      old.stop();
    }
    S.localStream.addTrack(nt);
    S.devices[kind] = deviceId;
    if (kind === "audio") {
      if (S.mix) mixMic();
      else sendAudio();
      meters.delete("me");
      watch("me", S.localStream);
    } else if (!S.sharing) {
      S.peers.forEach((p) => p.senders.video.replaceTrack(nt));
    }
    applyToggles();
    sendState();
    renderPeople();
  }
  $("#dsel-video").onchange = (e) => switchDevice("video", e.target.value);
  $("#dsel-audio").onchange = (e) => switchDevice("audio", e.target.value);
  $("#dsel-speaker").onchange = (e) => {
    S.devices.speaker = e.target.value;
    S.tiles.forEach(
      (t, id) =>
        id !== "me" &&
        t.video.setSinkId &&
        t.video.setSinkId(S.devices.speaker).catch(() => {}),
    );
  };

  /* ---------- tüm tahtayı PDF olarak indir ---------- */
  async function pageToJpeg(pg) {
    const d = boardDims(pg),
      Z = 2;
    const cv = document.createElement("canvas");
    cv.width = d.W * Z;
    cv.height = d.H * Z;
    const x = cv.getContext("2d");
    x.scale(Z, Z);
    x.fillStyle = "#fff";
    x.fillRect(0, 0, d.W, d.H);
    drawBg(x, pg);
    (S.wb.layers["p" + pg] || []).forEach((o) => drawObj(x, o));
    const blob = await new Promise((res) => cv.toBlob(res, "image/jpeg", 0.9));
    return {
      w: cv.width,
      h: cv.height,
      bytes: new Uint8Array(await blob.arrayBuffer()),
    };
  }
  function buildPdf(imgs) {
    // her sayfa tek JPEG resim; ek kütüphane gerekmez
    const enc = new TextEncoder(),
      chunks = [],
      offs = [];
    let pos = 0;
    const push = (d) => {
      const u = typeof d === "string" ? enc.encode(d) : d;
      chunks.push(u);
      pos += u.length;
    };
    const obj = (n, body) => {
      offs[n] = pos;
      push(`${n} 0 obj\n${body}\nendobj\n`);
    };
    push("%PDF-1.4\n%\u00e2\u00e3\u00cf\u00d3\n");
    const N = imgs.length;
    obj(1, "<< /Type /Catalog /Pages 2 0 R >>");
    obj(
      2,
      `<< /Type /Pages /Kids [${imgs.map((_, i) => `${3 + i * 3} 0 R`).join(" ")}] /Count ${N} >>`,
    );
    imgs.forEach((im, i) => {
      const k = 842 / Math.max(im.w, im.h),
        W = +(im.w * k).toFixed(2),
        H = +(im.h * k).toFixed(2);
      const pg = 3 + i * 3,
        ct = pg + 1,
        ix = pg + 2,
        cs = `q ${W} 0 0 ${H} 0 0 cm /Im0 Do Q`;
      obj(
        pg,
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /XObject << /Im0 ${ix} 0 R >> >> /Contents ${ct} 0 R >>`,
      );
      obj(ct, `<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`);
      offs[ix] = pos;
      push(
        `${ix} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${im.w} /Height ${im.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${im.bytes.length} >>\nstream\n`,
      );
      push(im.bytes);
      push("\nendstream\nendobj\n");
    });
    const total = 3 + N * 3,
      xref = pos;
    let x = `xref\n0 ${total}\n0000000000 65535 f \n`;
    for (let n = 1; n < total; n++)
      x += String(offs[n]).padStart(10, "0") + " 00000 n \n";
    push(
      x +
        `trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`,
    );
    return new Blob(chunks, { type: "application/pdf" });
  }
  $("#b-pdf").onclick = async () => {
    const pages = [];
    for (let i = 1; i <= S.wb.pages; i++)
      if (S.wb.bg[i] || (S.wb.layers["p" + i] || []).length || i === S.wb.page)
        pages.push(i);
    toast("PDF hazırlanıyor…", "info", "pdf");
    try {
      await Promise.all(
        pages.map(
          (pg) => S.wb.bgImg[pg] && S.wb.bgImg[pg].decode().catch(() => {}),
        ),
      );
      const imgs = [];
      for (const pg of pages) imgs.push(await pageToJpeg(pg));
      const a = document.createElement("a");
      a.href = URL.createObjectURL(buildPdf(imgs));
      a.download = `ders-${S.room}-${new Date().toISOString().slice(0, 10)}.pdf`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 3000);
      toast(`${pages.length} sayfa PDF olarak indirildi`, "ok", "pdf");
    } catch {
      toast("PDF oluşturulamadı. Sayfayı yenileyip tekrar dene.", "err", "pdf");
    }
  };

  /* ---------- bağlantı kalitesi ---------- */
  function qualityOf(rttMs, lossPct) {
    if (rttMs == null && lossPct == null) return null;
    if ((rttMs ?? 0) < 150 && (lossPct ?? 0) < 2) return "good";
    if ((rttMs ?? 0) < 350 && (lossPct ?? 0) < 6) return "ok";
    return "poor";
  }
  function setQuality(el, q, rtt, loss) {
    const qi = $(".qi", el);
    if (!qi) return;
    el.dataset.q = q;
    qi.hidden = q === "good"; // sadece sorun varsa göster
    qi.title = `Bağlantı: ${{ good: "iyi", ok: "orta", poor: "zayıf" }[q]}${rtt != null ? " · " + Math.round(rtt) + " ms" : ""}${loss ? " · %" + loss.toFixed(1) + " kayıp" : ""}`;
  }
  async function sampleStats() {
    if (!S.joined || S.leaving || document.hidden) return;
    let poor = 0,
      total = 0;
    for (const [id, p] of S.peers) {
      if (p.pc.connectionState !== "connected") continue;
      let rtt = null,
        lost = 0,
        recv = 0;
      try {
        (await p.pc.getStats()).forEach((r) => {
          if (
            r.type === "candidate-pair" &&
            (r.nominated || r.selected) &&
            r.state === "succeeded" &&
            r.currentRoundTripTime != null
          )
            rtt = r.currentRoundTripTime * 1000;
          if (r.type === "inbound-rtp") {
            lost += r.packetsLost || 0;
            recv += r.packetsReceived || 0;
          }
        });
      } catch {
        continue;
      }
      const pv = p.statPrev || { lost: 0, recv: 0 };
      const dl = Math.max(0, lost - pv.lost),
        dr = Math.max(0, recv - pv.recv);
      p.statPrev = { lost, recv };
      const loss = dl + dr > 20 ? (dl / (dl + dr)) * 100 : 0;
      const q = qualityOf(rtt, loss),
        t = S.tiles.get(id);
      if (t && q) setQuality(t.el, q, rtt, loss);
      total++;
      if (q === "poor") poor++;
    }
    if (total && poor === total) {
      // herkesle bağlantı zayıfsa: tek seferlik yönlendirme
      S.poorRuns = (S.poorRuns || 0) + 1;
      if (S.poorRuns >= 2 && Date.now() - (S.poorToast || 0) > 90000) {
        S.poorToast = Date.now();
        toast(
          "Bağlantın zayıf görünüyor. Görüntü takılırsa kamerayı kapat, ses devam eder.",
          "warn",
        );
      }
    } else S.poorRuns = 0;
  }

  /* TEST-HOOK */
  /* ================= başlat ================= */
  startMedia();
})();
