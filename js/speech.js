/* Распознавание речи (Chrome / Safari) и проверка ответа. */
import { norm, similarity } from "./util.js";

const SRClass = window.SpeechRecognition || window.webkitSpeechRecognition;
export const canListen = !!SRClass;

/* Запускает распознавание. Возвращает объект со stop(). */
export function listen({ onInterim, onFinal, onError, onEnd }) {
  const r = new SRClass();
  r.lang = "de-DE"; r.interimResults = true; r.maxAlternatives = 5; r.continuous = false;
  let finished = false;
  r.onresult = e => {
    const res = e.results[e.results.length - 1];
    const alts = Array.from(res).map(a => a.transcript.trim());
    if (res.isFinal) { finished = true; onFinal && onFinal(alts); }
    else onInterim && onInterim(alts[0]);
  };
  r.onerror = e => onError && onError(e.error);
  r.onend = () => { onEnd && onEnd(finished); };
  r.start();
  return { stop: () => { try { r.stop(); } catch (_) {} } };
}

/* Проверка: answers — полные правильные варианты; must — достаточно, чтобы
   фраза содержала один из фрагментов; wrong — типичные ошибки с объяснением. */
export function evaluate(alts, step) {
  const answers = step.answers || [];
  let best = { score: 0, alt: alts[0] || "", target: answers[0] || "" };
  for (const alt of alts) {
    const n = " " + norm(alt) + " ";
    for (const w of step.wrong || []) if (n.includes(" " + norm(w.has) + " ") || n.includes(norm(w.has))) {
      return { ok: false, alt, target: answers[0], wrongFb: w.fb, g: w.g };
    }
    for (const t of answers) {
      const sc = similarity(alt, t);
      if (sc > best.score) best = { score: sc, alt, target: t };
    }
    if ((step.must || []).some(m => n.includes(" " + norm(m) + " "))) return { ok: true, alt, target: best.target };
  }
  return { ok: best.score >= (step.threshold || 0.8), alt: best.alt, target: best.target, score: best.score };
}

/* Сообщение об ошибке микрофона — по-немецки, с переводом для i. */
export function micError(code) {
  if (code === "not-allowed" || code === "service-not-allowed")
    return ["Das Mikrofon ist blockiert. Erlaube es oben in der Adresszeile.", "Микрофон заблокирован. Разреши доступ в адресной строке Chrome."];
  if (code === "no-speech") return ["Ich habe nichts gehört. Versuch es noch einmal.", "Ничего не слышно. Попробуй ещё раз."];
  if (code === "network") return ["Keine Verbindung zur Spracherkennung.", "Нет связи с сервисом распознавания (нужен интернет)."];
  return ["Das hat nicht geklappt. Versuch es noch einmal.", "Не получилось, попробуй ещё раз."];
}
