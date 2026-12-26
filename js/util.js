/* Общие функции. Без DOM: этот файл импортирует и tools/extract_lines.mjs (Node). */

export const stripTags = s => String(s ?? "").replace(/<[^>]+>/g, "");

/* Нормализация для сравнения ответов и для ключа аудиофайла. */
export function norm(s) {
  return stripTags(s).toLowerCase()
    .replace(/ß/g, "ss")
    .replace(/[.,!?;:„“"»«–\-…()]/g, " ")
    .replace(/\s+/g, " ").trim();
}

/* Имя аудиофайла: FNV-1a от "кто|нормализованный текст". */
export function akey(who, text) {
  const k = who + "|" + norm(text);
  let x = 0x811c9dc5;
  for (let i = 0; i < k.length; i++) { x ^= k.charCodeAt(i); x = Math.imul(x, 0x01000193) >>> 0; }
  return x.toString(16).padStart(8, "0");
}

export const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

export function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

/* Похожесть двух фраз по словам (0..1), расстояние Левенштейна на словах. */
export function similarity(a, b) {
  const A = norm(a).split(" ").filter(Boolean), B = norm(b).split(" ").filter(Boolean);
  if (!A.length && !B.length) return 1;
  const d = Array.from({ length: A.length + 1 }, (_, i) => [i, ...Array(B.length).fill(0)]);
  for (let j = 1; j <= B.length; j++) d[0][j] = j;
  for (let i = 1; i <= A.length; i++) for (let j = 1; j <= B.length; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (A[i - 1] === B[j - 1] ? 0 : 1));
  return 1 - d[A.length][B.length] / Math.max(A.length, B.length);
}

/* Разметка услышанного: какие слова совпали с образцом (LCS). */
export function diffWords(heard, target) {
  const H = stripTags(heard).split(/\s+/).filter(Boolean), T = norm(target).split(" ").filter(Boolean);
  const h = H.map(w => norm(w));
  const L = Array.from({ length: h.length + 1 }, () => Array(T.length + 1).fill(0));
  for (let i = h.length - 1; i >= 0; i--) for (let j = T.length - 1; j >= 0; j--)
    L[i][j] = h[i] === T[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const okH = new Set(), okT = new Set(); let i = 0, j = 0;
  while (i < h.length && j < T.length) {
    if (h[i] === T[j]) { okH.add(i); okT.add(j); i++; j++; }
    else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++;
  }
  return {
    heardHtml: H.map((w, k) => `<span class="${okH.has(k) ? "w-ok" : "w-bad"}">${esc(w)}</span>`).join(" "),
    missing: T.filter((_, k) => !okT.has(k))
  };
}
