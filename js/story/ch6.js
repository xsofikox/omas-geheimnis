/* Kapitel 6 · Im Museum */

export default {
  id: "k6", title: "Im Museum", place: "Museum",
  topic: "Wiederholung · Hörverstehen, Präteritum verstehen, weil, trennbare Verben",
  grammar: ["praet", "weil", "trennbar"],
  steps: [
    { t: "bg", id: "museum" },
    { t: "narr", de: "Samstagvormittag. Das Museum ist ruhig. An den Wänden hängen große Schwarz-Weiß-Fotos, und in der Mitte steht ein echtes Stück der Berliner Mauer.",
      ru: "Утро субботы. В музее тихо. На стенах висят большие чёрно-белые фотографии, а в центре стоит настоящий кусок Берлинской стены." },
    { t: "show", who: "mila", emo: "thinking", pos: "left" },
    { t: "say", who: "mila", emo: "thinking", de: "Hier gibt es einen Audioguide. Hör gut mit – ich möchte alles verstehen.", ru: "Здесь есть аудиогид. Слушай внимательно — я хочу всё понять." },
    { t: "hide", who: "mila" },
    { t: "say", who: "guide", de: "Station eins. In der Nacht vom zwölften auf den dreizehnten August 1961 begann der Bau der Mauer. Um ein Uhr nachts schlossen Soldaten die Grenze zwischen Ost- und West-Berlin. Am Morgen konnten die Menschen nicht mehr in den anderen Teil der Stadt fahren.",
      ru: "Станция первая. В ночь с 12 на 13 августа 1961 года началось строительство Стены. В час ночи солдаты закрыли границу между Восточным и Западным Берлином. Утром люди уже не могли поехать в другую часть города." },
    { t: "choice", g: "praet", prompt: "Wann haben die Soldaten die Grenze geschlossen?", promptRu: "Когда солдаты закрыли границу?", opts: [
      { de: "In der Nacht, um ein Uhr.", ru: "Ночью, в час.", ok: true },
      { de: "Am Abend, um acht Uhr.", fb: "В восемь вечера начинался спектакль. Послушай ещё раз: <b>„Um ein Uhr nachts schlossen Soldaten die Grenze.“</b> schlossen — Präteritum от schließen." },
      { de: "Am Morgen, um sieben Uhr.", fb: "Утром граница была уже закрыта: <b>„Am Morgen konnten die Menschen nicht mehr …“</b>" }] },
    { t: "say", who: "guide", de: "Station zwei. Viele Familien und Freunde waren plötzlich getrennt. Telefonieren war schwierig, und Briefe brauchten oft Wochen. Manche Menschen haben sich erst nach achtundzwanzig Jahren wiedergesehen – im November 1989, als die Mauer fiel.",
      ru: "Станция вторая. Многие семьи и друзья вдруг оказались разлучены. Звонить было трудно, а письма часто шли неделями. Некоторые люди увиделись снова только через двадцать восемь лет — в ноябре 1989 года, когда пала Стена." },
    { t: "choice", g: "praet", prompt: "Wie lange stand die Mauer?", promptRu: "Сколько лет простояла Стена?", opts: [
      { de: "Achtundzwanzig Jahre – bis November 1989.", ru: "Двадцать восемь лет — до ноября 1989 года.", ok: true },
      { de: "Achtzehn Jahre – bis November 1979.", fb: "Послушай число: <b>achtundzwanzig</b> = 28 (acht-und-zwanzig: «восемь и двадцать»)." },
      { de: "Zwei Jahre – bis August 1963.", fb: "Нет, гораздо дольше. Гид говорит о ноябре <b>1989</b>." }] },
    { t: "say", who: "guide", de: "Station drei. In der Vitrine links sehen Sie ein altes Telefon. Familien aus Ost und West haben oft stundenlang auf ein Gespräch gewartet.",
      ru: "Станция третья. В витрине слева вы видите старый телефон. Семьи с Востока и Запада часто часами ждали разговора." },
    { t: "find", spot: "telefon", de: "Finde das alte Telefon in der Vitrine.", ru: "Найди старый телефон в витрине." },
    { t: "show", who: "mila", emo: "sad", pos: "left" },
    { t: "say", who: "mila", emo: "sad", de: "Achtundzwanzig Jahre … Oma war neunzehn, als die Mauer kam. Und siebenundvierzig, als sie fiel. Warum hat sie Karl nie geschrieben?",
      ru: "Двадцать восемь лет… Бабушке было девятнадцать, когда появилась Стена. И сорок семь, когда она пала. Почему она так и не написала Карлу?" },
    { t: "build", g: "weil", de: "Antworte Mila mit einer Vermutung und „weil“.", ru: "Может быть, она не писала, потому что боялась.",
      tiles: ["Vielleicht", "hat", "sie", "nicht", "geschrieben,", "weil", "sie", "Angst", "hatte."], extra: ["hat"],
      answers: ["Vielleicht hat sie nicht geschrieben weil sie Angst hatte"],
      fb: "Главная часть: <b>Vielleicht hat sie</b> (глагол на 2-м месте) … <b>geschrieben</b>, а после <b>weil</b> глагол в конце: weil sie Angst <b>hatte</b>." },
    { t: "say", who: "mila", emo: "thinking", de: "Ja, vielleicht. Briefe in den Westen hat man damals oft geöffnet und gelesen …", ru: "Да, может быть. Письма на Запад тогда часто вскрывали и читали…" },
    { t: "open", who: "mila", de: "Was denkst du über die Geschichte von Oma und Karl?", ru: "Что ты думаешь об истории бабушки и Карла?",
      examples: [{ de: "Ich finde sie sehr traurig, aber auch schön.", ru: "По-моему, она очень грустная, но и красивая." }, { de: "Ich glaube, sie haben sich nie vergessen.", ru: "Думаю, они никогда друг друга не забывали." }, { de: "Ich hoffe, Karl freut sich über unseren Anruf.", ru: "Надеюсь, Карл обрадуется нашему звонку." }] },
    { t: "say", who: "mila", emo: "happy", de: "Du hast recht. Genug gewartet – über sechzig Jahre sind genug!", ru: "Ты права. Хватит ждать — шестидесяти с лишним лет достаточно!" },
    { t: "speak", g: "trennbar", de: "Schlag Mila vor, Karl heute noch anzurufen.", ru: "Предложи Миле позвонить Карлу сегодня же: «Давай позвоним Карлу сегодня!»",
      answers: ["Lass uns Karl heute anrufen!", "Rufen wir Karl heute an!", "Wir rufen Karl heute noch an!"],
      must: ["karl heute anrufen", "karl heute noch anrufen", "rufen wir karl heute an", "rufen wir karl an", "wir rufen karl heute noch an", "karl anrufen"],
      wrong: [{ has: "wir anrufen karl", fb: "<b>anrufen</b> — глагол с отделяемой приставкой: Wir <b>rufen</b> Karl <b>an</b>. С lass uns / модальным глаголом: Karl <b>anrufen</b>." }],
      fb: "Например: <b>Lass uns Karl heute anrufen!</b> или <b>Rufen wir Karl heute an!</b>" },
    { t: "clue", title: "Die Mauer", text: "In der Nacht vom zwölften auf den 13. August 1961 wurde die Grenze geschlossen. Die Mauer stand <b>28 Jahre</b>, bis November 1989. Helga war 19, als die Mauer kam, und 47, als sie fiel. Heute rufen wir Karl an.",
      ru: "В ночь с 12 на 13 августа 1961 года закрыли границу. Стена простояла 28 лет, до ноября 1989 года. Хельге было 19, когда появилась Стена, и 47, когда она пала. Сегодня мы звоним Карлу." }
  ]
};
