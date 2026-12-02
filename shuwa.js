/* =========================================================
   جذل – لعبة «اطبخ الشوا» 🍖
   ========================================================= */
(() => {
  "use strict";
  const P = window.PLAY; if (!P) return;
  const { T, $ } = P;
  const NS = "http://www.w3.org/2000/svg";

  const SPICES = [
    { id: "cumin", ar: "كمون", en: "Cumin", c: "#9c6a2c" },
    { id: "coriander", ar: "كزبرة", en: "Coriander", c: "#7d7a3c" },
    { id: "chili", ar: "فلفل أحمر", en: "Red chili", c: "#c0392b" },
    { id: "turmeric", ar: "كركم", en: "Turmeric", c: "#e0a019" },
    { id: "garlic", ar: "ثوم", en: "Garlic", c: "#f1e7cc" },
    { id: "vinegar", ar: "خل", en: "Vinegar", c: "#e9d88a" },
    { id: "salt", ar: "ملح", en: "Salt", c: "#ffffff" }
  ];
  const STEPS = [
    { ar: "تبّل اللحم", en: "Marinate the meat",
      how: { ar: "اضغط على البهارات لتتبيل اللحم. اختر ٤ على الأقل.", en: "Tap the spices to marinate the meat – choose at least 4." },
      fact: { ar: "تتبيلة الشوا العمانية فيها الكمون والكزبرة والفلفل الأحمر والكركم والثوم مع الخل، ويُترك اللحم فيها ليتشرب النكهة.", en: "Omani Shuwa marinade blends cumin, coriander, red chili, turmeric and garlic with vinegar, and the meat rests to soak it all in." } },
    { ar: "لفّه بالسعف", en: "Wrap it up",
      how: { ar: "اضغط على اللحم ٣ مرات لتلفّه بأوراق الموز وتربطه في كيس الخيش.", en: "Tap the meat 3 times to wrap it in leaves and tie it in a sack." },
      fact: { ar: "يُلفّ اللحم بسعف النخيل أو أوراق الموز، ثم يوضع في كيس من الخيش ليحافظ على عصارته.", en: "The meat is wrapped in palm fronds or banana leaves, then placed in a burlap sack to keep it juicy." } },
    { ar: "ادفنه في التنّور", en: "Bury it in the tannour",
      how: { ar: "اضغط على الزر لتدفن الشوا في حفرة الجمر، وانتظر الساعات تمر.", en: "Press the button to bury the Shuwa in the ember pit, and watch the hours pass." },
      fact: { ar: "التنّور حفرة في الأرض فيها جمر حار، يُغطّى الشوا فيها بالتراب ويبقى ساعات طويلة قد تصل إلى يوم أو أكثر.", en: "The tannour is an underground pit of hot embers – the Shuwa is covered with earth and left for many hours, sometimes a day or more." } },
    { ar: "أخرج الشوا", en: "Dig it out",
      how: { ar: "اضغط على التراب ٣ مرات لتحفر وتُخرج الشوا!", en: "Tap the sand 3 times to dig the Shuwa out!" },
      fact: { ar: "إخراج الشوا من التنّور لحظة ينتظرها الجميع، ويتقاسمه الأهل والجيران في أيام العيد.", en: "Lifting the Shuwa out is the moment everyone waits for – it's shared with family and neighbours during Eid." } }
  ];

  let step = 0, used = new Set(), wraps = 0, digs = 0, busy = false, done = false;
  const MEAT = "M-150,-15 C-155,-85 -45,-110 35,-82 C100,-60 150,-62 168,-22 C186,18 150,62 80,72 C10,82 -62,92 -112,62 C-146,42 -148,18 -150,-15Z";

  function el(tag, attrs = {}, parent) {
    const e = document.createElementNS(NS, tag);
    Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v));
    if (parent) parent.append(e); return e;
  }
  function tween(dur, fn, done) {
    const t0 = performance.now();
    const f = (t) => { const k = Math.min(1, (t - t0) / dur); fn(1 - Math.pow(1 - k, 3)); if (k < 1) requestAnimationFrame(f); else done && done(); };
    requestAnimationFrame(f);
  }
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  function build() {
    const p = $("#panel-shuwa");
    p.innerHTML = `
      <div class="sg">
        <div class="sg__stage">
          <svg id="sgSvg" viewBox="0 0 800 600" role="img"></svg>
          <div class="sg__tools" id="sgTools"></div>
        </div>
        <div class="sg__side">
          <div class="sg__steps" id="sgDots"></div>
          <span class="sg__num" id="sgNum"></span>
          <h3 class="sg__title" id="sgTitle"></h3>
          <p class="sg__how" id="sgHow"></p>
          <div class="sg__fact"><b id="sgFactL"></b><p id="sgFact"></p></div>
          <div class="card-actions">
            <button class="btn btn--gold" id="sgNext" disabled></button>
            <button class="btn btn--line" id="sgReset"></button>
          </div>
        </div>
      </div>`;
    $("#sgNext").addEventListener("click", () => { if (!busy) { step++; render(); } });
    $("#sgReset").addEventListener("click", reset);
    reset();
  }
  function reset() { step = 0; used = new Set(); wraps = 0; digs = 0; busy = false; done = false; render(); }

  function texts() {
    if (!$("#sgTitle")) return;
    const s = STEPS[Math.min(step, 3)];
    $("#sgNum").textContent = done ? T("🎉 مبروك!", "🎉 Well done!") : T(`الخطوة ${step + 1} من ٤`, `Step ${step + 1} of 4`);
    $("#sgTitle").textContent = done ? T("شوا ملكي 👑", "Royal Shuwa 👑") : T(s.ar, s.en);
    $("#sgHow").textContent = done ? T("طبخت الشوا العماني مثل الأجداد! بالعافية 😋", "You cooked Omani Shuwa just like the elders! Enjoy 😋") : T(s.how.ar, s.how.en);
    $("#sgFactL").textContent = T("هل تعلم؟", "Did you know?");
    $("#sgFact").textContent = T(s.fact.ar, s.fact.en);
    $("#sgNext").textContent = T("التالي ←", "Next →");
    $("#sgNext").hidden = done || step === 2;
    $("#sgReset").textContent = done ? T("العب مرة ثانية 🔁", "Play again 🔁") : T("ابدأ من جديد", "Start over");
    $("#sgDots").innerHTML = STEPS.map((_, i) => `<i class="${i < step || done ? "ok" : i === step ? "cur" : ""}"></i>`).join("");
    const tools = $("#sgTools");
    if (step === 0) {
      tools.innerHTML = "";
      SPICES.forEach((sp) => {
        const b = document.createElement("button"); b.className = "spice" + (used.has(sp.id) ? " is-used" : "");
        b.innerHTML = `<i style="background:${sp.c}"></i><span>${T(sp.ar, sp.en)}</span>`;
        b.addEventListener("click", () => addSpice(sp, b)); tools.append(b);
      });
    } else if (step === 2 && !done) {
      tools.innerHTML = `<button class="btn btn--gold" id="sgBury">${T("⬇️ ادفنه في التنّور", "⬇️ Bury it")}</button>`;
      $("#sgBury").addEventListener("click", bury);
    } else tools.innerHTML = "";
  }

  /* ---------- المشاهد ---------- */
  function defs(svg) {
    const d = el("defs", {}, svg);
    d.innerHTML = `
      <radialGradient id="sgEmber" cx="50%" cy="60%" r="60%"><stop offset="0" stop-color="#ffd36b"/><stop offset=".5" stop-color="#ff7b1c"/><stop offset="1" stop-color="#8a1d06" stop-opacity="0"/></radialGradient>
      <linearGradient id="sgSand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3c48d"/><stop offset="1" stop-color="#b98d55"/></linearGradient>
      <linearGradient id="sgSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6d9a0"/><stop offset="1" stop-color="#f3ead6"/></linearGradient>
      <linearGradient id="sgBoard" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c08a52"/><stop offset="1" stop-color="#8f5f31"/></linearGradient>
      <pattern id="sgBurlap" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#a87c4f"/><path d="M0 5H10M5 0V10" stroke="#8a6238" stroke-width="1.4"/></pattern>`;
  }
  function meatGroup(parent, x, y, s = 1) {
    const g = el("g", { transform: `translate(${x},${y}) scale(${s})`, class: "sg-meat" }, parent);
    el("ellipse", { cx: 185, cy: -8, rx: 20, ry: 26, fill: "#f3ead6", stroke: "#d8c8a6", "stroke-width": 3 }, g);
    el("rect", { x: 150, y: -20, width: 40, height: 24, rx: 10, fill: "#f3ead6" }, g);
    el("path", { d: MEAT, fill: "#d9706b", stroke: "#a84d48", "stroke-width": 4 }, g);
    el("path", { d: "M-100,-40 C-40,-60 40,-50 110,-30 M-120,10 C-40,-5 60,5 140,10 M-90,50 C-20,40 50,45 100,50", fill: "none", stroke: "#f2b9b0", "stroke-width": 6, "stroke-linecap": "round", opacity: ".7" }, g);
    const tint = el("path", { d: MEAT, fill: "#8a3d1c", opacity: 0, id: "sgTint" }, g);
    el("g", { id: "sgDust" }, g);
    return { g, tint };
  }
  function sceneKitchen(svg) {
    el("rect", { width: 800, height: 600, fill: "url(#sgSky)" }, svg);
    for (let i = 0; i < 8; i++) el("path", { d: `M${i * 110 - 20},0 l55,40 l55,-40`, fill: "none", stroke: "#e7cf9c", "stroke-width": 2 }, svg);
    el("ellipse", { cx: 400, cy: 330, rx: 290, ry: 150, fill: "url(#sgBoard)", stroke: "#7a4e27", "stroke-width": 4 }, svg);
    el("path", { d: "M160,300 C300,280 520,290 640,310 M150,350 C300,340 520,345 650,360", stroke: "#a3713f", "stroke-width": 3, fill: "none", opacity: ".6" }, svg);
  }
  function sceneGround(svg) {
    const sky = el("rect", { width: 800, height: 600, fill: "#f6d9a0", id: "sgSkyR" }, svg);
    el("circle", { cx: 640, cy: 110, r: 44, fill: "#ffd36b", id: "sgSun" }, svg);
    el("path", { d: "M0,330 Q200,310 400,330 T800,330 V600 H0Z", fill: "url(#sgSand)" }, svg);
    // نخلة
    const palm = el("g", { transform: "translate(110,330)" }, svg);
    el("path", { d: "M0,0 C-6,-80 4,-150 0,-210", stroke: "#7a5230", "stroke-width": 14, fill: "none", "stroke-linecap": "round" }, palm);
    [[-70, -40], [70, -40], [-55, 0], [55, 0], [0, -60]].forEach(([dx, dy]) => el("path", { d: `M0,-210 Q${dx / 2},${-250 + dy} ${dx},${-200 + dy / 2}`, stroke: "#3e7d3a", "stroke-width": 12, fill: "none", "stroke-linecap": "round" }, palm));
    // الحفرة والجمر
    el("path", { d: "M300,335 Q300,520 400,525 Q500,520 500,335Z", fill: "#3b2414" }, svg);
    const emb = el("g", { class: "sg-embers" }, svg);
    [[340, 500], [370, 510], [400, 505], [430, 512], [460, 498], [355, 480], [445, 482]].forEach(([x, y], i) => {
      el("circle", { cx: x, cy: y, r: 30, fill: "url(#sgEmber)", style: `animation-delay:${i * 0.25}s` }, emb);
      el("circle", { cx: x, cy: y, r: 9, fill: i % 2 ? "#ff8a2a" : "#ffc04a" }, emb);
    });
  }
  function sack(parent, x, y) {
    const g = el("g", { transform: `translate(${x},${y})`, id: "sgSack" }, parent);
    el("path", { d: "M-110,-10 C-120,-70 -40,-90 0,-95 C40,-90 120,-70 110,-10 C118,50 60,70 0,72 C-60,70 -118,50 -110,-10Z", fill: "url(#sgBurlap)", stroke: "#6b4a2b", "stroke-width": 4 }, g);
    el("path", { d: "M-10,-95 C-30,-120 -50,-112 -40,-100 M10,-95 C30,-120 50,-112 40,-100", stroke: "#6b4a2b", "stroke-width": 6, fill: "none", "stroke-linecap": "round" }, g);
    el("path", { d: "M-60,-60 C-20,-40 20,-40 60,-60", stroke: "#6b4a2b", "stroke-width": 5, fill: "none" }, g);
    el("path", { d: "M-95,-30 q-10,10 0,20 M100,0 q12,10 0,22", stroke: "#4f8a39", "stroke-width": 6, fill: "none", "stroke-linecap": "round" }, g);
    return g;
  }

  function render() {
    const svg = $("#sgSvg"); svg.innerHTML = ""; defs(svg);
    $("#sgNext").disabled = true; done = false;
    if (step === 0) {
      sceneKitchen(svg); const { tint } = meatGroup(svg, 380, 320);
      tint.setAttribute("opacity", Math.min(0.6, used.size * 0.11));
      $("#sgNext").disabled = used.size < 4;
    } else if (step === 1) {
      sceneKitchen(svg); const m = meatGroup(svg, 380, 320); $("#sgTint").setAttribute("opacity", 0.55);
      m.g.style.cursor = "pointer"; el("g", { id: "sgLeaves" }, svg);
      const hint = el("text", { x: 400, y: 540, "text-anchor": "middle", class: "sg-hint" }, svg); hint.textContent = T("👆 اضغط على اللحم", "👆 Tap the meat");
      svg.onclick = (e) => { if (busy || wraps >= 3) return; wrap(svg); };
    } else if (step === 2) {
      sceneGround(svg); const s = sack(svg, 400, 190); s.classList.add("sg-bob");
      svg.onclick = null;
    } else if (step === 3) {
      sceneGround(svg); el("path", { d: "M300,335 Q300,520 400,525 Q500,520 500,335Z", fill: "#a77d48", id: "sgCover" }, svg);
      el("path", { d: "M290,336 Q400,300 510,336Z", fill: "#c9a46a", id: "sgMound" }, svg);
      const hint = el("text", { x: 400, y: 280, "text-anchor": "middle", class: "sg-hint" }, svg); hint.textContent = T("👆 اضغط على التراب واحفر", "👆 Tap the sand to dig");
      svg.onclick = () => { if (!busy && !done) dig(svg); };
    }
    if (step !== 1 && step !== 3) svg.onclick = null;
    texts();
  }

  function addSpice(sp, btn) {
    if (used.has(sp.id) || busy) return;
    used.add(sp.id); btn.classList.add("is-used");
    const dust = $("#sgDust");
    for (let i = 0; i < 26; i++) {
      const a = Math.random() * 6.28, r = Math.sqrt(Math.random());
      const x = Math.cos(a) * 135 * r, y = Math.sin(a) * 65 * r - 5;
      const c = el("circle", { cx: x, cy: y - 200, r: sp.id === "vinegar" ? 5 : Math.random() * 3 + 2, fill: sp.c, opacity: 0.95 }, dust);
      const d = Math.random() * 300;
      setTimeout(() => tween(500, (k) => c.setAttribute("cy", y - 200 + 200 * k)), d);
    }
    tween(600, (k) => $("#sgTint").setAttribute("opacity", Math.min(0.6, (used.size - 1 + k) * 0.11)));
    $("#sgNext").disabled = used.size < 4;
    if (used.size === 4) P.U.toast(T("ممتاز! تقدر تكمل للخطوة التالية 👌", "Great! You can move to the next step 👌"));
  }

  function wrap(svg) {
    busy = true; wraps++;
    const leaves = $("#sgLeaves");
    const sets = [
      [[-90, -30, -20], [20, -45, 10], [110, -20, 25]],
      [[-60, 30, 15], [50, 35, -15], [-130, 10, 70]],
      []
    ];
    if (wraps < 3) {
      sets[wraps - 1].forEach(([x, y, r], i) => {
        const g = el("g", { transform: `translate(${380 + x},${320 + y}) rotate(${r}) scale(0)` }, leaves);
        el("ellipse", { rx: 95, ry: 34, fill: i % 2 ? "#5d9440" : "#79b04f", stroke: "#3e6b2a", "stroke-width": 3 }, g);
        el("path", { d: "M-90,0 H90", stroke: "#3e6b2a", "stroke-width": 2 }, g);
        tween(450, (k) => g.setAttribute("transform", `translate(${380 + x},${320 + y}) rotate(${r}) scale(${k})`));
      });
      setTimeout(() => { busy = false; }, 500);
    } else {
      $(".sg-hint", svg) && $(".sg-hint", svg).remove();
      const s = sack(svg, 380, 320); s.setAttribute("opacity", 0);
      tween(600, (k) => { s.setAttribute("opacity", k); $(".sg-meat", svg).setAttribute("opacity", 1 - k); leaves.setAttribute("opacity", 1 - k); },
        () => { busy = false; $("#sgNext").disabled = false; P.U.toast(T("تم التغليف! 🌿", "All wrapped! 🌿")); });
    }
  }

  async function bury() {
    if (busy) return; busy = true; $("#sgBury").disabled = true;
    const svg = $("#sgSvg"), s = $("#sgSack");
    s.classList.remove("sg-bob");
    await new Promise((r) => tween(900, (k) => s.setAttribute("transform", `translate(400,${190 + 250 * k}) scale(${1 - 0.35 * k})`), r));
    const cover = el("path", { d: "M300,335 Q300,520 400,525 Q500,520 500,335Z", fill: "#a77d48", opacity: 0 }, svg);
    const mound = el("path", { d: "M290,336 Q400,336 510,336Z", fill: "#c9a46a" }, svg);
    await new Promise((r) => tween(800, (k) => { cover.setAttribute("opacity", k); mound.setAttribute("d", `M290,336 Q400,${336 - 36 * k} 510,336Z`); }, r));
    // الساعات تمر
    const clock = el("text", { x: 400, y: 120, "text-anchor": "middle", class: "sg-clock" }, svg);
    const sky = $("#sgSkyR"), sun = $("#sgSun");
    const lerp = (a, b, k) => Math.round(a + (b - a) * k);
    await new Promise((r) => tween(4200, (k) => {
      const h = Math.round(k * 24); clock.textContent = T(`⏳ ${h} ساعة`, `⏳ ${h} hours`);
      const night = Math.sin(k * Math.PI); // نهار ← ليل ← نهار
      sky.setAttribute("fill", `rgb(${lerp(246, 18, night)},${lerp(217, 40, night)},${lerp(160, 60, night)})`);
      sun.setAttribute("cx", 700 - 600 * k); sun.setAttribute("cy", 120 + Math.sin(k * Math.PI) * 60);
      sun.setAttribute("fill", night > 0.5 ? "#f3ead6" : "#ffd36b");
    }, r));
    clock.textContent = T("✅ نضج الشوا!", "✅ The Shuwa is ready!");
    busy = false; await wait(700); step = 3; render();
  }

  async function dig(svg) {
    busy = true; digs++;
    const mound = $("#sgMound"), cover = $("#sgCover");
    for (let i = 0; i < 14; i++) {
      const c = el("circle", { cx: 400 + (Math.random() - 0.5) * 120, cy: 330, r: Math.random() * 5 + 3, fill: "#c9a46a" }, svg);
      const vx = (Math.random() - 0.5) * 300, vy = -Math.random() * 180 - 60;
      tween(700, (k) => { c.setAttribute("cx", +c.getAttribute("cx") + vx * 0.02); c.setAttribute("cy", 330 + vy * k + 260 * k * k); c.setAttribute("opacity", 1 - k); }, () => c.remove());
    }
    if (digs < 3) {
      tween(400, (k) => { mound.setAttribute("opacity", 1 - (digs - 1 + k) / 3); cover.setAttribute("opacity", 1 - (digs - 1 + k) * 0.3); }, () => { busy = false; });
      return;
    }
    $(".sg-hint", svg) && $(".sg-hint", svg).remove();
    mound.remove(); cover.remove();
    const s = sack(svg, 400, 450); s.setAttribute("transform", "translate(400,450) scale(.65)");
    await new Promise((r) => tween(900, (k) => s.setAttribute("transform", `translate(400,${450 - 230 * k}) scale(${0.65 + 0.35 * k})`), r));
    await wait(200);
    // فتح الكيس
    const reveal = el("g", { opacity: 0 }, svg);
    el("ellipse", { cx: 400, cy: 245, rx: 230, ry: 95, fill: "#6d9a45" }, reveal);
    el("ellipse", { cx: 400, cy: 245, rx: 200, ry: 75, fill: "#83b157" }, reveal);
    const cooked = el("g", { transform: "translate(390,235) scale(.95)" }, reveal);
    el("path", { d: MEAT, fill: "#7a3a1a", stroke: "#4f230e", "stroke-width": 4 }, cooked);
    el("path", { d: "M-100,-40 C-40,-60 40,-50 110,-30 M-120,10 C-40,-5 60,5 140,10", fill: "none", stroke: "#a85a2a", "stroke-width": 7, "stroke-linecap": "round" }, cooked);
    for (let i = 0; i < 30; i++) el("circle", { cx: (Math.random() - 0.5) * 240, cy: (Math.random() - 0.5) * 100, r: 2.5, fill: i % 2 ? "#c0392b" : "#e0a019", opacity: .8 }, cooked);
    await new Promise((r) => tween(700, (k) => { reveal.setAttribute("opacity", k); s.setAttribute("opacity", 1 - k); }, r));
    // بخار ونجوم
    const steam = el("g", { class: "sg-steam" }, svg);
    [330, 400, 470].forEach((x, i) => el("path", { d: `M${x},180 c-20,-30 20,-50 0,-80 c-20,-30 20,-50 0,-80`, fill: "none", stroke: "#fff", "stroke-width": 8, "stroke-linecap": "round", opacity: .7, style: `animation-delay:${i * 0.5}s` }, steam));
    for (let i = 0; i < 12; i++) {
      const g = el("path", { d: "M0,-14 L4,-4 L14,0 L4,4 L0,14 L-4,4 L-14,0 L-4,-4Z", fill: "#ffd36b", transform: `translate(400,240) scale(0)` }, svg);
      const a = (i / 12) * 6.28, R = 230 + Math.random() * 60;
      tween(900, (k) => g.setAttribute("transform", `translate(${400 + Math.cos(a) * R * k},${240 + Math.sin(a) * R * 0.6 * k}) scale(${1.2 * (1 - k * 0.5)}) rotate(${k * 180})`));
    }
    const crown = el("text", { x: 400, y: 120, "text-anchor": "middle", class: "sg-clock" }, svg);
    crown.textContent = T("👑 شوا ملكي!", "👑 Royal Shuwa!");
    done = true; busy = false; texts();
  }

  build();
  window.PlayShuwa = { texts: () => { if (step === 0) texts(); else texts(); } };
})();
