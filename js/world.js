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
  guide:   { name: "Audioguide",  color: "#555c6b", voiceOnly: true },
  wolf:    { name: "Herr Wolf (Kasse)", color: "#8a6d3b", formal: true, voiceOnly: true }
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
  library: {
    title: "Stadtbibliothek", ph: ["#d9ecff", "#a9c8ea"],
    spots: [
      { id: "theke",        x: 20.8, y: 76,  art: "die", word: "Theke",        ru: "стойка", pl: "die Theken" },
      { id: "computer",     x: 17,   y: 55,  art: "der", word: "Computer",     ru: "компьютер", pl: "die Computer" },
      { id: "klingel",      x: 11.4, y: 69,  art: "die", word: "Klingel",      ru: "звонок", pl: "die Klingeln" },
      { id: "leselampe",    x: 25.5, y: 53,  art: "die", word: "Leselampe",    ru: "лампа для чтения", pl: "die Leselampen" },
      { id: "leiter",       x: 54.6, y: 40,  art: "die", word: "Leiter",       ru: "лестница-стремянка", pl: "die Leitern" },
      { id: "globus",       x: 66,   y: 42,  art: "der", word: "Globus",       ru: "глобус", pl: "die Globen" },
      { id: "karteikasten", x: 77,   y: 44,  art: "der", word: "Karteikasten", ru: "картотека", pl: "die Karteikästen" },
      { id: "lesegeraet",   x: 88.5, y: 41,  art: "das", word: "Lesegerät",    ru: "аппарат для чтения (микрофильмов)", pl: "die Lesegeräte" },
      { id: "bild",         x: 78,   y: 29,  art: "das", word: "Bild",         ru: "картина", pl: "die Bilder" },
      { id: "sessel",       x: 82,   y: 76,  art: "der", word: "Sessel",       ru: "кресло", pl: "die Sessel" },
      { id: "tasse",        x: 91.7, y: 82,  art: "die", word: "Tasse",        ru: "чашка", pl: "die Tassen" }
    ]
  },
  kino: {
    title: "Kino Sonnenstern", ph: ["#3b2348", "#7a3b5c"],
    spots: [
      { id: "popcorn",     x: 24,   y: 50,  art: "die", word: "Popcornmaschine", ru: "аппарат для попкорна", pl: "die Popcornmaschinen" },
      { id: "kasse",       x: 72,   y: 46,  art: "die", word: "Kasse",          ru: "касса", pl: "die Kassen" },
      { id: "projektor",   x: 58,   y: 41,  art: "der", word: "Projektor",      ru: "проектор", pl: "die Projektoren" },
      { id: "plakat",      x: 25,   y: 23,  art: "das", word: "Plakat",         ru: "плакат, афиша", pl: "die Plakate" },
      { id: "tor",         x: 73.5, y: 18,  art: "das", word: "Brandenburger Tor", ru: "Бранденбургские ворота", pl: "—" },
      { id: "saal",        x: 42.5, y: 47,  art: "der", word: "Saal",           ru: "(кино)зал", pl: "die Säle" },
      { id: "sofa",        x: 10,   y: 72,  art: "das", word: "Sofa",           ru: "диван", pl: "die Sofas" },
      { id: "kronleuchter",x: 46.7, y: 8,   art: "der", word: "Kronleuchter",   ru: "люстра", pl: "die Kronleuchter" },
      { id: "regenschirm", x: 96,   y: 66,  art: "der", word: "Regenschirm",    ru: "зонт", pl: "die Regenschirme" },
      { id: "flyer",       x: 84.6, y: 63,  art: "der", word: "Flyer",          ru: "флаер, листовка", pl: "die Flyer" },
      { id: "teppich",     x: 58,   y: 82,  art: "der", word: "Teppich",        ru: "ковёр", pl: "die Teppiche" }
    ]
  },
  flohmarkt: {
    title: "Flohmarkt", ph: ["#fff1c9", "#b9d98a"],
    spots: [
      { id: "grammophon",  x: 8.3,  y: 37,  art: "das", word: "Grammophon",   ru: "граммофон", pl: "die Grammophone" },
      { id: "schallplatte",x: 13.3, y: 64,  art: "die", word: "Schallplatte", ru: "грампластинка", pl: "die Schallplatten" },
      { id: "koffer",      x: 21.7, y: 88,  art: "der", word: "Koffer",       ru: "чемодан", pl: "die Koffer" },
      { id: "bank",        x: 24.6, y: 49,  art: "die", word: "Bank",         ru: "скамейка", pl: "die Bänke" },
      { id: "laterne",     x: 28.7, y: 12,  art: "die", word: "Laterne",      ru: "фонарь", pl: "die Laternen" },
      { id: "spiegel",     x: 49.7, y: 39,  art: "der", word: "Spiegel",      ru: "зеркало", pl: "die Spiegel" },
      { id: "hocker",      x: 43,   y: 80,  art: "der", word: "Hocker",       ru: "табурет", pl: "die Hocker" },
      { id: "korb",        x: 55.4, y: 81,  art: "der", word: "Korb",         ru: "корзина", pl: "die Körbe" },
      { id: "wecker",      x: 59,   y: 55,  art: "der", word: "Wecker",       ru: "будильник", pl: "die Wecker" },
      { id: "fernsehturm", x: 71.2, y: 15,  art: "der", word: "Fernsehturm",  ru: "телебашня", pl: "die Fernsehtürme" },
      { id: "hase",        x: 69.6, y: 48,  art: "der", word: "Hase",         ru: "заяц", pl: "die Hasen" },
      { id: "buch",        x: 71,   y: 65,  art: "das", word: "Buch",         ru: "книга", pl: "die Bücher" },
      { id: "lampe",       x: 88.7, y: 30,  art: "die", word: "Tischlampe",   ru: "настольная лампа", pl: "die Tischlampen" },
      { id: "programm",    x: 87.5, y: 61,  art: "das", word: "Programmheft", ru: "театральная программка", pl: "die Programmhefte" },
      { id: "maske",       x: 96,   y: 67,  art: "die", word: "Maske",        ru: "маска", pl: "die Masken" }
    ]
  },
  theater: {
    title: "Theater am Kanal", ph: ["#4a1a22", "#9c3b3b"],
    spots: [
      { id: "garderobe",   x: 18,   y: 64,  art: "die", word: "Garderobe",     ru: "гардероб", pl: "die Garderoben" },
      { id: "mantel",      x: 15,   y: 47,  art: "der", word: "Mantel",        ru: "пальто", pl: "die Mäntel" },
      { id: "vorhang",     x: 16,   y: 21,  art: "der", word: "Vorhang",       ru: "занавес, штора", pl: "die Vorhänge" },
      { id: "saeule",      x: 31,   y: 31,  art: "die", word: "Säule",         ru: "колонна", pl: "die Säulen" },
      { id: "kronleuchter",x: 58.5, y: 12,  art: "der", word: "Kronleuchter",  ru: "люстра", pl: "die Kronleuchter" },
      { id: "blumen",      x: 48,   y: 40,  art: "der", word: "Blumenstrauß",  ru: "букет цветов", pl: "die Blumensträuße" },
      { id: "tuer",        x: 55.4, y: 39,  art: "die", word: "Tür",           ru: "дверь", pl: "die Türen" },
      { id: "treppe",      x: 61,   y: 55,  art: "die", word: "Treppe",        ru: "лестница", pl: "die Treppen" },
      { id: "kasse",       x: 90,   y: 41,  art: "die", word: "Theaterkasse",  ru: "театральная касса", pl: "die Theaterkassen" },
      { id: "pflanze",     x: 3.5,  y: 70,  art: "die", word: "Pflanze",       ru: "растение", pl: "die Pflanzen" }
    ]
  },
  museum:   { title: "Museum", ph: ["#e9e9ef", "#b7bccb"], spots: [] },
  heim:     { title: "Seniorenresidenz", ph: ["#e6f4e2", "#a9cf9e"], spots: [] }
};
