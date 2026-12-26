import { esc, stripTags, norm, akey, shuffle, diffWords } from "./util.js";
import { canListen, listen, evaluate, micError } from "./speech.js";
import { G, REVIEW } from "./grammar.js";
import { CHARS, SCENES, REACT } from "./world.js";
import { CHAPTERS } from "./story/index.js";

/* ============================ состояние ============================ */
const KEY = "omas-geheimnis-v1";
const fresh = () => ({ done: {}, words: [], phrases: [], clues: [], reviewed: [], tts: true });
let S = fresh();
try { S = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (_) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (_) {} };
let run = null;

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
function h(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
function bt(cls, label, fn) { const b = h("button", cls, label); b.type = "button"; b.onclick = fn; return b; }
function show(id) { $$(".screen").forEach(s => s.classList.toggle("on", s.id === id)); window.scrollTo(0, 0); }

/* перевод под иконкой i */
function info(ru) {
  const box = h("div", "tr", ru); box.hidden = true;
  const b = h("button", "info", "i"); b.type = "button"; b.title = "Перевод";
  b.onclick = e => { e.stopPropagation(); box.hidden = !box.hidden; b.classList.toggle("on", !box.hidden); };
  return [b, box];
}
function withInfo(cls, html, ru, extra) {
  const wrap = h("div"), row = h("div", "rowi");
  row.append(h("div", cls, html));
  if (extra) row.append(extra);
  if (ru) { const [b, box] = info(ru); row.append(b); wrap.append(row, box); } else wrap.append(row);
  return wrap;
}

/* ============================ звук ============================ */
let curAudio = null;
function stopAll() {
  if (curAudio) { const a = curAudio; curAudio = null; a.pause(); }
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  $$(".char.talking").forEach(c => c.classList.remove("talking"));
}
function speak(text, who) {
  who = who || "du"; stopAll();
  const a = new Audio(`audio/${akey(who, text)}.mp3`); curAudio = a;
  const el = $(`.char[data-who="${who}"]`);
  a.onplay = () => el && el.classList.add("talking");
  a.onended = a.onpause = () => el && el.classList.remove("talking");
  const fallback = () => {               // файла нет → голос браузера
    if (curAudio !== a) return; curAudio = null;
    if (!("speechSynthesis" in window)) return;
    const u = new SpeechSynthesisUtterance(stripTags(text)); u.lang = "de-DE"; u.rate = .92;
    const v = speechSynthesis.getVoices().find(v => /^de/i.test(v.lang)); if (v) u.voice = v;
    speechSynthesis.speak(u);
  };
  a.onerror = fallback;
  a.play().catch(e => { if (e && e.name !== "NotAllowedError") fallback(); });
}
const hoer = (text, who, label = "Hören") => bt("mini", "▶ " + label, () => speak(text, who));

/* ============================ сцена ============================ */
/* Картинка: сначала .webp, потом .png, иначе заглушка. */
function loadImg(img, base, onFail) {
  const exts = ["webp", "png"]; let i = 0;
  img.onerror = () => { i++; if (i < exts.length) img.src = `${base}.${exts[i]}`; else onFail(); };
  img.src = `${base}.${exts[0]}`;
}
function placeholderBg(id) {
  const sc = SCENES[id];
  return `<div class="bg-ph" style="background:linear-gradient(160deg,${sc.ph[0]},${sc.ph[1]})"><div class="bg-ph-t">${esc(sc.title)}</div><div class="bg-ph-s">Bild folgt</div></div>`;
}
function setBg(id) {
  run.bg = id;
  const box = $("#bg"); box.innerHTML = "";
  const img = new Image(); img.className = "bg-img"; img.alt = "";
  loadImg(img, `img/bg/${id}`, () => { box.innerHTML = placeholderBg(id); });
  box.append(img);
  renderSpots();
}
function charSvg(who, emo) {
  const c = CHARS[who];
  const mouth = { happy: "M-14,8 Q0,22 14,8", sad: "M-12,16 Q0,6 12,16", surprised: "", thinking: "M-10,12 L10,10", neutral: "M-12,10 Q0,16 12,10" }[emo] || "M-12,10 Q0,16 12,10";
  const m = emo === "surprised" ? `<ellipse cx="0" cy="12" rx="6" ry="8" fill="#7a2e2e"/>` : `<path d="${mouth}" stroke="#7a2e2e" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
  const brow = emo === "sad" ? "M-24,-17 l14,-6 M24,-17 l-14,-6" : emo === "surprised" ? "M-24,-28 q7,-5 14,0 M10,-28 q7,-5 14,0" : emo === "thinking" ? "M-24,-22 l14,-2 M10,-26 l14,2" : "M-24,-22 q7,-4 14,0 M10,-22 q7,-4 14,0";
  return `<svg viewBox="-100 -120 200 340" class="char-svg"><g>
    <path d="M-80,220 L-74,120 Q-66,80 -30,74 L30,74 Q66,80 74,120 L80,220Z" fill="${c.color}"/>
    <rect x="-13" y="44" width="26" height="34" fill="${c.skin}"/>
    <ellipse cx="0" cy="0" rx="50" ry="56" fill="${c.skin}"/>
    <path d="M-52,4 Q-58,-66 0,-64 Q58,-66 52,4 Q46,-34 0,-36 Q-46,-34 -52,4Z" fill="${c.hair}"/>
    <path d="${brow}" stroke="#4a3426" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <ellipse class="eye" cx="-17" cy="-8" rx="6" ry="${emo === "surprised" ? 8 : 7}" fill="#2b2119"/><ellipse class="eye" cx="17" cy="-8" rx="6" ry="${emo === "surprised" ? 8 : 7}" fill="#2b2119"/>
    <circle cx="-15" cy="-11" r="2" fill="#fff"/><circle cx="19" cy="-11" r="2" fill="#fff"/>
    <circle cx="-30" cy="10" r="8" fill="#ff8a7a" opacity=".3"/><circle cx="30" cy="10" r="8" fill="#ff8a7a" opacity=".3"/>
    <g class="mouth">${m}</g></g></svg>`;
}
function renderChars(speaking) {
  const box = $("#chars"); box.innerHTML = "";
  Object.entries(run.cast).filter(([who]) => !CHARS[who].voiceOnly).forEach(([who, st], i) => {
    const d = h("div", `char pos-${st.pos || (i ? "left" : "right")}${speaking && speaking !== who ? " dim" : ""}`);
    d.dataset.who = who;
    if (CHARS[who].scale) d.style.height = (76 * CHARS[who].scale) + "%";
    const img = new Image(); img.alt = CHARS[who].name; img.className = "char-img";
    loadImg(img, `img/char/${who}_${st.emo || "neutral"}`, () => { d.innerHTML = charSvg(who, st.emo); });
    d.append(img); box.append(d); charObserver.observe(d);
  });
  setTimeout(updateSpotVisibility, 60);
}
/* Точки за персонажем прячем (видимая часть картинки — середина по ширине). */
function updateSpotVisibility() {
  const rects = $$(".char").map(c => { const r = c.getBoundingClientRect(), dx = r.width * .16; return { l: r.left + dx, r: r.right - dx, t: r.top + r.height * .04, b: r.bottom }; });
  $$(".spot").forEach(sp => {
    const r = sp.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    sp.classList.toggle("covered", rects.some(c => x > c.l && x < c.r && y > c.t && y < c.b));
  });
}
window.addEventListener("resize", () => run && updateSpotVisibility());
const charObserver = new ResizeObserver(() => updateSpotVisibility());
setInterval(() => { if (run && $("#sGame").classList.contains("on")) updateSpotVisibility(); }, 500); // подстраховка
function renderSpots() {
  const box = $("#spots"); box.innerHTML = "";
  const sc = SCENES[run.bg]; if (!sc) return;
  sc.spots.forEach(sp => {
    const b = h("button", "spot" + (S.words.some(w => w.word === sp.word) ? " found" : ""));
    b.type = "button"; b.style.left = sp.x + "%"; b.style.top = sp.y + "%"; b.dataset.spot = sp.id;
    b.onclick = e => { e.stopPropagation(); spotClick(sp, b); };
    box.append(b);
  });
  setTimeout(updateSpotVisibility, 60);
}
function addWord(sp) { if (!S.words.some(w => w.word === sp.word)) { S.words.push({ art: sp.art, word: sp.word, ru: sp.ru, pl: sp.pl }); save(); } }
function wordPop(sp, extraHtml) {
  $$(".word-pop").forEach(x => x.remove());
  const p = h("div", "word-pop", `${extraHtml || ""}<div class="w"><span class="art ${sp.art}">${sp.art}</span> ${sp.word}</div><div class="x">Plural: ${sp.pl}</div>`);
  const tools = h("div", "tools"); tools.append(hoer(`${sp.art} ${sp.word}`, "du"));
  const [ib, ibox] = info(sp.ru); tools.append(ib); p.append(tools, ibox);
  p.style.left = Math.min(Math.max(sp.x, 14), 86) + "%"; p.style.top = sp.y + "%";
  if (sp.y < 30) p.classList.add("below");
  p.onclick = e => e.stopPropagation();
  $("#scene").append(p);
}
function spotClick(sp, b) {
  addWord(sp); b.classList.add("found");
  const st = run && CH().steps[run.idx];
  if (st && st.t === "find" && !run.st.done) {
    if (sp.id === st.spot) { run.st.done = true; wordPop(sp, `<div class="ok-mark">Richtig!</div>`); renderStep(); speak(`${sp.art} ${sp.word}`, "du"); }
    else { wordPop(sp, `<div class="no-mark">Nein, das ist ${sp.art === "der" ? "der" : sp.art === "die" ? "die" : "das"} ${sp.word}.</div>`); speak(`Nein, das ist ${sp.art} ${sp.word}.`, "narr"); }
    return;
  }
  wordPop(sp);
}
document.addEventListener("click", () => $$(".word-pop").forEach(x => x.remove()));

/* ============================ главы ============================ */
const CH = () => CHAPTERS[run.ch];
function isOpen(k) { return k === 0 || !!S.done[CHAPTERS[k - 1].id]; }

function renderHome() {
  stopAll(); run = null;
  const L = $("#chList"); L.innerHTML = "";
  CHAPTERS.forEach((c, k) => {
    const ready = !!c.steps, open = ready && isOpen(k);
    const b = h("button", "chcard" + (S.done[c.id] ? " done" : ""),
      `<div class="n">Kapitel ${k + 1}${S.done[c.id] ? " · " + "★".repeat(S.done[c.id]) : ""}</div><div class="t">${esc(c.title)}</div><div class="s">${ready ? esc(c.topic) : "Kommt bald"}</div>`);
    b.disabled = !open; b.onclick = () => startCh(k); L.append(b);
  });
  show("sHome");
}

function startCh(k) {
  run = { ch: k, idx: 0, mistakes: 0, cast: {}, last: null, st: {}, bg: null, speaker: null };
  $("#chTtl").innerHTML = `Kapitel ${k + 1} · ${esc(CHAPTERS[k].title)}<small>${esc(CHAPTERS[k].topic)}</small>`;
  syncToggles(); show("sGame"); renderStep();
}
function next() { run.idx++; run.st = {}; renderStep(); }
function nextBtn(label) { const b = bt("act", label || "Weiter →", next); b.id = "nextBtn"; return b; }
function actions(...els) { const a = h("div", "actions"); els.filter(Boolean).forEach(e => a.append(e)); return a; }
function addPhrase(de, ru) { de = stripTags(de); if (!S.phrases.some(p => p.de === de)) { S.phrases.push({ de, ru: stripTags(ru || "") }); save(); } }
function gLink(k) { return k && G[k] ? bt("glink", "Regel: " + G[k].t + " →", () => openModal("gram", k)) : null; }
function reactLine() { const who = run.speaker || Object.keys(run.cast)[0]; const c = CHARS[who]; if (!c) return ""; const arr = REACT[!!c.formal]; const r = arr[Math.floor(Math.random() * arr.length)]; if (S.tts) speak(r, who); return `<span class="react">${esc(c.name)}: „${r}“</span>`; }
function ctxBlock() {
  if (!run.last) return h("div");
  const c = CHARS[run.last.who], d = h("div", "ctx", `<div class="cn" style="color:${c.color}">${esc(c.name)}</div>`);
  const w = run.last.who, de = run.last.de;
  const pb = h("button", "info play", "▶"); pb.type = "button"; pb.title = "Hören"; pb.onclick = () => speak(de, w);
  d.append(withInfo("cd", de, run.last.ru, pb)); return d;
}

function renderStep() {
  const ch = CH(), st = ch.steps[run.idx];
  $("#prog").style.width = (run.idx / ch.steps.length * 100) + "%";
  if (!st) return endCh();
  // мгновенные шаги
  if (st.t === "bg") { setBg(st.id); return next(); }
  if (st.t === "show") { run.cast[st.who] = { emo: st.emo || "neutral", pos: st.pos }; renderChars(); return next(); }
  if (st.t === "hide") { delete run.cast[st.who]; renderChars(); return next(); }
  // короткое повторение правила перед первым заданием на него
  if (["choice", "build", "fill", "speak"].includes(st.t) && st.g && REVIEW[st.g] && !S.reviewed.includes(st.g)) return renderReview(st);

  $$(".doc-overlay").forEach(x => x.remove());
  const P = $("#panel"); P.innerHTML = ""; P.className = "panel";
  if (st.t === "narr") {
    run.speaker = null; renderChars();
    P.append(withInfo("narr", esc(st.de), st.ru), actions(hoer(st.de, "narr"), nextBtn()));
    if (S.tts) speak(st.de, "narr");
  }
  else if (st.t === "say") {
    if (!run.cast[st.who] && !CHARS[st.who].voiceOnly) run.cast[st.who] = { emo: st.emo || "neutral" };
    if (st.emo && run.cast[st.who]) run.cast[st.who].emo = st.emo;
    run.speaker = st.who; renderChars(st.who);
    run.last = { who: st.who, de: st.de, ru: st.ru };
    const c = CHARS[st.who];
    P.append(h("div", "who", esc(c.name)), withInfo("de", esc(st.de), st.ru), actions(hoer(st.de, st.who), nextBtn()));
    P.querySelector(".who").style.background = c.color;
    if (S.tts) speak(st.de, st.who);
  }
  else if (st.t === "choice") renderChoice(st, P);
  else if (st.t === "build") renderBuild(st, P);
  else if (st.t === "fill") renderFill(st, P);
  else if (st.t === "speak") renderSpeak(st, P);
  else if (st.t === "open") renderOpen(st, P);
  else if (st.t === "read") renderRead(st, P);
  else if (st.t === "find") renderFind(st, P);
  else if (st.t === "form") renderForm(st, P);
  else if (st.t === "clue") {
    const id = ch.id + "-" + run.idx;
    if (!S.clues.some(x => x.id === id)) { S.clues.push({ id, ch: run.ch, title: st.title, text: st.text, ru: st.ru }); save(); }
    P.append(clueCard("Neuer Hinweis · im Notizbuch", st), actions(hoer(st.title + ". " + stripTags(st.text), "narr"), nextBtn(run.idx === ch.steps.length - 1 ? "Kapitel beenden →" : "Weiter →")));
    if (S.tts) speak(st.title + ". " + stripTags(st.text), "narr");
  }
  const nb = $("#nextBtn"); if (nb) nb.focus({ preventScroll: true });
}

function clueCard(tag, c) { const n = h("div", "clue", `<div class="tagline">${tag}</div>`); n.append(withInfo("", `<h4>${esc(c.title)}</h4><p>${c.text}</p>`, c.ru)); return n; }

function renderReview(st) {
  const k = st.g, it = REVIEW[k], P = $("#panel"); P.innerHTML = "";
  const c = h("div", "rulecard", `<div class="rk">Kurz wiederholen</div><h4>${G[k].t}</h4><div class="rb">${it.b}</div>`);
  const ex = h("div", "rex");
  it.ex.forEach(([de, ru]) => { const d = h("button", "rexi", `${esc(de)}<small>${esc(ru)}</small>`); d.type = "button"; d.onclick = () => speak(de, "narr"); ex.append(d); });
  c.append(ex);
  const go = bt("act", "Alles klar →", () => { S.reviewed.push(k); save(); renderStep(); }); go.id = "nextBtn";
  P.append(c, actions(bt("act sec", "Ganze Regel", () => openModal("gram", k)), go)); go.focus({ preventScroll: true });
}

/* ---------- выбор ---------- */
function renderChoice(st, P) {
  P.append(ctxBlock(), st.prompt ? withInfo("prompt", esc(st.prompt), st.promptRu) : h("div", "prompt", "Was antwortest du?"));
  if (!run.st.order) run.st.order = shuffle(st.opts.map((_, i) => i));
  const box = h("div", "opts"), fbw = h("div"), act = h("div");
  run.st.order.forEach((oi, n) => {
    const o = st.opts[oi];
    const b = h("button", "opt", `<span class="k">${n + 1}</span><span>${esc(o.de)}</span>`); b.type = "button";
    b.onclick = () => {
      if (o.ok) {
        $$(".opt").forEach(x => { x.disabled = true; if (x !== b && !x.classList.contains("wrong")) x.classList.add("dim"); });
        b.classList.add("correct"); addPhrase(o.de, o.ru);
        fbw.innerHTML = ""; fbw.append(withInfo("fb ok", `<b>Richtig!</b>`, o.ru));
        act.innerHTML = ""; act.append(actions(hoer(o.de, "du"), nextBtn()));
        if (S.tts) speak(o.de, "du"); $("#nextBtn").focus({ preventScroll: true });
      } else {
        b.classList.add("wrong"); b.disabled = true; run.mistakes++;
        const f = h("div", "fb bad", reactLine() + (o.fb || "Не совсем, попробуй ещё раз."));
        const gl = gLink(o.g || st.g); if (gl) f.append(h("br"), gl);
        fbw.innerHTML = ""; fbw.append(f);
      }
    };
    box.append(b);
  });
  P.append(box, fbw, act);
}

/* ---------- собрать фразу ---------- */
function renderBuild(st, P) {
  if (!run.st.pool) Object.assign(run.st, { pool: shuffle([...st.tiles, ...(st.extra || [])].map((w, i) => ({ w, i }))), line: [], tries: 0, done: false });
  P.append(ctxBlock(), withInfo("prompt", esc(st.de), st.ru));
  const line = h("div", "bline"), pool = h("div", "pool"), fbw = h("div"), act = h("div");
  P.append(line, pool, fbw, act);
  const draw = () => {
    line.innerHTML = ""; pool.innerHTML = "";
    if (!run.st.line.length) line.append(h("span", "hint-txt", "Tipp die Wörter in der richtigen Reihenfolge an …"));
    run.st.line.forEach(t => line.append(bt("tile", esc(t.w), () => { if (run.st.done) return; run.st.line = run.st.line.filter(x => x !== t); run.st.pool.push(t); line.className = "bline"; draw(); })));
    run.st.pool.forEach(t => pool.append(bt("tile", esc(t.w), () => { if (run.st.done) return; run.st.pool = run.st.pool.filter(x => x !== t); run.st.line.push(t); line.className = "bline"; draw(); })));
  };
  const success = (said, shown) => {
    run.st.done = true; line.className = "bline ok"; draw(); addPhrase(said, st.ru);
    fbw.innerHTML = ""; fbw.append(withInfo("fb ok", shown ? `Richtig ist: <b>${esc(said)}</b>` : "<b>Richtig!</b>", st.ru));
    act.innerHTML = ""; act.append(actions(hoer(said, "du"), nextBtn()));
    if (S.tts) speak(said, "du"); $("#nextBtn").focus({ preventScroll: true });
  };
  const check = () => {
    const said = run.st.line.map(t => t.w).join(" ");
    if ((st.answers || [st.tiles.join(" ")]).some(a => norm(a) === norm(said))) return success(said);
    run.st.tries++; run.mistakes++; line.className = "bline bad";
    const f = h("div", "fb bad", reactLine() + (st.fb || "Порядок слов пока не тот."));
    const gl = gLink(st.g); if (gl) f.append(h("br"), gl);
    fbw.innerHTML = ""; fbw.append(f); drawAct();
  };
  const drawAct = () => {
    act.innerHTML = "";
    act.append(actions(
      bt("act sec", "Zurücksetzen", () => { run.st.pool = run.st.pool.concat(run.st.line); run.st.line = []; line.className = "bline"; draw(); }),
      run.st.tries >= 2 ? bt("act sec", "Lösung zeigen", () => success(st.tiles.join(" "), true)) : null,
      bt("act", "Prüfen", check)));
  };
  draw(); drawAct();
}

/* ---------- пропуск ---------- */
function renderFill(st, P) {
  run.st.tries = run.st.tries || 0;
  P.append(ctxBlock(), withInfo("prompt", "Ergänze die Lücke", st.ru));
  const [a, b] = st.de.split("___");
  const row = h("div", "fillrow"); row.append(document.createTextNode(a));
  const inp = h("input", "gap"); inp.autocomplete = "off"; inp.spellcheck = false;
  row.append(inp, document.createTextNode(b));
  const fbw = h("div"), act = h("div"); P.append(row, fbw, act);
  const finish = (val, shown) => {
    inp.value = val; inp.disabled = true; inp.className = "gap ok";
    const full = a + val + b; addPhrase(full, st.ru);
    fbw.innerHTML = ""; fbw.append(withInfo("fb ok", shown ? `Richtig ist: <b>${esc(val)}</b>. ${st.fb || ""}` : "<b>Richtig!</b>", st.ru));
    act.innerHTML = ""; act.append(actions(hoer(full, "du"), nextBtn()));
    if (S.tts) speak(full, "du"); $("#nextBtn").focus({ preventScroll: true });
  };
  const check = () => {
    const v = inp.value.trim(); if (!v) return inp.focus();
    const hit = st.answers.find(x => norm(x) === norm(v));
    if (hit) return finish(hit);
    run.st.tries++; run.mistakes++; inp.className = "gap"; void inp.offsetWidth; inp.className = "gap bad";
    const f = h("div", "fb bad", reactLine() + (st.fb || "")); const gl = gLink(st.g); if (gl) f.append(h("br"), gl);
    fbw.innerHTML = ""; fbw.append(f); drawAct(); inp.select();
  };
  const drawAct = () => { act.innerHTML = ""; act.append(actions(run.st.tries >= 2 ? bt("act sec", "Lösung zeigen", () => finish(st.answers[0], true)) : null, bt("act", "Prüfen", check))); };
  inp.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); e.stopPropagation(); check(); } };
  drawAct(); setTimeout(() => inp.focus({ preventScroll: true }), 30);
}

/* ---------- ответ голосом ---------- */
function micWidget({ onText, placeholder }) {
  const box = h("div", "mic-box");
  const status = h("div", "mic-status"), heard = h("div", "mic-heard");
  let rec = null;
  const micBtn = bt("mic", `<span class="mic-ico"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></span><span class="mic-l">Sprechen</span>`, () => {
    if (rec) { rec.stop(); return; }
    stopAll(); micBtn.classList.add("rec"); micBtn.querySelector(".mic-l").textContent = "Ich höre zu …"; heard.textContent = ""; status.innerHTML = "";
    rec = listen({
      onInterim: t => { heard.textContent = t; },
      onFinal: alts => { heard.textContent = alts[0]; onText(alts); },
      onError: code => { const [de, ru] = micError(code); status.innerHTML = ""; status.append(withInfo("mic-err", esc(de), ru)); },
      onEnd: () => { rec = null; micBtn.classList.remove("rec"); micBtn.querySelector(".mic-l").textContent = "Noch einmal sprechen"; }
    });
  });
  const typeRow = h("div", "type-row"); typeRow.hidden = canListen;
  const inp = h("input", "type-in"); inp.placeholder = placeholder || "Schreib deine Antwort …"; inp.autocomplete = "off";
  const go = bt("act", "Prüfen", () => { const v = inp.value.trim(); if (v) onText([v]); });
  inp.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); e.stopPropagation(); go.click(); } };
  typeRow.append(inp, go);
  const toggle = bt("linkbtn", "Lieber tippen", () => { typeRow.hidden = !typeRow.hidden; if (!typeRow.hidden) inp.focus(); });
  if (canListen) box.append(h("div", "mic-row"), heard, status, toggle, typeRow), box.firstChild.append(micBtn);
  else { box.append(withInfo("mic-err", "Spracherkennung gibt es nur in Chrome oder Safari. Schreib deine Antwort.", "Распознавание речи работает только в Chrome или Safari. Напиши ответ."), typeRow); }
  return { box, disable: () => { micBtn.disabled = true; go.disabled = true; inp.disabled = true; toggle.hidden = true; } };
}

function renderSpeak(st, P) {
  run.st.tries = run.st.tries || 0;
  P.append(ctxBlock(), withInfo("prompt", "🎙 " + esc(st.de), st.ru));
  const fbw = h("div"), act = h("div");
  const w = micWidget({ onText: alts => {
    const r = evaluate(alts, st);
    fbw.innerHTML = "";
    if (r.ok) {
      w.disable(); addPhrase(r.alt, st.ru);
      const model = st.answers[0];
      fbw.append(withInfo("fb ok", `<b>Richtig!</b> Ich habe gehört: „${esc(r.alt)}“`, st.ru));
      act.innerHTML = ""; act.append(actions(hoer(model, "du", "Muster"), nextBtn()));
      $("#nextBtn").focus({ preventScroll: true });
    } else {
      run.st.tries++; run.mistakes++;
      const d = diffWords(r.alt, r.target);
      const f = h("div", "fb bad", reactLine() + `<div class="heard">Ich habe gehört: ${d.heardHtml || "—"}</div>` + (r.wrongFb || st.fb || "Попробуй ещё раз."));
      const gl = gLink(r.g || st.g); if (gl) f.append(h("br"), gl);
      fbw.append(f);
      act.innerHTML = "";
      if (run.st.tries >= 2) act.append(actions(bt("act sec", "Lösung zeigen", () => {
        w.disable(); fbw.innerHTML = ""; fbw.append(withInfo("fb ok", `Zum Beispiel: <b>${esc(st.answers[0])}</b>`, st.ru));
        act.innerHTML = ""; act.append(actions(hoer(st.answers[0], "du"), nextBtn())); speak(st.answers[0], "du");
      })));
    }
  } });
  P.append(w.box, fbw, act);
}

/* ---------- свободный ответ ---------- */
function renderOpen(st, P) {
  const c = CHARS[st.who];
  run.last = { who: st.who, de: st.de, ru: st.ru }; run.speaker = st.who; renderChars(st.who);
  P.append(h("div", "who", esc(c.name)), withInfo("de", esc(st.de), st.ru), h("div", "prompt small", "Antworte frei – mit deinen eigenen Worten."));
  P.querySelector(".who").style.background = c.color;
  if (S.tts) speak(st.de, st.who);
  const fbw = h("div"), act = h("div");
  const w = micWidget({ onText: alts => {
    const t = alts[0];
    if (norm(t).split(" ").length < 3) { fbw.innerHTML = ""; fbw.append(withInfo("fb bad", "Sag bitte einen ganzen Satz.", "Скажи, пожалуйста, целое предложение.")); return; }
    w.disable(); addPhrase(t, "");
    fbw.innerHTML = ""; const f = h("div", "fb ok", `<b>Danke!</b> Du hast gesagt: „${esc(t)}“<div class="ex-t">So kann man es auch sagen:</div>`);
    st.examples.forEach(e => { const r = h("div", "ex-row"); r.append(withInfo("ex-de", esc(e.de), e.ru, hoer(e.de, "du", ""))); f.append(r); });
    fbw.append(f); act.innerHTML = ""; act.append(actions(nextBtn())); $("#nextBtn").focus({ preventScroll: true });
  } });
  P.append(w.box, fbw, act);
}

/* ---------- документ + вопрос ---------- */
function renderRead(st, P) {
  P.append(withInfo("prompt", esc(st.q), st.qru));
  const doc = h("div", "doc-overlay", `<div class="doc doc-${st.doc}"><div class="doc-t">${esc(st.title)}</div><div class="doc-b">${st.html}</div></div>`);
  $("#scene").append(doc);
  const opts = h("div", "opts"), fbw = h("div"), act = h("div");
  if (!run.st.order) run.st.order = shuffle(st.opts.map((_, i) => i));
  run.st.order.forEach((oi, n) => {
    const o = st.opts[oi];
    const b = h("button", "opt", `<span class="k">${n + 1}</span><span>${esc(o.de)}</span>`); b.type = "button";
    b.onclick = () => {
      if (o.ok) {
        $$(".opt").forEach(x => { x.disabled = true; if (x !== b && !x.classList.contains("wrong")) x.classList.add("dim"); });
        b.classList.add("correct"); fbw.innerHTML = ""; fbw.append(h("div", "fb ok", "<b>Genau!</b>"));
        act.innerHTML = ""; act.append(actions(hoer(o.de, "du"), nextBtn())); $("#nextBtn").focus({ preventScroll: true });
        if (S.tts) speak(o.de, "du");
      } else { b.classList.add("wrong"); b.disabled = true; run.mistakes++; fbw.innerHTML = ""; fbw.append(h("div", "fb bad", o.fb || "Lies noch einmal genau.")); }
    };
    opts.append(b);
  });
  P.append(opts, fbw, act);
}

/* ---------- анкета: выбрать значения по услышанному ---------- */
function renderForm(st, P) {
  P.append(ctxBlock(), withInfo("prompt", "📝 " + esc(st.de), st.ru));
  if (!run.st.vals) run.st.vals = {};
  const ov = h("div", "doc-overlay");
  const form = h("div", "form-card", `<div class="form-t">${esc(st.title)}</div>`);
  const sels = st.fields.map(f => {
    const row = h("label", "form-row", `<span class="form-l">${esc(f.label)}</span>`);
    const sel = h("select", "form-s"); sel.innerHTML = `<option value="">– bitte wählen –</option>` + shuffle(f.opts).map(o => `<option>${esc(o)}</option>`).join("");
    if (run.st.vals[f.label]) sel.value = run.st.vals[f.label];
    sel.onchange = () => { run.st.vals[f.label] = sel.value; sel.classList.remove("bad", "ok"); };
    row.append(sel); form.append(row); return { f, sel };
  });
  ov.append(form); $("#scene").append(ov);
  const fbw = h("div"), act = h("div");
  const check = () => {
    let wrong = 0;
    sels.forEach(({ f, sel }) => { const ok = sel.value === f.answer; sel.classList.toggle("ok", ok); sel.classList.toggle("bad", !ok); if (!ok) wrong++; });
    fbw.innerHTML = "";
    if (!wrong) {
      sels.forEach(({ sel }) => sel.disabled = true);
      fbw.append(h("div", "fb ok", "<b>Alles richtig!</b>"));
      act.innerHTML = ""; act.append(actions(nextBtn())); $("#nextBtn").focus({ preventScroll: true });
    } else {
      run.mistakes++; run.st.tries = (run.st.tries || 0) + 1;
      const f = h("div", "fb bad", `${wrong === 1 ? "Ein Feld ist" : wrong + " Felder sind"} noch falsch. ` + (st.fb || "Послушай ещё раз (▶ вверху)."));
      const gl = gLink(st.g); if (gl) f.append(h("br"), gl); fbw.append(f);
      if (run.st.tries >= 2) { act.innerHTML = ""; act.append(actions(bt("act sec", "Lösung zeigen", () => { sels.forEach(({ f, sel }) => sel.value = f.answer); check(); }), bt("act", "Prüfen", check))); }
    }
  };
  act.append(actions(bt("act", "Prüfen", check)));
  P.append(fbw, act);
}

/* ---------- найти предмет в сцене ---------- */
function renderFind(st, P) {
  P.append(withInfo("prompt", "🔎 " + esc(st.de), st.ru));
  $$(".spot").forEach(s => s.classList.add("seek"));
  if (run.st.done) { $$(".spot").forEach(s => s.classList.remove("seek")); P.append(actions(nextBtn())); }
  else if (S.tts) speak(st.de, "narr");
}

/* ---------- конец главы ---------- */
function endCh() {
  stopAll();
  const c = CH(), k = run.ch, m = run.mistakes, stars = m === 0 ? 3 : m <= 3 ? 2 : 1;
  S.done[c.id] = Math.max(S.done[c.id] || 0, stars); save();
  const nextReady = CHAPTERS[k + 1] && CHAPTERS[k + 1].steps;
  const box = $("#endBox");
  box.innerHTML = `<div class="kick">${k === CHAPTERS.length - 1 ? "Fall gelöst" : `Kapitel ${k + 1} geschafft`}</div><h2>${esc(c.title)}</h2>
    <div class="stars">${"★".repeat(stars)}<span class="off">${"★".repeat(3 - stars)}</span></div>
    <div class="meta">${stars === 3 ? "Ohne Fehler! Sehr gut." : stars === 2 ? "Gut gemacht!" : "Geschafft! Wiederhol die Regeln und versuch es noch einmal."} · Fehler: ${m}</div>
    ${nextReady ? "" : k === CHAPTERS.length - 1
      ? `<p class="soon">Ende. Danke fürs Spielen! In deinem Notizbuch sind jetzt ${S.words.length} Wörter und ${S.phrases.length} Sätze – wiederhol sie ab und zu.</p>`
      : `<p class="soon">Das nächste Kapitel kommt bald …</p>`}
    <div class="chips" id="endChips"></div><div class="actions center" id="endAct"></div>`;
  const chips = $("#endChips"); (c.grammar || []).forEach(g => G[g] && chips.append(bt("chip", G[g].t, () => openModal("gram", g))));
  const a = $("#endAct");
  a.append(bt("act sec", "Noch einmal", () => startCh(k)), bt("act sec", "Notizbuch", () => openModal("phrases")));
  if (nextReady) a.append(bt("act", "Weiter: " + CHAPTERS[k + 1].title + " →", () => startCh(k + 1)));
  a.append(bt(nextReady ? "act sec" : "act", "Zur Übersicht", renderHome));
  show("sEnd");
}

/* ============================ блокнот ============================ */
let curTab = "clues";
function openModal(tab, focusG) { curTab = tab; $("#modal").hidden = false; renderModal(focusG); }
function closeModal() { $("#modal").hidden = true; }
function renderModal(focusG) {
  $$(".tab").forEach(t => t.setAttribute("aria-selected", t.dataset.tab === curTab));
  const B = $("#mBody"); B.innerHTML = "";
  if (curTab === "clues") {
    if (!S.clues.length) B.append(h("p", "empty", "Noch keine Hinweise."));
    S.clues.forEach(c => B.append(clueCard("Kapitel " + (c.ch + 1), c)));
  }
  if (curTab === "words") {
    B.append(h("p", "note", `Artikel-Farben: <span class="art der">der</span> · <span class="art die">die</span> · <span class="art das">das</span>. Klick in den Szenen auf die Punkte, um Wörter zu sammeln.`));
    const L = h("div", "wlist");
    S.words.forEach(w => { const d = h("div", "witem"); d.append(withInfo("", `<div class="w"><span class="art ${w.art}">${w.art}</span> ${w.word}</div><div class="r">Pl.: ${w.pl}</div>`, w.ru), hoer(w.art + " " + w.word, "du", "")); L.append(d); });
    B.append(S.words.length ? L : h("p", "empty", "Noch keine Wörter."));
  }
  if (curTab === "phrases") {
    B.append(h("p", "note", "Alles, was du im Spiel richtig gesagt hast."));
    S.phrases.forEach(p => { const d = h("div", "pitem"); d.append(withInfo("d", esc(p.de), p.ru), hoer(p.de, "du", "")); B.append(d); });
    if (!S.phrases.length) B.append(h("p", "empty", "Noch leer."));
  }
  if (curTab === "gram") {
    Object.entries(G).forEach(([k, g]) => { const d = h("details", "gcard", `<summary>${g.t}</summary><div class="gb">${g.b}</div>`); d.id = "g-" + k; if (k === focusG) d.open = true; B.append(d); });
    if (focusG) setTimeout(() => { const e = $("#g-" + focusG); e && e.scrollIntoView({ block: "start" }); }, 20);
  }
  const set = h("div", "settings");
  const tt = h("label", "", `<input type="checkbox" ${S.tts ? "checked" : ""}> Ton: Sätze automatisch vorlesen`);
  tt.querySelector("input").onchange = e => { S.tts = e.target.checked; save(); syncToggles(); };
  set.append(tt);
  if (S.reviewed.length) { const r = bt("mini", "„Kurz wiederholen“ wieder zeigen", () => { S.reviewed = []; save(); r.textContent = "Okay!"; r.disabled = true; }); set.append(r); }
  B.append(set);
}
$$(".tab").forEach(t => t.onclick = () => { curTab = t.dataset.tab; renderModal(); });
$("#mClose").onclick = closeModal;
$("#modal").onclick = e => { if (e.target.id === "modal") closeModal(); };
$$("[data-open]").forEach(b => b.onclick = () => openModal(b.dataset.open));
$("#toHome").onclick = () => { if (run && run.idx > 2 && !confirm("Zur Übersicht? Der Fortschritt in diesem Kapitel geht verloren.")) return; renderHome(); };
function syncToggles() { $("#ttsBtn").setAttribute("aria-pressed", S.tts); }
$("#ttsBtn").onclick = () => { S.tts = !S.tts; save(); syncToggles(); if (!S.tts) stopAll(); };
$("#playBtn").onclick = () => { const k = CHAPTERS.findIndex((c, i) => c.steps && isOpen(i) && !S.done[c.id]); startCh(k >= 0 ? k : 0); };
$("#chapBtn").onclick = renderHome;

document.addEventListener("keydown", e => {
  if (e.key === "Escape" && !$("#modal").hidden) return closeModal();
  if (!$("#modal").hidden || !$("#sGame").classList.contains("on") || e.target.tagName === "INPUT") return;
  if (/^[1-9]$/.test(e.key)) { const o = $$(".opt")[+e.key - 1]; if (o && !o.disabled) o.click(); }
  if (e.key === "Enter" && document.activeElement === document.body) { const n = $("#nextBtn"); if (n) { e.preventDefault(); n.click(); } }
});

/* титульный экран */
(function title() {
  const img = new Image(); img.onload = () => { $("#titleBg").style.backgroundImage = `url(${img.src})`; }; loadImg(img, "img/bg/kitchen", () => {});
  $("#playBtn").textContent = Object.keys(S.done).length ? "Weiterspielen" : "Spiel starten";
})();
window.__game = { CHAPTERS, get run() { return run; }, startCh, renderChars, updateSpotVisibility, S: () => S }; // для тестов
