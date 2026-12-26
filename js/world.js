/* Персонажи и места. Картинки: img/char/<id>_<emo>.png и img/bg/<scene>.png.
   Пока картинок нет, игра рисует заглушки. */

export const CHARS = {
  du:      { name: "Du",          color: "#7a5cff" },
  narr:    { name: "",            color: "#6b5a48" },
  mila:    { name: "Mila",        color: "#e0674a", formal: false, hair: "#d9a441", skin: "#f3cfae" },
  karl:    { name: "Karl",        color: "#4f7cac", formal: true,  hair: "#e6e6e6", skin: "#ebc6a4" },
  becker:  { name: "Frau Becker", color: "#2f9e8f", formal: true,  hair: "#5a3b2a", skin: "#d9a77c" },
  schulz:  { name: "Frau Schulz", color: "#a85d9e", formal: true,  hair: "#cfcfd6", skin: "#f0d2b8" },
  brenner: { name: "Herr Brenner",color: "#c48a1b", formal: true,  hair: "#3a2a20", skin: "#c99167" },
  dieter:  { name: "Dieter",      color: "#5c8a3a", formal: false, hair: "#9a6b3a", skin: "#efc39d" },
  guide:   { name: "Audioguide",  color: "#555c6b" }
};

export const REACT = {
  true:  ["Wie bitte?", "Entschuldigung, wie bitte?", "Hm, das verstehe ich nicht ganz."],
  false: ["Wie bitte?", "Hä? Was meinst du?", "Sorry, das hab ich nicht verstanden."]
};

/* Точки (spots) — в процентах от сцены. Позиции поправим, когда будут картинки. */
export const SCENES = {
  kitchen: {
    title: "Milas Küche", ph: ["#ffe2b8", "#f7b98a"],
    spots: [
      { id: "kuehlschrank", x: 9.8,  y: 41,  art: "der", word: "Kühlschrank", ru: "холодильник", pl: "die Kühlschränke" },
      { id: "regal",        x: 28,   y: 27,  art: "das", word: "Regal",       ru: "полка, стеллаж", pl: "die Regale" },
      { id: "ofen",         x: 23.8, y: 64,  art: "der", word: "Ofen",        ru: "духовка, печь", pl: "die Öfen" },
      { id: "topf",         x: 25.4, y: 48,  art: "der", word: "Topf",        ru: "кастрюля", pl: "die Töpfe" },
      { id: "kaffeemuehle", x: 36,   y: 21,  art: "die", word: "Kaffeemühle", ru: "кофемолка", pl: "die Kaffeemühlen" },
      { id: "lampe",        x: 35.7, y: 11,  art: "die", word: "Lampe",       ru: "лампа", pl: "die Lampen" },
      { id: "fenster",      x: 55,   y: 14,  art: "das", word: "Fenster",     ru: "окно", pl: "die Fenster" },
      { id: "teekanne",     x: 34.6, y: 68,  art: "die", word: "Teekanne",    ru: "заварочный чайник", pl: "die Teekannen" },
      { id: "honig",        x: 42.7, y: 71,  art: "der", word: "Honig",       ru: "мёд", pl: "—" },
      { id: "blech",        x: 20,   y: 82,  art: "das", word: "Backblech",   ru: "противень", pl: "die Backbleche" },
      { id: "sonnenblume",  x: 8.8,  y: 56,  art: "die", word: "Sonnenblume", ru: "подсолнух", pl: "die Sonnenblumen" },
      { id: "stuhl",        x: 47,   y: 88,  art: "der", word: "Stuhl",       ru: "стул", pl: "die Stühle" }
    ]
  },
  library:  { title: "Stadtbibliothek", ph: ["#d9ecff", "#a9c8ea"], spots: [] },
  kino:     { title: "Kino Sonnenstern", ph: ["#3b2348", "#7a3b5c"], spots: [] },
  flohmarkt:{ title: "Flohmarkt", ph: ["#fff1c9", "#b9d98a"], spots: [] },
  theater:  { title: "Theater am Kanal", ph: ["#4a1a22", "#9c3b3b"], spots: [] },
  museum:   { title: "Museum", ph: ["#e9e9ef", "#b7bccb"], spots: [] },
  heim:     { title: "Seniorenresidenz", ph: ["#e6f4e2", "#a9cf9e"], spots: [] }
};
