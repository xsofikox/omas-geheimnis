/* Грамматика: полные карточки (G) и короткие «Kurz wiederholen» (REVIEW).
   Объяснения — на русском (так задумано). */
export const G = {
  verb:{t:"Präsens и глагол на 2-м месте", b:`
    <p>В обычном предложении спрягаемый глагол <b>всегда стоит на 2-м месте</b>. На 1-м может быть что угодно: подлежащее, время, «dann», «heute».</p>
    <div class="ex">Ich <b>wohne</b> in Neukölln. · Dann <b>gehe</b> ich zur Post. · Heute <b>kaufe</b> ich Brot.</div>
    <p>В вопросе без вопросительного слова глагол стоит <b>на 1-м месте</b>: <b>Kommen</b> Sie aus Berlin? <b>Kann</b> ich mit Karte zahlen?</p>
    <table><tr><th></th><th>wohnen</th><th>haben</th><th>sein</th><th>nehmen</th></tr>
    <tr><td>ich</td><td>wohn<b>e</b></td><td>habe</td><td>bin</td><td>nehme</td></tr>
    <tr><td>du</td><td>wohn<b>st</b></td><td>hast</td><td>bist</td><td>nimmst</td></tr>
    <tr><td>er/sie/es</td><td>wohn<b>t</b></td><td>hat</td><td>ist</td><td>nimmt</td></tr>
    <tr><td>wir</td><td>wohn<b>en</b></td><td>haben</td><td>sind</td><td>nehmen</td></tr>
    <tr><td>ihr</td><td>wohn<b>t</b></td><td>habt</td><td>seid</td><td>nehmt</td></tr>
    <tr><td>sie / Sie</td><td>wohn<b>en</b></td><td>haben</td><td>sind</td><td>nehmen</td></tr></table>
    <p class="warn">Частая ошибка: оставить инфинитив («ich wohnen»). У ich почти всегда окончание <b>-e</b>.</p>`},
  sie:{t:"du или Sie", b:`
    <p><b>Sie</b> (с большой буквы) говорят незнакомым взрослым, в магазине, на почте, в ведомствах и пожилым соседям. Глагол стоит в форме на <b>-en</b>: <i>Wie heißen Sie? Kommen Sie mit?</i></p>
    <p><b>du</b> говорят друзьям, детям, часто коллегам, а в Берлине и в кафе, барах и среди молодёжи. Глагол оканчивается на <b>-st</b>: <i>Wie heißt du? Kommst du mit?</i></p>
    <table><tr><th></th><th>формально</th><th>неформально</th></tr>
    <tr><td>Привет</td><td>Guten Tag / Guten Morgen</td><td>Hallo / Hi / Hey</td></tr>
    <tr><td>Пока</td><td>Auf Wiedersehen · Einen schönen Tag noch!</td><td>Tschüss · Bis bald · Ciao</td></tr></table>
    <p>Правило на всякий случай: начинай с Sie. Если тебе предложат «du», переходи на него.</p>`},
  akk:{t:"Артикли в Akkusativ", b:`
    <p>Akkusativ отвечает на вопрос <b>кого? что?</b> Он нужен после <i>ich habe, ich nehme, ich möchte, ich hätte gern, ich brauche, es gibt</i> и после предлога <i>für</i>.</p>
    <table><tr><th></th><th><span class="art der">m</span></th><th><span class="art die">f</span></th><th><span class="art das">n</span></th><th><span class="art pl">Pl</span></th></tr>
    <tr><td>Nominativ</td><td>der / ein</td><td>die / eine</td><td>das / ein</td><td>die / –</td></tr>
    <tr><td>Akkusativ</td><td><b>den / einen</b></td><td>die / eine</td><td>das / ein</td><td>die / –</td></tr></table>
    <p><b>Меняется только мужской род!</b> Вот и весь секрет.</p>
    <div class="ex">Ich nehme <b>einen</b> Kaffee (der). · Ich hätte gern <b>eine</b> Brezel (die). · Ich möchte <b>ein</b> Brötchen (das).</div>
    <p>Так же меняются притяжательные: mein → <b>meinen</b> Ausweis, kein → <b>keinen</b> Tisch.</p>`},
  moechte:{t:"möchte / hätte gern: вежливо заказать", b:`
    <p><b>Ich möchte …</b> (я хотел(а) бы) и <b>Ich hätte gern …</b> (мне бы …) — две главные фразы для магазина и кафе. После них идёт Akkusativ.</p>
    <div class="ex">Ich hätte gern einen Cappuccino. · Ich möchte ein Stück Kuchen.</div>
    <p>Если есть второй глагол, он уходит <b>в самый конец</b> в инфинитиве:</p>
    <div class="ex">Ich möchte ein Paket <b>abholen</b>. · Ich möchte mit Karte <b>zahlen</b>.</div>
    <table><tr><td>ich möchte</td><td>wir möchten</td></tr><tr><td>du möchtest</td><td>ihr möchtet</td></tr><tr><td>er/sie möchte</td><td>sie/Sie möchten</td></tr></table>
    <p class="warn">«Ich will …» грамматически правильно, но звучит как требование. В магазине лучше говорить «möchte».</p>`},
  modal:{t:"Модальные глаголы: können, müssen, dürfen", b:`
    <p>Модальный глагол стоит на 2-м месте, а основной глагол уходит <b>в конец в инфинитиве</b> (как скобка).</p>
    <div class="ex">Ich <b>darf</b> das Paket nicht <b>abholen</b>. · Frau Weber <b>muss</b> selbst <b>kommen</b>.</div>
    <table><tr><th></th><th>können (мочь, уметь)</th><th>müssen (быть должным)</th><th>dürfen (иметь право)</th><th>wollen (хотеть)</th></tr>
    <tr><td>ich</td><td>kann</td><td>muss</td><td>darf</td><td>will</td></tr>
    <tr><td>du</td><td>kannst</td><td>musst</td><td>darfst</td><td>willst</td></tr>
    <tr><td>er/sie</td><td>kann</td><td>muss</td><td>darf</td><td>will</td></tr>
    <tr><td>wir/Sie</td><td>können</td><td>müssen</td><td>dürfen</td><td>wollen</td></tr></table>
    <p>У ich и er/sie форма одинаковая и без окончания: <i>ich kann, sie kann</i>.</p>
    <p>Вежливая просьба: <b>Können Sie …?</b> → ещё вежливее <b>Könnten Sie …?</b></p>`},
  praep:{t:"Предлоги и их падеж", b:`
    <table><tr><th>+ Akkusativ</th><td>für, durch, ohne, gegen, um</td></tr>
    <tr><th>+ Dativ</th><td>mit, bei, von, zu, aus, nach, seit</td></tr>
    <tr><th>Wo? → Dativ<br>Wohin? → Akk.</th><td>in, an, auf, über, unter, vor, hinter, neben, zwischen</td></tr></table>
    <div class="ex">Danke <b>für den</b> Tipp. · Ich komme <b>mit der</b> Nachbarin. · Es liegt <b>bei der</b> Post.</div>
    <p>Слияния: zu + dem = <b>zum</b>, zu + der = <b>zur</b>, bei + dem = <b>beim</b>, von + dem = <b>vom</b>, in + dem = <b>im</b>, in + das = <b>ins</b>.</p>
    <div class="ex">Ich gehe <b>zur</b> Post (die Post). · Ich gehe <b>zum</b> Arzt (der Arzt).</div>
    <p>Местоимения: für <b>sie</b> / für <b>ihn</b> (Akk) — но mit <b>ihr</b> / mit <b>ihm</b> (Dativ).</p>`},
  seit:{t:"seit, schon seit, erst seit, vor", b:`
    <p><b>seit</b> + Dativ = действие началось в прошлом и <b>продолжается сейчас</b>. Глагол стоит в <b>Präsens</b>, не в Perfekt!</p>
    <div class="ex">Ich <b>wohne seit</b> zwei Wochen hier. — Я живу здесь две недели (и живу до сих пор).</div>
    <table><tr><th>слово</th><th>оттенок</th><th>пример</th></tr>
    <tr><td><b>seit</b></td><td>нейтрально</td><td>Ich lerne seit einem Jahr Deutsch.</td></tr>
    <tr><td><b>schon seit</b></td><td>«уже», по ощущению это долго</td><td>Ich wohne schon seit zehn Jahren hier.</td></tr>
    <tr><td><b>erst seit</b></td><td>«всего лишь», по ощущению это мало</td><td>Ich wohne erst seit zwei Wochen hier.</td></tr></table>
    <p>После seit нужен Dativ: seit <b>einem</b> Monat, seit <b>einer</b> Woche, seit zwei Jahre<b>n</b> (во множественном числе Dativ добавляет -n).</p>
    <p><b>vor</b> + Dativ = «… назад», то есть событие уже закончилось. Глагол стоит в прошедшем времени: Sie ist <b>vor</b> einem Monat umgezogen. (Она переехала месяц назад.)</p>
    <p class="warn">Частые ошибки: «Ich habe seit zwei Wochen hier gewohnt» (с seit нужен Präsens); «seit einen Monat» (нужен Dativ: einem).</p>`},
  datum:{t:"Даты, годы, порядковые числа", b:`
    <p><b>Годы</b> до 2000 читаются «сотнями»: 1961 = <b>neunzehnhunderteinundsechzig</b>, 1993 = neunzehnhundertdreiundneunzig. Годы после 2000 читаются как обычное число: 2026 = zweitausendsechsundzwanzig.</p>
    <p>Говорят <b>«1961»</b> или <b>«im Jahr 1961»</b>, но не «in 1961» (это калька с английского).</p>
    <p><b>Даты</b> — порядковые числа. Точка после цифры означает «-й»: 12. = zwölfte.</p>
    <table><tr><th>число</th><th>der … (какое?)</th><th>am … (когда?)</th></tr>
    <tr><td>1.</td><td>der erst<b>e</b></td><td>am erst<b>en</b></td></tr>
    <tr><td>3.</td><td>der dritt<b>e</b></td><td>am dritt<b>en</b></td></tr>
    <tr><td>7.</td><td>der sieb<b>te</b></td><td>am sieb<b>ten</b></td></tr>
    <tr><td>12.</td><td>der zwölf<b>te</b></td><td>am zwölf<b>ten</b></td></tr>
    <tr><td>20.+</td><td>der zwanzig<b>ste</b></td><td>am zwanzig<b>sten</b></td></tr></table>
    <div class="ex">Heute ist <b>der zwölfte</b> August. · Ich bin <b>am dritten</b> Mai geboren.</div>
    <p>До 19 добавляется <b>-te/-ten</b>, с 20 и больше — <b>-ste/-sten</b>. Исключения: erste, dritte, siebte, achte.</p>`},
  praet:{t:"Präteritum: war, hatte, kam (понимать в рассказах)", b:`
    <p>В разговоре о прошлом обычно говорят <b>Perfekt</b>. Но в рассказах, книгах и газетах часто встречается <b>Präteritum</b>. Самые частые формы стоит узнавать на слух:</p>
    <table><tr><th>инфинитив</th><th>ich / er, sie</th><th>wir / sie, Sie</th></tr>
    <tr><td>sein</td><td><b>war</b></td><td>waren</td></tr>
    <tr><td>haben</td><td><b>hatte</b></td><td>hatten</td></tr>
    <tr><td>kommen</td><td><b>kam</b></td><td>kamen</td></tr>
    <tr><td>gehen</td><td><b>ging</b></td><td>gingen</td></tr>
    <tr><td>wollen</td><td><b>wollte</b></td><td>wollten</td></tr>
    <tr><td>können</td><td><b>konnte</b></td><td>konnten</td></tr>
    <tr><td>wissen</td><td><b>wusste</b></td><td>wussten</td></tr></table>
    <div class="ex">Sie <b>kam</b> nicht. = Sie ist nicht gekommen. (Она не пришла.)</div>
    <p><b>war</b> и <b>hatte</b> даже в разговоре обычно говорят в Präteritum: «Ich <b>war</b> gestern im Kino» звучит естественнее, чем «ich bin gewesen».</p>`},
  meinung:{t:"Мнение: gefallen, finden", b:`
    <p><b>gefallen</b> = «нравиться»: что нравится — подлежащее, кому — Dativ.</p>
    <div class="ex">Der Film hat <b>mir</b> gut gefallen. · Hat <b>dir</b> der Film gefallen?</div>
    <p><b>finden</b> = «считать, находить»: <i>Wie fandest du den Film?</i> — <i>Ich fand ihn spannend.</i></p>
    <table><tr><th>хорошо</th><th>так себе / плохо</th></tr>
    <tr><td>spannend (захватывающий), lustig, schön, interessant, toll</td><td>langweilig (скучный), traurig, komisch (странный), zu lang</td></tr></table>
    <p>Местоимение после <i>finden</i> стоит в Akkusativ: der Film → <b>ihn</b>, die Geschichte → <b>sie</b>, das Buch → <b>es</b>.</p>`},
  komp:{t:"Komparativ: billiger, älter, besser", b:`
    <p>Сравнительная степень образуется окончанием <b>-er</b>, а сравнение строится через <b>als</b>: <i>Das Buch ist billiger <b>als</b> die Lampe.</i></p>
    <table><tr><th>обычная</th><th>сравнительная</th></tr>
    <tr><td>billig, klein, schön</td><td>billig<b>er</b>, klein<b>er</b>, schön<b>er</b></td></tr>
    <tr><td>alt, groß, jung, warm</td><td><b>ä</b>lter, gr<b>ö</b>ßer, j<b>ü</b>nger, w<b>ä</b>rmer (умлаут!)</td></tr>
    <tr><td>teuer, dunkel</td><td>teu<b>rer</b>, dunk<b>ler</b> (e выпадает)</td></tr>
    <tr><td>gut, viel, gern</td><td><b>besser, mehr, lieber</b></td></tr></table>
    <p class="warn">Не «mehr billig»: в немецком сравнение образуют окончанием, а не словом «больше».</p>
    <p><b>zu</b> + прилагательное = «слишком»: Das ist mir <b>zu teuer</b>.</p>`},
  uhrzeit:{t:"Время: halb, Viertel", b:`
    <p>Официально говорят по 24 часам: 19:30 = <b>neunzehn Uhr dreißig</b>. В разговоре используют 12 часов и слова <b>halb</b> и <b>Viertel</b>:</p>
    <table><tr><th>время</th><th>в разговоре</th></tr>
    <tr><td>7:30 / 19:30</td><td><b>halb acht</b> (половина пути к восьми!)</td></tr>
    <tr><td>7:15</td><td><b>Viertel nach</b> sieben</td></tr>
    <tr><td>7:45</td><td><b>Viertel vor</b> acht</td></tr>
    <tr><td>7:10 / 7:50</td><td>zehn <b>nach</b> sieben / zehn <b>vor</b> acht</td></tr></table>
    <p class="warn">Главная ловушка: <b>halb acht</b> — это 7:30, а не 8:30. Считается половина <i>до</i> следующего часа, как в русском «половина восьмого».</p>
    <p>Предлоги: <b>um</b> halb acht (в 7:30), <b>am</b> Samstag, <b>am</b> zwölften August, <b>im</b> August.</p>`},
  indirekt:{t:"Косвенный вопрос: Wissen Sie, wo …?", b:`
    <p>Вежливый вопрос часто начинается с <b>Wissen Sie, …? / Können Sie mir sagen, …?</b> После этого W-слово открывает придаточное, и глагол уходит <b>в конец</b>.</p>
    <div class="ex">Wo <b>wohnt</b> Karl? → Wissen Sie, wo Karl <b>wohnt</b>?<br>Wann <b>beginnt</b> der Film? → Können Sie mir sagen, wann der Film <b>beginnt</b>?</div>
    <p>Вопрос «да/нет» становится придаточным с <b>ob</b> («ли»): <i>Wissen Sie, <b>ob</b> Frau Schulz heute <b>arbeitet</b>?</i></p>`},
  trennbar:{t:"Отделяемые приставки: anrufen, mitbringen", b:`
    <p>У многих глаголов есть приставка (an-, ab-, auf-, aus-, ein-, mit-, zurück- …). В обычном предложении она <b>отрывается и уходит в конец</b>.</p>
    <table><tr><th>как</th><th>пример</th></tr>
    <tr><td>Präsens</td><td>Ich <b>rufe</b> Karl <b>an</b>.</td></tr>
    <tr><td>с модальным</td><td>Ich möchte Karl <b>anrufen</b>. (вместе, в конце)</td></tr>
    <tr><td>Perfekt</td><td>Ich habe Karl <b>angerufen</b>. (ge — внутри)</td></tr>
    <tr><td>с zu</td><td>Ich habe vergessen, Karl <b>anzurufen</b>.</td></tr>
    <tr><td>императив</td><td><b>Ruf</b> Karl <b>an</b>! / <b>Rufen</b> Sie Karl <b>an</b>!</td></tr></table>
    <p>Частые: anrufen, abholen, ausfüllen, einladen, mitbringen, mitkommen, aufstehen, einkaufen, zurückkommen.</p>`},
  telefon:{t:"Телефонные фразы", b:`
    <table><tr><th>ситуация</th><th>фраза</th></tr>
    <tr><td>представиться</td><td><b>Hier spricht …</b> / Hier ist …</td></tr>
    <tr><td>вежливо начать</td><td><b>Entschuldigen Sie die Störung.</b></td></tr>
    <tr><td>причина звонка</td><td><b>Ich rufe wegen … an.</b> / Ich rufe an, weil …</td></tr>
    <tr><td>попросить человека</td><td><b>Kann ich bitte mit … sprechen?</b></td></tr>
    <tr><td>не расслышала</td><td><b>Können Sie das bitte wiederholen?</b> / Etwas langsamer, bitte.</td></tr>
    <tr><td>попрощаться</td><td><b>Auf Wiederhören!</b> (не Wiedersehen — вы же не видитесь)</td></tr></table>
    <p>Немцы часто отвечают на звонок просто фамилией: «<b>Lindner.</b>»</p>`},
  imperativ:{t:"Императив: просьбы и советы", b:`
    <table><tr><th>кому</th><th>как</th><th>пример</th></tr>
    <tr><td>Sie</td><td>инфинитив + Sie</td><td><b>Kommen Sie</b> herein! <b>Genießen Sie</b> den Abend!</td></tr>
    <tr><td>du</td><td>основа (без -st и du)</td><td><b>Komm</b> herein! <b>Genieß</b> den Abend!</td></tr>
    <tr><td>ihr</td><td>форма ihr без ihr</td><td><b>Kommt</b> herein!</td></tr></table>
    <p>Глагол стоит <b>первым</b>. Вежливость добавляют словами <b>bitte, doch, mal</b>: <i>Setzen Sie sich doch!</i></p>
    <p>Особые случаи: sein → <b>Seien Sie</b> / <b>Sei</b>; nehmen → <b>Nimm</b>; geben → <b>Gib</b>.</p>`},
  dativ:{t:"Dativ: кому? где?", b:`
    <table><tr><th></th><th><span class="art der">m</span></th><th><span class="art die">f</span></th><th><span class="art das">n</span></th><th><span class="art pl">Pl</span></th></tr>
    <tr><td>Dativ</td><td>dem / einem</td><td><b>der</b> / einer</td><td>dem / einem</td><td>den …<b>n</b></td></tr></table>
    <table><tr><th>ich</th><th>du</th><th>er</th><th>sie</th><th>wir</th><th>ihr</th><th>sie/Sie</th></tr>
    <tr><td>mir</td><td>dir</td><td>ihm</td><td>ihr</td><td>uns</td><td>euch</td><td>ihnen/Ihnen</td></tr></table>
    <p>Глаголы, которые хотят Dativ: <b>gefallen, schmecken, helfen, danken, gehören</b>. Как в русском «мне нравится»:</p>
    <div class="ex">Neukölln gefällt <b>mir</b>. · Die Suppe hat <b>mir</b> geschmeckt.</div>
    <p>Глаголы «дать/посоветовать/показать» используют оба падежа: <b>кому</b> (Dativ) + <b>что</b> (Akk): <i>Kannst du <b>mir</b> <b>das Rezept</b> geben?</i></p>
    <p>Ощущения: <b>Mir ist kalt</b> (мне холодно). <span class="warn">«Ich bin kalt» значит «я холодный человек»!</span></p>`},
  wfrage:{t:"Вопросы с W-словом", b:`
    <p>W-слово на 1-м месте, глагол на 2-м, дальше подлежащее.</p>
    <table><tr><td>wer? кто</td><td>was? что</td><td>wo? где</td></tr>
    <tr><td>woher? откуда</td><td>wohin? куда</td><td>wann? когда</td></tr>
    <tr><td>wie? как</td><td>warum? почему</td><td>um wie viel Uhr? во сколько</td></tr></table>
    <div class="ex"><b>Wo arbeitet</b> Mila? · <b>Woher kommen</b> Sie? · <b>Was hast</b> du heute gemacht?</div>
    <p>Вопрос «да/нет»: глагол на 1-м месте: <b>Arbeitet</b> Mila hier?</p>
    <p class="warn">«Wo Mila arbeitet» с глаголом в конце возможно только в придаточном: <i>Weißt du, wo Mila arbeitet?</i></p>`},
  perfekt:{t:"Perfekt: прошедшее в разговоре", b:`
    <p><b>haben / sein</b> (на 2-м месте) + <b>Partizip II</b> (в конце).</p>
    <div class="ex">Ich <b>habe</b> Brot <b>gekauft</b>. · Ich <b>bin</b> zur Post <b>gegangen</b>.</div>
    <p><b>sein</b> берут глаголы <b>движения и смены состояния</b>: gehen, fahren, kommen, ziehen, umziehen, aufstehen, bleiben, sein. Почти все остальные берут <b>haben</b>.</p>
    <table><tr><th>тип</th><th>пример</th></tr>
    <tr><td>ge-…-t (правильные)</td><td>machen → gemacht, kaufen → gekauft, arbeiten → gearbeitet</td></tr>
    <tr><td>ge-…-en (неправильные)</td><td>gehen → gegangen, sprechen → gesprochen, ziehen → gezogen, finden → gefunden</td></tr>
    <tr><td>отделяемые</td><td>abholen → ab<b>ge</b>holt, umziehen → um<b>ge</b>zogen</td></tr>
    <tr><td>без ge-</td><td>-ieren: telefonieren → telefoniert; be-/ver-/er-: besuchen → besucht</td></tr></table>`},
  weil:{t:"weil / dass: глагол уходит в конец", b:`
    <p>После <b>weil</b> (потому что) и <b>dass</b> (что) спрягаемый глагол уходит <b>в самый конец</b>. Перед ними ставится запятая.</p>
    <div class="ex">Ich lerne Deutsch, <b>weil</b> ich in Berlin bleiben <b>möchte</b>.<br>Mir gefällt, <b>dass</b> hier alle so nett <b>sind</b>.</div>
    <p>Сравни с <b>denn</b> (тоже «потому что»): после него обычный порядок слов, глагол на 2-м месте:</p>
    <div class="ex">…, <b>denn</b> ich <b>möchte</b> in Berlin bleiben.</div>
    <p class="warn">«weil ich habe …» — самая частая ошибка (носители в разговоре тоже так говорят, но в учебной речи это неверно).</p>`},
  k2:{t:"Вежливость: Konjunktiv II", b:`
    <table><tr><th>фраза</th><th>смысл</th></tr>
    <tr><td>Ich <b>hätte</b> gern …</td><td>мне бы … (заказ)</td></tr>
    <tr><td><b>Könnten</b> Sie …? / <b>Könnte</b> ich …?</td><td>не могли бы вы…? / можно мне…?</td></tr>
    <tr><td>Ich <b>würde</b> gern + Infinitiv</td><td>я бы хотел(а) … (zahlen, reservieren)</td></tr>
    <tr><td>Das <b>wäre</b> nett.</td><td>было бы мило</td></tr></table>
    <div class="ex">Könnte ich kurz mit der Köchin sprechen? · Ich würde gern zahlen.</div>
    <p class="warn">Не путай: <b>werde</b> — будущее время («буду»); <b>habe gern</b> — «люблю что-то». Для вежливой просьбы нужны <b>würde</b> и <b>hätte</b>.</p>`},
  zu:{t:"Infinitiv mit zu", b:`
    <p>После многих выражений второй глагол стоит с <b>zu</b> в конце:</p>
    <p><i>Lust haben, Zeit haben, versuchen, vergessen, anfangen, es ist schön/wichtig …</i></p>
    <div class="ex">Ich habe Lust, mit dir <b>zu backen</b>. · Ich habe vergessen, Brot <b>zu kaufen</b>.</div>
    <p>У отделяемых глаголов zu встаёт внутрь слова: ab<b>zu</b>holen, an<b>zu</b>rufen.</p>
    <p class="warn">После модальных глаголов zu не нужен: <i>Ich möchte backen</i> (без zu).</p>`}
};

export const REVIEW = {
  verb:{b:`Спрягаемый глагол в предложении всегда стоит <b>на 2-м месте</b>. Если на 1-м месте стоит не подлежащее (например, «heute» или «dann»), подлежащее переходит за глагол.<br>С <b>ich</b> у глагола почти всегда окончание <b>-e</b>.`,
    ex:[["Ich arbeite in Mitte.","Я работаю в Митте."],["Heute arbeite ich nicht.","Сегодня я не работаю."]]},
  sie:{b:`<b>Sie</b> (с большой буквы) говорят незнакомым взрослым, продавцам, соседям. <b>du</b> — друзьям и ровесникам; в берлинских кафе тоже часто на «du».`,
    ex:[["Wie heißen Sie?","Как вас зовут?"],["Wie heißt du?","Как тебя зовут?"]]},
  seit:{b:`<b>seit</b> + Dativ: действие началось в прошлом и <b>продолжается сейчас</b>, поэтому глагол стоит в <b>Präsens</b>.<br><b>erst seit</b> = «всего лишь» (недолго), <b>schon seit</b> = «уже» (долго).`,
    ex:[["Ich lerne erst seit einem Monat Deutsch.","Я учу немецкий всего месяц."],["Er arbeitet schon seit zehn Jahren hier.","Он работает здесь уже десять лет."]]},
  praep:{b:`Некоторые предлоги всегда требуют определённого падежа:<br><b>für</b> + Akkusativ (für ihn, für sie); <b>mit, bei, zu, von</b> + Dativ.<br>Слияния: zu + dem = <b>zum</b>, zu + der = <b>zur</b>.`,
    ex:[["Ich gehe zum Arzt. (der Arzt)","Я иду к врачу."],["Das Geschenk ist für ihn.","Подарок для него."]]},
  datum:{b:`Год до 2000 читается «сотнями»: 1985 = <b>neunzehnhundertfünfundachtzig</b>. Говорят «1985» или «im Jahr 1985», без «in».<br>Дата — порядковое число: <b>am</b> + …<b>ten</b> (am zweiten Juni), с 20 — …<b>sten</b>.`,
    ex:[["Mein Opa ist 1948 geboren.","Мой дедушка родился в 1948 году."],["Das Konzert ist am zweiten Juni.","Концерт второго июня."]]},
  praet:{b:`В рассказах о прошлом часто звучит <b>Präteritum</b>: <b>war</b> (был), <b>hatte</b> (имел), <b>kam</b> (пришёл), <b>ging</b> (пошёл), <b>wollte</b> (хотел).<br>Сам говори в Perfekt, но эти формы надо узнавать на слух.`,
    ex:[["Er war müde und ging nach Hause.","Он устал и пошёл домой."],["Sie wollte kommen, aber sie konnte nicht.","Она хотела прийти, но не смогла."]]},
  meinung:{b:`<b>gefallen</b> = нравиться: кому — Dativ. Der Film hat <b>mir</b> gefallen.<br><b>finden</b> = считать: Ich fand <b>ihn</b> (den Film) spannend / langweilig.`,
    ex:[["Das Konzert hat mir sehr gefallen.","Концерт мне очень понравился."],["Wie fandest du das Buch? – Ich fand es lustig.","Как тебе книга? — По-моему, смешная."]]},
  komp:{b:`Сравнительная степень образуется окончанием <b>-er</b>: billig → billig<b>er</b>, klein → klein<b>er</b>. У коротких слов часто появляется умлаут: alt → <b>ä</b>lter, groß → gr<b>ö</b>ßer.<br>Исключения: gut → <b>besser</b>, viel → <b>mehr</b>, gern → <b>lieber</b>. Сравнение — через <b>als</b>.`,
    ex:[["Der Koffer ist älter als die Lampe.","Чемодан старше лампы."],["Tee trinke ich lieber als Kaffee.","Чай я пью охотнее, чем кофе."]]},
  uhrzeit:{b:`<b>halb</b> + следующий час: halb acht = <b>7:30</b> (как «половина восьмого»).<br><b>Viertel nach</b> sieben = 7:15, <b>Viertel vor</b> acht = 7:45. Перед временем — <b>um</b>.`,
    ex:[["Der Film beginnt um halb neun.","Фильм начинается в 8:30."],["Wir treffen uns um Viertel nach sieben.","Встречаемся в 7:15."]]},
  indirekt:{b:`После <b>Wissen Sie, … / Können Sie mir sagen, …</b> идёт придаточное, и глагол уходит <b>в конец</b>.<br>Wo ist der Bahnhof? → Wissen Sie, wo der Bahnhof <b>ist</b>?`,
    ex:[["Wissen Sie, wann der Bus kommt?","Вы не знаете, когда придёт автобус?"],["Können Sie mir sagen, wo die Toilette ist?","Не подскажете, где туалет?"]]},
  trennbar:{b:`Приставка (an-, mit-, ab-, ein- …) отрывается и уходит <b>в конец</b>: Ich <b>rufe</b> Karl <b>an</b>.<br>С модальным глаголом — вместе в конце: Ich möchte Karl <b>anrufen</b>. Perfekt: <b>angerufen</b>.`,
    ex:[["Ich lade dich zum Kaffee ein.","Я приглашаю тебя на кофе."],["Kommst du mit? – Ja, ich komme gern mit.","Пойдёшь с нами? — Да, с удовольствием."]]},
  telefon:{b:`По телефону: <b>Hier spricht …</b> (говорит …), <b>Entschuldigen Sie die Störung</b> (извините за беспокойство), <b>Ich rufe wegen … an</b> (звоню по поводу …).<br>Прощаются <b>Auf Wiederhören!</b>`,
    ex:[["Hier spricht Anna. Ich rufe wegen der Wohnung an.","Говорит Анна. Я звоню по поводу квартиры."],["Können Sie das bitte wiederholen?","Не могли бы вы повторить?"]]},
  imperativ:{b:`Просьба с <b>Sie</b>: глагол первым + Sie: <b>Kommen Sie</b> herein!<br>С <b>du</b>: только основа глагола: <b>Komm</b> herein! (без du и без -st)`,
    ex:[["Nehmen Sie doch Platz!","Присаживайтесь!"],["Hab keine Angst!","Не бойся!"]]},
  akk:{b:`<b>Akkusativ</b> отвечает на вопрос «кого? что?». Он нужен после <i>haben, nehmen, brauchen, möchten, hätte gern</i>.<br>Меняется <b>только мужской род</b>: der → den, ein → einen. Женский и средний остаются как есть.`,
    ex:[["Ich habe einen Hund. (der Hund)","У меня есть собака."],["Ich nehme eine Cola und ein Wasser.","Я возьму колу и воду."]]},
  modal:{b:`Модальные глаголы (<b>können</b> — мочь, <b>müssen</b> — быть должным, <b>dürfen</b> — иметь право) стоят на 2-м месте, а основной глагол уходит <b>в конец в инфинитиве</b>.<br>В вопросе модальный глагол идёт первым.`,
    ex:[["Ich kann gut kochen.","Я хорошо умею готовить."],["Kannst du mir helfen?","Можешь мне помочь?"]]},
  moechte:{b:`<b>Ich möchte …</b> = «я хотел(а) бы». Вежливо и подходит везде. Если есть второй глагол, он уходит <b>в конец</b>.`,
    ex:[["Ich möchte einen Tee.","Я бы хотела чай."],["Ich möchte heute Abend kochen.","Я хочу сегодня вечером готовить."]]},
  dativ:{b:`<b>Dativ</b> отвечает на вопросы «кому?» и «где?». Артикли: der/das → <b>dem</b>, die → <b>der</b>. Местоимения: ich → <b>mir</b>, du → <b>dir</b>.<br>Глаголы <i>gefallen, schmecken, helfen</i> работают как русское «мне нравится».`,
    ex:[["Ich sitze in der Küche.","Я сижу на кухне."],["Das Buch gefällt mir.","Мне нравится эта книга."]]},
  wfrage:{b:`В вопросе с W-словом (wo, was, wann, wie …) глагол стоит <b>сразу после него</b>. В вопросе «да/нет» глагол идёт <b>первым</b>.`,
    ex:[["Wo wohnst du?","Где ты живёшь?"],["Hast du heute Zeit?","У тебя сегодня есть время?"]]},
  perfekt:{b:`Perfekt — разговорное прошедшее время: <b>haben</b> или <b>sein</b> на 2-м месте + <b>Partizip II</b> в конце.<br><b>sein</b> берут глаголы движения (gehen, fahren, kommen, ziehen), остальные — <b>haben</b>.`,
    ex:[["Ich habe Pizza gegessen.","Я съела пиццу."],["Wir sind nach Hamburg gefahren.","Мы поехали в Гамбург."]]},
  weil:{b:`После <b>weil</b> (потому что) и <b>dass</b> (что) глагол уходит <b>в самый конец</b>. Перед ними ставится запятая.`,
    ex:[["Ich bleibe zu Hause, weil ich krank bin.","Я останусь дома, потому что болею."],["Ich glaube, dass er Recht hat.","Я думаю, что он прав."]]},
  k2:{b:`Вежливые формы для кафе и ресторана:<br><b>Ich hätte gern …</b> (мне бы …), <b>Könnten Sie …?</b> (не могли бы вы…?), <b>Ich würde gern …</b> + глагол в конце (я бы хотела…).`,
    ex:[["Könnten Sie das Fenster öffnen?","Не могли бы вы открыть окно?"],["Ich würde gern bestellen.","Я бы хотела сделать заказ."]]},
  zu:{b:`После <i>Lust haben, Zeit haben, vergessen</i> второй глагол стоит в конце с <b>zu</b>: zu + инфинитив. Перед этой частью ставится запятая.`,
    ex:[["Ich habe keine Zeit, Sport zu machen.","У меня нет времени заниматься спортом."],["Ich habe vergessen, Milch zu kaufen.","Я забыла купить молоко."]]}
};
