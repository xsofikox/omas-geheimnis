# Omas Geheimnis

Игра для тренировки немецкого (A1–A2): вторая часть «Das Paket für Frau Weber».
Мила, бабушкина книга рецептов, театральные билеты 1961 года и записка «Ich warte auf dich. – K.»

## Как играть
**Онлайн:** https://xsofikox.github.io/omas-geheimnis/ (Chrome).

**Локально:** дважды кликни **`Spielen.command`**: запустится локальный сервер и откроется Chrome.
Модули и микрофон работают только через `http://localhost`, через `file://` они не работают.

- Всё в игре на немецком, иконка **i** показывает перевод.
- 🎙 Ответы голосом через встроенное распознавание Chrome (запись уходит на серверы Google). Можно отвечать и текстом: «Lieber tippen».
- Объяснения грамматики на русском («Kurz wiederholen», «Regel»).

## Структура
```
index.html, css/style.css
js/game.js        движок: сцены, шаги, блокнот
js/speech.js      распознавание речи и проверка ответа
js/util.js        нормализация, ключ аудио, сравнение
js/grammar.js     карточки правил (G) и короткие повторения (REVIEW)
js/world.js       персонажи и сцены (кликабельные точки)
js/story/chN.js   главы
audio/            озвучка (Piper), имя = хэш(кто|текст)
img/bg, img/char  картинки .webp (см. ART-PROMPTS.md)
tools/            генерация озвучки
```

## Озвучка
Если меняешь или добавляешь текст:
```bash
node tools/extract_lines.mjs          # собрать все фразы → tools/lines.json
.venv/bin/python tools/build_audio.py # озвучить новые
```
Голоса Piper (de_DE: thorsten, kerstin, ramona, eva_k, karlsson, pavoque) лежат в `tools/voices/`, в git они не попадают.
Кто каким голосом говорит, задано в `CAST` в `tools/build_audio.py`.

## Картинки
PNG-файлы из нейросети кладутся в `img/bg/` и `img/char/`, затем `bash tools/convert_images.sh` делает из них `.webp`.
В git попадают только `.webp`, а PNG остаются локально как оригиналы.

## Первая часть
«Das Paket für Frau Weber»: https://github.com/xsofikox/das-paket

## Авторы голосов
Озвучка сгенерирована с помощью [Piper](https://github.com/OHF-Voice/piper1-gpl) и голосов из [rhasspy/piper-voices](https://huggingface.co/rhasspy/piper-voices):
- **Thorsten**, **Thorsten emotional** — [Thorsten-Voice](https://github.com/thorstenMueller/Thorsten-Voice), CC0
- **Kerstin** — [OHF-Voice/voice-datasets](https://github.com/OHF-Voice/voice-datasets), CC0
- **Ramona**, **Eva K**, **Karlsson** — [M-AILABS Speech Dataset](https://www.caito.de/2019/01/03/the-m-ailabs-speech-dataset/)
- **Pavoque** — [MaryTTS pavoque-data](https://github.com/marytts/pavoque-data), CC BY-NC-SA 4.0

Проект некоммерческий, сделан для изучения языка.
