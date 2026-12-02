/* =========================================================
   جذل – التفاعل
   ========================================================= */
(() => {
  "use strict";
  const D = JATHAL;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ---------- النصوص الثابتة (عربي / إنجليزي) ---------- */
  const UI = {
    ar: {
      brand: "جذل",
      "nav.home": "الرئيسية", "nav.occasions": "المناسبات", "nav.map": "خريطة الأفراح", "nav.gallery": "المعرض",
      "nav.card": "بطاقة العيد", "nav.team": "الفريق", "nav.sources": "المصادر",
      "hero.eyebrow": "سلطنة عُمان · أعيادٌ ومواسم", "hero.tagline": "جذلٌ في الديار، وعيدٌ بالأنوار",
      "hero.lead": "رحلة عبر محافظات عُمان الإحدى عشرة، نتعرّف فيها كيف تحتفل كل منطقة بأعيادها، بفنونها وأكلاتها، ونشارك الفرحة ببطاقة من تصميمك.",
      "hero.cta1": "ابدأ الرحلة", "hero.cta2": "صمّم بطاقتك", "hero.next": "المناسبة القادمة",
      "cd.d": "يوم", "cd.h": "ساعة", "cd.m": "دقيقة", "cd.s": "ثانية",
      "about.kicker": "ما معنى جذل؟", "about.title": "الجَذَل هو الفرح",
      "about.p": "كلمة عربية فصيحة تعني الفرح والسرور. ومن هنا انطلقت فكرتنا: أن نجمع أفراح عُمان في مكان واحد، من تكبيرات صباح العيد إلى دخان التنور، ومن طبول الرزحة إلى ضحكات الأطفال في القرنقشوه.",
      "stat.gov": "محافظة", "stat.occ": "مناسبات", "stat.unesco": "فنون في قائمة اليونسكو",
      "occ.kicker": "التقويم الذكي", "occ.title": "مناسبات عُمان على مدار العام",
      "occ.sub": "اضغط على أي مناسبة لتعرف قصتها وعاداتها، والعدّ التنازلي يخبرك كم بقي عليها.",
      "occ.note": "* مواعيد المناسبات الهجرية تقريبية، وتُحدَّد رسمياً برؤية الهلال.",
      "occ.nextBadge": "الأقرب", "occ.today": "اليوم! 🎉", "occ.left": "باقي",
      "map.kicker": "خريطة الأفراح", "map.title": "كل محافظة تحتفل على طريقتها",
      "map.sub": "اضغط على أي محافظة في الخريطة لتكتشف فنّها الشعبي وأكلتها في العيد.",
      "gal.kicker": "المعرض", "gal.title": "ألوان العيد وأصواته", "gal.all": "الكل", "gal.eid": "العيد",
      "gal.art": "الفنون", "gal.food": "الأكلات", "gal.place": "الأماكن", "gal.video": "فيديو",
      "card.kicker": "بطاقة العيد", "card.title": "صمّم بطاقة تهنئتك",
      "card.sub": "اختر المناسبة، اكتب الأسماء، وحمّل بطاقتك وأرسلها لمن تحب.",
      "card.fitr": "عيد الفطر", "card.adha": "عيد الأضحى", "card.national": "اليوم الوطني",
      "card.to": "إلى", "card.from": "من", "card.toPh": "مثلاً: جدتي الغالية", "card.fromPh": "اكتب اسمك",
      "card.download": "حمّل البطاقة", "card.share": "شارك", "card.saved": "تم حفظ البطاقة ✨",
      "nav.wall": "رسائل لعُمان", "nav.play": "العب واحتفل",
      "app.install": "ثبّت التطبيق", "app.title": "ثبّت تطبيق جذل",
      "app.ios": "١) اضغط زر المشاركة ⬆️ في أسفل Safari\n٢) اختر «إضافة إلى الشاشة الرئيسية» ➕\n٣) اضغط «إضافة»، وتظهر أيقونة جذل في شاشتك 🏮",
      "app.other": "١) افتح قائمة المتصفح ⋮ في الأعلى\n٢) اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»\n٣) تظهر أيقونة جذل في شاشتك 🏮",
      "app.done": "تم تثبيت جذل! 🎉",
      "ph.play": "ألعاب وتجارب تفاعلية تعيش فيها فرحة العيد العماني.", "ph.card": "صمّم بطاقة تهنئة باسمك وأرسلها لمن تحب.",
      "ex.kicker": "استكشف جذل", "ex.title": "رحلتك في أفراح عُمان تبدأ هنا",
      "ex.occ": "سبع مناسبات عمانية بعاداتها وعدّ تنازلي لكل واحدة", "ex.map": "إحدى عشرة محافظة، لكل وحدة فنّها وأكلتها في العيد",
      "ex.gal": "صور وفيديوهات وأصوات العيد", "ex.play": "إطار صورتك، ولعبة الشوا، وخزانة العيد",
      "ex.card": "صمّم بطاقة تهنئة باسمك", "ex.wall": "أضئ فانوساً برسالة حب لعُمان",
      "wall.kicker": "رسائل لعُمان", "wall.title": "أضئ فانوساً في سماء عُمان",
      "wall.sub": "اكتب رسالة حب أو تهنئة لعُمان، وبتظهر لكل زوار الموقع كفانوس مضيء.",
      "wall.name": "اسمك", "wall.namePh": "اختياري", "wall.gov": "من وين؟", "wall.msg": "رسالتك",
      "wall.msgPh": "مثلاً: عُمان… كل عام وأنتِ بخير وأمان 🇴🇲", "wall.send": "أضئ فانوسك ✨",
      "wall.count": "فانوس مضيء لعُمان", "wall.anon": "زائر", "wall.any": "اختر (اختياري)", "wall.abroad": "من خارج عُمان",
      "wall.team": "فريق جذل", "wall.ok": "أضأت فانوسك! شكراً لك 🏮", "wall.okLocal": "تم! رسالتك محفوظة على جهازك، وبتظهر للجميع بعد نشر الموقع 🏮",
      "wall.short": "اكتب رسالة أطول شوي 🙂", "wall.bad": "الرجاء كتابة رسالة لائقة 🙏", "wall.wait": "انتظر شوي قبل ما ترسل رسالة ثانية ⏳",
      "team.kicker": "فريق العمل", "team.title": "صنعناه بحب لعُمان", "team.sup": "إشراف", "team.eid": "العيد بالنسبة لي…",
      "src.kicker": "المصادر", "src.title": "مراجعنا", "src.info": "المعلومات", "src.media": "الصور والوسائط",
      "src.ai": "* إجابات المساعد «جُذيّل» يولّدها الذكاء الاصطناعي بالاعتماد على محتوى الموقع، وقد تحتوي على أخطاء.",
      footer: "فريق جذل – صُنع في سلطنة عُمان 🇴🇲",
      "m.art": "الفن الشعبي", "m.food": "أكلة العيد", "m.place": "أشهر معالمها", "m.ask": "اسأل جُذيّل عن",
      "m.gov": "محافظة", "m.days": "يوم",
      "m.customs": "العادات", "m.table": "على المائدة", "m.fact": "هل تعلم؟", "m.center": "مركز المحافظة", "m.wcount": "عدد الولايات", "m.wilayats": "ولاياتها",
      "chat.name": "جُذيّل", "chat.role": "رفيقك في رحلة أفراح عُمان", "chat.ph": "اسأل جُذيّل…",
      "chat.note": "الإجابات يولّدها الذكاء الاصطناعي وقد تحتوي على أخطاء.",
      "chat.hello": "هلا والله! 🏮 أنا جُذيّل، رفيقك في رحلة أفراح عُمان.\nاسألني عن أعيادنا، أو عن فنون وأكلات أي محافظة، وأنا أحكي لك.",
      "chat.open": "افتح القسم ←",
      "chat.unknown": "سؤالك حلو، بس ما عندي معلومة أكيدة عنه 🙏\nأنا متخصص في أعياد عُمان ومناسباتها، وفنون وأكلات محافظاتها. جرّب تسألني مثلاً عن الشوا، أو القرنقشوه، أو محافظة ظفار.",
      "chat.thanks": "العفو، حياك الله 🌙 إذا عندك سؤال ثاني عن أفراح عُمان أنا موجود.",
      "chat.greet": "وعليكم السلام، هلا وغلا 🏮 وش تحب تعرف عن أعياد عُمان؟"
    },
    en: {
      brand: "Jathal",
      "nav.home": "Home", "nav.occasions": "Occasions", "nav.map": "Joy Map", "nav.gallery": "Gallery",
      "nav.card": "Eid Card", "nav.team": "Team", "nav.sources": "Sources",
      "hero.eyebrow": "Sultanate of Oman · Feasts & Seasons", "hero.tagline": "Joy in every home, a feast of lights",
      "hero.lead": "A journey across Oman's eleven governorates to discover how each region celebrates – its arts, its dishes – and to share the joy with a card you design yourself.",
      "hero.cta1": "Start the journey", "hero.cta2": "Design your card", "hero.next": "Next occasion",
      "cd.d": "days", "cd.h": "hours", "cd.m": "min", "cd.s": "sec",
      "about.kicker": "What does Jathal mean?", "about.title": "Jathal means joy",
      "about.p": "An eloquent Arabic word for joy and delight. That's where our idea began: gathering the celebrations of Oman in one place – from the takbeer of Eid morning to the smoke of the tannour, from the drums of Al-Razha to children's laughter at Qaranqasho.",
      "stat.gov": "governorates", "stat.occ": "occasions", "stat.unesco": "UNESCO-listed arts",
      "occ.kicker": "Smart calendar", "occ.title": "Oman's occasions all year round",
      "occ.sub": "Tap any occasion to discover its story and customs – the countdown tells you how long is left.",
      "occ.note": "* Hijri dates are approximate and are officially set by the sighting of the crescent moon.",
      "occ.nextBadge": "Next up", "occ.today": "Today! 🎉", "occ.left": "",
      "map.kicker": "The Joy Map", "map.title": "Every governorate celebrates its own way",
      "map.sub": "Tap any governorate on the map to discover its folk art and its Eid dish.",
      "gal.kicker": "Gallery", "gal.title": "The colours and sounds of Eid", "gal.all": "All", "gal.eid": "Eid",
      "gal.art": "Arts", "gal.food": "Food", "gal.place": "Places", "gal.video": "Video",
      "card.kicker": "Eid card", "card.title": "Design your greeting card",
      "card.sub": "Pick the occasion, write the names, then download your card and send it to someone you love.",
      "card.fitr": "Eid al-Fitr", "card.adha": "Eid al-Adha", "card.national": "National Day",
      "card.to": "To", "card.from": "From", "card.toPh": "e.g. My dear grandma", "card.fromPh": "Your name",
      "card.download": "Download card", "card.share": "Share", "card.saved": "Card saved ✨",
      "nav.wall": "Messages", "nav.play": "Play",
      "app.install": "Install app", "app.title": "Install the Jathal app",
      "app.ios": "1) Tap the Share button ⬆️ at the bottom of Safari\n2) Choose “Add to Home Screen” ➕\n3) Tap “Add” – the Jathal icon appears on your screen 🏮",
      "app.other": "1) Open the browser menu ⋮ at the top\n2) Choose “Install app” or “Add to Home screen”\n3) The Jathal icon appears on your screen 🏮",
      "app.done": "Jathal installed! 🎉",
      "ph.play": "Interactive games and experiences to live the joy of Omani Eid.", "ph.card": "Design a greeting card with your name and send it to someone you love.",
      "ex.kicker": "Explore Jathal", "ex.title": "Your journey through Oman's celebrations starts here",
      "ex.occ": "Seven Omani occasions, their customs and a live countdown", "ex.map": "Eleven governorates, each with its own art and Eid dish",
      "ex.gal": "Photos, videos and the sounds of Eid", "ex.play": "Your photo frame, the Shuwa game and the Eid wardrobe",
      "ex.card": "Design a greeting card with your name", "ex.wall": "Light a lantern with a message of love for Oman",
      "wall.kicker": "Messages to Oman", "wall.title": "Light a lantern in Oman's sky",
      "wall.sub": "Write a message of love or a greeting to Oman – every visitor will see it glowing as a lantern.",
      "wall.name": "Your name", "wall.namePh": "Optional", "wall.gov": "Where from?", "wall.msg": "Your message",
      "wall.msgPh": "e.g. Oman, may every year find you safe and joyful 🇴🇲", "wall.send": "Light your lantern ✨",
      "wall.count": "lanterns lit for Oman", "wall.anon": "Visitor", "wall.any": "Choose (optional)", "wall.abroad": "Outside Oman",
      "wall.team": "Team Jathal", "wall.ok": "Your lantern is lit! Thank you 🏮", "wall.okLocal": "Done! Saved on your device – it will appear for everyone once the site is published 🏮",
      "wall.short": "Please write a slightly longer message 🙂", "wall.bad": "Please keep your message kind 🙏", "wall.wait": "Please wait a moment before sending another ⏳",
      "team.kicker": "The team", "team.title": "Made with love for Oman", "team.sup": "Supervised by", "team.eid": "Eid, to me, is…",
      "src.kicker": "Sources", "src.title": "Our references", "src.info": "Information", "src.media": "Images & media",
      "src.ai": "* Answers from our assistant “Judhayl” are AI-generated from the site's content and may contain mistakes.",
      footer: "Team Jathal – made in the Sultanate of Oman 🇴🇲",
      "m.art": "Folk art", "m.food": "Eid dish", "m.place": "Landmark", "m.ask": "Ask Judhayl about",
      "m.gov": "Governorate", "m.days": "days",
      "m.customs": "Customs", "m.table": "On the table", "m.fact": "Did you know?", "m.center": "Centre", "m.wcount": "Wilayats", "m.wilayats": "Its wilayats",
      "chat.name": "Judhayl", "chat.role": "Your guide to Oman's celebrations", "chat.ph": "Ask Judhayl…",
      "chat.note": "Answers are AI-generated and may contain mistakes.",
      "chat.hello": "Hello and welcome! 🏮 I'm Judhayl, your companion on a journey through Oman's celebrations.\nAsk me about our feasts, or the arts and dishes of any governorate.",
      "chat.open": "Open section →",
      "chat.unknown": "Great question, but I don't have reliable information on that 🙏\nI specialise in Oman's feasts and occasions, and the arts and dishes of its governorates. Try asking me about Shuwa, Qaranqasho, or Dhofar.",
      "chat.thanks": "You're most welcome 🌙 I'm here if you have another question about Oman's celebrations.",
      "chat.greet": "Hello and welcome 🏮 What would you like to know about Oman's celebrations?"
    }
  };

  let lang = "ar";
  try { lang = localStorage.getItem("jathal-lang") || "ar"; } catch (e) {}
  const t = (k) => (UI[lang] && UI[lang][k]) ?? UI.ar[k] ?? k;
  const L = (obj) => (obj ? obj[lang] ?? obj.ar : "");

  /* ---------- أدوات ---------- */
  const isVideo = (src) => /\.(mp4|webm|mov)$/i.test(src);
  function media(src, alt, { autoplay = false, controls = false, cls = "" } = {}) {
    let el;
    if (isVideo(src)) {
      el = document.createElement("video");
      el.src = src; el.muted = true; el.loop = true; el.playsInline = true; el.preload = "metadata";
      if (autoplay) { el.autoplay = true; }
      if (controls) el.controls = true;
    } else {
      el = document.createElement("img");
      el.src = src; el.alt = alt || ""; el.loading = "lazy"; el.decoding = "async";
    }
    if (cls) el.className = cls;
    el.addEventListener("error", () => {
      const ph = document.createElement("div");
      ph.className = "ph " + cls; ph.textContent = alt || "جذل";
      el.replaceWith(ph);
    }, { once: true });
    return el;
  }
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- التواريخ والتقويم الهجري ---------- */
  let hijriFmt;
  try { hijriFmt = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", { day: "numeric", month: "numeric" }); }
  catch (e) { try { hijriFmt = new Intl.DateTimeFormat("en-u-ca-islamic-nu-latn", { day: "numeric", month: "numeric" }); } catch (e2) { hijriFmt = null; } }
  function hijriOf(date) {
    const p = hijriFmt.formatToParts(date);
    return { m: +p.find((x) => x.type === "month").value, d: +p.find((x) => x.type === "day").value };
  }
  const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  function nextDate(o) {
    const today = startOfDay(new Date());
    if (o.type === "fixed") {
      let d = new Date(today.getFullYear(), o.month - 1, o.day);
      if (d < today) d = new Date(today.getFullYear() + 1, o.month - 1, o.day);
      return d;
    }
    if (!hijriFmt) return null;
    for (let i = 0; i < 400; i++) {
      const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i, 12);
      const h = hijriOf(d);
      if (h.m === o.month && h.d === o.day) return startOfDay(d);
    }
    return null;
  }
  const daysUntil = (d) => Math.round((startOfDay(d) - startOfDay(new Date())) / 86400000);
  function daysText(n) {
    if (n === 0) return t("occ.today");
    if (lang === "en") return n === 1 ? "1 day to go" : `${n} days to go`;
    if (n === 1) return "باقي يوم واحد";
    if (n === 2) return "باقي يومان";
    if (n <= 10) return `باقي ${n} أيام`;
    return `باقي ${n} يوماً`;
  }
  const gDate = (d) => d.toLocaleDateString(lang === "ar" ? "ar-OM-u-nu-latn" : "en-GB", { day: "numeric", month: "long", year: "numeric" });

  let occs = [];
  function computeOccasions() {
    occs = D.occasions.map((o) => ({ ...o, date: nextDate(o) })).filter((o) => o.date);
    occs.sort((a, b) => a.date - b.date);
  }

  /* ---------- اللغة ---------- */
  function applyLang() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
    $("#langBtn").textContent = lang === "ar" ? "EN" : "عربي";
    document.dispatchEvent(new CustomEvent("jathal:lang", { detail: lang }));
    const pg = document.documentElement.dataset.page || "index";
    document.title = pg === "index"
      ? (lang === "ar" ? "جذل | جذلٌ في الديار، وعيدٌ بالأنوار" : "Jathal | Joy in every home, a feast of lights")
      : `${t("nav." + pg)} | ${t("brand")}`;
    renderAll();
  }
  $("#langBtn").addEventListener("click", () => {
    lang = lang === "ar" ? "en" : "ar";
    try { localStorage.setItem("jathal-lang", lang); } catch (e) {}
    applyLang();
  });

  /* ---------- شاشة التحميل والترويسة ---------- */
  const hideLoader = () => { const l = $("#loader"); l && l.classList.add("is-done"); };
  window.addEventListener("load", () => setTimeout(hideLoader, 500));
  setTimeout(hideLoader, 3000);

  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("is-solid", scrollY > 60);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  const burger = $("#burger"), links = $("#navLinks");
  burger.addEventListener("click", () => {
    const open = !links.classList.contains("is-open");
    links.classList.toggle("is-open", open); burger.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", open);
  });
  $$("#navLinks a").forEach((a) => a.addEventListener("click", () => {
    links.classList.remove("is-open"); burger.classList.remove("is-open");
  }));

  // كل قسم صار صفحة مستقلة، والرابط الحالي محدد في HTML

  /* ---------- الظهور التدريجي ---------- */
  const revealObs = new IntersectionObserver((ents) => {
    ents.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-in");
      $$("[data-count]", e.target).forEach(countUp);
      revealObs.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  const observeReveals = () => $$(".reveal:not(.is-in)").forEach((el) => revealObs.observe(el));
  function countUp(el) {
    const to = +el.dataset.count; let n = 0;
    const step = () => { n++; el.textContent = n; if (n < to) setTimeout(step, 900 / to); };
    step();
  }

  /* ---------- العد التنازلي ---------- */
  function tick() {
    const next = occs[0]; if (!next) return;
    const ms = Math.max(0, next.date - new Date());
    const vals = { d: Math.floor(ms / 864e5), h: Math.floor(ms / 36e5) % 24, m: Math.floor(ms / 6e4) % 60, s: Math.floor(ms / 1e3) % 60 };
    $$("[data-cd]").forEach((b) => { b.textContent = String(vals[b.dataset.cd]).padStart(2, "0"); });
    const hn = $("#heroNextName"); if (hn) hn.textContent = L(next.title);
  }
  setInterval(tick, 1000);

  /* ---------- المناسبات ---------- */
  function renderOccasions() {
    const grid = $("#occGrid"); if (!grid) return; grid.innerHTML = "";
    occs.forEach((o, i) => {
      const n = daysUntil(o.date);
      const b = document.createElement("button");
      b.className = "occ reveal" + (i === 0 ? " occ--feature" : "");
      b.style.transitionDelay = (i * 60) + "ms";
      b.append(media(o.img, L(o.title), { cls: "occ__img" }));
      b.insertAdjacentHTML("beforeend", `
        <span class="occ__days">${esc(daysText(n))}</span>
        ${i === 0 ? `<span class="occ__badge">${esc(t("occ.nextBadge"))}</span>` : ""}
        <span class="occ__body">
          <span class="occ__date">${esc(L(o.dateLabel))} · ${esc(gDate(o.date))}</span>
          <span class="occ__title" style="display:block">${esc(L(o.title))}</span>
          <span class="occ__short" style="display:block">${esc(L(o.short))}</span>
          ${i === 0 ? `<span class="countdown">
            <span style="display:block"><b data-cd="d">00</b><span>${t("cd.d")}</span></span>
            <span style="display:block"><b data-cd="h">00</b><span>${t("cd.h")}</span></span>
            <span style="display:block"><b data-cd="m">00</b><span>${t("cd.m")}</span></span>
            <span style="display:block"><b data-cd="s">00</b><span>${t("cd.s")}</span></span></span>` : ""}
        </span>`);
      b.addEventListener("click", () => openOccasion(o.id));
      grid.append(b);
    });
  }

  /* ---------- النافذة ---------- */
  const modal = $("#modal"), modalBody = $("#modalBody");
  let lastFocus = null;
  function openModal(html) {
    lastFocus = document.activeElement;
    modalBody.innerHTML = ""; modalBody.append(html);
    modal.classList.add("is-open"); modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    $(".modal__close", modal).focus();
  }
  function closeModal() {
    modal.classList.remove("is-open"); modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    $$("video", modalBody).forEach((v) => v.pause());
    lastFocus && lastFocus.focus();
  }
  $$("[data-close]", modal).forEach((b) => b.addEventListener("click", closeModal));

  function openOccasion(id) {
    const o = occs.find((x) => x.id === id); if (!o) return;
    const n = daysUntil(o.date);
    const wrap = document.createElement("div");
    const hero = document.createElement("div"); hero.className = "m-hero";
    hero.style.setProperty("--bg", `url("${new URL(o.img, location.href).href}")`);
    hero.append(media(o.img, L(o.title)));
    wrap.append(hero);
    wrap.insertAdjacentHTML("beforeend", `
      <div class="m-body">
        <div class="m-title"><small>${esc(L(o.dateLabel))}</small><h3>${esc(L(o.title))}</h3></div>
        <div class="m-count"><span>${esc(gDate(o.date))}</span><strong>${esc(daysText(n))}</strong></div>
        <p>${esc(L(o.text))}</p>
        <div class="m-tags">${L(o.tags).map((x) => `<span>${esc(x)}</span>`).join("")}</div>
        ${occExtra(o.id)}
        <button class="btn btn--line m-ask" data-ask="${esc(L(o.title))}">${esc(t("m.ask"))} ${esc(L(o.title))}</button>
      </div>`);
    $("[data-ask]", wrap).addEventListener("click", (e) => { closeModal(); askJudhayl(lang === "ar" ? `حدثني عن ${e.target.dataset.ask}` : `Tell me about ${e.target.dataset.ask}`); });
    openModal(wrap);
  }

  function occExtra(id) {
    const x = (D.occDetails || {})[id]; if (!x) return "";
    let h = "";
    const cus = L(x.customs) || [];
    if (cus.length) h += `<section class="m-sec"><h4>🌙 ${esc(t("m.customs"))}</h4><ul class="m-list">${cus.map((c) => `<li>${esc(c)}</li>`).join("")}</ul></section>`;
    if (L(x.food)) h += `<section class="m-sec"><h4>🍽️ ${esc(t("m.table"))}</h4><p>${esc(L(x.food))}</p></section>`;
    if (L(x.fact)) h += `<aside class="m-fact"><b>💡 ${esc(t("m.fact"))}</b><p>${esc(L(x.fact))}</p></aside>`;
    return h;
  }
  function openGov(key) {
    const g = D.governorates[key]; if (!g) return;
    const wrap = document.createElement("div");
    const hero = document.createElement("div"); hero.className = "m-hero";
    hero.style.setProperty("--bg", `url("${new URL(`assets/images/gov-${key}-place.jpg`, location.href).href}")`);
    hero.append(media(`assets/images/gov-${key}-place.jpg`, L(g.name)));
    wrap.append(hero);
    const body = document.createElement("div"); body.className = "m-body";
    const x = (D.govDetails || {})[key] || {};
    body.innerHTML = `<div class="m-title"><small>${esc(t("m.gov"))} · ${esc(L(g.place))}</small><h3>${esc(L(g.name))}</h3></div>
      ${x.center ? `<div class="m-facts"><div><small>${esc(t("m.center"))}</small><strong>${esc(L(x.center))}</strong></div><div><small>${esc(t("m.wcount"))}</small><strong>${(L(x.wilayats) || []).length}</strong></div><div><small>${esc(t("m.art"))}</small><strong>${esc(L(g.art))}</strong></div><div><small>${esc(t("m.food"))}</small><strong>${esc(L(g.food))}</strong></div></div>` : ""}
      <p>${esc(L(g.info))}</p>
      ${x.wilayats ? `<section class="m-sec"><h4>📍 ${esc(t("m.wilayats"))}</h4><div class="m-tags">${L(x.wilayats).map((w) => `<span>${esc(w)}</span>`).join("")}</div></section>` : ""}`;
    const grid = document.createElement("div"); grid.className = "m-grid";
    [[g.artMedia, t("m.art"), L(g.art), L(x.artInfo)], [`assets/images/gov-${key}-food.jpg`, t("m.food"), L(g.food), L(x.foodInfo)]].forEach(([src, label, name, info]) => {
      const card = document.createElement("div"); card.className = "m-media";
      const frame = document.createElement("div"); frame.className = "m-media__frame";
      frame.append(media(src, name, { autoplay: true, controls: isVideo(src) }));
      card.append(frame);
      card.insertAdjacentHTML("beforeend", `<div class="m-media__cap"><small>${esc(label)}</small><strong>${esc(name)}</strong>${info ? `<p>${esc(info)}</p>` : ""}</div>`);
      grid.append(card);
    });
    body.append(grid);
    if (L(x.fact)) body.insertAdjacentHTML("beforeend", `<aside class="m-fact"><b>💡 ${esc(t("m.fact"))}</b><p>${esc(L(x.fact))}</p></aside>`);
    const ask = document.createElement("button");
    ask.className = "btn btn--line m-ask";
    ask.textContent = `${t("m.ask")} ${L(g.name)}`;
    ask.addEventListener("click", () => { closeModal(); askJudhayl(lang === "ar" ? `كيف يحتفلون بالعيد في ${L(g.name)}؟` : `How is Eid celebrated in ${L(g.name)}?`); });
    body.append(ask);
    wrap.append(body);
    openModal(wrap);
    setActiveGov(key);
  }

  /* ---------- الخريطة ---------- */
  const svgNS = "http://www.w3.org/2000/svg";
  const svg = $("#omanMap"), tip = $("#mapTip");
  function buildMap() {
    if (!svg) return;
    svg.setAttribute("viewBox", OMAN_MAP.viewBox);
    Object.entries(OMAN_MAP.regions).forEach(([key, d]) => {
      const p = document.createElementNS(svgNS, "path");
      p.setAttribute("d", d); p.dataset.key = key;
      if (svg.children.length % 2) p.classList.add("alt");
      p.setAttribute("tabindex", "0"); p.setAttribute("role", "button");
      p.addEventListener("mouseenter", () => hotGov(key, true));
      p.addEventListener("mouseleave", () => hotGov(key, false));
      p.addEventListener("mousemove", (e) => {
        const r = $(".map-box").getBoundingClientRect();
        tip.style.left = (e.clientX - r.left) + "px"; tip.style.top = (e.clientY - r.top) + "px";
      });
      p.addEventListener("click", () => openGov(key));
      p.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openGov(key); } });
      svg.append(p);
    });
    const g = document.createElementNS(svgNS, "g"); g.setAttribute("class", "map-labels");
    Object.entries(OMAN_MAP.labels || {}).forEach(([key, [x, y]]) => {
      const ring = document.createElementNS(svgNS, "circle");
      ring.setAttribute("cx", x); ring.setAttribute("cy", y); ring.setAttribute("r", 9); ring.setAttribute("class", "pin-ring");
      ring.style.animationDelay = (Math.random() * 2).toFixed(2) + "s";
      const dot = document.createElementNS(svgNS, "circle");
      dot.setAttribute("cx", x); dot.setAttribute("cy", y); dot.setAttribute("r", 6); dot.setAttribute("class", "pin");
      const tx = document.createElementNS(svgNS, "text");
      const LBL = { buraimi: [430, 300], "north-batinah": [660, 268], "south-batinah": [760, 372], muscat: [885, 400] };
      const [lx, ly] = LBL[key] || [x, y - 20];
      tx.setAttribute("x", lx); tx.setAttribute("y", ly); tx.setAttribute("class", "map-label"); tx.dataset.key = key;
      g.append(ring, dot, tx);
    });
    svg.append(g);
  }
  function hotGov(key, on) {
    const p = $(`path[data-key="${key}"]`, svg), li = $(`.gov-list [data-key="${key}"]`);
    p && p.classList.toggle("is-hot", on); li && li.classList.toggle("is-hot", on);
    const lb = $(`.map-label[data-key="${key}"]`, svg); lb && lb.classList.toggle("is-hot", on);
    if (on) { tip.textContent = L(D.governorates[key].name); }
    tip.classList.toggle("is-on", on && matchMedia("(hover: hover)").matches);
  }
  function setActiveGov(key) { $$("path", svg).forEach((p) => p.classList.toggle("is-active", p.dataset.key === key)); }
  function renderGovList() {
    const ul = $("#govList"); if (!ul || !svg) return; ul.innerHTML = "";
    Object.entries(D.governorates).forEach(([key, g]) => {
      const li = document.createElement("li");
      const b = document.createElement("button"); b.dataset.key = key; b.textContent = L(g.name);
      b.addEventListener("mouseenter", () => { hotGov(key, true); tip.classList.remove("is-on"); });
      b.addEventListener("mouseleave", () => hotGov(key, false));
      b.addEventListener("click", () => openGov(key));
      li.append(b); ul.append(li);
    });
    $$("path", svg).forEach((p) => p.setAttribute("aria-label", L(D.governorates[p.dataset.key].name)));
    $$(".map-label", svg).forEach((tx) => { tx.textContent = L(D.governorates[tx.dataset.key].name); });
  }

  /* ---------- الأصوات ---------- */
  const players = {};
  function renderSounds() {
    const box = $("#sounds"); if (!box) return; box.innerHTML = "";
    const play = '<svg viewBox="0 0 24 24"><path d="M7 4v16l13-8z" fill="currentColor"/></svg>';
    const pause = '<svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z" fill="currentColor"/></svg>';
    D.sounds.forEach((s) => {
      if (!players[s.id]) players[s.id] = new Audio(s.src);
      const a = players[s.id];
      const b = document.createElement("button"); b.className = "sound" + (!a.paused ? " is-playing" : "");
      b.innerHTML = `<span class="sound__btn">${a.paused ? play : pause}</span>
        <span class="sound__txt"><strong>${esc(L(s.title))}</strong><small>${esc(L(s.sub))}</small></span>
        <span class="bars"><i></i><i></i><i></i><i></i><i></i></span>`;
      const sync = () => { b.classList.toggle("is-playing", !a.paused); $(".sound__btn", b).innerHTML = a.paused ? play : pause; };
      a.onplay = a.onpause = a.onended = sync;
      b.addEventListener("click", () => {
        Object.values(players).forEach((p) => { if (p !== a) p.pause(); });
        a.paused ? a.play().catch(() => {}) : a.pause();
      });
      box.append(b);
    });
  }

  /* ---------- المعرض ---------- */
  let filter = "all";
  function renderGallery() {
    const grid = $("#galleryGrid"); if (!grid) return; grid.innerHTML = "";
    D.gallery.forEach((g, i) => {
      const fig = document.createElement("figure"); fig.className = "tile reveal"; fig.dataset.i = i;
      fig.dataset.cat = g.cat; fig.dataset.video = isVideo(g.src) ? "1" : "";
      const m = media(g.src, L(g.cap));
      fig.append(m);
      fig.insertAdjacentHTML("beforeend", `<figcaption>${esc(L(g.cap))}</figcaption>`);
      if (isVideo(g.src)) {
        fig.insertAdjacentHTML("beforeend", `<span class="tile__play"><svg viewBox="0 0 24 24" width="16"><path d="M7 4v16l13-8z" fill="currentColor"/></svg></span>`);
        fig.addEventListener("mouseenter", () => { const v = $("video", fig); v && v.play().catch(() => {}); });
        fig.addEventListener("mouseleave", () => { const v = $("video", fig); v && v.pause(); });
      }
      fig.addEventListener("click", () => openLightbox(i));
      grid.append(fig);
    });
    applyFilter();
  }
  function applyFilter() {
    $$(".tile").forEach((f) => {
      const show = filter === "all" || (filter === "video" ? f.dataset.video === "1" : f.dataset.cat === filter);
      f.classList.toggle("is-hidden", !show);
    });
  }
  $$("#filters .chip").forEach((c) => c.addEventListener("click", () => {
    $$("#filters .chip").forEach((x) => x.classList.toggle("is-active", x === c));
    filter = c.dataset.filter; applyFilter();
  }));

  const lb = $("#lightbox"), lbFig = $("#lbFig");
  let lbIndex = 0;
  const visibleIdx = () => $$(".tile:not(.is-hidden)").map((f) => +f.dataset.i);
  function openLightbox(i) {
    lbIndex = i; showLb();
    lb.classList.add("is-open"); lb.setAttribute("aria-hidden", "false"); document.body.classList.add("no-scroll");
  }
  function showLb() {
    const g = D.gallery[lbIndex]; lbFig.innerHTML = "";
    const m = media(g.src, L(g.cap), { controls: true });
    if (m.tagName === "VIDEO") { m.muted = false; m.autoplay = true; }
    lbFig.append(m);
    lbFig.insertAdjacentHTML("beforeend", `<figcaption>${esc(L(g.cap))}</figcaption>`);
  }
  function stepLb(dir) {
    const v = visibleIdx(); const pos = v.indexOf(lbIndex);
    lbIndex = v[(pos + dir + v.length) % v.length]; showLb();
  }
  function closeLb() { lb.classList.remove("is-open"); lb.setAttribute("aria-hidden", "true"); lbFig.innerHTML = ""; document.body.classList.remove("no-scroll"); }
  $("[data-lb-close]").addEventListener("click", closeLb);
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  $("#lbPrev").addEventListener("click", () => stepLb(lang === "ar" ? 1 : -1));
  $("#lbNext").addEventListener("click", () => stepLb(lang === "ar" ? -1 : 1));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { if (lb.classList.contains("is-open")) closeLb(); else if (modal.classList.contains("is-open")) closeModal(); else closeChat(); }
    if (lb.classList.contains("is-open")) {
      if (e.key === "ArrowLeft") stepLb(lang === "ar" ? 1 : -1);
      if (e.key === "ArrowRight") stepLb(lang === "ar" ? -1 : 1);
    }
  });

  /* ---------- الفريق والمصادر ---------- */
  function renderTeam() {
    const grid = $("#teamGrid"); if (!grid) return; grid.innerHTML = "";
    D.team.forEach((m, i) => {
      const name = L(m);
      const q = m.quote ? (L(m.quote) || m.quote.ar) : "";
      grid.insertAdjacentHTML("beforeend", `<div class="member reveal" style="transition-delay:${i * 90}ms">
        <div class="member__mono">${esc(name.trim()[0])}</div><strong>${esc(name)}</strong>
        ${q ? `<blockquote class="member__quote"><span>${esc(t("team.eid"))}</span>${esc(q)}</blockquote>` : ""}</div>`);
    });
    $("#supName").textContent = L(D.supervisor);
    if ($("#supNote")) $("#supNote").textContent = L(D.supervisorNote);
    $("#schoolName").textContent = L(D.school);
  }
  function renderSources() {
    ["info", "media"].forEach((grp) => {
      const ul = $(grp === "info" ? "#srcInfo" : "#srcMedia"); if (!ul) return; ul.innerHTML = "";
      D.sources.filter((s) => s.group === grp).forEach((s) => {
        const title = esc(L(s.title));
        ul.insertAdjacentHTML("beforeend", `<li><span>${s.url ? `<a href="${esc(s.url)}" target="_blank" rel="noopener">${title}</a>` : title}</span></li>`);
      });
    });
  }

  /* ---------- مولّد البطاقات ---------- */
  const cv = $("#cardCanvas"), ctx = cv ? cv.getContext("2d") : null;
  let tpl = "fitr";
  const W = 1080, H = 1350;
  const CARD = {
    fitr: { ar: ["عيد فطر سعيد", "عساكم من عوّاده"], en: ["Eid Mubarak", "May every year find you well"] },
    adha: { ar: ["عيد أضحى مبارك", "تقبّل الله منّا ومنكم صالح الأعمال"], en: ["Eid al-Adha Mubarak", "May Allah accept our good deeds"] },
    national: { ar: ["كل عام وعُمان بخير", "اليوم الوطني المجيد"], en: ["Happy National Day", "Sultanate of Oman"] }
  };
  function star(c, x, y, r, rot = 0) {
    c.beginPath();
    for (let i = 0; i < 16; i++) {
      const a = rot + (i * Math.PI) / 8, rr = i % 2 === 0 ? r : r * 0.5;
      c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
    }
    c.closePath();
  }
  function pattern(c, color, alpha, step = 120) {
    c.save(); c.globalAlpha = alpha; c.strokeStyle = color; c.lineWidth = 2;
    for (let y = -step; y < H + step; y += step) for (let x = -step; x < W + step; x += step) {
      const ox = (y / step) % 2 ? step / 2 : 0;
      star(c, x + ox, y, step * 0.32); c.stroke();
    }
    c.restore();
  }
  function frame(c, color, inset = 46) {
    c.save(); c.strokeStyle = color;
    c.lineWidth = 4; c.strokeRect(inset, inset, W - inset * 2, H - inset * 2);
    c.lineWidth = 1.5; c.strokeRect(inset + 16, inset + 16, W - (inset + 16) * 2, H - (inset + 16) * 2);
    [[inset, inset], [W - inset, inset], [inset, H - inset], [W - inset, H - inset]].forEach(([x, y]) => {
      c.fillStyle = color; star(c, x, y, 26); c.fill();
    });
    c.restore();
  }
  function fitText(c, text, font, size, maxW) {
    let s = size;
    do { c.font = font.replace("{s}", s); s -= 4; } while (c.measureText(text).width > maxW && s > 20);
  }
  function crescent(c, x, y, r, color) {
    const off = document.createElement("canvas"); off.width = off.height = r * 2 + 20;
    const o = off.getContext("2d"), cx = r + 10;
    o.fillStyle = color; o.beginPath(); o.arc(cx, cx, r, 0, Math.PI * 2); o.fill();
    o.globalCompositeOperation = "destination-out";
    o.beginPath(); o.arc(cx + r * 0.38, cx - r * 0.18, r * 0.86, 0, Math.PI * 2); o.fill();
    c.save(); c.shadowColor = "rgba(236,212,154,.6)"; c.shadowBlur = 40; c.drawImage(off, x - cx, y - cx); c.restore();
  }
  function drawCard() {
    if (!ctx) return;
    const c = ctx; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
    c.direction = lang === "ar" ? "rtl" : "ltr"; c.textAlign = "center"; c.textBaseline = "middle";
    const [title, sub] = CARD[tpl][lang];
    const to = $("#cardTo").value.trim(), from = $("#cardFrom").value.trim();
    const titleFont = lang === "ar" ? '700 {s}px "Reem Kufi"' : '700 {s}px "Reem Kufi"';
    const poetFont = lang === "ar" ? '400 {s}px "Amiri"' : 'italic 400 {s}px "Amiri"';
    let ink, accent, soft;

    if (tpl === "fitr") {
      const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#11503f"); g.addColorStop(1, "#041f17");
      c.fillStyle = g; c.fillRect(0, 0, W, H);
      const glow = c.createRadialGradient(W / 2, 360, 20, W / 2, 360, 520); glow.addColorStop(0, "rgba(236,212,154,.35)"); glow.addColorStop(1, "rgba(236,212,154,0)");
      c.fillStyle = glow; c.fillRect(0, 0, W, H);
      pattern(c, "#d4af5f", 0.08);
      crescent(c, W / 2 - 10, 360, 150, "#e9cf8f");
      [[700, 250, 18], [380, 300, 12], [760, 470, 10], [330, 470, 14], [560, 190, 9]].forEach(([x, y, r]) => { c.fillStyle = "#f3e2b0"; star(c, x, y, r); c.fill(); });
      frame(c, "#d4af5f");
      ink = "#f8f2e4"; accent = "#e9cf8f"; soft = "rgba(248,242,228,.75)";
    } else if (tpl === "adha") {
      const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#fbf3e1"); g.addColorStop(1, "#ecd9b0");
      c.fillStyle = g; c.fillRect(0, 0, W, H);
      pattern(c, "#a71e2a", 0.07);
      c.save(); c.translate(W / 2, 370);
      for (let i = 0; i < 3; i++) { c.strokeStyle = i === 1 ? "#a71e2a" : "#b8913a"; c.lineWidth = i === 1 ? 3 : 2; star(c, 0, 0, 200 - i * 50, i * 0.2); c.stroke(); }
      c.fillStyle = "#a71e2a"; star(c, 0, 0, 62); c.fill();
      c.fillStyle = "#f6e7c4"; star(c, 0, 0, 28, 0.2); c.fill();
      c.restore();
      frame(c, "#a71e2a");
      ink = "#0b3b2e"; accent = "#a71e2a"; soft = "rgba(11,59,46,.75)";
    } else {
      c.fillStyle = "#fffdf8"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#c8102e"; c.fillRect(0, H - 250, W, 90);
      c.fillStyle = "#007a3d"; c.fillRect(0, H - 160, W, 160);
      const side = lang === "ar" ? W - 170 : 0;
      c.fillStyle = "#c8102e"; c.fillRect(side, 0, 170, H);
      pattern(c, "#c8102e", 0.05);
      c.save(); c.globalAlpha = 0.9;
      const cx = lang === "ar" ? (W - 170) / 2 : 170 + (W - 170) / 2;
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        c.fillStyle = i % 2 ? "#007a3d" : "#c8102e";
        star(c, cx + Math.cos(a) * 190, 340 + Math.sin(a) * 190, 16); c.fill();
      }
      c.restore();
      c.fillStyle = "#d4af5f"; star(c, cx, 340, 90); c.fill();
      c.fillStyle = "#fffdf8"; star(c, cx, 340, 40, 0.2); c.fill();
      ink = "#0b3b2e"; accent = "#c8102e"; soft = "rgba(11,59,46,.75)";
      c.translate(lang === "ar" ? -85 : 85, -40);
    }

    // النصوص
    fitText(c, title, titleFont, 118, 820);
    if (tpl === "fitr") {
      const tg = c.createLinearGradient(0, 640, 0, 760); tg.addColorStop(0, "#fff4d6"); tg.addColorStop(1, "#d4af5f"); c.fillStyle = tg;
    } else c.fillStyle = accent;
    c.fillText(title, W / 2, 700);
    fitText(c, sub, poetFont, 54, 820); c.fillStyle = soft; c.fillText(sub, W / 2, 800);

    c.fillStyle = accent; star(c, W / 2, 880, 12); c.fill();
    c.fillRect(W / 2 - 160, 879, 120, 2); c.fillRect(W / 2 + 40, 879, 120, 2);

    const lblTo = lang === "ar" ? "إلى" : "To", lblFrom = lang === "ar" ? "من" : "From";
    if (to) { fitText(c, `${lblTo}: ${to}`, '700 {s}px "Tajawal"', 52, 800); c.fillStyle = ink; c.fillText(`${lblTo}: ${to}`, W / 2, 960); }
    if (from) { fitText(c, `${lblFrom}: ${from}`, '500 {s}px "Tajawal"', 44, 800); c.fillStyle = soft; c.fillText(`${lblFrom}: ${from}`, W / 2, to ? 1040 : 980); }

    c.setTransform(1, 0, 0, 1, 0, 0);
    const brandY = tpl === "national" ? H - 90 : H - 120;
    c.font = '700 40px "Reem Kufi"'; c.fillStyle = tpl === "national" ? "#ffffff" : accent;
    c.fillText(lang === "ar" ? "جذل" : "Jathal", W / 2, brandY);
    c.font = '400 24px "Amiri"'; c.fillStyle = tpl === "national" ? "rgba(255,255,255,.85)" : soft;
    c.fillText(t("hero.tagline"), W / 2, brandY + 44);
  }
  async function initCard() {
    if (!ctx) return;
    try {
      await Promise.all(['700 80px "Reem Kufi"', '400 40px "Amiri"', 'italic 400 40px "Amiri"', '700 40px "Tajawal"', '500 40px "Tajawal"'].map((f) => document.fonts.load(f, "جذل Eid")));
    } catch (e) {}
    drawCard();
  }
  $$("#tplPick .tpl").forEach((b) => b.addEventListener("click", () => {
    $$("#tplPick .tpl").forEach((x) => x.classList.toggle("is-active", x === b));
    tpl = b.dataset.tpl; drawCard();
  }));
  ["#cardTo", "#cardFrom"].forEach((s) => { const e = $(s); e && e.addEventListener("input", drawCard); });
  const cardBlob = () => new Promise((r) => cv.toBlob(r, "image/png"));
  function toast(msg) {
    const el = document.createElement("div");
    el.textContent = msg;
    Object.assign(el.style, { position: "fixed", bottom: "30px", left: "50%", transform: "translateX(-50%)", background: "#0b3b2e", color: "#ecd49a", padding: "12px 24px", borderRadius: "99px", zIndex: 100, fontWeight: 700, boxShadow: "0 10px 30px rgba(0,0,0,.3)" });
    document.body.append(el); setTimeout(() => el.remove(), 2600);
  }
  async function downloadCard() {
    const blob = await cardBlob(); const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = `jathal-${tpl}.png`; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000); toast(t("card.saved"));
  }
  if (cv) $("#cardDownload").addEventListener("click", downloadCard);
  if (cv) $("#cardShare").addEventListener("click", async () => {
    const blob = await cardBlob(); const file = new File([blob], `jathal-${tpl}.png`, { type: "image/png" });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], title: "جذل", text: CARD[tpl][lang][0] }); } catch (e) {}
    } else downloadCard();
  });

  /* ---------- جُذيّل ---------- */
  const chat = $("#chat"), fab = $("#chatFab"), msgs = $("#chatMsgs"), input = $("#chatInput");
  let history = [], started = false, busy = false;
  function openChat() {
    chat.classList.add("is-open"); chat.setAttribute("aria-hidden", "false"); fab.classList.add("is-hidden");
    if (!started) { started = true; addMsg("bot", t("chat.hello")); }
    renderQuick(); setTimeout(() => input.focus(), 300);
  }
  function closeChat() { chat.classList.remove("is-open"); chat.setAttribute("aria-hidden", "true"); fab.classList.remove("is-hidden"); }
  fab.addEventListener("click", openChat);
  $("#chatClose").addEventListener("click", closeChat);
  function renderQuick() {
    const q = $("#chatQuick"); q.innerHTML = "";
    if (history.length > 2) return;
    D.faq.slice(0, 4).forEach((f) => {
      const b = document.createElement("button"); b.type = "button"; b.textContent = L(f.q);
      b.addEventListener("click", () => send(L(f.q))); q.append(b);
    });
  }
  function addMsg(who, text, link) {
    const el = document.createElement("div"); el.className = "msg msg--" + (who === "me" ? "me" : "bot");
    el.textContent = text;
    if (link) {
      const a = document.createElement("button"); a.type = "button"; a.className = "msg__link"; a.textContent = t("chat.open");
      a.addEventListener("click", () => goLink(link)); el.append(document.createElement("br"), a);
    }
    msgs.append(el); msgs.scrollTop = msgs.scrollHeight;
  }
  function goLink(link) {
    if (window.innerWidth < 640) closeChat();
    if (link.startsWith("gov:")) openGov(link.slice(4));
    else if (link.startsWith("occ:")) openOccasion(link.slice(4));
    else if (link.startsWith("#")) {
      const el = $(link);
      if (el) el.scrollIntoView({ behavior: "smooth" });
      else location.href = link.slice(1) + ".html";
    }
  }
  function askJudhayl(q) { openChat(); send(q); }

  // محرك احتياطي يجاوب من محتوى الموقع إذا ما اشتغل الذكاء الاصطناعي
  const norm = (s) => String(s).toLowerCase().replace(/[ً-ٰٟـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/[؟?!.,،:]/g, " ");
  function localAnswer(q) {
    const n = norm(q);
    if (/^(السلام|سلام|هلا|مرحبا|اهلا|hi|hello|hey|salam)/.test(n.trim())) return { text: t("chat.greet") };
    if (/(شكرا|مشكور|يعطيك|thank)/.test(n)) return { text: t("chat.thanks") };
    let best = null, score = 0;
    const consider = (keys, make) => {
      keys.forEach((k) => { const kk = norm(k).trim(); if (kk.length > 1 && n.includes(kk) && kk.length > score) { score = kk.length; best = make; } });
    };
    D.faq.forEach((f) => consider([...f.keys, f.q.ar], () => ({ text: L(f.a), link: f.link })));
    occs.forEach((o) => consider([o.title.ar, o.title.en, o.id.replace(/-/g, " "), ...o.tags.ar.slice(0, 1)], () => ({
      text: `${L(o.title)} (${L(o.dateLabel)}) – ${L(o.short)}.\n${L(o.text).split(/(?<=[.!؟])\s/).slice(0, 2).join(" ")}\n🗓️ ${gDate(o.date)} · ${daysText(daysUntil(o.date))}`,
      link: "occ:" + o.id
    })));
    Object.entries(D.governorates).forEach(([key, g]) => consider([g.name.ar, g.name.en, g.name.ar.replace(/^ال/, ""), g.art.ar, g.food.ar, g.place.ar.split(" ")[0]], () => ({
      text: lang === "ar"
        ? `📍 ${g.name.ar}${D.govDetails && D.govDetails[key] ? ` (مركزها ${D.govDetails[key].center.ar}، وفيها ${D.govDetails[key].wilayats.ar.length} ولايات)` : ""}\n🥁 الفن الشعبي: ${g.art.ar}\n🍽️ أكلة العيد: ${g.food.ar}\n\n${g.info.ar}`
        : `📍 ${g.name.en}\n🥁 Folk art: ${g.art.en}\n🍽️ Eid dish: ${g.food.en}\n\n${g.info.en}`,
      link: "gov:" + key
    })));
    return best ? best() : { text: t("chat.unknown") };
  }
  async function send(text) {
    text = text.trim(); if (!text || busy) return;
    busy = true; input.value = "";
    addMsg("me", text); history.push({ role: "user", content: text }); renderQuick();
    const typing = document.createElement("div"); typing.className = "msg msg--bot typing"; typing.innerHTML = "<i></i><i></i><i></i>";
    msgs.append(typing); msgs.scrollTop = msgs.scrollHeight;
    let reply = null, link = null;
    try {
      const ctrl = new AbortController(); const timer = setTimeout(() => ctrl.abort(), 20000);
      const res = await fetch("/api/chat", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.slice(-10), lang }), signal: ctrl.signal
      });
      clearTimeout(timer);
      if (res.ok) {
        const data = await res.json();
        if (data.reply) {
          reply = data.reply;
          const m = reply.match(/\[\[(gov:[a-z-]+|occ:[a-z-]+|#[a-z]+)\]\]/);
          if (m) { link = m[1]; reply = reply.replace(m[0], "").trim(); }
        }
      }
    } catch (e) { /* نستخدم المحرك الاحتياطي */ }
    if (!reply) {
      await new Promise((r) => setTimeout(r, 600));
      const a = localAnswer(text); reply = a.text; link = a.link;
    }
    typing.remove();
    addMsg("bot", reply, link);
    history.push({ role: "assistant", content: reply });
    busy = false;
  }
  $("#chatForm").addEventListener("submit", (e) => { e.preventDefault(); send(input.value); });


  /* ---------- سماء النجوم ---------- */
  function starSky(canvas, { count = 110, shooting = true, top = 0.8 } = {}) {
    if (!canvas) return;
    const c = canvas.getContext("2d"); let w, h, dpr, stars = [], shoot = null, running = false, raf;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    function size() {
      dpr = Math.min(devicePixelRatio || 1, 2); w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr; c.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(count * Math.min(1, w / 1200) + 30);
      stars = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h * top, r: Math.random() * 1.3 + 0.4, p: Math.random() * 6.28, s: Math.random() * 1.5 + 0.5, big: Math.random() < 0.08 }));
    }
    function sparkle(x, y, r, a) {
      c.save(); c.globalAlpha = a; c.fillStyle = "#fff3cf"; c.beginPath();
      c.moveTo(x, y - r * 4); c.quadraticCurveTo(x, y, x + r * 4, y); c.quadraticCurveTo(x, y, x, y + r * 4);
      c.quadraticCurveTo(x, y, x - r * 4, y); c.quadraticCurveTo(x, y, x, y - r * 4); c.fill(); c.restore();
    }
    function frame(t) {
      c.clearRect(0, 0, w, h); const tt = t / 1000;
      stars.forEach((st) => {
        const a = still ? 0.7 : 0.35 + 0.65 * Math.abs(Math.sin(tt * st.s + st.p));
        if (st.big) sparkle(st.x, st.y, st.r, a);
        else { c.globalAlpha = a; c.fillStyle = "#f6e6b8"; c.beginPath(); c.arc(st.x, st.y, st.r, 0, 6.28); c.fill(); }
      });
      c.globalAlpha = 1;
      if (shooting && !still) {
        if (!shoot && Math.random() < 0.004) shoot = { x: Math.random() * w * 0.8 + w * 0.2, y: Math.random() * h * 0.3, l: 0 };
        if (shoot) {
          shoot.l += 14; const x2 = shoot.x - shoot.l, y2 = shoot.y + shoot.l * 0.45;
          const g = c.createLinearGradient(x2, y2, x2 + 120, y2 - 54); g.addColorStop(0, "rgba(255,240,200,.9)"); g.addColorStop(1, "rgba(255,240,200,0)");
          c.strokeStyle = g; c.lineWidth = 2; c.beginPath(); c.moveTo(x2, y2); c.lineTo(x2 + 120, y2 - 54); c.stroke();
          if (shoot.l > w * 0.5) shoot = null;
        }
      }
      if (running && !still) raf = requestAnimationFrame(frame);
    }
    size(); addEventListener("resize", size);
    new IntersectionObserver(([e]) => {
      running = e.isIntersecting; cancelAnimationFrame(raf);
      if (running) raf = requestAnimationFrame(frame);
    }).observe(canvas);
  }

  /* ---------- الفوانيس المعلّقة ---------- */
  function hangLanterns() {
    const box = $("#heroLanterns"); if (!box) return;
    const svgL = `<svg viewBox="0 0 60 124"><defs>
      <radialGradient id="lg" cx="50%" cy="55%" r="60%"><stop offset="0" stop-color="#fff4cf"/><stop offset=".45" stop-color="#ffc861"/><stop offset="1" stop-color="#c8711f"/></radialGradient>
      <linearGradient id="lb" x1="0" x2="1"><stop offset="0" stop-color="#8a6a2c"/><stop offset=".5" stop-color="#ecd49a"/><stop offset="1" stop-color="#8a6a2c"/></linearGradient></defs>
      <circle cx="30" cy="5" r="4" fill="none" stroke="#ecd49a" stroke-width="2"/>
      <path d="M17 30 Q30 6 43 30 Z" fill="url(#lb)"/><rect x="13" y="29" width="34" height="6" rx="2" fill="url(#lb)"/>
      <path class="glow" d="M14 35 H46 L51 66 L43 96 H17 L9 66 Z" fill="url(#lg)"/>
      <path d="M14 35 H46 L51 66 L43 96 H17 L9 66 Z M30 35 V96 M20 35 L17 96 M40 35 L43 96 M9 66 H51" fill="none" stroke="#a8843b" stroke-width="1.6"/>
      <path d="M24 52 Q30 42 36 52 V72 H24 Z" fill="#fff8e0" opacity=".55"/>
      <rect x="17" y="96" width="26" height="6" rx="2" fill="url(#lb)"/><path d="M23 102 H37 L30 118 Z" fill="url(#lb)"/></svg>`;
    const spots = [
      { x: "5%", len: 70, w: 58, sw: "5.5s" }, { x: "13%", len: 150, w: 44, sw: "7s" },
      { x: "87%", len: 120, w: 52, sw: "6.2s" }, { x: "94%", len: 40, w: 40, sw: "4.8s" }
    ];
    const mobile = innerWidth < 640;
    spots.forEach((sp, i) => {
      if (mobile && (i === 1 || i === 2)) return;
      const el = document.createElement("div"); el.className = "hang";
      el.style.left = sp.x; el.style.setProperty("--len", (mobile ? sp.len * 0.6 : sp.len) + "px");
      el.style.setProperty("--w", (mobile ? sp.w * 0.7 : sp.w) + "px"); el.style.setProperty("--sw", sp.sw);
      el.style.animationDelay = (-i * 1.3) + "s"; el.style.translate = "-50% 0";
      el.innerHTML = `<div class="hang__rope"></div>${svgL}`;
      box.append(el);
    });
  }

  /* ---------- رسائل لعُمان ---------- */
  const WALL_LOCAL = "jathal-wall";
  const BAD = ["كلب", "حمار", "غبي", "تافه", "حقير", "وسخ", "منيوك", "قحب", "شرموط", "fuck", "shit", "bitch", "porn", "sex", "dick"];
  let wall = [], wallOnline = false, lastSent = 0;
  const seed = () => [
    { id: "s1", team: true, text: { ar: "عُمان… كل عام وأنتِ بخير، وكل أيامك أعياد 🇴🇲", en: "Oman, may every year find you well, and every day feel like Eid 🇴🇲" }, ts: Date.parse("2026-11-20T08:00:00Z") },
    { id: "s2", team: true, text: { ar: "جذلٌ في الديار، وعيدٌ بالأنوار… أضيئوا فوانيسكم معنا ✨", en: "Joy in every home, a feast of lights… light your lantern with us ✨" }, ts: Date.parse("2026-11-20T08:05:00Z") }
  ];
  function readLocal() { try { return JSON.parse(localStorage.getItem(WALL_LOCAL) || "[]"); } catch (e) { return []; } }
  function writeLocal(list) { try { localStorage.setItem(WALL_LOCAL, JSON.stringify(list.slice(0, 50))); } catch (e) {} }
  function ago(ts) {
    const diff = (ts - Date.now()) / 1000, rtf = new Intl.RelativeTimeFormat(lang === "ar" ? "ar" : "en", { numeric: "auto" });
    const steps = [[60, "second"], [3600, "minute", 60], [86400, "hour", 3600], [2592000, "day", 86400], [Infinity, "month", 2592000]];
    if (Math.abs(diff) < 60) return rtf.format(0, "second");
    for (const [lim, unit, div] of steps.slice(1)) if (Math.abs(diff) < lim) return rtf.format(Math.round(diff / div), unit);
    return "";
  }
  function govName(key) {
    if (!key) return "";
    if (key === "abroad") return t("wall.abroad");
    return D.governorates[key] ? L(D.governorates[key].name) : "";
  }
  function wishEl(m, isNew) {
    const el = document.createElement("article"); el.className = "wish" + (m.team ? " wish--team" : "") + (isNew ? " is-new" : "");
    const text = typeof m.text === "object" ? L(m.text) : m.text;
    const name = m.team ? t("wall.team") : (m.name || t("wall.anon"));
    const gov = govName(m.gov);
    el.innerHTML = `<p class="wish__text"></p><div class="wish__meta"><span class="lantern"><i></i></span><strong></strong>${gov ? `<span>· ${esc(gov)}</span>` : ""}<time>${esc(ago(m.ts))}</time></div>`;
    $(".wish__text", el).textContent = text; $("strong", el).textContent = name;
    return el;
  }
  function renderWall(newId) {
    const grid = $("#wallGrid"); if (!grid) return; grid.innerHTML = "";
    const list = [...wall].sort((a, b) => b.ts - a.ts).slice(0, 60);
    list.forEach((m, i) => { const el = wishEl(m, m.id === newId); el.style.animationDelay = Math.min(i, 12) * 60 + "ms"; grid.append(el); });
    const cnt = $("#wallCount"), target = wall.length, from = +cnt.textContent || 0;
    if (target !== from) { let n = from; const step = () => { n += Math.sign(target - n); cnt.textContent = n; if (n !== target) setTimeout(step, 40); }; step(); }
  }
  function fillGovSelect() {
    const sel = $("#wallGov"); if (!sel) return; const cur = sel.value; sel.innerHTML = "";
    sel.append(new Option(t("wall.any"), ""));
    Object.entries(D.governorates).forEach(([k, g]) => sel.append(new Option(L(g.name), k)));
    sel.append(new Option(t("wall.abroad"), "abroad")); sel.value = cur;
  }
  async function loadWall() {
    let remote = null;
    try {
      const res = await fetch("/api/messages", { headers: { Accept: "application/json" } });
      if (res.ok && (res.headers.get("content-type") || "").includes("json")) { remote = (await res.json()).messages; wallOnline = Array.isArray(remote); }
    } catch (e) {}
    wall = [...seed(), ...(wallOnline ? remote : readLocal())];
    renderWall();
  }
  const isBad = (txt) => {
    const toks = norm(txt).split(/\s+/).flatMap((x) => [x, x.replace(/^(وال|يال|ال|يا|و)/, "")]);
    return toks.some((tk) => BAD.some((w) => tk.startsWith(norm(w)))) || /(https?:|www\.|\.com)/i.test(txt);
  };
  if ($("#wallForm")) {
    $("#wallText").addEventListener("input", (e) => { $("#wallChars").textContent = e.target.value.length; });
    $("#wallForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const text = $("#wallText").value.trim(), name = $("#wallName").value.trim().slice(0, 24), gov = $("#wallGov").value;
      if (text.length < 3) return toast(t("wall.short"));
      if (isBad(text) || isBad(name)) return toast(t("wall.bad"));
      if (Date.now() - lastSent < 20000) return toast(t("wall.wait"));
      const btn = $("#wallSend"); btn.disabled = true;
      let msg = null;
      try {
        const res = await fetch("/api/messages", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, gov, text }) });
        if (res.ok && (res.headers.get("content-type") || "").includes("json")) msg = (await res.json()).message;
        else if (res.status === 400) { btn.disabled = false; return toast(t("wall.bad")); }
      } catch (e2) {}
      const local = !msg;
      if (local) { msg = { id: "l" + Date.now(), name, gov, text, ts: Date.now() }; writeLocal([msg, ...readLocal()]); }
      wall.push(msg); lastSent = Date.now();
      $("#wallText").value = ""; $("#wallChars").textContent = "0"; btn.disabled = false;
      renderWall(msg.id); toast(local ? t("wall.okLocal") : t("wall.ok"));
      $("#wallGrid").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  /* ---------- التطبيق (PWA) ---------- */
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }
  const installBtn = $("#installBtn");
  const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  let deferredPrompt = null;
  if (installBtn && !standalone) {
    const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
    if (isIOS || matchMedia("(max-width: 960px)").matches) installBtn.hidden = false;
    addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferredPrompt = e; installBtn.hidden = false; });
    addEventListener("appinstalled", () => { installBtn.hidden = true; toast(t("app.done")); });
    installBtn.addEventListener("click", async () => {
      if (deferredPrompt) { deferredPrompt.prompt(); await deferredPrompt.userChoice.catch(() => {}); deferredPrompt = null; return; }
      const wrap = document.createElement("div");
      wrap.innerHTML = `<div class="m-body app-how"><img src="assets/icons/icon-192.png" alt="" width="96" height="96"><div class="m-title"><h3>${esc(t("app.title"))}</h3></div><p></p></div>`;
      $("p", wrap).textContent = isIOS ? t("app.ios") : t("app.other");
      openModal(wrap);
    });
  }

  window.JUI = { get lang() { return lang; }, t, L, toast, esc, star };
  /* ---------- التشغيل ---------- */
  function renderAll() {
    computeOccasions();
    renderOccasions(); renderGovList(); renderSounds(); renderGallery(); renderTeam(); renderSources();
    fillGovSelect(); renderWall();
    tick(); drawCard(); observeReveals();
    if (started) { /* تبقى المحادثة */ renderQuick(); }
  }
  $("#year").textContent = new Date().getFullYear();
  buildMap();
  applyLang();
  hangLanterns();
  starSky($("#heroSky"));
  starSky($("#wallSky"), { count: 140, top: 1 });
  if ($("#wallGrid")) loadWall();
  initCard();

  // إيقاف فيديو الخلفية إذا المستخدم يفضّل حركة أقل
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { const v = $("#heroVideo"); if (v) { v.removeAttribute("autoplay"); v.pause(); } }
})();
