/* Kapitel 1 · Bei Mila
   Типы шагов: bg, show, hide, narr, say, choice, build, fill, speak, open, read, find, clue.
   Всё в игре — по-немецки; ru — перевод под иконкой i. fb — объяснение ошибки (по-русски). */

export default {
  id: "k1", title: "Bei Mila", place: "Milas Küche",
  topic: "Wiederholung · Akkusativ, Perfekt, Dativ, Wortstellung",
  grammar: ["akk", "perfekt", "dativ", "verb"],
  steps: [
    { t: "bg", id: "kitchen" },
    { t: "narr", de: "Sonntagnachmittag. Du bist bei Mila. Ihre Küche riecht nach Zimt und Butter. Heute backt ihr zusammen Zimtsterne – nach Omas Rezept.",
      ru: "Воскресенье, после обеда. Ты у Милы. На кухне пахнет корицей и маслом. Сегодня вы вместе печёте цимтштерны по бабушкиному рецепту." },
    { t: "show", who: "mila", emo: "happy" },
    { t: "say", who: "mila", emo: "happy", de: "Schön, dass du da bist! Möchtest du einen Tee oder einen Kaffee?", ru: "Как здорово, что ты пришла! Хочешь чаю или кофе?" },
    { t: "choice", g: "akk", opts: [
      { de: "Einen Tee, bitte. Mit Honig, wenn du hast.", ru: "Чай, пожалуйста. С мёдом, если есть.", ok: true },
      { de: "Ein Tee, bitte. Mit Honig, wenn du hast.", fb: "<b>der Tee</b> — мужской род. Подразумевается «Ich hätte gern …», значит Akkusativ: <b>einen</b> Tee." },
      { de: "Ich möchte Tee trinken gern.", fb: "Слово <b>gern</b> не ставят в самый конец после инфинитива. Проще: <b>Einen Tee, bitte</b> или <b>Ich trinke gern Tee</b>.", g: "verb" }] },
    { t: "say", who: "mila", emo: "neutral", de: "Kommt sofort. Kannst du mir bitte die Butter geben? Sie ist im Kühlschrank.", ru: "Сейчас будет. Можешь дать мне масло? Оно в холодильнике." },
    { t: "find", spot: "kuehlschrank", de: "Wo ist der Kühlschrank? Klick darauf.", ru: "Где холодильник? Кликни на него." },
    { t: "speak", de: "Gib Mila die Butter. Sag etwas dazu.", ru: "Отдай Миле масло и скажи что-нибудь: «Вот масло».",
      answers: ["Hier ist die Butter.", "Bitte, hier ist die Butter.", "Hier ist die Butter, bitte."], must: ["hier ist die butter", "hier bitte die butter"],
      wrong: [{ has: "hier ist der butter", fb: "<b>die Butter</b> — женский род." }, { has: "hier sind die butter", fb: "Масло одно: <b>hier ist</b>." }],
      fb: "Попробуй совсем просто: <b>Hier ist die Butter.</b>" },
    { t: "say", who: "mila", emo: "happy", de: "Danke! Jetzt brauchen wir noch Omas Rezeptbuch. Es steht da oben im Regal.", ru: "Спасибо! Теперь нам нужна бабушкина книга рецептов. Она стоит там наверху, на полке." },
    { t: "find", spot: "regal", de: "Hol das Rezeptbuch aus dem Regal.", ru: "Достань книгу рецептов с полки." },
    { t: "narr", de: "Das Buch ist alt und schwer. Als du es öffnest, fällt etwas heraus: ein Foto, zwei Eintrittskarten und ein kleiner Zettel.",
      ru: "Книга старая и тяжёлая. Когда ты её открываешь, из неё что-то выпадает: фотография, два билета и маленькая записка." },
    { t: "say", who: "mila", emo: "surprised", de: "Nanu? Was ist das denn? Zeig mal!", ru: "Ой! Что это такое? Покажи!" },
    { t: "read", doc: "ticket", title: "Die Eintrittskarten",
      html: `<div class="tk-top">THEATER AM KANAL</div><div class="tk-play">„Der Kirschgarten“</div><div class="tk-row"><span>Samstag, 12. August 1961</span><span>20:00 Uhr</span></div><div class="tk-row"><span>Parkett · Reihe 7</span><span>Platz 14 und 15</span></div><div class="tk-price">2,50 Mark</div>`,
      q: "Wann ist die Vorstellung?", qru: "Когда спектакль?",
      opts: [
        { de: "Am Samstag, den 12. August 1961, um acht Uhr abends.", ok: true },
        { de: "Am Sonntag, den 13. August 1961, um acht Uhr abends.", fb: "Посмотри ещё раз на дату и день недели на билете." },
        { de: "Am Samstag, den 7. Juli 1961, um zwei Uhr.", fb: "7 — это номер ряда (Reihe 7), а не дата. 20:00 = acht Uhr abends." }] },
    { t: "say", who: "mila", emo: "thinking", de: "Und das Foto … Das ist meine Oma Helga! Da war sie neunzehn. Aber wer ist der Mann neben ihr?", ru: "А фото… Это моя бабушка Хельга! Ей здесь девятнадцать. Но кто этот мужчина рядом с ней?" },
    { t: "read", doc: "photo", title: "Das Foto",
      html: `<div class="ph-frame"><div class="ph-img"><div class="ph-sign">KINO SONNENSTERN</div><div class="ph-p ph-w"></div><div class="ph-p ph-m"><i class="hat"></i></div></div><div class="ph-cap">Helga &amp; K. · Sommer 1961</div></div>`,
      q: "Was siehst du auf dem Foto?", qru: "Что ты видишь на фото?",
      opts: [
        { de: "Eine junge Frau und einen Mann mit Hut vor einem Kino.", ok: true },
        { de: "Eine alte Frau und ein Kind vor einem Theater.", fb: "Посмотри на вывеску и на людей ещё раз." },
        { de: "Zwei Männer mit Hut in einer Bibliothek.", fb: "Один из людей — Хельга, женщина. И это не библиотека." }] },
    { t: "say", who: "mila", emo: "thinking", de: "Wie sieht er aus? Beschreib ihn mal.", ru: "Как он выглядит? Опиши его." },
    { t: "build", g: "akk", de: "Beschreib den Mann: Größe und Kleidung.", ru: "Он высокий и носит шляпу.",
      tiles: ["Er", "ist", "groß", "und", "trägt", "einen", "Hut."], extra: ["ein", "tragt"],
      answers: ["Er ist groß und trägt einen Hut"], fb: "<b>der Hut</b> → Akkusativ: <b>einen</b> Hut. <b>tragen</b>: er <b>trägt</b> (с умлаутом)." },
    { t: "say", who: "mila", emo: "neutral", de: "Und hier auf dem Zettel steht: „Ich warte auf dich. – K.“ Wer ist K.? Oma hat nie von einem K. erzählt.",
      ru: "А на записке написано: «Я жду тебя. — K.». Кто такой K.? Бабушка никогда не рассказывала ни о каком K." },
    { t: "open", who: "mila", de: "Was glaubst du? Wer ist K.?", ru: "Как ты думаешь, кто такой K.?",
      examples: [{ de: "Vielleicht ist K. ihr Freund.", ru: "Может быть, K. — её парень." }, { de: "Ich glaube, K. ist ein Kollege.", ru: "Думаю, K. — коллега." }, { de: "Ich weiß es nicht. Vielleicht ein Nachbar?", ru: "Не знаю. Может, сосед?" }] },
    { t: "say", who: "mila", emo: "thinking", de: "Vielleicht … Die Karten sind für den 12. August 1961. Weißt du, was am 13. August passiert ist?", ru: "Может быть… Билеты на 12 августа 1961 года. Знаешь, что случилось 13 августа?" },
    { t: "choice", g: "perfekt", opts: [
      { de: "Ja, an dem Tag hat man die Mauer gebaut.", ru: "Да, в тот день начали строить Стену.", ok: true },
      { de: "Ja, an dem Tag man hat die Mauer gebaut.", fb: "«An dem Tag» уже занимает 1-е место, поэтому глагол стоит сразу за ним: <b>an dem Tag hat man</b> …", g: "verb" },
      { de: "Ja, an dem Tag hat man die Mauer bauen.", fb: "В Perfekt в конце нужен Partizip II: bauen → <b>gebaut</b>." }] },
    { t: "say", who: "mila", emo: "sad", de: "Genau. In einer Nacht war die Stadt geteilt. Vielleicht ist Oma nie ins Theater gegangen … Ich muss das wissen. Hilfst du mir?",
      ru: "Именно. За одну ночь город разделили. Может, бабушка так и не пришла в театр… Я должна это узнать. Поможешь мне?" },
    { t: "speak", g: "dativ", de: "Sag Mila, dass du ihr hilfst.", ru: "Скажи Миле, что поможешь ей: «Конечно, я тебе помогу».",
      answers: ["Klar, ich helfe dir.", "Natürlich helfe ich dir.", "Ja, ich helfe dir gern."], must: ["ich helfe dir", "helfe ich dir"],
      wrong: [{ has: "helfe dich", fb: "<b>helfen</b> требует Dativ: ich helfe <b>dir</b> (не dich).", g: "dativ" }],
      fb: "Ключевая часть: <b>ich helfe dir</b>. helfen + Dativ." },
    { t: "say", who: "mila", emo: "happy", de: "Danke! Aber wo fangen wir an? … Ich hab's! Die Stadtbibliothek hat ein Archiv mit alten Zeitungen. Vielleicht finden wir dort etwas über das Theater.",
      ru: "Спасибо! Но с чего начать? …Придумала! В городской библиотеке есть архив старых газет. Может, найдём там что-нибудь о театре." },
    { t: "clue", title: "Omas Geheimnis", text: "Zwei Karten für das <b>Theater am Kanal</b>, Samstag, 12. August 1961, Reihe 7, Platz 14 und 15. Ein Foto von Helga und einem Mann mit Hut vor dem <b>Kino Sonnenstern</b>. Ein Zettel: „Ich warte auf dich. – K.“ Nächster Schritt: <b>die Stadtbibliothek</b>.",
      ru: "Два билета в «Театр на канале» на субботу, 12 августа 1961, ряд 7, места 14 и 15. Фото Хельги и мужчины в шляпе у кинотеатра «Зонненштерн». Записка: «Я жду тебя. — K.». Следующий шаг: городская библиотека." }
  ]
};
