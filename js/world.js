/* Персонажи и места. Картинки: img/char/<id>_<emo>.png и img/bg/<scene>.png.
   Пока картинок нет, игра рисует заглушки. */

export const CHARS = {
  du:      { name: "Du",          color: "#7a5cff" },
  narr:    { name: "",            color: "#6b5a48" },
  mila:    { name: "Mila",        color: "#e0674a", formal: false, hair: "#d9a441", skin: "#f3cfae" },
  karl:    { name: "Karl",        color: "#4f7cac", formal: true,  hair: "#e6e6e6", skin: "#ebc6a4", scale: .84 }, // портрет крупнее остальных
  becker:  { name: "Frau Becker", color: "#2f9e8f", formal: true,  hair: "#5a3b2a", skin: "#d9a77c" },
  schulz:  { name: "Frau Schulz", color: "#a85d9e", formal: true,  hair: "#cfcfd6", skin: "#f0d2b8" },
  brenner: { name: "Herr Brenner",color: "#c48a1b", formal: true,  hair: "#3a2a20", skin: "#c99167" },
  dieter:  { name: "Dieter",      color: "#5c8a3a", formal: false, hair: "#9a6b3a", skin: "#efc39d" },
  guide:   { name: "Audioguide",  color: "#555c6b", voiceOnly: true },
  wolf:    { name: "Herr Wolf (Kasse)", color: "#8a6d3b", formal: true, voiceOnly: true },
  karltel: { name: "Karl (am Telefon)", color: "#4f7cac", formal: true, voiceOnly: true }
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
  museum: {
    title: "Museum", ph: ["#e9e9ef", "#b7bccb"],
    spots: [
      { id: "tor",       x: 12.5, y: 24,  art: "das", word: "Brandenburger Tor", ru: "Бранденбургские ворота", pl: "—" },
      { id: "telefon",   x: 7.5,  y: 67,  art: "das", word: "Telefon",     ru: "телефон", pl: "die Telefone" },
      { id: "kamera",    x: 14.8, y: 67,  art: "die", word: "Kamera",      ru: "фотоаппарат", pl: "die Kameras" },
      { id: "schal",     x: 5.8,  y: 77,  art: "der", word: "Schal",       ru: "шарф", pl: "die Schals" },
      { id: "koffer",    x: 17,   y: 59,  art: "der", word: "Koffer",      ru: "чемодан", pl: "die Koffer" },
      { id: "radio",     x: 39,   y: 49,  art: "das", word: "Radio",       ru: "радио(приёмник)", pl: "die Radios" },
      { id: "jacke",     x: 35.4, y: 44,  art: "die", word: "Jacke",       ru: "куртка", pl: "die Jacken" },
      { id: "wachturm",  x: 41.7, y: 31,  art: "der", word: "Wachturm",    ru: "сторожевая вышка", pl: "die Wachtürme" },
      { id: "foto",      x: 52.5, y: 32,  art: "das", word: "Foto",        ru: "фотография", pl: "die Fotos" },
      { id: "mauer",     x: 75,   y: 38,  art: "die", word: "Mauer",       ru: "стена", pl: "die Mauern" },
      { id: "tagebuch",  x: 91.7, y: 71,  art: "das", word: "Tagebuch",    ru: "дневник", pl: "die Tagebücher" },
      { id: "bank",      x: 81.7, y: 87,  art: "die", word: "Bank",        ru: "скамейка", pl: "die Bänke" }
    ]
  },
  heim: {
    title: "Haus Lindenhof", ph: ["#e6f4e2", "#a9cf9e"],
    spots: [
      { id: "regal",      x: 11.7, y: 31,  art: "das", word: "Bücherregal",   ru: "книжный шкаф", pl: "die Bücherregale" },
      { id: "hund",       x: 20.4, y: 19,  art: "der", word: "Hund",          ru: "собака", pl: "die Hunde" },
      { id: "wecker",     x: 9,    y: 48,  art: "der", word: "Wecker",        ru: "будильник", pl: "die Wecker" },
      { id: "foto",       x: 47,   y: 12,  art: "das", word: "Foto",          ru: "фотография", pl: "die Fotos" },
      { id: "plattenspieler", x: 30.8, y: 49, art: "der", word: "Plattenspieler", ru: "проигрыватель", pl: "die Plattenspieler" },
      { id: "stehlampe",  x: 57.5, y: 27,  art: "die", word: "Stehlampe",     ru: "торшер", pl: "die Stehlampen" },
      { id: "sessel",     x: 57.5, y: 66,  art: "der", word: "Sessel",        ru: "кресло", pl: "die Sessel" },
      { id: "kissen",     x: 56.7, y: 57,  art: "das", word: "Kissen",        ru: "подушка", pl: "die Kissen" },
      { id: "keks",       x: 78,   y: 62,  art: "der", word: "Keks",          ru: "печенье", pl: "die Kekse" },
      { id: "giesskanne", x: 84.6, y: 43,  art: "die", word: "Gießkanne",     ru: "лейка", pl: "die Gießkannen" },
      { id: "wolle",      x: 90.4, y: 78,  art: "die", word: "Wolle",         ru: "шерсть, пряжа", pl: "—" },
      { id: "stock",      x: 97,   y: 70,  art: "der", word: "Spazierstock",  ru: "трость", pl: "die Spazierstöcke" },
      { id: "bett",       x: 12.5, y: 85,  art: "das", word: "Bett",          ru: "кровать", pl: "die Betten" }
    ]
  },
  saal: {
    title: "Im Saal", ph: ["#5a1a22", "#b33b3b"],
    spots: [
      { id: "vorhang",     x: 50,   y: 44,  art: "der", word: "Vorhang",      ru: "занавес", pl: "die Vorhänge" },
      { id: "buehne",      x: 50,   y: 63,  art: "die", word: "Bühne",        ru: "сцена", pl: "die Bühnen" },
      { id: "kronleuchter",x: 50,   y: 6,   art: "der", word: "Kronleuchter", ru: "люстра", pl: "die Kronleuchter" },
      { id: "baer",        x: 50,   y: 19,  art: "der", word: "Bär",          ru: "медведь (символ Берлина)", pl: "die Bären" },
      { id: "balkon",      x: 14,   y: 22,  art: "der", word: "Balkon",       ru: "балкон", pl: "die Balkone" },
      { id: "maske",       x: 29,   y: 23,  art: "die", word: "Maske",        ru: "маска", pl: "die Masken" },
      { id: "sitz",        x: 25,   y: 80,  art: "der", word: "Sitz",         ru: "сиденье, кресло (в зале)", pl: "die Sitze" },
      { id: "gang",        x: 50,   y: 88,  art: "der", word: "Gang",         ru: "проход", pl: "die Gänge" }
    ]
  }
};
