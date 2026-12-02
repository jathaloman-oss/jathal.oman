/* =========================================================
   جذل – «خزانة العيد» 👗: لبّس الشخصية اللبس العماني
   ========================================================= */
(() => {
  "use strict";
  const P = window.PLAY; if (!P) return;
  const { T, $ } = P;

  const SKIN = ["#f3cdaa", "#d9a77f", "#a8744f"];
  const OPT = {
    boy: [
      { key: "robe", ar: "الدشداشة", en: "Dishdasha", type: "color", values: ["#fbfbf6", "#efe6d2", "#d6e6ef", "#d3d6d8", "#dbeadf", "#e9dccb"] },
      { key: "head", ar: "غطاء الرأس", en: "Headwear", type: "pick", values: [
        { id: "kumma", ar: "الكمّة", en: "Kumma" }, { id: "massar1", ar: "مصر عنابي", en: "Maroon massar" },
        { id: "massar2", ar: "مصر زعفراني", en: "Saffron massar" }, { id: "massar3", ar: "مصر أزرق", en: "Blue massar" } ] },
      { key: "acc", ar: "الإضافات", en: "Extras", type: "toggle", values: [
        { id: "khanjar", ar: "الخنجر", en: "Khanjar" }, { id: "bisht", ar: "البشت", en: "Bisht" }, { id: "cane", ar: "العصا", en: "Cane" } ] }
    ],
    girl: [
      { key: "robe", ar: "الثوب", en: "Dress", type: "color", values: ["#b3202f", "#13684f", "#6d2c7a", "#d9721e", "#1f7c8c", "#c23b74"] },
      { key: "sarwal", ar: "السروال", en: "Sirwal", type: "color", values: ["#d4af5f", "#7a1f2b", "#11503f", "#2b3a8a"] },
      { key: "shawl", ar: "اللحاف", en: "Lihaf (shawl)", type: "color", values: ["#e8b4c8", "#1a1a1a", "#f2c14e", "#7fc4c9", "#a32035", "#f5f0e6"] },
      { key: "acc", ar: "الإضافات", en: "Extras", type: "toggle", values: [
        { id: "necklace", ar: "القلادة الذهبية", en: "Gold necklace" }, { id: "henna", ar: "الحنّاء", en: "Henna" }, { id: "bangles", ar: "الأساور", en: "Bangles" } ] }
    ]
  };
  const S = { who: "boy", skin: 1, boy: { robe: "#fbfbf6", head: "kumma", acc: new Set(["khanjar"]) }, girl: { robe: "#b3202f", sarwal: "#d4af5f", shawl: "#e8b4c8", acc: new Set(["necklace", "henna"]) } };

  const shade = (hex, k) => {
    const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    r = Math.round(r * k); g = Math.round(g * k); b = Math.round(b * k);
    return `rgb(${Math.min(255, r)},${Math.min(255, g)},${Math.min(255, b)})`;
  };

  function svgString() {
    const skin = SKIN[S.skin], st = S[S.who], boy = S.who === "boy";
    const has = (a) => st.acc.has(a);
    let o = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600" width="800" height="1200">
    <defs>
      <pattern id="dzP" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M20 6l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="none" stroke="#d4af5f" stroke-width="1" opacity=".35"/></pattern>
      <linearGradient id="dzSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#11503f"/><stop offset="1" stop-color="#062a20"/></linearGradient>
      <linearGradient id="dzSilver" x1="0" x2="1"><stop offset="0" stop-color="#9a9a9a"/><stop offset=".5" stop-color="#f1f1f1"/><stop offset="1" stop-color="#9a9a9a"/></linearGradient>
      <linearGradient id="dzGold" x1="0" x2="1"><stop offset="0" stop-color="#a8843b"/><stop offset=".5" stop-color="#f3dc9c"/><stop offset="1" stop-color="#a8843b"/></linearGradient>
    </defs>
    <rect width="400" height="600" fill="url(#dzSky)"/><rect width="400" height="600" fill="url(#dzP)"/>
    <path d="M70 560V190Q70 70 200 40Q330 70 330 190V560Z" fill="#f3ead6" opacity=".1" stroke="#d4af5f" stroke-width="3"/>
    <path d="M90 560V200Q90 95 200 66Q310 95 310 200V560Z" fill="none" stroke="#d4af5f" stroke-width="1.5" opacity=".7"/>
    <ellipse cx="200" cy="556" rx="120" ry="14" fill="#000" opacity=".25"/>`;

    if (boy) {
      const R = st.robe, d = shade(R, 0.82);
      // الذراعان
      o += `<path d="M154 200L126 372L148 377L174 214Z" fill="${R}" stroke="${d}" stroke-width="2"/><path d="M246 200L274 372L252 377L226 214Z" fill="${R}" stroke="${d}" stroke-width="2"/>`;
      // الدشداشة
      o += `<path d="M150 196Q200 184 250 196L268 545L132 545Z" fill="${R}" stroke="${d}" stroke-width="2.5"/>
            <path d="M200 200V300" stroke="${d}" stroke-width="1.5" opacity=".6"/>`;
      o += `<ellipse cx="178" cy="550" rx="20" ry="8" fill="#6b4a2b"/><ellipse cx="222" cy="550" rx="20" ry="8" fill="#6b4a2b"/>`;
      if (has("bisht")) o += `<path d="M146 198L112 548L178 548L192 214Z" fill="#2a2320"/><path d="M254 198L288 548L222 548L208 214Z" fill="#2a2320"/>
            <path d="M192 214L178 548M208 214L222 548" stroke="url(#dzGold)" stroke-width="6"/>
            <path d="M146 198L120 380L140 384L170 214Z" fill="#2a2320"/><path d="M254 198L280 380L260 384L230 214Z" fill="#2a2320"/>`;
      // الفراخة
      o += `<path d="M200 198V252" stroke="#7a5230" stroke-width="2.5"/><path d="M196 252h8l-2 18h-4z" fill="#7a5230"/>`;
      if (has("khanjar")) o += `<rect x="150" y="292" width="100" height="13" rx="4" fill="url(#dzSilver)" stroke="#7d7d7d"/>
            <path d="M190 305L210 305L213 332Q218 368 248 372Q244 384 222 382Q196 376 191 336Z" fill="url(#dzSilver)" stroke="#6d6d6d" stroke-width="2"/>
            <path d="M200 312v18M196 340l6 2M200 352l8 6" stroke="#9a9a9a" stroke-width="2"/>
            <path d="M191 292L209 292L214 268Q200 254 186 268Z" fill="#3a2a1a" stroke="#d8d8d8" stroke-width="2"/>`;
      o += `<circle cx="136" cy="386" r="14" fill="${skin}"/><circle cx="264" cy="386" r="14" fill="${skin}"/>`;
      if (has("cane")) o += `<path d="M262 372Q262 352 276 352Q290 352 288 368L292 548" fill="none" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/><circle cx="264" cy="386" r="14" fill="${skin}"/>`;
    } else {
      const R = st.robe, d = shade(R, 0.75), SW = st.sarwal, SH = st.shawl;
      // اللحاف من الخلف
      o += `<path d="M138 150Q132 60 200 58Q268 60 262 150L292 300Q200 268 108 300Z" fill="${SH}" stroke="${shade(SH, 0.8)}" stroke-width="2"/>`;
      // السروال
      o += `<path d="M170 515L166 545L190 545L194 515ZM206 515L210 545L234 545L230 515Z" fill="${SW}"/>
            <path d="M165 538h27M208 538h27" stroke="url(#dzGold)" stroke-width="7"/>
            <ellipse cx="178" cy="552" rx="18" ry="7" fill="#7a1f2b"/><ellipse cx="222" cy="552" rx="18" ry="7" fill="#7a1f2b"/>`;
      // الأكمام والثوب
      o += `<path d="M154 205L124 368L148 374L176 220Z" fill="${R}" stroke="${d}" stroke-width="2"/><path d="M246 205L276 368L252 374L224 220Z" fill="${R}" stroke="${d}" stroke-width="2"/>
            <path d="M124 360l24 6M276 360l-24 6" stroke="url(#dzGold)" stroke-width="7"/>
            <path d="M148 200Q200 188 252 200L278 522L122 522Z" fill="${R}" stroke="${d}" stroke-width="2.5"/>
            <path d="M178 204L200 240L222 204" fill="none" stroke="url(#dzGold)" stroke-width="7"/>
            <path d="M200 240V510" stroke="url(#dzGold)" stroke-width="5" stroke-dasharray="8 6"/>
            <path d="M124 505L276 505" stroke="url(#dzGold)" stroke-width="8"/>
            <path d="M150 470l10 -10l10 10l10 -10l10 10l10 -10l10 10l10 -10l10 10l10 -10l10 10" fill="none" stroke="url(#dzGold)" stroke-width="3"/>`;
      // اللحاف من الأمام (على الأكتاف)
      o += `<path d="M150 150Q146 230 120 300Q170 262 196 262Q170 230 168 160Z" fill="${SH}" opacity=".95"/><path d="M250 150Q254 230 280 300Q230 262 204 262Q230 230 232 160Z" fill="${SH}" opacity=".95"/>`;
      if (has("necklace")) o += `<path d="M168 214Q200 262 232 214" fill="none" stroke="url(#dzGold)" stroke-width="4"/>
            <path d="M200 238l10 14l-10 16l-10 -16z" fill="url(#dzGold)" stroke="#a8843b"/><circle cx="200" cy="252" r="3" fill="#b3202f"/>`;
      o += `<circle cx="136" cy="382" r="14" fill="${skin}"/><circle cx="264" cy="382" r="14" fill="${skin}"/>`;
      if (has("henna")) o += `<g fill="none" stroke="#8a3d1c" stroke-width="1.6"><circle cx="136" cy="382" r="5"/><path d="M128 376q8 -4 16 0M130 389q6 4 12 0"/><circle cx="264" cy="382" r="5"/><path d="M256 376q8 -4 16 0M258 389q6 4 12 0"/></g>`;
      if (has("bangles")) o += `<path d="M124 366q12 6 24 0M126 360q12 6 24 0M252 366q12 6 24 0M250 360q12 6 24 0" fill="none" stroke="url(#dzGold)" stroke-width="3.5"/>`;
    }
    // الرقبة والوجه
    o += `<rect x="188" y="168" width="24" height="32" rx="8" fill="${skin}"/>
          <circle cx="200" cy="130" r="52" fill="${skin}"/>
          ${boy ? `<ellipse cx="148" cy="134" rx="8" ry="12" fill="${skin}"/><ellipse cx="252" cy="134" rx="8" ry="12" fill="${skin}"/>` : ""}
          <circle cx="182" cy="134" r="5.5" fill="#2a1e14"/><circle cx="218" cy="134" r="5.5" fill="#2a1e14"/>
          <circle cx="184" cy="132" r="1.8" fill="#fff"/><circle cx="220" cy="132" r="1.8" fill="#fff"/>
          <path d="M172 120q10 -6 20 0M208 120q10 -6 20 0" stroke="#3a2a1a" stroke-width="3" fill="none" stroke-linecap="round"/>
          <ellipse cx="170" cy="150" rx="9" ry="5" fill="#e88a7a" opacity=".45"/><ellipse cx="230" cy="150" rx="9" ry="5" fill="#e88a7a" opacity=".45"/>
          <path d="M186 156q14 12 28 0" stroke="#7a3a2a" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
    if (boy) {
      const h = st.head;
      if (h === "kumma") {
        o += `<path d="M150 112Q152 66 200 64Q248 66 250 112Q200 100 150 112Z" fill="#fbfbf6" stroke="#cfcabd" stroke-width="2"/>`;
        for (let i = 0; i < 7; i++) o += `<circle cx="${164 + i * 12}" cy="${100 - Math.abs(i - 3) * 2}" r="3" fill="none" stroke="#b3202f" stroke-width="1.5"/>`;
        for (let i = 0; i < 5; i++) o += `<path d="M${172 + i * 14} 84l3 6l-6 0z" fill="#13684f"/>`;
      } else {
        const C = { massar1: ["#7a1f2b", "#d9b36b"], massar2: ["#d98a1e", "#7a1f2b"], massar3: ["#2b4a8a", "#e6e1d3"] }[h];
        o += `<path d="M144 118Q146 58 200 54Q254 58 256 118Q200 98 144 118Z" fill="${C[0]}"/>
              <path d="M148 104Q200 86 252 104M150 90Q200 70 250 90M162 74Q200 58 238 74" stroke="${C[1]}" stroke-width="4" fill="none"/>
              <path d="M150 104Q200 86 250 104" stroke="${shade(C[0], 0.7)}" stroke-width="2" fill="none"/>
              <path d="M246 96q22 10 18 40" stroke="${C[0]}" stroke-width="12" fill="none" stroke-linecap="round"/>`;
      }
    } else {
      // الإطار الأمامي للحاف حول الوجه
      o += `<path d="M146 140Q146 72 200 70Q254 72 254 140" fill="none" stroke="${S.girl.shawl}" stroke-width="16"/>
            <path d="M150 132Q152 80 200 78Q248 80 250 132" fill="none" stroke="url(#dzGold)" stroke-width="3"/>`;
    }
    return o + "</svg>";
  }

  function build() {
    const p = $("#panel-dress");
    p.innerHTML = `
      <div class="dz">
        <div class="dz__stage"><div id="dzFig"></div></div>
        <div class="dz__side">
          <h3 class="pf__title" id="dzTitle"></h3>
          <p class="pf__sub" id="dzSub"></p>
          <div class="dz__who" id="dzWho"></div>
          <div class="pf__group"><span class="pf__label" id="dzSkinL"></span><div class="dz__sw" id="dzSkin"></div></div>
          <div id="dzOpts"></div>
          <div class="card-actions">
            <button class="btn btn--gold" id="dzSave"></button>
            <button class="btn btn--line" id="dzRand"></button>
          </div>
        </div>
      </div>`;
    $("#dzSave").addEventListener("click", save);
    $("#dzRand").addEventListener("click", random);
    texts();
  }
  function draw() { $("#dzFig").innerHTML = svgString(); }
  function texts() {
    if (!$("#dzTitle")) return;
    $("#dzTitle").textContent = T("خزانة العيد", "The Eid wardrobe");
    $("#dzSub").textContent = T("لبّس الشخصية لبس العيد العماني، واختر الألوان والإضافات، وحمّل الصورة.", "Dress the character in Omani Eid clothes, pick colours and extras, then download.");
    $("#dzSkinL").textContent = T("لون البشرة", "Skin tone");
    $("#dzSave").textContent = T("حمّل الصورة", "Download");
    $("#dzRand").textContent = T("🎲 لبس عشوائي", "🎲 Surprise me");
    const who = $("#dzWho"); who.innerHTML = "";
    [["boy", "👦", "ولد", "Boy"], ["girl", "👧", "بنت", "Girl"]].forEach(([id, ic, a, e]) => {
      const b = document.createElement("button"); b.className = "play-tab" + (S.who === id ? " is-on" : "");
      b.innerHTML = `<span class="play-tab__ic">${ic}</span><span>${T(a, e)}</span>`;
      b.addEventListener("click", () => { S.who = id; texts(); }); who.append(b);
    });
    const sk = $("#dzSkin"); sk.innerHTML = "";
    SKIN.forEach((c, i) => { const b = document.createElement("button"); b.className = "dz__c" + (S.skin === i ? " is-on" : ""); b.style.background = c; b.setAttribute("aria-label", "skin " + (i + 1)); b.addEventListener("click", () => { S.skin = i; texts(); }); sk.append(b); });
    const box = $("#dzOpts"); box.innerHTML = "";
    OPT[S.who].forEach((g) => {
      const wrap = document.createElement("div"); wrap.className = "pf__group";
      wrap.innerHTML = `<span class="pf__label">${T(g.ar, g.en)}</span>`;
      const row = document.createElement("div"); row.className = g.type === "color" ? "dz__sw" : "pf__chips";
      const st = S[S.who];
      g.values.forEach((v) => {
        const b = document.createElement("button");
        if (g.type === "color") { b.className = "dz__c" + (st[g.key] === v ? " is-on" : ""); b.style.background = v; b.setAttribute("aria-label", v); b.addEventListener("click", () => { st[g.key] = v; texts(); }); }
        else if (g.type === "pick") { b.className = "chip-l" + (st[g.key] === v.id ? " is-on" : ""); b.textContent = T(v.ar, v.en); b.addEventListener("click", () => { st[g.key] = v.id; texts(); }); }
        else { b.className = "chip-l" + (st.acc.has(v.id) ? " is-on" : ""); b.textContent = (st.acc.has(v.id) ? "✓ " : "+ ") + T(v.ar, v.en); b.addEventListener("click", () => { st.acc.has(v.id) ? st.acc.delete(v.id) : st.acc.add(v.id); texts(); }); }
        row.append(b);
      });
      wrap.append(row); box.append(wrap);
    });
    draw();
  }
  function random() {
    const pick = (a) => a[Math.floor(Math.random() * a.length)];
    S.skin = Math.floor(Math.random() * 3);
    const st = S[S.who];
    OPT[S.who].forEach((g) => {
      if (g.type === "color") st[g.key] = pick(g.values);
      else if (g.type === "pick") st[g.key] = pick(g.values).id;
      else { st.acc = new Set(g.values.filter(() => Math.random() > 0.45).map((v) => v.id)); }
    });
    texts();
  }
  async function save() {
    const svg = svgString();
    const img = new Image();
    img.onload = async () => {
      const W = 1080, H = 1350, cv = document.createElement("canvas"); cv.width = W; cv.height = H;
      const c = cv.getContext("2d");
      const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#11503f"); g.addColorStop(1, "#041f17"); c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.drawImage(img, (W - 760) / 2, 40, 760, 1140);
      await P.fontsReady();
      c.textAlign = "center"; c.direction = P.ar() ? "rtl" : "ltr";
      c.font = '700 64px "Reem Kufi"'; c.fillStyle = "#ecd49a"; c.fillText(T("لبس العيد العماني", "My Omani Eid outfit"), W / 2, 1250);
      c.font = '400 30px "Amiri"'; c.fillStyle = "rgba(248,242,228,.8)"; c.fillText(T("جذل · جذلٌ في الديار، وعيدٌ بالأنوار", "Jathal · Joy in every home"), W / 2, 1305);
      P.saveCanvas(cv, "jathal-eid-outfit.png");
    };
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  build();
  window.PlayDress = { texts };
})();
