# Rare Air

Rare Air is a browser trivia game about Civil Air Patrol. Type one correct answer per round and look for a less obvious pick to earn more points. Each flight has five rounds with 30 seconds per round and an optional untimed mode.

## Play locally

Open `index.html` in a modern browser. No build step or dependencies are required. To serve it locally, run the following command from the repository root, then open [localhost:8000](http://localhost:8000).

```sh
python3 -m http.server 8000
```

Daily flight changes with the calendar date. The browser saves your completed daily score when local storage is available. Practice flight shuffles a separate set of questions and can be replayed anytime.

## Question bank

`questions.js` contains 23 prompts. Each entry has a unique `id`, a `category`, a `prompt`, a `scope`, a `source` with `label` and `url`, and an `answers` array. Each answer is an array of the form `[displayName, points, aliases]`, where `aliases` is an array of accepted alternate spellings or abbreviations. Use an empty array when an answer has no aliases.

The game uses six AI-estimated rarity levels. Each prompt links to its reference source in the debrief.

| Rarity | Points |
| --- | ---: |
| Curry | 10 |
| Lindbergh | 15 |
| Mitchell | 30 |
| Earhart | 60 |
| Eaker | 85 |
| Spaatz | 100 |

The [2021 Wikipedia NCSA list](https://en.wikipedia.org/wiki/National_Cadet_Special_Activities#List_of_NCSAs_for_2021) defines the scope of the historical NCSA prompt. The publications prompts use a curated selection from CAP's national indexes.

## Branding

Rare Air is an unofficial game. The web palette follows the colors named in the publicly available [CAP heraldry guidance](https://incountry.us/cappatches/library/regs/210125-CAPR1103.pdf#page=5). The full [CAP Brand Portal](https://brand.gocivilairpatrol.com) requires sign-in.

The airplane image in `hero.jpg` was generated with AI.
