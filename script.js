/* =========================================================
   ✏️  CUSTOMIZE EVERYTHING HERE — no other file needs editing
   ========================================================= */
const CONFIG = {
  name: "Anany",
  from: "The ones who are always yours",          // shown in the letter signature, finale and footer
  dob: "2007-12-11T23:15:00+05:30",         // exact birth moment (IST). Drives the live age counters
  music: "assets/music/birthday-song.mp3",
  letter: [
    "Dear Anany,",
    "Nineteen. It sounds like just another number, but it's really a doorway. You walked up to it as one person, and you're stepping through as someone a little taller, a little wiser and a lot more yourself.",
    "This little corner of the internet was built for you, to say the things that are sometimes hard to say out loud: you matter, you are loved, and the people around you are proud of who you are becoming.",
    "Take your time. Pop a few balloons. Browse the frames of you. Then make a wish on your cake, because you've earned every single candle on it.",
    "May this year bring bigger dreams, braver choices, better days and people who always have your back. We'll be cheering, loudly, from the front row.",
    "Happy Birthday, Anany. ❤️"
  ],
  // 📸 Photos are auto-detected: just drop files named photo1, photo2, photo3 … (.jpg/.jpeg/.png/.webp) into assets/images/
  maxPhotos: 80,
  // Optional captions by photo number. Any photo without one gets a fun caption automatically.
  captions: {
    1: "Main character. Loading…", 2: "Kurta on. Aura maxed.", 3: "Hills called. He answered. Touch grass: ✅",
    4: "Tilak, folded arms, full confidence", 5: "Holi hai! Colours: 1, Shirt: 0", 6: "Same chaos, better lighting",
    7: "Golden hour does what it wants", 8: "Staring into the future. Or the Wi-Fi router.", 9: "Blazer on. Suddenly CEO.",
    10: "Where it all began: two kids, zero worries, infinite shararat", 11: "Mint tee, festival backdrop, full vibe", 12: "Studio mode: ON"
  },
  fallbackCaps: ["Another day, another frame", "Caught in 4K", "Candid, but make it cinematic", "Core memory unlocked", "Certified good vibes only", "Plot twist: still photogenic", "Main character moment", "Pose? Naturally.", "No filter needed", "Camera loves this one"],
  stickers: ["✨", "🎬", "🌟", "🔥", "💫", "😎", "🎉", "📸", "🌈", "💛"],
  // 💌 Family wishes — written in each person's voice. Swap in their REAL words (voice notes, texts) anytime.
  wishes: [
    { who: "Papa", role: "Father", emoji: "👨", c: "#4fc3f7",
      t: ["Beta, I don't say it often, but I watch you grow and my chest fills with pride.", "You started as the little boy who held my finger crossing the road. Now you walk ahead with your own head held high.", "Work hard, stay honest, and never be afraid to fail. Whatever happens, this house is always your home and I am always your biggest supporter.", "Khush raho, aabaad raho. Happy 19th, my son."] },
    { who: "Mummy", role: "Mother", emoji: "👩", c: "#ff7eb6",
      t: ["Mera bachcha, mera Anany. 19 saal ho gaye, but to me you are still the baby I rocked to sleep.", "Eat on time, sleep on time, and call me even when you have nothing to say. 😄", "I pray for you every single morning. May God keep every worry away from you and fill your life with happiness.", "You are my greatest blessing. Happy Birthday, jaan. ❤️"] },
    { who: "Bhaiya", role: "Elder Brother", emoji: "🧑", c: "#f6c453",
      t: ["Oye Anany, 19 already?! Still feels like yesterday I was stealing your chocolates and then blaming you for it. 😂", "Jokes aside: I'm proud of you, more than I ever show. You've turned into a really good human.", "Whatever you're chasing, go get it. I've got your back, always. And yes, the treat is on me today.", "Happy Birthday, chhote. Bhai hai na. 🤜🤛"] }
  ],
  reasons: ["Your smile changes the whole room.", "You're braver than you think.", "You're loyal to the people you love.", "You keep growing without losing yourself.", "Your curiosity never switches off.", "You make ordinary days brighter.", "You stand up for what's right.", "Your dreams are worth chasing.", "You're stronger than your worst day.", "You make your family complete.", "Your determination is a superpower.", "You care more than you let on.", "Your style is all your own.", "You're allowed to be a work in progress.", "You make people proud without even trying.", "Your future is genuinely exciting.", "You show up for people.", "You're a better human every year.", "You're simply, wonderfully Anany."],
  finale: [
    { t: "Happy Birthday, Anany!", c: "l" },
    { t: "19 years of you. 19 reasons to celebrate.", c: "l" },
    { t: "Whatever you dream of this year, go get it. We'll be cheering from the front row.", c: "l s" },
    { t: "With love, {from} ❤️", c: "l s" }
  ]
};

/* ========================= ENGINE ========================= */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches, small = () => innerWidth < 600;
const toast = m => { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(toast.id); toast.id = setTimeout(() => t.classList.remove("on"), 3200); };
const ph = t => "data:image/svg+xml," + encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='600' height='700'><rect width='600' height='700' fill='#1a1040'/><text x='300' y='350' fill='#f6c453' font-size='26' text-anchor='middle' font-family='sans-serif'>${t}</text></svg>`);

/* ---------- Audio: music + your sound files + synthesized extras ---------- */
let AC, muted = false, lastBoom = 0; const music = new Audio(CONFIG.music); music.loop = true; music.preload = "none"; music.volume = .5;
const FILES = { pop: ["assets/sounds/balloon-pop.mp3", .7], boom: ["assets/sounds/cracker.mp3", .4], win: ["assets/sounds/cracker.mp3", .45] };
const sfx = type => {
  if (muted) return;
  if (FILES[type]) { if ((type !== "pop") && Date.now() - lastBoom < 900) return; if (type !== "pop") lastBoom = Date.now(); const a = new Audio(FILES[type][0]); a.volume = FILES[type][1]; a.play().catch(() => {}); return; }
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const t = AC.currentTime;
    if (type === "puff") { const n = AC.sampleRate * .3, b = AC.createBuffer(1, n, AC.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n); const s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain(); s.buffer = b; f.type = "lowpass"; f.frequency.value = 900; g.gain.value = .35; s.connect(f).connect(g).connect(AC.destination); s.start(); return; }
    const o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = type === "tick" ? 740 : 520; g.gain.setValueAtTime(.08, t); g.gain.exponentialRampToValueAtTime(.001, t + .09); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + .1);
  } catch (e) {}
};
const playMusic = () => music.play().catch(() => toast("🎵 Add a song at assets/music/birthday-song.mp3"));
const syncPlay = () => { const p = !music.paused; document.body.classList.toggle("playing", p); $("#playBtn").textContent = p ? "⏸" : "▶"; $("#playBtn").setAttribute("aria-label", p ? "Pause music" : "Play music"); };
music.addEventListener("play", syncPlay); music.addEventListener("pause", syncPlay);
$("#playBtn").onclick = () => music.paused ? playMusic() : music.pause();
$("#muteBtn").onclick = () => { muted = !muted; music.muted = muted; $("#muteBtn").textContent = muted ? "🔇" : "🔊"; $("#muteBtn").setAttribute("aria-label", muted ? "Unmute" : "Mute all sound"); };
$("#vol").oninput = e => music.volume = +e.target.value;
document.addEventListener("click", e => { if (e.target.closest(".btn,.nav")) sfx("tick"); });

/* ---------- Starfield + shooting stars ---------- */
const bg = $("#bg"), bx = bg.getContext("2d"); let stars = [], shoot = [], W, H, scrollY = 0, mx = 0;
const sizeBg = () => { W = bg.width = innerWidth; H = bg.height = innerHeight; stars = Array.from({ length: Math.min(150, W / 6 | 0) }, () => ({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.5 + .3, z: Math.random() * .6 + .1, p: Math.random() * 6, g: Math.random() < .2 })); };
const drawBg = t => {
  bx.clearRect(0, 0, W, H);
  stars.forEach(s => { const y = ((s.y - scrollY * s.z * .25) % H + H) % H; bx.globalAlpha = .45 + .55 * Math.sin(t / 900 + s.p); bx.fillStyle = s.g ? "#f6c453" : "#fff"; bx.beginPath(); bx.arc(s.x + mx * s.z * 20, y, s.r, 0, 7); bx.fill(); });
  if (!RM) { if (Math.random() < .004) shoot.push({ x: Math.random() * W * .7, y: Math.random() * H * .4, l: 0 }); shoot = shoot.filter(s => s.l < 40); shoot.forEach(s => { s.l++; s.x += 12; s.y += 5; const g = bx.createLinearGradient(s.x, s.y, s.x - 90, s.y - 38); g.addColorStop(0, `rgba(255,233,168,${1 - s.l / 40})`); g.addColorStop(1, "transparent"); bx.globalAlpha = 1; bx.strokeStyle = g; bx.lineWidth = 2; bx.beginPath(); bx.moveTo(s.x, s.y); bx.lineTo(s.x - 90, s.y - 38); bx.stroke(); }); requestAnimationFrame(drawBg); }
};
sizeBg(); drawBg(0); addEventListener("resize", sizeBg);
addEventListener("scroll", () => { scrollY = pageYOffset; const m = document.documentElement.scrollHeight - innerHeight; $("#prog").style.width = (m > 0 ? scrollY / m * 100 : 0) + "%"; }, { passive: true });
addEventListener("pointermove", e => { if (e.pointerType !== "mouse") return; mx = e.clientX / W - .5; $("#glow").style.transform = `translate(${e.clientX + 999}px,${e.clientY}px)`; if (!RM && Math.random() < .3) { parts.push({ k: "f", x: e.clientX, y: e.clientY, vx: Math.random() - .5, vy: Math.random() * .6, c: "#ffe9a8", l: 28 }); go(); } });

/* ---------- Confetti & fireworks ---------- */
const fx = $("#fx"), fc = fx.getContext("2d"); let parts = [], run = false;
const sizeFx = () => { fx.width = innerWidth; fx.height = innerHeight; }; sizeFx(); addEventListener("resize", sizeFx);
const COLORS = ["#f6c453", "#ffe9a8", "#c58bff", "#ff7eb6", "#7fd6ff", "#fff"];
function confetti(x = innerWidth / 2, y = innerHeight / 3, n = 120) { if (RM) n = 20; for (let i = 0; i < n; i++) parts.push({ k: "c", x, y, vx: (Math.random() - .5) * 14, vy: Math.random() * -13 - 2, w: 6 + Math.random() * 6, h: 4 + Math.random() * 6, r: Math.random() * 6, vr: (Math.random() - .5) * .4, c: COLORS[i % 6], l: 220 }); go(); }
function firework(x = Math.random() * innerWidth, y = Math.random() * innerHeight * .5 + 40) { sfx("boom"); const c = COLORS[Math.random() * 6 | 0]; for (let i = 0; i < (RM ? 14 : 70); i++) { const a = Math.PI * 2 * i / 70, s = 2 + Math.random() * 4; parts.push({ k: "f", x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, c, l: 80 + Math.random() * 30 }); } go(); }
function go() { if (!run) { run = true; requestAnimationFrame(loop); } }
function loop() {
  fc.clearRect(0, 0, fx.width, fx.height); parts = parts.filter(p => p.l-- > 0);
  parts.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += p.k === "c" ? .35 : .06; p.vx *= .99; fc.globalAlpha = Math.min(1, p.l / 40); fc.fillStyle = p.c;
    if (p.k === "c") { p.r += p.vr; fc.save(); fc.translate(p.x, p.y); fc.rotate(p.r); fc.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); fc.restore(); } else { fc.shadowColor = p.c; fc.shadowBlur = 8; fc.beginPath(); fc.arc(p.x, p.y, 2, 0, 7); fc.fill(); fc.shadowBlur = 0; } });
  parts.length ? requestAnimationFrame(loop) : (run = false, fc.clearRect(0, 0, fx.width, fx.height));
}

/* ---------- Interactive balloons: tap to pop ---------- */
const BC = ["#ff5c8a", "#f6c453", "#9b6bff", "#4fc3f7", "#5ee6a8", "#ff9a4d"], BW = ["Happy Birthday!", "Cheers! 🥂", "19!", "Make a wish ✨", "Yay! 🎉", "Go Anany! 🔥", "Party time!"]; let popped = 0;
function spawn(init) {
  const b = document.createElement("button"), d = 12 + Math.random() * 10;
  b.className = "balloon"; b.tabIndex = -1; b.setAttribute("aria-hidden", "true");
  b.style.cssText = `--c:${BC[Math.random() * 6 | 0]};--d:${d}s;left:${4 + Math.random() * 86}%;` + (init && !RM ? `animation-delay:${-Math.random() * d * .8}s,0s;` : "") + (RM ? `bottom:${10 + Math.random() * 60}vh;` : "");
  b.addEventListener("pointerdown", e => { e.preventDefault(); pop(b); });
  b.addEventListener("animationend", e => e.animationName === "rise" && b.remove()); $("#balloons").append(b);
}
function pop(b) {
  if (b.dead) return; b.dead = 1; const r = b.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2; b.remove(); sfx("pop"); confetti(x, y, 26);
  const w = document.createElement("span"); w.className = "wishfly"; w.textContent = BW[Math.random() * BW.length | 0]; w.style.cssText = `left:${Math.min(Math.max(x, 90), innerWidth - 90)}px;top:${y}px`; $("#balloons").append(w); setTimeout(() => w.remove(), 2100);
  const pc = $("#popCount"); pc.hidden = false; pc.textContent = `🎈 ${++popped} popped`;
  if (popped === 19) { sfx("win"); toast("🎉 19 balloons for 19 years!"); [0, 350, 700].forEach(n => setTimeout(firework, n)); partyPopper(2); popped = 0; setTimeout(() => { pc.textContent = "🎈 0 popped"; }, 2200); }
}
for (let i = 0; i < (small() ? 4 : 7); i++) spawn(true);
setInterval(() => { if (!document.hidden && !RM && $$(".balloon").length < (small() ? 6 : 10)) spawn(); }, 2000);

/* ---------- Party popper: two cannons fire streamers + confetti ---------- */
function popperShot(x, y, ang, n = 70) {
  for (let i = 0; i < n; i++) {
    const a = ang + (Math.random() - .5) * .75, s = 9 + Math.random() * 15, streamer = i % 5 === 0;
    parts.push({ k: "c", x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, w: streamer ? 3 : 6 + Math.random() * 6, h: streamer ? 16 + Math.random() * 16 : 4 + Math.random() * 6, r: Math.random() * 6, vr: (Math.random() - .5) * .5, c: COLORS[i % 6], l: 200 + Math.random() * 60 });
  }
  go();
}
function partyPopper(rounds = 3) {
  const w = innerWidth, h = innerHeight;
  [["🎉", 0, 1], ["🎉", 1, -1]].forEach(([e, side, dir]) => {
    const c = document.createElement("span"); c.className = "cannon " + (side ? "r" : "l"); c.textContent = e; document.body.append(c); setTimeout(() => c.remove(), 1800);
  });
  const shots = RM ? 1 : rounds;
  for (let r = 0; r < shots; r++) setTimeout(() => { sfx("boom"); popperShot(12, h - 12, -Math.PI / 3.1); popperShot(w - 12, h - 12, -Math.PI + Math.PI / 3.1); }, r * 420);
}
/* tiny sparkle burst wherever you tap the page */
addEventListener("pointerdown", e => { if (RM || e.target.closest("button,input,a,canvas,#lb,#finale")) return; for (let i = 0; i < 8; i++) { const a = Math.PI * 2 * i / 8; parts.push({ k: "f", x: e.clientX, y: e.clientY, vx: Math.cos(a) * 2.2, vy: Math.sin(a) * 2.2, c: COLORS[i % 6], l: 34 }); } go(); });
/* ---------- Enter ---------- */
$("#enter").onclick = () => { document.body.classList.remove("locked"); $("#main").hidden = false; sfx("win"); partyPopper(3); confetti(innerWidth / 2, innerHeight / 2, 90); playMusic(); setTimeout(() => $("#letter").scrollIntoView({ behavior: RM ? "auto" : "smooth" }), 400); observe(); };

/* ---------- Build content ---------- */
$("#letterBox").innerHTML = CONFIG.letter.map(p => `<p>${p.split(" ").map(w => `<span class="word">${w}</span>`).join(" ")}</p>`).join("") + `<p class="sig"><span class="word">— ${CONFIG.from}</span></p>`;
$("#stats").innerHTML = `
  <div class="glass stat rv"><b id="ageY">–</b><span>Years of Anany</span></div>
  <div class="glass stat rv"><b id="ageD">–</b><span>Days on this planet</span></div>
  <div class="glass stat live rv"><div class="clk"><div><b id="ageH">--</b><small>hours</small></div><i>:</i><div><b id="ageM">--</b><small>minutes</small></div><i>:</i><div><b id="ageS">--</b><small>seconds</small></div></div><span>…and counting, live, since 11:15 PM · 11 Dec 2007<br><em id="ageT"></em></span></div>`;
{ const dob = new Date(CONFIG.dob), p2 = n => String(n).padStart(2, "0");
  const tick = () => {
    const now = new Date(), ms = now - dob, d = Math.floor(ms / 864e5), rem = ms - d * 864e5;
    let y = now.getFullYear() - dob.getFullYear(); const bd = new Date(now.getFullYear(), 11, 11); if (now < new Date(bd.getFullYear(), 11, 11)) y--;
    $("#ageY").textContent = y; $("#ageD").textContent = d.toLocaleString("en-IN");
    $("#ageH").textContent = p2(Math.floor(rem / 36e5)); $("#ageM").textContent = p2(Math.floor(rem % 36e5 / 6e4)); $("#ageS").textContent = p2(Math.floor(rem % 6e4 / 1e3));
    $("#ageT").textContent = `${Math.floor(ms / 36e5).toLocaleString("en-IN")} hours lived so far`;
  };
  tick(); setInterval(tick, 1000); }
const FROM = ["translate(-120vw,0) rotate(-40deg)", "translate(120vw,0) rotate(40deg)", "translate(0,-90vh) rotate(180deg) scale(.3)", "translate(0,90vh) rotate(-200deg)", "scale(0) rotate(540deg)", "perspective(600px) rotateY(100deg) scale(.5)", "translate(-60vw,-60vh) rotate(90deg) scale(2)", "translate(60vw,60vh) rotate(-90deg) scale(.2)"];
const TAPE = ["#ffd86b", "#ff9ec7", "#8fd9ff", "#b9f2c1"], ROT = [-5, 3.5, -2.5, 5, -4, 2.5, -3, 4.5, -2, 3, -4.5, 2];
CONFIG.photos = [];
const EXTS = ["jpeg", "jpg", "png", "webp"];
const probe = n => new Promise(res => { let k = 0; const t = () => { if (k >= EXTS.length) return res(null); const src = `assets/images/photo${n}.${EXTS[k++]}`, im = new Image(); im.onload = () => res({ n, src, w: im.naturalWidth, h: im.naturalHeight }); im.onerror = t; im.src = src; }; t(); });
async function loadPhotos() {
  const found = [];
  for (let s = 1; s <= CONFIG.maxPhotos; s += 10) { const ok = (await Promise.all(Array.from({ length: 10 }, (_, i) => probe(s + i)))).filter(Boolean); found.push(...ok); if (!ok.length) break; }
  CONFIG.photos = found.sort((a, b) => a.n - b.n).map((p, i) => { const r = p.w / p.h; return { src: p.src, cap: CONFIG.captions[p.n] || CONFIG.fallbackCaps[i % CONFIG.fallbackCaps.length], l: r > 1.25 ? "wide" : r < .95 ? "tall" : "sq", st: CONFIG.stickers[i % CONFIG.stickers.length] }; });
  renderGallery();
}
function renderGallery() {
  $("#mas").innerHTML = CONFIG.photos.map((p, i) => `<figure class="ph ${p.l} rv" style="--from:${FROM[i % 8]};--r:${ROT[i % 12]}deg;--tp:${TAPE[i % 4]};--d:${(i % 3 * .12).toFixed(2)}s"><button data-i="${i}" aria-label="Open photo: ${p.cap}"><span class="pic"><img loading="lazy" decoding="async" src="${p.src}" alt="${p.cap}"></span><span class="cap">${p.cap}</span></button><i class="tape" aria-hidden="true"></i><i class="stk" aria-hidden="true">${p.st || ""}</i></figure>`).join("");
  $$(".ph button").forEach(b => b.onclick = () => { lastFocus = b; lb.hidden = false; showLb(+b.dataset.i); $("#lbClose").focus(); });
  window.__io && $$(".ph.rv").forEach(el => window.__io.observe(el));
}
$("#wall").innerHTML = CONFIG.wishes.map((w, i) => `<article class="wish glass" style="--c:${w.c}" id="wish${i}" aria-label="Wish from ${w.who}"><header><span class="av">${w.emoji}</span><div><b>${w.who}</b><small>${w.role}</small></div></header><div class="bub">${w.t.map(m => `<p>${m}</p>`).join("")}</div><footer>❤️ sent with love</footer></article>`).join("");
$("#wtabs").innerHTML = CONFIG.wishes.map((w, i) => `<button role="tab" aria-selected="${i === 0}" data-w="${i}" style="--c:${w.c}"><span>${w.emoji}</span>${w.who}</button>`).join("");
{ const wall = $("#wall"), tabs = $$("#wtabs button"); let wi = 0;
  const mark = i => { wi = i; tabs.forEach((t, k) => t.setAttribute("aria-selected", k === i)); };
  tabs.forEach((t, i) => t.onclick = () => { mark(i); wall.children[i].scrollIntoView({ behavior: RM ? "auto" : "smooth", inline: "center", block: "nearest" }); });
  wall.addEventListener("scroll", () => { const i = Math.round(wall.scrollLeft / (wall.children[0].offsetWidth + 14)); if (i !== wi && tabs[i]) mark(i); }, { passive: true });
  const wio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("on"); } }), { threshold: .35, root: wall }); [...wall.children].forEach(c => wio.observe(c)); }
$("#rgrid").innerHTML = CONFIG.reasons.map((r, i) => `<div class="glass rs rv"><b>${i + 1}</b>${r}</div>`).join("");
$("#madeBy").textContent = CONFIG.from;
$("#share").onclick = async () => { const d = { title: "Happy 19th Birthday, Anany! 🎂", text: "Come celebrate Anany's birthday!", url: location.href }; try { navigator.share ? await navigator.share(d) : (await navigator.clipboard.writeText(location.href), toast("🔗 Link copied. Send it to everyone!")); } catch (e) {} };

/* ---------- Lightbox (swipe + keys) ---------- */
let li = 0, lastFocus; const lb = $("#lb");
const showLb = i => { li = (i + CONFIG.photos.length) % CONFIG.photos.length; const p = CONFIG.photos[li], im = $("#lbImg"); im.src = p.src; im.alt = p.cap; $("#lbCap").textContent = `${li + 1}/${CONFIG.photos.length} · ${p.cap}`; };
const closeLb = () => { lb.hidden = true; lastFocus && lastFocus.focus(); };
loadPhotos();
$("#lbClose").onclick = closeLb; $("#lbPrev").onclick = () => showLb(li - 1); $("#lbNext").onclick = () => showLb(li + 1); lb.onclick = e => e.target === lb && closeLb();
let tx = 0; lb.addEventListener("touchstart", e => tx = e.touches[0].clientX, { passive: true });
lb.addEventListener("touchend", e => { const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 50) showLb(li + (d < 0 ? 1 : -1)); });

/* ---------- Finale: opens by itself after the candles go out ---------- */
let fin;
function openFinale() {
  $("#finale").hidden = false; $("#closeFinale").focus();
  $("#finaleText").innerHTML = CONFIG.finale.map((l, i) => `<p class="${l.c}" style="animation-delay:${.5 + i * 1.3}s">${l.t.replace("{from}", CONFIG.from)}</p>`).join("");
  sfx("win"); partyPopper(2); confetti(innerWidth / 2, innerHeight / 2, 200); firework(); clearInterval(fin); fin = setInterval(() => { firework(); confetti(Math.random() * innerWidth, 0, 30); }, 1400);
}
const closeFin = () => { $("#finale").hidden = true; clearInterval(fin); };
$("#closeFinale").onclick = closeFin; $("#replay").onclick = openFinale;
addEventListener("keydown", e => { if (e.key === "Escape") { closeFin(); lb.hidden || closeLb(); } if (!lb.hidden) { if (e.key === "ArrowLeft") showLb(li - 1); if (e.key === "ArrowRight") showLb(li + 1); } });

/* ---------- Scroll reveals + counters ---------- */
function observe() {
  const io = window.__io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; const el = e.target; io.unobserve(el);
    if (el.classList.contains("letter")) $$(".word", el).forEach((w, i) => setTimeout(() => w.classList.add("on"), RM ? 0 : i * 45));
    el.classList.add("on"); const n = $("b[data-n]", el);
    if (n) { const to = +n.dataset.n, t0 = performance.now(), tick = t => { const k = Math.min(1, (t - t0) / 1800); n.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))).toLocaleString(); k < 1 && requestAnimationFrame(tick); }; RM ? n.textContent = to.toLocaleString() : requestAnimationFrame(tick); }
  }), { threshold: .2 });
  $$(".rv,.letter").forEach(el => io.observe(el));
}

/* =========================================================
   🎂 3D CAKE (three.js, bundled locally in assets/vendor/)
   ========================================================= */
function build3D() {
  const stage = $("#cake3d"), cv = $("#cakeCv"); let R;
  if (!window.THREE) throw new Error("three.js missing");
  try { R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }); } catch (e) { throw new Error("WebGL unavailable"); }
  R.setPixelRatio(Math.min(devicePixelRatio, 2)); R.shadowMap.enabled = !small(); R.shadowMap.type = THREE.PCFSoftShadowMap; R.outputEncoding = THREE.sRGBEncoding; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.2;
  const S = new THREE.Scene(), cam = new THREE.PerspectiveCamera(36, 1, .1, 60), cake = new THREE.Group(); S.add(cake);
  S.add(new THREE.HemisphereLight(0xcdb8ff, 0x1a1040, .8));
  const key = new THREE.DirectionalLight(0xffe6c0, 1.3); key.position.set(4, 9, 6); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 25 }); key.shadow.bias = -.0004; S.add(key);
  const rim = new THREE.DirectionalLight(0x8a6bff, 1); rim.position.set(-5, 4, -6); S.add(rim);
  const glow = new THREE.PointLight(0xffb454, 1.6, 9, 2); glow.position.set(0, 4.6, 0); S.add(glow);
  const M = (c, r = .4, cc = .5, m = 0) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
  const lathe = (r, h, b = .12) => { const p = [new THREE.Vector2(0, 0), new THREE.Vector2(r, 0), new THREE.Vector2(r, h - b)]; for (let i = 1; i <= 6; i++) { const a = i / 6 * Math.PI / 2; p.push(new THREE.Vector2(r - b + Math.cos(a) * b, h - b + Math.sin(a) * b)); } p.push(new THREE.Vector2(0, h)); return new THREE.LatheGeometry(p, 80); };
  const add = (g, m, x = 0, y = 0, z = 0, p = cake) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; p.add(o); return o; };
  // table + gold plate
  const table = new THREE.Mesh(new THREE.CylinderGeometry(7, 7, .1, 64), M(0x120a2b, .3, .8, .2)); table.position.y = -.1; table.receiveShadow = true; S.add(table);
  add(lathe(3.1, .2, .08), M(0xf6c453, .25, .6, .9)); add(lathe(2.75, .24, .08), M(0xfff6e6, .3, .8));
  // tiers: [radius, height, y, frosting colour, drip colour]
  const T = [[2.1, 1.1, .24, 0x4a2316, 0xfff1da], [1.55, .95, 1.34, 0x9a62e0, 0xfff1da], [1.05, .8, 2.29, 0xffe9a8, 0x5a2b1b]]; const top = 3.09;
  T.forEach(([r, h, y, col, drip], k) => {
    add(lathe(r, h), M(col, .38, .55), 0, y);
    const ring = add(new THREE.TorusGeometry(r - .04, .1, 16, 80), M(drip, .3, .7), 0, y + h - .02); ring.rotation.x = Math.PI / 2;
    for (let i = 0; i < Math.round(r * 11); i++) { const a = i / Math.round(r * 11) * Math.PI * 2 + Math.random() * .2, L = .2 + Math.random() * .45; add(new THREE.CylinderGeometry(.075, .075, L, 10), M(drip, .3, .7), Math.cos(a) * (r + .01), y + h - L / 2 - .02, Math.sin(a) * (r + .01)); add(new THREE.SphereGeometry(.075, 10, 10), M(drip, .3, .7), Math.cos(a) * (r + .01), y + h - L - .02, Math.sin(a) * (r + .01)); }
    const pn = Math.round(r * 15), pe = new THREE.InstancedMesh(new THREE.SphereGeometry(.085, 12, 12), M(0xfff6e6, .15, 1, .6), pn), mt = new THREE.Matrix4();
    for (let i = 0; i < pn; i++) { const a = i / pn * Math.PI * 2; mt.setPosition(Math.cos(a) * (r + .03), y + .1, Math.sin(a) * (r + .03)); pe.setMatrixAt(i, mt); } pe.castShadow = true; cake.add(pe);
  });
  // lettered ribbon around the base tier
  const cvs = document.createElement("canvas"); cvs.width = 2048; cvs.height = 142; const cx = cvs.getContext("2d"); cx.fillStyle = "#2a1560"; cx.fillRect(0, 0, 2048, 142); cx.fillStyle = "#f6c453"; cx.font = "700 92px Georgia,serif"; cx.textAlign = "center"; cx.textBaseline = "middle"; cx.fillText("HAPPY BIRTHDAY ANANY  ✦  19  ✦", 1024, 76);
  const tex = new THREE.CanvasTexture(cvs); tex.encoding = THREE.sRGBEncoding; tex.anisotropy = 4; tex.wrapS = THREE.RepeatWrapping; tex.repeat.set(2, 1);
  add(new THREE.CylinderGeometry(2.125, 2.125, .46, 96, 1, true), new THREE.MeshStandardMaterial({ map: tex, roughness: .45, metalness: .1 }), 0, .72);
  // cherries on base tier, gold stars on middle tier, sprinkles
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; add(new THREE.CylinderGeometry(.16, .2, .08, 14), M(0xfff1da, .3, .7), Math.cos(a) * 1.82, 1.38, Math.sin(a) * 1.82); add(new THREE.SphereGeometry(.15, 20, 20), M(0xc3112e, .12, 1), Math.cos(a) * 1.82, 1.5, Math.sin(a) * 1.82); }
  for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2 + .3, s = add(new THREE.OctahedronGeometry(.13), M(0xf6c453, .25, 1, .3), Math.cos(a) * 1.28, 2.38, Math.sin(a) * 1.28); s.scale.y = 1.5; }
  const sp = new THREE.InstancedMesh(new THREE.CylinderGeometry(.025, .025, .14, 6), new THREE.MeshStandardMaterial({ roughness: .5 }), 110), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e4 = new THREE.Euler(), cl = new THREE.Color();
  for (let i = 0; i < 110; i++) { const a = Math.random() * 6.28, rr = 1.2 + Math.random() * .7; e4.set(Math.PI / 2, 0, Math.random() * 6.28); q.setFromEuler(e4); m4.compose(new THREE.Vector3(Math.cos(a) * rr, 1.36, Math.sin(a) * rr), q, new THREE.Vector3(1, 1, 1)); sp.setMatrixAt(i, m4); sp.setColorAt(i, cl.setHSL(Math.random(), .85, .6)); } cake.add(sp);
  // glow textures
  const rt = (c1, c2) => { const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d"), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, c1); g.addColorStop(1, c2); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); };
  const flameTex = rt("rgba(255,225,140,1)", "rgba(255,120,20,0)"), smokeTex = rt("rgba(220,220,230,.5)", "rgba(220,220,230,0)");
  // 19 candles: 1 centre + 6 inner + 12 outer
  const pos = [[0, 0]]; for (let i = 0; i < 6; i++) pos.push([Math.cos(i / 6 * 6.283) * .42, Math.sin(i / 6 * 6.283) * .42]); for (let i = 0; i < 12; i++) pos.push([Math.cos(i / 12 * 6.283 + .26) * .82, Math.sin(i / 12 * 6.283 + .26) * .82]);
  const cc = [0xff7eb6, 0xffe9a8, 0x9bd7ff, 0xc58bff], candles = [], hits = []; let left = 19; const smoke = [];
  pos.forEach(([x, z], i) => {
    const g = new THREE.Group(); g.position.set(x, top, z); cake.add(g);
    add(new THREE.CylinderGeometry(.05, .05, .64, 14), M(cc[i % 4], .35, .4), 0, .32, 0, g); add(new THREE.CylinderGeometry(.008, .008, .08), M(0x111111), 0, .68, 0, g);
    const f = new THREE.Group(); f.position.y = .78; g.add(f);
    const core = new THREE.Mesh(new THREE.SphereGeometry(.065, 12, 12), new THREE.MeshBasicMaterial({ color: 0xffe08a })); core.scale.y = 1.9; f.add(core);
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: flameTex, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false })); sprite.scale.set(.34, .46, 1); f.add(sprite);
    const hit = new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, 1.1), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = .5; hit.userData.i = i; g.add(hit); hits.push(hit);
    candles.push({ f, sprite, on: true, g });
  });
  // gold dust
  const dust = new THREE.Points((() => { const gm = new THREE.BufferGeometry(), a = []; for (let i = 0; i < 140; i++) a.push((Math.random() - .5) * 11, Math.random() * 6, (Math.random() - .5) * 11); gm.setAttribute("position", new THREE.Float32BufferAttribute(a, 3)); return gm; })(), new THREE.PointsMaterial({ color: 0xffe9a8, size: .05, transparent: true, opacity: .7 })); S.add(dust);
  // UI
  const label = () => $("#candleCount").textContent = left ? `${left} candle${left > 1 ? "s" : ""} to go` : "All 19 out. Your wish is on its way! 🌟";
  function blowOne(i) {
    const c = candles[i]; if (!c.on) return; c.on = false; c.f.visible = false; left--; label();
    for (let k = 0; k < 4; k++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: smokeTex, transparent: true, depthWrite: false })); s.position.copy(c.g.position).add(new THREE.Vector3((Math.random() - .5) * .1, .85 + k * .12, (Math.random() - .5) * .1)); s.scale.set(.25, .25, 1); s.userData = { v: .012 + Math.random() * .01, l: 1 }; cake.add(s); smoke.push(s); }
    if (!left) done();
  }
  function done() { sfx("win"); const r = stage.getBoundingClientRect(); confetti(r.left + r.width / 2, r.top + r.height / 3, 180); [0, 450, 900, 1350].forEach(t => setTimeout(firework, t)); toast("🎉 Happy Birthday, Anany!"); partyPopper(2); $("#blowAll").hidden = $("#mic").hidden = true; $("#replay").hidden = $("#relight").hidden = false; setTimeout(openFinale, 2200); }
  const blowAll = () => { sfx("puff"); candles.forEach((c, i) => c.on && setTimeout(() => blowOne(i), i * 90)); };
  $("#blowAll").onclick = blowAll;
  $("#relight").onclick = () => { candles.forEach(c => { c.on = true; c.f.visible = true; }); left = 19; label(); $("#blowAll").hidden = $("#mic").hidden = false; $("#replay").hidden = $("#relight").hidden = true; closeFin(); };
  $("#mic").onclick = async () => {
    try {
      const st = await navigator.mediaDevices.getUserMedia({ audio: true }), ac = new (window.AudioContext || window.webkitAudioContext)(), an = ac.createAnalyser(); an.fftSize = 512; ac.createMediaStreamSource(st).connect(an); const buf = new Uint8Array(an.fftSize); toast("🎤 Now blow on your mic!");
      const tick = () => { an.getByteTimeDomainData(buf); let s = 0; for (const v of buf) s += ((v - 128) / 128) ** 2; if (Math.sqrt(s / buf.length) > .2) { sfx("puff"); candles.map((c, i) => c.on ? i : -1).filter(i => i >= 0).slice(0, 3).forEach(blowOne); } left > 0 ? requestAnimationFrame(tick) : (st.getTracks().forEach(t => t.stop()), ac.close()); }; tick();
    } catch (e) { toast("Mic not available. Tap the candles instead!"); }
  };
  // camera + gestures
  let rotY = .5, vel = RM ? 0 : .004, el = .3, dist = 11, base = 11, moved = 0, pinch = 0; const pts = new Map(), ray = new THREE.Raycaster(), v2 = new THREE.Vector2();
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  cv.addEventListener("pointerdown", e => { cv.setPointerCapture(e.pointerId); pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); moved = 0; pinch = 0; });
  cv.addEventListener("pointermove", e => {
    const p = pts.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; moved += Math.abs(dx) + Math.abs(dy);
    if (pts.size === 2) { const o = [...pts.values()].find(q => q !== p), d0 = Math.hypot(p.x - o.x, p.y - o.y), d1 = Math.hypot(e.clientX - o.x, e.clientY - o.y); dist = clamp(dist * d0 / d1, base * .6, base * 1.4); }
    else { rotY += dx * .008; vel = dx * .008; if (e.pointerType === "mouse") el = clamp(el + dy * .004, .05, .75); }
    p.x = e.clientX; p.y = e.clientY;
  });
  const up = e => { const was = pts.size; pts.delete(e.pointerId); if (was === 1 && moved < 8 && e.type === "pointerup") { const r = cv.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(v2, cam); const h = ray.intersectObjects(hits.filter((_, i) => candles[i].on))[0]; if (h) { sfx("puff"); blowOne(h.object.userData.i); } } };
  cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
  $("#zin").onclick = () => dist = clamp(dist * .85, base * .6, base * 1.4); $("#zout").onclick = () => dist = clamp(dist * 1.15, base * .6, base * 1.4);
  const resize = () => { const w = stage.clientWidth, h = stage.clientHeight; R.setSize(w, h, false); cv.style.width = w + "px"; cv.style.height = h + "px"; cam.aspect = w / h; cam.updateProjectionMatrix(); const nb = w / h < 1.1 ? 11.5 : 10.5; dist *= nb / base; base = nb; };
  new ResizeObserver(resize).observe(stage); resize(); dist = base;
  // render loop (only while on screen)
  let vis = false, on = false; const clk = new THREE.Clock();
  function frame() {
    if (!vis) return on = false; requestAnimationFrame(frame); const t = clk.getElapsedTime();
    if (!pts.size) { rotY += vel; vel += (RM ? 0 : .003 - vel) * .03; } cake.rotation.y = rotY;
    cam.position.set(0, 2 + dist * Math.sin(el), dist * Math.cos(el)); cam.lookAt(0, 1.9, 0);
    let fl = 0; candles.forEach((c, i) => { if (!c.on) return; const k = 1 + .12 * Math.sin(t * 14 + i * 1.7) + .06 * Math.sin(t * 31 + i); c.f.scale.set(1 / k * .95 + .05, k, 1); c.f.position.x = .012 * Math.sin(t * 9 + i); c.sprite.material.opacity = .75 + .2 * Math.sin(t * 9 + i); fl++; });
    glow.intensity = .15 + 1.5 * fl / 19 + (fl ? .15 * Math.sin(t * 12) : 0); dust.rotation.y = t * .03;
    for (let i = smoke.length - 1; i >= 0; i--) { const s = smoke[i], u = s.userData; s.position.y += u.v; s.scale.multiplyScalar(1.012); u.l -= .012; s.material.opacity = Math.max(0, u.l * .6); if (u.l <= 0) { cake.remove(s); s.material.dispose(); smoke.splice(i, 1); } }
    R.render(S, cam);
  }
  new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis && !on) { on = true; frame(); } }, { threshold: .05 }).observe(stage);
}

/* ---- Startup: local three.js → CDN backup → 2D fallback, so a cake ALWAYS works ---- */
async function initCake() {
  if (!window.THREE) await new Promise(r => { const s = document.createElement("script"); s.src = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"; s.onload = s.onerror = r; document.head.append(s); setTimeout(r, 5000); });
  try { build3D(); } catch (e) { console.warn("3D cake fallback:", e); fallback2D(); }
}
function fallback2D() {
  const stage = $("#cake3d"); stage.classList.remove("nogl"); const old = $("#cakeCv"), cv = old.cloneNode(); old.replaceWith(cv);
  const x = cv.getContext("2d"), on = Array(19).fill(true); let left = 19, w = 0, h = 0, vis = true, sm = [];
  $("#zin").hidden = $("#zout").hidden = $("#mic").hidden = true; $("#cake .sub").textContent = "Tap a candle to blow it out, or use the big button.";
  const size = () => { const d = Math.min(devicePixelRatio, 2); w = stage.clientWidth; h = stage.clientHeight; cv.width = w * d; cv.height = h * d; cv.style.width = w + "px"; cv.style.height = h + "px"; x.setTransform(d, 0, 0, d, 0, 0); };
  new ResizeObserver(size).observe(stage); size();
  const cp = i => i < 10 ? [w * (.36 + .28 * i / 9), h * .3] : [w * (.38 + .24 * (i - 10) / 8), h * .37];
  const tier = (cx, y, tw, th, c1, c2) => { const g = x.createLinearGradient(0, y, 0, y + th); g.addColorStop(0, c1); g.addColorStop(1, c2); x.fillStyle = g; x.beginPath(); x.roundRect(cx - tw / 2, y, tw, th, 14); x.fill(); x.fillStyle = "#fff4e0"; for (let k = 0; k < 9; k++) { x.beginPath(); x.arc(cx - tw / 2 + tw * (k + .5) / 9, y + 4, tw / 24, 0, Math.PI); x.fill(); } };
  const label = () => $("#candleCount").textContent = left ? `${left} candle${left > 1 ? "s" : ""} to go` : "All 19 out. Your wish is on its way! 🌟";
  const blow = i => { if (!on[i]) return; on[i] = false; left--; label(); sfx("puff"); const [px, py] = cp(i); sm.push({ x: px, y: py - 20, l: 1 }); if (!left) { sfx("win"); const r = stage.getBoundingClientRect(); confetti(r.left + r.width / 2, r.top + r.height / 3, 180); [0, 450, 900].forEach(t => setTimeout(firework, t)); partyPopper(2); toast("🎉 Happy Birthday, Anany!"); $("#blowAll").hidden = true; $("#replay").hidden = $("#relight").hidden = false; setTimeout(openFinale, 2200); } };
  $("#blowAll").onclick = () => { sfx("puff"); on.forEach((o, i) => o && setTimeout(() => blow(i), i * 90)); };
  $("#relight").onclick = () => { on.fill(true); left = 19; label(); $("#blowAll").hidden = false; $("#replay").hidden = $("#relight").hidden = true; closeFin(); };
  cv.addEventListener("pointerup", e => { const r = cv.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top; let b = -1, bd = 26; on.forEach((o, i) => { if (!o) return; const [cx, cy] = cp(i), d = Math.hypot(px - cx, py - cy + 14); if (d < bd) { bd = d; b = i; } }); if (b >= 0) blow(b); });
  new IntersectionObserver(es => vis = es[0].isIntersecting).observe(stage);
  const cols = ["#ff7eb6", "#ffe9a8", "#9bd7ff", "#c58bff"];
  (function draw(t) {
    requestAnimationFrame(draw); if (!vis || !w) return; x.clearRect(0, 0, w, h); const cx = w / 2;
    x.fillStyle = "#f6c453"; x.beginPath(); x.ellipse(cx, h * .88, w * .4, h * .06, 0, 0, 7); x.fill(); x.fillStyle = "#fff6e6"; x.beginPath(); x.ellipse(cx, h * .87, w * .36, h * .045, 0, 0, 7); x.fill();
    tier(cx, h * .68, w * .62, h * .19, "#6b3a26", "#3b1a0f"); tier(cx, h * .52, w * .46, h * .17, "#b98af0", "#7a45c2"); tier(cx, h * .39, w * .3, h * .14, "#fff1c4", "#f6c453");
    x.fillStyle = "#f6c453"; x.font = `700 ${w * .035}px Georgia,serif`; x.textAlign = "center"; x.fillText("HAPPY BIRTHDAY ANANY ✦ 19", cx, h * .79);
    on.forEach((o, i) => { const [px, py] = cp(i); x.fillStyle = cols[i % 4]; x.fillRect(px - 3, py - 4, 6, 30); if (o) { const f = 1 + .15 * Math.sin(t / 90 + i), g = x.createRadialGradient(px, py - 14, 0, px, py - 14, 16); g.addColorStop(0, "rgba(255,230,140,1)"); g.addColorStop(1, "rgba(255,120,20,0)"); x.fillStyle = g; x.beginPath(); x.ellipse(px, py - 12, 7, 14 * f, 0, 0, 7); x.fill(); } });
    sm = sm.filter(s => s.l > 0); sm.forEach(s => { s.y -= .6; s.l -= .012; x.fillStyle = `rgba(230,230,240,${s.l * .5})`; x.beginPath(); x.arc(s.x, s.y, 7 + (1 - s.l) * 8, 0, 7); x.fill(); });
  })(0);
}
document.readyState === "loading" ? addEventListener("DOMContentLoaded", initCake) : initCake();
