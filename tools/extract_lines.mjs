// Собирает все фразы, которые игра проговаривает, → tools/lines.json
// Запуск: node tools/extract_lines.mjs
import { writeFileSync } from "node:fs";
import { akey, stripTags } from "../js/util.js";
import { CHAPTERS } from "../js/story/index.js";
import { CHARS, SCENES, REACT } from "../js/world.js";
import { REVIEW } from "../js/grammar.js";

const out = [], seen = new Set();
const add = (who, text) => { const f = akey(who, text); if (seen.has(f)) return; seen.add(f); out.push({ f, who, text: stripTags(text) }); };

for (const ch of CHAPTERS) for (const st of ch.steps || []) {
  if (st.t === "narr") add("narr", st.de);
  if (st.t === "say" || st.t === "open") add(st.who, st.de);
  if (st.t === "find") add("narr", st.de);
  if (st.t === "clue") add("narr", st.title + ". " + stripTags(st.text));
  if (st.t === "choice" || st.t === "read") st.opts.filter(o => o.ok).forEach(o => add("du", o.de));
  if (st.t === "build") { add("du", st.tiles.join(" ")); (st.answers || []).forEach(a => add("du", a)); }
  if (st.t === "fill") { const [a, b] = st.de.split("___"); st.answers.forEach(v => add("du", a + v + b)); }
  if (st.t === "speak") add("du", st.answers[0]);
  if (st.t === "open") st.examples.forEach(e => add("du", e.de));
}
for (const [who, c] of Object.entries(CHARS)) if ("formal" in c) REACT[!!c.formal].forEach(r => add(who, r));
for (const it of Object.values(REVIEW)) it.ex.forEach(([de]) => add("narr", de));
for (const sc of Object.values(SCENES)) for (const sp of sc.spots) {
  add("du", `${sp.art} ${sp.word}`);
  add("narr", `Nein, das ist ${sp.art} ${sp.word}.`);
}
writeFileSync(new URL("./lines.json", import.meta.url), JSON.stringify(out, null, 1));
console.log(out.length, "lines");
