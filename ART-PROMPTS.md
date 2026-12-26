# Картинки для «Omas Geheimnis»

## Как генерировать
- Удобнее всего в **ChatGPT** (умеет прозрачный фон) или Midjourney.
- **Фоны:** горизонтальные, **1536×1024**, **без людей**.
- **Персонажи:** вертикальные, **1024×1536**, **по пояс**, **прозрачный фон (PNG)**, взгляд чуть влево (к центру сцены).
- **Чтобы персонаж везде был одинаковым:** сначала сделай нейтральную версию. Потом **в том же чате** проси: «the same character, same outfit, same style — now with a happy expression» и т. д.
- Готовые файлы клади так (имена важны):
  - фоны → `img/bg/<имя>.png`
  - персонажи → `img/char/<кто>_<эмоция>.png`
- Потом `bash tools/convert_images.sh`, чтобы получить сжатые .webp (в git попадают только они).
- Когда положишь фон, скажи мне: я поставлю кликабельные точки точно на предметы.
- **Размер фонов строго 1536×1024 (3:2)**: сцена в игре тоже 3:2.

## Общий стиль (добавляй в начало каждого промпта)
> Cozy casual-game illustration, bright warm colors, soft golden lighting, rounded friendly shapes, clean outlines, slightly painterly 3D look, rich cozy details, cheerful and inviting mood, high detail, no text, no watermark.

---

## Персонажи (сначала только Мила: она нужна для главы 1)

| Файл | Эмоции |
|---|---|
| `mila_neutral.png`, `mila_happy.png`, `mila_surprised.png`, `mila_sad.png`, `mila_thinking.png` | все 5 |

**Mila:**
> [общий стиль] Character portrait, waist-up, transparent background. Mila, a friendly woman in her early 30s from Berlin, honey-blonde hair in a loose messy bun, a few freckles, green eyes, warm smile, rust-orange knit cardigan over a white t-shirt, small silver earrings. Facing slightly to the left. Neutral friendly expression.

Остальные — позже, к своим главам:

| Кто | Файл (эмоции: neutral, happy, sad, surprised, thinking) | Описание для промпта |
|---|---|---|
| Frau Becker (библиотекарь) | `becker_*.png` | woman in her 50s, dark curly hair, reading glasses on a chain, teal blouse, cardigan, kind but precise |
| Herr Brenner (кинотеатр) | `brenner_*.png` | man in his 60s, neat grey mustache, burgundy vest, bow tie, rolled-up sleeves, warm grandfatherly look |
| Dieter (блошиный рынок) | `dieter_*.png` | jolly man in his 50s, short brown beard, knitted beanie, flannel shirt, fingerless gloves |
| Frau Schulz (гардероб театра) | `schulz_*.png` | elegant woman in her 80s, silver bob, purple dress, pearl earrings, sparkling eyes |
| Karl (85) | `karl_*.png` | kind man of 85, white hair, round glasses, beige cardigan, flat cap, gentle melancholic smile |

---

## Фоны

| Глава | Файл | Промпт (после общего стиля) |
|---|---|---|
| 1 | `kitchen.png` | Interior of a cozy old Berlin apartment kitchen (Altbau, high ceiling), warm afternoon sunlight through a big window. On the left a retro cream-colored fridge; an old oven; wooden shelves with old cookbooks and jars; a wooden table with a teapot, a honey jar and a baking tray with star-shaped cinnamon cookies; plants on the windowsill. Keep the right third of the picture calmer (a character will stand there). No people. |
| 2 | `library.png` | Bright public library in Berlin, tall wooden bookshelves, a help desk with a computer, reading lamps, a quiet corner with an old newspaper archive and a microfilm reader. No people. |
| 3 | `kino.png` | Foyer of a charming old neighborhood cinema from the 1950s, red velvet, brass details, a small ticket counter, popcorn machine, vintage film posters (no readable text), warm lights. No people. |
| 4 | `flohmarkt.png` | Sunny Sunday flea market in a Berlin park, wooden stalls with vinyl records, old books, vintage theater programs, lamps, teacups, trees and bunting. No people. |
| 5 | `theater.png` | Foyer of an old elegant theater, chandelier, red carpet, marble columns, a cloakroom counter with coat hooks, a box office window. No people. |
| 6 | `museum.png` | Calm interior of a Berlin Wall history museum, soft light, large black-and-white photos on the walls, a piece of the Wall, display cases with old objects. No people. |
| 7 | `heim.png` | Cozy room in a senior residence, armchair by the window, bookshelf, framed old photographs, a record player, plants, a teapot on a small table, afternoon light. No people. |
| 8 | `saal.png` | Auditorium of an old theater seen from the stalls, red velvet seats in rows, golden balconies, closed red stage curtain, warm lights. No people. |

**Для главы 1 сейчас нужны только `kitchen.png` и пять картинок Милы.**
