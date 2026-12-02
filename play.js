/* =========================================================
   جذل – العب واحتفل: صورتي بإطار العيد / اطبخ الشوا / خزانة العيد
   ========================================================= */
(() => {
  "use strict";
  const U = window.JUI;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const ar = () => U.lang === "ar";
  const T = (a, e) => (ar() ? a : e);

  /* ---------- التبويبات ---------- */
  const TABS = [
    { id: "photo", icon: "📸", ar: "صورتي بإطار العيد", en: "My Eid photo frame" },
    { id: "shuwa", icon: "🍖", ar: "اطبخ الشوا", en: "Cook the Shuwa" },
    { id: "dress", icon: "👗", ar: "خزانة العيد", en: "Eid wardrobe" }
  ];
  const ready = (id) => id === "photo" || (id === "shuwa" && window.PlayShuwa) || (id === "dress" && window.PlayDress);
  let current = "photo";
  function renderTabs() {
    if ($("#playKicker")) $("#playKicker").textContent = T("العب واحتفل", "Play & celebrate");
    if ($("#playTitle")) $("#playTitle").textContent = T("عيّد معنا على طريقتك", "Celebrate your way");
    const box = $("#playTabs"); box.innerHTML = "";
    TABS.filter((tb) => ready(tb.id)).forEach((tb) => {
      const b = document.createElement("button");
      b.className = "play-tab" + (tb.id === current ? " is-on" : ""); b.setAttribute("role", "tab");
      b.innerHTML = `<span class="play-tab__ic">${tb.icon}</span><span>${U.esc(ar() ? tb.ar : tb.en)}</span>`;
      b.addEventListener("click", () => { current = tb.id; renderTabs(); showPanel(); });
      box.append(b);
    });
  }
  function showPanel() { $$(".play-panel").forEach((p) => p.classList.toggle("is-on", p.id === "panel-" + current)); }

  /* ---------- أدوات رسم ---------- */
  const W = 1080, H = 1350;
  const star = (c, x, y, r, rot = 0) => U.star(c, x, y, r, rot);
  function archPath(c, x, y, w, h) {
    // نافذة بقوس عماني مدبب
    const r = w / 2, top = y + r * 0.95;
    c.beginPath();
    c.moveTo(x, y + h); c.lineTo(x, top);
    c.quadraticCurveTo(x, y + r * 0.15, x + w / 2, y);
    c.quadraticCurveTo(x + w, y + r * 0.15, x + w, top);
    c.lineTo(x + w, y + h); c.closePath();
  }
  function pattern(c, color, alpha, step = 110) {
    c.save(); c.globalAlpha = alpha; c.strokeStyle = color; c.lineWidth = 2;
    for (let y = -step; y < H + step; y += step) for (let x = -step; x < W + step; x += step) {
      star(c, x + ((y / step) % 2 ? step / 2 : 0), y, step * 0.3); c.stroke();
    }
    c.restore();
  }
  function lantern(c, x, y, s, rope) {
    c.save(); c.translate(x, y);
    c.strokeStyle = "rgba(236,212,154,.8)"; c.lineWidth = 2; c.beginPath(); c.moveTo(0, -rope); c.lineTo(0, 0); c.stroke();
    c.scale(s, s);
    const glow = c.createRadialGradient(0, 60, 4, 0, 60, 70); glow.addColorStop(0, "rgba(255,200,100,.55)"); glow.addColorStop(1, "rgba(255,200,100,0)");
    c.fillStyle = glow; c.beginPath(); c.arc(0, 60, 70, 0, 7); c.fill();
    c.fillStyle = "#d4af5f"; c.beginPath(); c.moveTo(-13, 25); c.quadraticCurveTo(0, 0, 13, 25); c.fill(); c.fillRect(-17, 24, 34, 6);
    const body = c.createLinearGradient(0, 30, 0, 92); body.addColorStop(0, "#fff1c4"); body.addColorStop(1, "#e59a35");
    c.fillStyle = body; c.beginPath(); c.moveTo(-16, 30); c.lineTo(16, 30); c.lineTo(21, 60); c.lineTo(13, 90); c.lineTo(-13, 90); c.lineTo(-21, 60); c.closePath(); c.fill();
    c.strokeStyle = "#a8843b"; c.lineWidth = 1.6; c.stroke(); c.beginPath(); c.moveTo(0, 30); c.lineTo(0, 90); c.moveTo(-21, 60); c.lineTo(21, 60); c.stroke();
    c.fillStyle = "#d4af5f"; c.fillRect(-13, 90, 26, 6); c.beginPath(); c.moveTo(-7, 96); c.lineTo(7, 96); c.lineTo(0, 110); c.fill();
    c.restore();
  }
  async function fontsReady() {
    try { await Promise.all(['700 80px "Reem Kufi"', '400 40px "Amiri"', '700 40px "Tajawal"'].map((f) => document.fonts.load(f, "جذل Eid"))); } catch (e) {}
  }
  function fit(c, text, font, size, maxW) {
    let s = size; do { c.font = font.replace("{s}", s); s -= 4; } while (c.measureText(text).width > maxW && s > 20);
  }
  function saveCanvas(cv, name) {
    cv.toBlob((blob) => {
      const url = URL.createObjectURL(blob); const a = document.createElement("a");
      a.href = url; a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(url), 2000);
      U.toast(T("تم الحفظ ✨", "Saved ✨"));
    }, "image/png");
  }
  async function shareCanvas(cv, name, text) {
    const blob = await new Promise((r) => cv.toBlob(r, "image/png"));
    const file = new File([blob], name, { type: "image/png" });
    if (navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], text }); } catch (e) {} }
    else saveCanvas(cv, name);
  }

  /* =========================================================
     ١) صورتي بإطار العيد
     ========================================================= */
  const PH = { img: null, frame: "gold", text: 0, name: "", zoom: 1, ox: 0, oy: 0 };
  const PHOTO_TEXTS = [
    { ar: "عيدكم مبارك", en: "Eid Mubarak" },
    { ar: "عساكم من عوّاده", en: "Many happy returns" },
    { ar: "عيد أضحى مبارك", en: "Eid al-Adha Mubarak" },
    { ar: "كل عام وعُمان بخير", en: "Happy National Day, Oman" }
  ];
  const FRAMES = [
    { id: "gold", ar: "ذهبي", en: "Gold", sw: "linear-gradient(135deg,#11503f,#062a20)" },
    { id: "lanterns", ar: "فوانيس", en: "Lanterns", sw: "linear-gradient(135deg,#0d2a3a,#04130f)" },
    { id: "national", ar: "وطني", en: "National", sw: "linear-gradient(180deg,#fff 40%,#c8102e 40% 70%,#007a3d 70%)" }
  ];
  const AX = 150, AY = 140, AW = 780, AH = 860; // نافذة الصورة
  let pcv, pc, camStream = null;

  function buildPhoto() {
    const p = $("#panel-photo");
    p.innerHTML = `
      <div class="pf">
        <div class="pf__stage">
          <canvas id="pfCanvas" width="${W}" height="${H}"></canvas>
          <p class="pf__hint" id="pfHint"></p>
          <div class="pf__cam" id="pfCam" hidden>
            <video id="pfVideo" playsinline autoplay muted></video>
            <div class="pf__cam-actions">
              <button class="btn btn--gold" id="pfSnap"></button>
              <button class="btn btn--ghost" id="pfCamClose"></button>
            </div>
          </div>
        </div>
        <div class="pf__ctrl">
          <h3 class="pf__title" id="pfTitle"></h3>
          <p class="pf__sub" id="pfSub"></p>
          <div class="pf__src">
            <label class="btn btn--gold pf__upload"><input type="file" accept="image/*" id="pfFile" hidden><span id="pfUp"></span></label>
            <button class="btn btn--line" id="pfCamBtn"></button>
          </div>
          <div class="pf__group"><span class="pf__label" id="pfFrameL"></span><div class="pf__frames" id="pfFrames"></div></div>
          <div class="pf__group"><span class="pf__label" id="pfTextL"></span><div class="pf__chips" id="pfTexts"></div></div>
          <label class="field"><span id="pfNameL"></span><input type="text" id="pfName" maxlength="26"></label>
          <label class="pf__zoom"><span id="pfZoomL"></span><input type="range" id="pfZoom" min="1" max="3" step="0.01" value="1"></label>
          <div class="card-actions">
            <button class="btn btn--gold" id="pfSave"></button>
            <button class="btn btn--line" id="pfShare"></button>
          </div>
          <p class="pf__privacy" id="pfPrivacy"></p>
        </div>
      </div>`;
    pcv = $("#pfCanvas"); pc = pcv.getContext("2d");
    $("#pfFile").addEventListener("change", (e) => { const f = e.target.files[0]; if (f) loadFile(f); e.target.value = ""; });
    $("#pfName").addEventListener("input", (e) => { PH.name = e.target.value.trim(); drawPhoto(); });
    $("#pfZoom").addEventListener("input", (e) => { PH.zoom = +e.target.value; drawPhoto(); });
    $("#pfSave").addEventListener("click", () => saveCanvas(pcv, "jathal-eid-photo.png"));
    $("#pfShare").addEventListener("click", () => shareCanvas(pcv, "jathal-eid-photo.png", "جذل 🇴🇲"));
    $("#pfCamBtn").addEventListener("click", openCam);
    $("#pfCamClose").addEventListener("click", closeCam);
    $("#pfSnap").addEventListener("click", snap);
    // سحب الصورة لتحريكها
    let drag = null;
    pcv.addEventListener("pointerdown", (e) => { if (!PH.img) { $("#pfFile").click(); return; } drag = { x: e.clientX, y: e.clientY, ox: PH.ox, oy: PH.oy }; pcv.setPointerCapture(e.pointerId); });
    pcv.addEventListener("pointermove", (e) => {
      if (!drag) return; const k = W / pcv.getBoundingClientRect().width;
      PH.ox = drag.ox + (e.clientX - drag.x) * k; PH.oy = drag.oy + (e.clientY - drag.y) * k; drawPhoto();
    });
    ["pointerup", "pointercancel"].forEach((ev) => pcv.addEventListener(ev, () => { drag = null; }));
    pcv.addEventListener("wheel", (e) => { if (!PH.img) return; e.preventDefault(); PH.zoom = Math.min(3, Math.max(1, PH.zoom - e.deltaY * 0.001)); $("#pfZoom").value = PH.zoom; drawPhoto(); }, { passive: false });
    // سحب وإفلات ملف
    pcv.addEventListener("dragover", (e) => e.preventDefault());
    pcv.addEventListener("drop", (e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f && f.type.startsWith("image/")) loadFile(f); });
    textsPhoto();
  }
  function textsPhoto() {
    if (!pcv) return;
    $("#pfTitle").textContent = T("صورتك بإطار العيد", "Your Eid photo frame");
    $("#pfSub").textContent = T("ارفع صورتك أو صوّر نفسك، واختر الإطار والعبارة، وحمّل صورتك.", "Upload or take a photo, pick a frame and a greeting, then download.");
    $("#pfUp").textContent = T("📁 ارفع صورة", "📁 Upload photo");
    $("#pfCamBtn").textContent = T("📷 الكاميرا", "📷 Camera");
    $("#pfFrameL").textContent = T("الإطار", "Frame");
    $("#pfTextL").textContent = T("العبارة", "Greeting");
    $("#pfNameL").textContent = T("اسمك (اختياري)", "Your name (optional)");
    $("#pfName").placeholder = T("مثلاً: عائلة الحبسي", "e.g. The Al Habsi family");
    $("#pfZoomL").textContent = T("تكبير الصورة", "Zoom");
    $("#pfSave").textContent = T("حمّل الصورة", "Download");
    $("#pfShare").textContent = T("شارك", "Share");
    $("#pfSnap").textContent = T("📸 التقط", "📸 Snap");
    $("#pfCamClose").textContent = T("إلغاء", "Cancel");
    $("#pfHint").textContent = PH.img ? T("اسحب الصورة لتحريكها داخل الإطار", "Drag the photo to reposition it") : "";
    $("#pfPrivacy").textContent = T("🔒 صورتك ما تُرفع لأي مكان، كل شي يصير داخل جهازك.", "🔒 Your photo never leaves your device.");
    const fr = $("#pfFrames"); fr.innerHTML = "";
    FRAMES.forEach((f) => {
      const b = document.createElement("button"); b.className = "tpl" + (PH.frame === f.id ? " is-active" : "");
      b.innerHTML = `<i class="tpl__sw" style="background:${f.sw};box-shadow:inset 0 0 0 2px #d4af5f"></i><span>${ar() ? f.ar : f.en}</span>`;
      b.addEventListener("click", () => { PH.frame = f.id; if (f.id === "national") PH.text = 3; textsPhoto(); drawPhoto(); });
      fr.append(b);
    });
    const tx = $("#pfTexts"); tx.innerHTML = "";
    PHOTO_TEXTS.forEach((p, i) => {
      const b = document.createElement("button"); b.className = "chip-l" + (PH.text === i ? " is-on" : "");
      b.textContent = ar() ? p.ar : p.en;
      b.addEventListener("click", () => { PH.text = i; textsPhoto(); drawPhoto(); });
      tx.append(b);
    });
    drawPhoto();
  }
  function loadFile(f) {
    const url = URL.createObjectURL(f); const im = new Image();
    im.onload = () => { PH.img = im; PH.zoom = 1; PH.ox = PH.oy = 0; $("#pfZoom").value = 1; textsPhoto(); };
    im.src = url;
  }
  async function openCam() {
    try {
      camStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: { ideal: 1280 } }, audio: false });
      $("#pfVideo").srcObject = camStream; $("#pfCam").hidden = false;
    } catch (e) { U.toast(T("ما قدرنا نفتح الكاميرا، جرّب ترفع صورة 📁", "Couldn't open the camera – try uploading a photo 📁")); }
  }
  function closeCam() { if (camStream) camStream.getTracks().forEach((t) => t.stop()); camStream = null; $("#pfCam").hidden = true; }
  function snap() {
    const v = $("#pfVideo"); const c = document.createElement("canvas"); c.width = v.videoWidth; c.height = v.videoHeight;
    const x = c.getContext("2d"); x.translate(c.width, 0); x.scale(-1, 1); x.drawImage(v, 0, 0);
    const im = new Image(); im.onload = () => { PH.img = im; PH.zoom = 1; PH.ox = PH.oy = 0; $("#pfZoom").value = 1; textsPhoto(); };
    im.src = c.toDataURL("image/jpeg", 0.92); closeCam();
  }
  function drawPhoto() {
    if (!pc) return; const c = pc; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
    c.textAlign = "center"; c.textBaseline = "middle"; c.direction = ar() ? "rtl" : "ltr";
    const fr = PH.frame; let ink, accent;
    // الخلفية
    if (fr === "gold") {
      const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#11503f"); g.addColorStop(1, "#041f17"); c.fillStyle = g; c.fillRect(0, 0, W, H);
      pattern(c, "#d4af5f", 0.09); ink = "#fff4d6"; accent = "#d4af5f";
    } else if (fr === "lanterns") {
      const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#0b2433"); g.addColorStop(1, "#04130f"); c.fillStyle = g; c.fillRect(0, 0, W, H);
      let sd = 7; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
      for (let i = 0; i < 90; i++) { c.fillStyle = `rgba(255,240,200,${0.3 + rnd() * 0.6})`; c.beginPath(); c.arc(rnd() * W, rnd() * H, rnd() * 2 + 0.5, 0, 7); c.fill(); }
      ink = "#fff4d6"; accent = "#ecd49a";
    } else {
      c.fillStyle = "#fffdf8"; c.fillRect(0, 0, W, H); pattern(c, "#c8102e", 0.05);
      c.fillStyle = "#c8102e"; c.fillRect(0, H - 120, W, 50); c.fillStyle = "#007a3d"; c.fillRect(0, H - 70, W, 70);
      ink = "#0b3b2e"; accent = "#c8102e";
    }
    // الصورة داخل القوس
    c.save(); archPath(c, AX, AY, AW, AH); c.clip();
    if (PH.img) {
      const im = PH.img, sc = Math.max(AW / im.width, AH / im.height) * PH.zoom;
      const w = im.width * sc, h = im.height * sc;
      c.drawImage(im, AX + (AW - w) / 2 + PH.ox, AY + (AH - h) / 2 + PH.oy, w, h);
    } else {
      const g = c.createLinearGradient(0, AY, 0, AY + AH); g.addColorStop(0, fr === "national" ? "#f3ead6" : "rgba(255,255,255,.08)"); g.addColorStop(1, fr === "national" ? "#e9dcbc" : "rgba(255,255,255,.02)");
      c.fillStyle = g; c.fillRect(AX, AY, AW, AH);
      c.fillStyle = accent; c.font = '700 120px "Tajawal"'; c.fillText("📸", W / 2, AY + AH / 2 - 60);
      c.font = '700 44px "Tajawal"'; c.fillText(T("اضغط هنا لإضافة صورتك", "Tap here to add your photo"), W / 2, AY + AH / 2 + 70);
    }
    c.restore();
    // حدود القوس
    c.save(); c.strokeStyle = accent; c.lineWidth = 10; archPath(c, AX, AY, AW, AH); c.stroke();
    c.lineWidth = 2.5; archPath(c, AX - 22, AY - 24, AW + 44, AH + 24); c.stroke();
    c.fillStyle = accent; star(c, W / 2, AY - 34, 26); c.fill();
    [[AX - 22, AY + AH], [AX + AW + 22, AY + AH]].forEach(([x, y]) => { star(c, x, y, 20); c.fill(); });
    c.restore();
    if (fr === "lanterns") { lantern(c, 70, 160, 1.3, 160); lantern(c, W - 70, 260, 1.1, 260); lantern(c, 70, 520, 0.9, 120); lantern(c, W - 70, 600, 0.8, 140); }
    if (fr === "gold") { [[60, 60], [W - 60, 60], [60, H - 60], [W - 60, H - 60]].forEach(([x, y]) => { c.fillStyle = accent; star(c, x, y, 22); c.fill(); }); }
    // العبارة
    const txt = ar() ? PHOTO_TEXTS[PH.text].ar : PHOTO_TEXTS[PH.text].en;
    fit(c, txt, '700 {s}px "Reem Kufi"', 104, 900);
    if (fr !== "national") { const tg = c.createLinearGradient(0, 1060, 0, 1160); tg.addColorStop(0, "#fff4d6"); tg.addColorStop(1, "#d4af5f"); c.fillStyle = tg; } else c.fillStyle = accent;
    c.fillText(txt, W / 2, 1100);
    const by = fr === "national" ? H - 170 : 1215;
    if (PH.name) { fit(c, PH.name, '500 {s}px "Amiri"', 50, 860); c.fillStyle = fr === "national" ? "#0b3b2e" : ink; c.fillText(PH.name, W / 2, by - (fr === "national" ? 0 : 10)); }
    c.font = '700 34px "Reem Kufi"'; c.fillStyle = fr === "national" ? "#ffffff" : accent;
    c.fillText(T("جذل · جذلٌ في الديار، وعيدٌ بالأنوار", "Jathal · Joy in every home"), W / 2, fr === "national" ? H - 36 : H - 64);
  }

  /* ---------- التشغيل ---------- */
  function renderAll() { renderTabs(); textsPhoto(); if (window.PlayShuwa) window.PlayShuwa.texts(); if (window.PlayDress) window.PlayDress.texts(); }
  document.addEventListener("jathal:lang", renderAll);
  window.PLAY = { T, ar, U, $, $$, W, H, star, fit, fontsReady, saveCanvas, shareCanvas, archPath, lantern, pattern };
  buildPhoto(); renderTabs(); showPanel();
  addEventListener("load", renderTabs);
  fontsReady().then(drawPhoto);
})();
