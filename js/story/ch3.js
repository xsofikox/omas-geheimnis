/* Kapitel 3 · Im Kino Sonnenstern */

export default {
  id: "k3", title: "Im Kino Sonnenstern", place: "Kino",
  topic: "Wiederholung · Kinoprogramm, Uhrzeit, Wo?/Wohin?, Präteritum verstehen, Meinung sagen",
  grammar: ["praep", "perfekt", "praet", "meinung"],
  steps: [
    { t: "bg", id: "kino" },
    { t: "narr", de: "Viertel vor acht. Das Kino Sonnenstern sieht aus wie in einem alten Film: roter Samt, goldene Lampen, und es riecht nach Popcorn.",
      ru: "Без пятнадцати восемь. Кинотеатр «Зонненштерн» выглядит как в старом фильме: красный бархат, золотые лампы и запах попкорна." },
    { t: "show", who: "mila", emo: "happy", pos: "left" },
    { t: "say", who: "mila", emo: "happy", de: "Da bist du ja! Schau mal, wie schön es hier ist! Kaufst du die Karten? Ich hole Popcorn.",
      ru: "Вот и ты! Смотри, как здесь красиво! Купишь билеты? А я возьму попкорн." },
    { t: "hide", who: "mila" },
    { t: "show", who: "brenner", emo: "happy", pos: "right" },
    { t: "say", who: "brenner", emo: "happy", de: "Guten Abend! Herzlich willkommen im Sonnenstern. Hier ist unser Programm für heute.",
      ru: "Добрый вечер! Добро пожаловать в «Зонненштерн». Вот наша программа на сегодня." },
    { t: "read", doc: "program", title: "Das Programm",
      html: `<div class="pg-head">KINO SONNENSTERN · HEUTE</div>
        <div class="pg-row"><b>17:30</b><span>„Emil und die Detektive“ <i>(1931)</i></span><em>Saal 2</em></div>
        <div class="pg-row"><b>20:00</b><span>„Der Himmel über Berlin“ <i>(1987)</i></span><em>Saal 1</em></div>
        <div class="pg-row"><b>20:15</b><span>„Good Bye, Lenin!“ <i>(2003)</i></span><em>Saal 2</em></div>
        <div class="pg-row"><b>22:30</b><span>„Lola rennt“ <i>(1998) · OmU</i></span><em>Saal 1</em></div>
        <div class="pg-foot">Eintritt 9,50 € · Mittwoch: Kinotag 7 €</div>`,
      q: "Mila sagt: „ein alter Film um acht“. Welcher Film ist das?", qru: "Мила говорила: «старый фильм в восемь». Какой это фильм?",
      opts: [
        { de: "„Der Himmel über Berlin“ in Saal 1.", ok: true },
        { de: "„Good Bye, Lenin!“ in Saal 2.", fb: "Этот фильм идёт в 20:15, и он не такой старый (2003)." },
        { de: "„Emil und die Detektive“ in Saal 2.", fb: "Это самый старый фильм, но он идёт в 17:30, а не в восемь." }] },
    { t: "speak", de: "Kauf zwei Karten für den Film um acht.", ru: "Купи два билета на фильм в восемь: «Два билета на восемь часов, пожалуйста».",
      answers: ["Zwei Karten für acht Uhr, bitte.", "Zwei Karten für den Film um acht, bitte.", "Ich hätte gern zwei Karten für acht Uhr."],
      must: ["zwei karten"],
      wrong: [{ has: "zwei karte", fb: "Билетов два — множественное число: zwei <b>Karten</b>." }],
      fb: "Главное: <b>zwei Karten</b> + для какого фильма или на какое время. Например: Zwei Karten für acht Uhr, bitte." },
    { t: "say", who: "brenner", emo: "neutral", de: "Gern. Und wo möchten Sie sitzen? Vorne, in der Mitte oder hinten?", ru: "Хорошо. А где хотите сидеть? Впереди, в середине или сзади?" },
    { t: "choice", g: "praep", opts: [
      { de: "In der Mitte, bitte. Vorne ist es mir zu laut.", ru: "В середине, пожалуйста. Впереди мне слишком громко.", ok: true },
      { de: "In die Mitte, bitte. Vorne ist es mir zu laut.", fb: "Вопрос «<b>wo?</b>» (где сидеть) → Dativ: in <b>der</b> Mitte. «In die Mitte» отвечает на вопрос «куда?»." },
      { de: "In der Mitte, bitte. Vorne ist es ich zu laut.", fb: "«Мне слишком громко» — это Dativ: es ist <b>mir</b> zu laut.", g: "dativ" }] },
    { t: "say", who: "brenner", emo: "happy", de: "Sehr gern. Saal 1, Reihe 5, Platz 8 und 9. Das macht zusammen 19 Euro.", ru: "С удовольствием. Зал 1, ряд 5, места 8 и 9. Всего 19 евро." },
    { t: "fill", g: "praep", de: "Kann ich ___ Karte zahlen?", answers: ["mit"], ru: "Можно заплатить картой?",
      fb: "Платить картой = <b>mit</b> Karte zahlen (mit + Dativ). Наличными = bar zahlen." },
    { t: "say", who: "brenner", emo: "neutral", de: "Natürlich. … So, bitte schön. Sehen Sie den alten Projektor da? Der ist fast siebzig Jahre alt. Damit haben wir früher die Filme gezeigt.",
      ru: "Конечно. …Вот, пожалуйста. Видите вон тот старый проектор? Ему почти семьдесят лет. Раньше мы показывали фильмы с его помощью." },
    { t: "hide", who: "brenner" },
    { t: "find", spot: "projektor", de: "Wo ist der alte Projektor?", ru: "Где старый проектор?" },
    { t: "show", who: "brenner", emo: "neutral", pos: "right" },
    { t: "say", who: "brenner", emo: "thinking", de: "Schön, nicht wahr? Mein Vater hat das Kino damals geleitet. Ich war noch ein Kind, aber ich habe oft hier gespielt.",
      ru: "Красивый, правда? Мой отец тогда руководил кинотеатром. Я был ещё ребёнком, но часто здесь играл." },
    { t: "choice", g: "perfekt", opts: [
      { de: "Dann kennen Sie vielleicht Karl Lindner? Er hat 1961 hier gearbeitet.", ru: "Тогда, может, вы знаете Карла Линднера? Он работал здесь в 1961 году.", ok: true },
      { de: "Dann kennen Sie vielleicht Karl Lindner? Er ist 1961 hier gearbeitet.", fb: "<b>arbeiten</b> — не движение и не смена состояния, поэтому Perfekt с <b>haben</b>: er <b>hat</b> gearbeitet." },
      { de: "Dann kennen Sie vielleicht Karl Lindner? Er hat 1961 hier arbeiten.", fb: "В Perfekt в конце нужен Partizip II: arbeiten → <b>gearbeitet</b>." }] },
    { t: "say", who: "brenner", emo: "surprised", de: "Karl Lindner? Natürlich! Karl war der beste Filmvorführer von meinem Vater. Mein Vater hat oft von ihm erzählt.",
      ru: "Карл Линднер? Конечно! Карл был лучшим киномехаником моего отца. Отец часто о нём рассказывал." },
    { t: "show", who: "mila", emo: "surprised", pos: "left" },
    { t: "say", who: "mila", emo: "surprised", de: "Ich bin wieder da! … Moment – sprechen Sie von Karl Lindner?", ru: "Я вернулась! …Подождите — вы говорите о Карле Линднере?" },
    { t: "say", who: "brenner", emo: "sad", de: "Ja. Karl war damals verliebt – in eine junge Frau aus Treptow, aus dem Osten. Sie wollten zusammen ins Theater gehen. Aber sie kam nicht. Und am nächsten Morgen war die Grenze zu.",
      ru: "Да. Карл тогда был влюблён — в девушку из Трептова, с Востока. Они хотели вместе пойти в театр. Но она не пришла. А на следующее утро граница была закрыта." },
    { t: "choice", g: "praet", prompt: "Was hat Herr Brenner erzählt?", promptRu: "Что рассказал господин Бреннер?", opts: [
      { de: "Die Frau ist nicht ins Theater gekommen, und dann war die Grenze zu.", ru: "Женщина не пришла в театр, а потом граница закрылась.", ok: true },
      { de: "Karl und die Frau waren zusammen im Theater.", fb: "Послушай ещё раз: <b>„Aber sie kam nicht.“</b> — «Но она не пришла». kam — Präteritum от kommen." },
      { de: "Karl hat in Treptow im Theater gearbeitet.", fb: "Карл работал в кинотеатре. Из Трептова была девушка: <b>„eine junge Frau aus Treptow“</b>." }] },
    { t: "say", who: "mila", emo: "sad", de: "Treptow … Oma hat als junge Frau in Treptow gewohnt. Das war bestimmt sie!", ru: "Трептов… Бабушка в молодости жила в Трептове. Это точно была она!" },
    { t: "open", who: "mila", de: "Warum ist Oma nicht gekommen? Was glaubst du?", ru: "Почему бабушка не пришла? Как ты думаешь?",
      examples: [{ de: "Vielleicht war sie krank.", ru: "Может быть, она заболела." }, { de: "Vielleicht hatten ihre Eltern etwas dagegen.", ru: "Может быть, её родители были против." }, { de: "Ich glaube, sie hatte Angst.", ru: "Думаю, она боялась." }] },
    { t: "say", who: "brenner", emo: "thinking", de: "Karl hat noch bis 1975 hier gearbeitet. Er hat alles gesammelt: Programme, Plakate, Fotos. Später hat er seine Sammlung verkauft – an Dieter. Dieter hat einen Stand auf dem Flohmarkt am Mauerpark, jeden Sonntag.",
      ru: "Карл проработал здесь до 1975 года. Он собирал всё: программки, плакаты, фотографии. Позже он продал свою коллекцию Дитеру. У Дитера прилавок на блошином рынке в Мауэрпарке, каждое воскресенье." },
    { t: "choice", g: "praep", opts: [
      { de: "Vielen Dank! Dann gehen wir am Sonntag zum Flohmarkt.", ru: "Большое спасибо! Тогда в воскресенье пойдём на блошиный рынок.", ok: true },
      { de: "Vielen Dank! Dann gehen wir am Sonntag zur Flohmarkt.", fb: "<b>der Flohmarkt</b> — мужской род: zu + dem = <b>zum</b>. <i>zur</i> только для die." },
      { de: "Vielen Dank! Dann wir gehen am Sonntag zum Flohmarkt.", fb: "После <b>dann</b> глагол стоит сразу: Dann <b>gehen wir</b> …", g: "verb" }] },
    { t: "say", who: "brenner", emo: "happy", de: "Gern geschehen. Aber jetzt schnell – der Film fängt gleich an!", ru: "Не за что. Но теперь скорее — фильм сейчас начнётся!" },
    { t: "hide", who: "brenner" },
    { t: "narr", de: "Zwei Stunden später. Der Film ist vorbei. Ihr steht wieder im Foyer, Mila hat noch Popcorn in der Hand.",
      ru: "Два часа спустя. Фильм закончился. Вы снова в фойе, у Милы в руке ещё попкорн." },
    { t: "say", who: "mila", emo: "happy", de: "Na, hat dir der Film gefallen?", ru: "Ну что, тебе понравился фильм?" },
    { t: "choice", g: "meinung", opts: [
      { de: "Ja, er hat mir sehr gut gefallen!", ru: "Да, он мне очень понравился!", ok: true },
      { de: "Ja, ich habe den Film sehr gut gefallen.", fb: "<b>gefallen</b> работает как «нравиться»: фильм нравится <b>мне</b> (Dativ). Der Film hat <b>mir</b> gefallen.", g: "dativ" },
      { de: "Ja, er hat mich sehr gut gefallen!", fb: "Почти! <b>gefallen</b> требует Dativ: er hat <b>mir</b> gefallen." }] },
    { t: "open", who: "mila", de: "Und wie fandest du die Geschichte?", ru: "А как тебе история?",
      examples: [{ de: "Ich fand sie sehr schön, aber ein bisschen traurig.", ru: "Мне она показалась очень красивой, но немного грустной." }, { de: "Ich fand sie spannend. Die Bilder waren toll.", ru: "По-моему, захватывающая. Картинка была отличной." }, { de: "Ehrlich gesagt, ein bisschen langweilig.", ru: "Честно говоря, немного скучно." }] },
    { t: "say", who: "mila", emo: "thinking", de: "Weißt du, ich muss die ganze Zeit an Oma und Karl denken. Am Sonntag finden wir Dieter – versprochen?", ru: "Знаешь, я всё время думаю о бабушке и Карле. В воскресенье найдём Дитера — обещаешь?" },
    { t: "clue", title: "Karl und Helga", text: "Karl Lindner war in eine junge Frau aus <b>Treptow</b> verliebt – bestimmt Helga. Sie ist am 12. August 1961 nicht ins Theater gekommen, und am nächsten Morgen war die Grenze zu. Karl hat bis 1975 im Kino gearbeitet und alles gesammelt. Seine Sammlung hat <b>Dieter</b>: Flohmarkt am Mauerpark, jeden Sonntag.",
      ru: "Карл Линднер был влюблён в девушку из Трептова — наверняка в Хельгу. 12 августа 1961 года она не пришла в театр, а на следующее утро граница была закрыта. Карл работал в кинотеатре до 1975 года и всё собирал. Его коллекция у Дитера: блошиный рынок в Мауэрпарке, каждое воскресенье." }
  ]
};
