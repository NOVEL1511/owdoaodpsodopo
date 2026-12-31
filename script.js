/* ========= UBAH BAGIAN INI SAJA ========= */
const CONFIG = {
  senderName: "Novel",
  recipientNickname: "Aku",          // contoh: "Sayang". Kosong = "ku"
  countdownDate: "2027-01-01T00:00:00", // waktu lokal perangkat
  message: "Satu tahun telah berlalu, dan meski malam ini aku tak bisa menggenggam tanganmu, aku harap kamu tahu bahwa kamu masih orang yang kuinginkan di sisiku saat tahun yang baru dimulai.",
  captions: [
    "Senyum favoritku.", "Salah satu momen paling bahagiaku.", "Andai aku bisa mengulang hari ini.",
    "Setiap momen kecil itu berarti.", "Kamu membuat hari biasa jadi istimewa.", "Kenangan yang layak disimpan selamanya.",
    "Jarak pun tak bisa menghapus ini.", "Dan masih banyak kenangan yang akan datang."
  ],
  // Paragraf dipisahkan oleh satu baris kosong. {name} = nama pengirim.
  letter: `Sayangku,

Satu tahun lagi akan segera berakhir, dan aku ingin meluangkan waktu sejenak untuk mengatakan betapa bersyukurnya aku memilikimu dalam hidupku.

Kadang aku berharap keadaannya berbeda. Aku ingin ada di sampingmu, menggenggam tanganmu, menatap matamu, dan menyambut tahun baru bersama, bukan terpisah oleh jarak.

Namun meski jarak membentang di antara kita, kamu tak pernah berhenti menjadi bagian penting dari hari-hariku.

Terima kasih sudah bertahan, mencintaiku, bersabar denganku, dan mencerahkan hari-hariku dengan cara yang mungkin bahkan tak kamu sadari.

Aku tahu kita tidak sempurna. Kita pernah berbeda pendapat, salah paham, dan melewati masa sulit. Tapi aku harap kita terus belajar, bertumbuh, saling memaafkan, dan saling memilih.

Di tahun baru ini, aku tak butuh semuanya sempurna. Aku hanya berharap kita punya lebih banyak alasan untuk tersenyum, kenangan untuk diciptakan, mimpi untuk dikejar, dan semoga lebih banyak kesempatan untuk akhirnya bersama.

Aku ingin terus membuatmu merasa dicintai, dihargai, dan istimewa.

Sejauh apa pun kita malam ini, ingatlah bahwa ada seseorang yang sedang memikirkanmu dan hanya mengharapkan kebahagiaanmu.

Terima kasih sudah menjadi bagian dari ceritaku.

Aku mencintaimu, dan semoga ini hanyalah satu lagi bab indah dalam perjalanan kita bersama.

Selamat Tahun Baru, Netanya Quaneisha Gumabo Tercinta.

Selamanya milikmu,
Novel ❤️`,
  cards: [
    ["heart","Lebih Banyak Cinta","Aku berjanji akan terus memilihmu, setiap hari.","Hari ini, esok, dan seterusnya."],
    ["plane","Lebih Sering Bertemu","Suatu hari, tak ada lagi layar di antara kita. Hanya kamu dan aku.","Aku sudah membayangkan pelukan pertama itu."],
    ["camera","Lebih Banyak Kenangan","Lebih banyak tawa, petualangan, dan momen indah bersama.","Sisakan ruang di galerimu."],
    ["infinity","Tetap Kita","Melewati setiap musim, jarak, dan tantangan.","Selalu kita."]
  ]
};
/* ======================================== */

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const go = id => $("#" + id).scrollIntoView({ behavior: calm ? "auto" : "smooth" });
document.documentElement.classList.add("js");

$("#msg").textContent = CONFIG.message;
$("#nick").textContent = CONFIG.recipientNickname ? " " + CONFIG.recipientNickname : "ku";
$$(".sender").forEach(e => e.textContent = CONFIG.senderName);
$$("[data-go]").forEach(b => b.onclick = () => go(b.dataset.go));

/* Foto & lightbox */
const box = $("#box");
CONFIG.captions.forEach((cap, i) => {
  const b = el("button", "pola r"), ph = el("span", "ph"), img = new Image(), file = `photo${i + 1}.jpg`;
  img.alt = cap;
  img.onerror = () => ph.replaceChildren(el("span", "", `Foto ${i + 1}\nMasukkan\n${file}`));
  img.src = "assets/images/" + file;
  ph.append(img); b.append(ph, cap);
  b.onclick = () => {
    if (!ph.querySelector("img")) return;
    box.querySelector("img").src = img.src; box.querySelector("img").alt = cap;
    box.querySelector("p").textContent = cap; box.showModal();
  };
  $("#album").append(b);
});
box.onclick = e => { if (e.target.tagName !== "IMG") box.close(); };

/* Kartu janji */
const ICONS = {
  heart: "M12 20S3 14.500 3 8.500C3 4 9 3 12 7c3-4 9-3 9 1.500 0 6-9 11.500-9 11.500z",
  plane: "M2 12l20-8-6 17-4-7zM12 14L22 4",
  camera: "M3 7h4l2-3h6l2 3h4v13H3zM12 10a3.500 3.500 0 100 7 3.500 3.500 0 000-7z",
  infinity: "M12 12c-5-7-10-5-10 0s5 7 10 0 10-5 10 0-5 7-10 0z"
};
CONFIG.cards.forEach(([icon, title, text, extra]) => {
  const c = el("button", "card r");
  c.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[icon]}"/></svg>`;
  c.append(el("h3", "", title), el("p", "", text), el("em", "", extra));
  c.setAttribute("aria-expanded", "false");
  c.onclick = () => c.setAttribute("aria-expanded", c.getAttribute("aria-expanded") !== "true");
  $("#cards").append(c);
});

/* Surat */
const paras = CONFIG.letter.replace("{name}", CONFIG.senderName).split(/\n\s*\n/).map(t => el("p", "", t));
$("#letter").append(...paras);
let timer, shown = 0;
const showAll = () => { clearInterval(timer); paras.forEach(p => p.classList.add("in")); shown = paras.length; $("#readall").hidden = true; };
$("#readall").onclick = showAll;
new IntersectionObserver((es, o) => {
  if (!es[0].isIntersecting) return;
  o.disconnect();
  if (calm) return showAll();
  const next = () => { if (shown < paras.length) paras[shown++].classList.add("in"); else showAll(); };
  next(); timer = setInterval(next, 1300);
}, { threshold: .1 }).observe($("#letter"));

/* Reveal & titik navigasi */
const reveal = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); reveal.unobserve(e.target); }
}), { threshold: .12 });
$$(".r").forEach(e => reveal.observe(e));
const visible = new Set();
const spy = new IntersectionObserver(es => es.forEach(e => {
  e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id);
  if (e.isIntersecting) $$("#dots button").forEach(d => d.classList.toggle("on", d.dataset.id === e.target.id));
}), { rootMargin: "-45% 0px -45% 0px" });
$$("section").forEach((s, i) => {
  const d = el("button"); d.dataset.id = s.id; d.setAttribute("aria-label", "Bagian " + (i + 1));
  d.onclick = () => go(s.id); $("#dots").append(d); spy.observe(s);
});

/* Audio */
const bgm = $("#bgm"), voice = $("#voice");
let wantMusic = false, noMusic = false, noVoice = false, toastTimer;
const toast = t => { const e = $("#toast"); e.textContent = t; e.style.display = "block"; clearTimeout(toastTimer); toastTimer = setTimeout(() => e.style.display = "none", 4000); };
const missingMusic = () => toast("Musik belum ada: assets/audio/background-music.mp3");
bgm.onerror = () => { noMusic = true; wantMusic = false; };
bgm.src = "assets/audio/background-music.mp3";
bgm.volume = .45;
const playMusic = () => { wantMusic = true; bgm.play().catch(() => {}); };
bgm.onplay = () => { $("#music").classList.add("on"); $("#mbtn").setAttribute("aria-pressed", "true"); $("#mbtn").setAttribute("aria-label", "Jeda musik"); };
bgm.onpause = () => { $("#music").classList.remove("on"); $("#mbtn").setAttribute("aria-pressed", "false"); $("#mbtn").setAttribute("aria-label", "Putar musik"); };
$("#mbtn").onclick = () => {
  if (noMusic) return missingMusic();
  if (!bgm.paused) { wantMusic = false; bgm.pause(); }
  else { voice.pause(); playMusic(); }
};
$("#vol").oninput = e => bgm.volume = e.target.value;

for (let i = 0; i < 32; i++) {
  const bar = el("i"); bar.style.height = 14 + Math.abs(Math.sin(i * .7)) * 46 + "px";
  bar.style.animationDelay = -(i % 7) * .13 + "s"; $("#wave").append(bar);
}
const fmt = s => isFinite(s) ? Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0") : "0:00";
const update = () => {
  $("#time").textContent = fmt(voice.currentTime) + " / " + fmt(voice.duration);
  $("#seek").value = voice.duration ? voice.currentTime / voice.duration * 1000 : 0;
};
voice.onerror = () => { noVoice = true; $("#vmiss").hidden = false; };
voice.onloadedmetadata = voice.ontimeupdate = update;
voice.src = "assets/audio/my-voice.mp3";
$("#vplay").onclick = () => {
  if (noVoice) return toast("Masukkan file my-voice.mp3 dulu.");
  if (voice.paused) { $("#video").pause(); bgm.pause(); voice.play().catch(() => {}); }
  else voice.pause();
};
const voiceUI = on => { $("#player").classList.toggle("playing", on); $("#vplay").textContent = on ? "❚❚" : "▶"; $("#vplay").setAttribute("aria-label", on ? "Jeda pesan suara" : "Putar pesan suara"); };
voice.onplay = () => voiceUI(true);
voice.onpause = () => voiceUI(false);
voice.onended = () => { voiceUI(false); if (wantMusic) playMusic(); };
$("#seek").oninput = e => { if (voice.duration) voice.currentTime = e.target.value / 1000 * voice.duration; };

/* Video */
const video = $("#video");
video.onerror = () => { video.hidden = true; $("#nvideo").hidden = false; };
video.src = "assets/videos/our-moment.mp4";
video.onplay = () => { voice.pause(); bgm.pause(); };
video.onpause = video.onended = () => { if (wantMusic && voice.paused) playMusic(); };

/* Amplop */
$("#open").onclick = () => {
  $("#open").disabled = true;
  $("#env").classList.add("open"); $("#flash").classList.add("on");
  if (!noMusic) playMusic();
  setTimeout(() => go("s2"), calm ? 200 : 2100);
};
$("#again").onclick = () => {
  $("#env").classList.remove("open"); $("#flash").classList.remove("on"); $("#open").disabled = false;
  video.pause(); voice.pause(); go("s1");
};

/* Countdown */
const target = new Date(CONFIG.countdownDate).getTime();
const tick = () => {
  const d = Math.floor((target - Date.now()) / 1000), c = $("#count");
  if (d <= 0) { c.textContent = "Tahun Baru Telah Tiba"; return clearInterval(clock); }
  c.replaceChildren(...[[d / 86400, "hari"], [d / 3600 % 24, "jam"], [d / 60 % 60, "menit"], [d % 60, "detik"]].map(([v, l]) => {
    const u = el("div", "", String(Math.floor(v)).padStart(2, "0")); u.append(el("small", "", l)); return u;
  }));
};
const clock = setInterval(tick, 1000); tick();

/* Langit: bintang, partikel emas, kembang api */
const cv = $("#sky"), g = cv.getContext("2d");
let W, H, stars, dust, sparks = [], last = 0, raf;
const R = Math.random;
function resize() {
  const dpr = Math.min(devicePixelRatio || 1, 1.5);
  W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
  stars = Array.from({ length: 110 }, () => [R() * W, R() * H, R() * 1.3 + .3, R() * 6]);
  dust = Array.from({ length: 24 }, () => [R() * W, R() * H, R() * 2 + 1, R() * .3 + .1]);
}
const dot = (x, y, r, color, a) => { g.globalAlpha = Math.max(a, 0); g.fillStyle = color; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
function burst(soft) {
  const x = W * (.15 + R() * .7), y = H * (.12 + R() * .35), color = ["#D8B66E", "#FFE7AE", "#F7F3EB"][R() * 3 | 0];
  for (let i = 0; i < (soft ? 24 : 46); i++) {
    const a = R() * 6.283, v = R() * (soft ? 1.6 : 2.8) + .4;
    sparks.push([x, y, Math.cos(a) * v, Math.sin(a) * v, soft ? .5 : 1, color]);
  }
}
function draw(t) {
  g.clearRect(0, 0, W, H);
  stars.forEach(s => dot(s[0], s[1], s[2], "#F7F3EB", calm ? .6 : .5 + .45 * Math.sin(t / 900 + s[3])));
  dust.forEach(p => {
    if (!calm) { p[1] -= p[3]; if (p[1] < 0) p[1] = H; }
    dot(p[0], p[1], p[2] * 3, "#D8B66E", .08); dot(p[0], p[1], p[2], "#D8B66E", .55);
  });
  if (calm) return;
  const party = visible.has("s2"), soft = visible.has("s7");
  if ((party || soft) && t - last > (party ? 900 : 2600)) { burst(!party); last = t; }
  sparks = sparks.filter(p => p[4] > 0);
  sparks.forEach(p => { p[0] += p[2]; p[1] += p[3]; p[2] *= .98; p[3] = p[3] * .98 + .025; p[4] -= .012; dot(p[0], p[1], 1.8, p[5], p[4]); });
  raf = requestAnimationFrame(draw);
}
resize(); raf = requestAnimationFrame(draw);
addEventListener("resize", () => { resize(); if (calm) draw(0); });
document.addEventListener("visibilitychange", () => { cancelAnimationFrame(raf); if (!document.hidden) raf = requestAnimationFrame(draw); });
