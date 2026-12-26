/* Kapitel 5 · Im Theater am Kanal */

/* схема зала: свободные места — кликабельные кружки только для вида */
function seatPlan() {
  const taken = { 5: [10, 11, 12, 15, 16], 6: [10, 13, 14, 17], 7: [10, 11, 12, 13, 16, 17], 8: [11, 12, 14, 15] };
  let html = `<div class="sp-stage">BÜHNE</div>`;
  for (let r = 5; r <= 8; r++) {
    html += `<div class="sp-row"><span class="sp-r">Reihe ${r}</span>`;
    for (let p = 10; p <= 17; p++) html += `<span class="sp-seat ${taken[r].includes(p) ? "x" : "f"}">${p}</span>`;
    html += `</div>`;
  }
  return html + `<div class="sp-legend"><span class="sp-seat f"></span> frei <span class="sp-seat x"></span> besetzt</div>`;
}

export default {
  id: "k5", title: "Im Theater am Kanal", place: "Theater",
  topic: "Wiederholung · Uhrzeit, Fragen, indirekte Fragen, Dativ, Präteritum verstehen",
  grammar: ["uhrzeit", "indirekt", "dativ", "praet"],
  steps: [
    { t: "bg", id: "theater" },
    { t: "narr", de: "Freitagabend. Das Theater am Kanal ist prächtig: Marmor, Gold und ein riesiger Kronleuchter. Mila hält Karls Programm ganz fest in der Hand.",
      ru: "Вечер пятницы. Театр на канале великолепен: мрамор, золото и огромная люстра. Мила крепко держит в руке программку Карла." },
    { t: "show", who: "mila", emo: "thinking", pos: "left" },
    { t: "say", who: "mila", emo: "thinking", de: "Hier hat Karl damals gewartet … Komm, wir fragen zuerst an der Kasse nach Frau Schulz.",
      ru: "Здесь тогда ждал Карл… Пойдём, сначала спросим про фрау Шульц в кассе." },
    { t: "say", who: "wolf", de: "Guten Abend! Was kann ich für Sie tun?", ru: "Добрый вечер! Чем могу помочь?" },
    { t: "speak", g: "verb", de: "Frag, ob Frau Schulz heute arbeitet.", ru: "Спроси, работает ли сегодня фрау Шульц: «Добрый вечер! Фрау Шульц сегодня работает?»",
      answers: ["Guten Abend! Arbeitet Frau Schulz heute?", "Ist Frau Schulz heute da?", "Arbeitet Frau Schulz heute hier?"],
      must: ["arbeitet frau schulz heute", "arbeitet frau schulz", "ist frau schulz heute da", "ist frau schulz da", "ist frau schulz heute hier"],
      wrong: [{ has: "frau schulz arbeitet heute", fb: "Это утверждение. В вопросе «да/нет» глагол стоит первым: <b>Arbeitet</b> Frau Schulz heute?" }],
      fb: "Вопрос «да/нет» начинается с глагола: <b>Arbeitet Frau Schulz heute?</b>" },
    { t: "say", who: "wolf", de: "Frau Schulz? Ja, sie ist in der Garderobe, gleich da drüben. Möchten Sie vielleicht auch Karten? Wir haben bald eine Premiere: „Der Kirschgarten“, in einer neuen Inszenierung!",
      ru: "Фрау Шульц? Да, она в гардеробе, вон там. Может, хотите ещё и билеты? У нас скоро премьера: «Вишнёвый сад» в новой постановке!" },
    { t: "say", who: "mila", emo: "surprised", de: "„Der Kirschgarten“? Wie damals! Wann ist die Premiere?", ru: "«Вишнёвый сад»? Как тогда! Когда премьера?" },
    { t: "say", who: "wolf", de: "Am 12. August, um 19:30 Uhr.", ru: "12 августа, в 19:30." },
    { t: "choice", g: "uhrzeit", prompt: "Wann ist die Premiere?", promptRu: "Когда премьера?", opts: [
      { de: "Am zwölften August um halb acht.", ru: "Двенадцатого августа в половине восьмого.", ok: true },
      { de: "Am zwölften August um halb sieben.", fb: "<b>halb sieben</b> — это 18:30 («половина седьмого»). 19:30 = <b>halb acht</b>: половина пути к восьми." },
      { de: "Am zwanzigsten August um halb acht.", fb: "Послушай ещё раз: <b>zwölften</b> = 12-го. Двадцатого было бы zwanzigsten." }] },
    { t: "say", who: "mila", emo: "happy", de: "Am 12. August! Genau wie damals! Wir brauchen Karten – zwei gute Plätze!", ru: "12 августа! Точно как тогда! Нам нужны билеты — два хороших места!" },
    { t: "read", doc: "seats", title: "Saalplan · Parkett", html: seatPlan(),
      q: "Mila flüstert: „Reihe 7, Platz 14 und 15 – wie auf Omas Karten!“ Sind die Plätze noch frei?", qru: "Мила шепчет: «Ряд 7, места 14 и 15 — как на бабушкиных билетах!» Эти места ещё свободны?",
      opts: [
        { de: "Ja, beide Plätze sind noch frei.", ok: true },
        { de: "Nein, Platz 14 ist schon besetzt.", fb: "Найди ряд 7 (Reihe 7) и посмотри на места 14 и 15: зелёные = frei." },
        { de: "Nur Platz 15 ist noch frei.", fb: "Посмотри внимательнее на место 14 в ряду 7." }] },
    { t: "speak", de: "Kauf die zwei Karten: Reihe 7, Platz 14 und 15.", ru: "Купи два билета: «Два билета, ряд 7, места 14 и 15, пожалуйста».",
      answers: ["Zwei Karten, Reihe 7, Platz 14 und 15, bitte.", "Ich hätte gern zwei Karten in Reihe 7, Platz 14 und 15.", "Reihe 7, Platz 14 und 15, bitte."],
      must: ["reihe 7", "reihe sieben"],
      fb: "Главное — ряд и места: <b>Reihe 7, Platz 14 und 15, bitte.</b>" },
    { t: "say", who: "wolf", de: "Sehr gern. Reihe 7, Platz 14 und 15 – das macht zusammen 64 Euro. Viel Spaß bei der Premiere!", ru: "С удовольствием. Ряд 7, места 14 и 15 — всего 64 евро. Приятного просмотра на премьере!" },
    { t: "narr", de: "Ihr geht zur Garderobe. Dort steht eine elegante alte Dame mit silbernen Haaren und Perlenohrringen.",
      ru: "Вы идёте к гардеробу. Там стоит элегантная пожилая дама с серебристыми волосами и жемчужными серьгами." },
    { t: "hide", who: "mila" },
    { t: "show", who: "schulz", emo: "happy", pos: "left" },
    { t: "show", who: "mila", emo: "neutral", pos: "right" },
    { t: "say", who: "schulz", emo: "happy", de: "Guten Abend, meine Lieben! Darf ich Ihre Jacken nehmen?", ru: "Добрый вечер, мои дорогие! Позвольте взять ваши куртки?" },
    { t: "choice", g: "dativ", opts: [
      { de: "Gern, danke. Frau Schulz? Wir möchten Ihnen etwas zeigen.", ru: "С удовольствием, спасибо. Фрау Шульц? Мы хотим вам кое-что показать.", ok: true },
      { de: "Gern, danke. Frau Schulz? Wir möchten Sie etwas zeigen.", fb: "<b>zeigen</b> — кому? → Dativ: <b>Ihnen</b> (вам). <i>Sie</i> — это Akkusativ («вас»)." },
      { de: "Gern, danke. Frau Schulz? Wir möchten Ihnen etwas zeigt.", fb: "После <b>möchten</b> в конце стоит инфинитив: etwas <b>zeigen</b>.", g: "modal" }] },
    { t: "narr", de: "Mila legt das alte Foto und Karls Programm auf die Theke. Frau Schulz setzt ihre Brille auf. Sie ist plötzlich ganz still.",
      ru: "Мила кладёт старое фото и программку Карла на стойку. Фрау Шульц надевает очки. Она вдруг совсем затихает." },
    { t: "say", who: "schulz", emo: "surprised", de: "Das ist ja … Karls Handschrift! Und das auf dem Foto – das ist Helga! Woher haben Sie das?",
      ru: "Это же… почерк Карла! А на фото — это Хельга! Откуда это у вас?" },
    { t: "open", who: "schulz", de: "Woher haben Sie das?", ru: "Откуда это у вас?",
      examples: [{ de: "Helga war Milas Oma. Wir haben das Foto in ihrem Rezeptbuch gefunden.", ru: "Хельга была бабушкой Милы. Мы нашли фото в её книге рецептов." }, { de: "Das Programm haben wir auf dem Flohmarkt bei Dieter gekauft.", ru: "Программку мы купили на блошином рынке у Дитера." }, { de: "Das ist eine lange Geschichte!", ru: "Это долгая история!" }] },
    { t: "say", who: "schulz", emo: "sad", de: "Helgas Enkelin … Ach, Kind. Helga und ich waren beste Freundinnen. Wir haben beide in Treptow gewohnt. An dem Abend wollte sie unbedingt zu Karl ins Theater. Aber ihr Vater war plötzlich sehr krank, und sie musste zu Hause bleiben. Und am nächsten Morgen war die Grenze zu.",
      ru: "Внучка Хельги… Ах, дитя. Мы с Хельгой были лучшими подругами. Мы обе жили в Трептове. В тот вечер она очень хотела пойти к Карлу в театр. Но её отец вдруг тяжело заболел, и ей пришлось остаться дома. А на следующее утро граница была закрыта." },
    { t: "choice", g: "praet", prompt: "Warum ist Helga nicht ins Theater gekommen?", promptRu: "Почему Хельга не пришла в театр?", opts: [
      { de: "Ihr Vater war krank, und sie musste zu Hause bleiben.", ru: "Её отец был болен, и ей пришлось остаться дома.", ok: true },
      { de: "Sie hatte keine Lust auf Theater.", fb: "Наоборот: <b>„sie wollte unbedingt …“</b> — она очень хотела. wollte = Präteritum от wollen." },
      { de: "Sie hatte keine Karten.", fb: "Билеты у неё были — они лежали в книге рецептов! Послушай: <b>„ihr Vater war … krank“</b>." }] },
    { t: "say", who: "mila", emo: "sad", de: "Sie wollte kommen … Sie wollte wirklich kommen!", ru: "Она хотела прийти… Она правда хотела прийти!" },
    { t: "say", who: "schulz", emo: "sad", de: "Ja. Und Karl weiß das bis heute nicht. Ich habe Helga erst 1990 wiedergesehen, nach der Wende. Da war sie schon verheiratet. Sie hat gesagt: „Erzähl Karl nichts. Es ist zu spät.“",
      ru: "Да. И Карл до сих пор этого не знает. Я снова увидела Хельгу только в 1990-м, после объединения. Она тогда уже была замужем. Она сказала: «Не рассказывай Карлу. Уже слишком поздно»." },
    { t: "speak", g: "indirekt", de: "Frag Frau Schulz höflich, wo Karl heute wohnt.", ru: "Вежливо спроси фрау Шульц, где Карл живёт сейчас: «Вы знаете, где Карл сейчас живёт?»",
      answers: ["Wissen Sie, wo Karl heute wohnt?", "Wissen Sie, wo Karl jetzt wohnt?", "Wo wohnt Karl heute?"],
      must: ["wo karl heute wohnt", "wo karl jetzt wohnt", "wo karl wohnt", "wo wohnt karl"],
      wrong: [{ has: "wissen sie wo wohnt", fb: "После «Wissen Sie, wo …» глагол уходит <b>в конец</b>: Wissen Sie, wo Karl heute <b>wohnt</b>?" }],
      fb: "Попробуй: <b>Wissen Sie, wo Karl heute wohnt?</b> (глагол в конце)." },
    { t: "say", who: "schulz", emo: "thinking", de: "Karl wohnt in einer Seniorenresidenz in Pankow, im „Haus Lindenhof“. Wir telefonieren jeden Sonntag. Er ist fünfundachtzig, aber sein Kopf ist noch ganz klar.",
      ru: "Карл живёт в доме для пожилых в Панкове, в «Хаус Линденхоф». Мы созваниваемся каждое воскресенье. Ему восемьдесят пять, но голова у него совершенно ясная." },
    { t: "build", g: "dativ", de: "Bitte Frau Schulz um Karls Telefonnummer.", ru: "Не могли бы вы дать нам его номер телефона?",
      tiles: ["Können", "Sie", "uns", "seine", "Telefonnummer", "geben?"], extra: ["unser", "gibt"],
      answers: ["Können Sie uns seine Telefonnummer geben"], fb: "<b>geben</b>: кому — Dativ (<b>uns</b>), что — Akkusativ (seine Telefonnummer). После können в конце инфинитив <b>geben</b>." },
    { t: "say", who: "schulz", emo: "thinking", de: "Hm … Gut, ich gebe Ihnen die Nummer. Aber rufen Sie ihn vorsichtig an, ja? Das wird ein großer Schock für ihn.",
      ru: "Хм… Хорошо, я дам вам номер. Но звоните ему осторожно, ладно? Это будет для него большим потрясением." },
    { t: "say", who: "mila", emo: "thinking", de: "Danke, Frau Schulz! … Weißt du was? Bevor wir Karl anrufen, möchte ich verstehen, was damals wirklich passiert ist. Morgen gehen wir ins Museum an der Mauer.",
      ru: "Спасибо, фрау Шульц! …Знаешь что? Прежде чем звонить Карлу, я хочу понять, что тогда на самом деле произошло. Завтра пойдём в музей у Стены." },
    { t: "clue", title: "Helgas Abend", text: "Helga <b>wollte</b> ins Theater kommen, aber ihr Vater war krank. Am nächsten Morgen war die Grenze zu. Karl weiß das bis heute nicht. Er wohnt im <b>Haus Lindenhof</b> in Pankow, und wir haben seine Telefonnummer. Unsere Karten: Premiere „Der Kirschgarten“, <b>12. August</b>, 19:30 Uhr, <b>Reihe 7, Platz 14 und 15</b>.",
      ru: "Хельга хотела прийти в театр, но её отец заболел. На следующее утро граница была закрыта. Карл до сих пор этого не знает. Он живёт в «Хаус Линденхоф» в Панкове, и у нас есть его номер телефона. Наши билеты: премьера «Вишнёвого сада», 12 августа, 19:30, ряд 7, места 14 и 15." }
  ]
};
