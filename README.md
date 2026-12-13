# CAPillion

CAPillion is a browser trivia game about Civil Air Patrol. Type one correct answer per round and look for a less obvious pick to earn more points. Each flight has seven rounds with 30 seconds per round and an optional untimed mode.

## Play locally

Open `index.html` in a modern browser. No build step or dependencies are required. To serve it locally, run the following command from the repository root, then open [localhost:8000](http://localhost:8000).

```sh
python3 -m http.server 8000
```

Daily flight uses a date-seeded question order. The browser saves your completed daily score when local storage is available. Practice flight reshuffles the same seven questions and can be replayed anytime.

## Question bank

Only the repository owner maintains the question bank. Players have no question submission or upload control.

`questions.js` contains the seven owner-approved prompts. Each entry has a unique `id`, a `prompt`, a `scope`, a `source` with `label` and `url`, and an `answers` array. Each answer is an array of the form `[displayName, points, aliases]`, where `aliases` is an array of accepted alternate spellings or abbreviations. Use an empty array when an answer has no aliases.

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

CAPillion is an unofficial game. The web palette follows the colors named in the publicly available [CAP heraldry guidance](https://incountry.us/cappatches/library/regs/210125-CAPR1103.pdf#page=5). The full [CAP Brand Portal](https://brand.gocivilairpatrol.com) requires sign-in.

The airplane image in `hero.jpg` was generated with AI.

During a round, a rejected guess displays a flag and leaves the answer field open while the timer continues. Slight misspellings and swapped letters are corrected when there is a single clear match. Publication numbers and short abbreviations use exact matching.

The plane climbs in proportion to the round score total. Personal flight history, best score, daily streak and rarity counts are stored in the current browser.

## Shared Daily Flight standings

Daily results are counted once per browser per day. The standings show how many other flights scored lower, the median score, and the number of completed flights. Timed and untimed results are grouped separately. The service stores a day-scoped hash and score, without names or account details.

On Netlify, the build uses `npm run build` and publishes `dist`. The standings function uses Netlify Blobs for persistent storage. To keep the existing GitHub Pages player URL, set the published page’s `capillion-standings` meta content to the deployed Netlify function HTTPS URL. The function accepts requests from the existing GitHub Pages origin and its own site.

## Owner question editor

Open `/admin.html` on the Netlify deployment. Add the question, accepted answers, optional aliases and a rarity tier for each answer. An HTTPS source link is optional. The editor sends your access key to the same Netlify site for each save and does not put it in the browser’s local storage.

Set `CAPILLION_ADMIN_TOKEN` as a Functions environment variable on Netlify, using a private access key of at least 32 characters. Keep the key with the question-bank owner. Saved questions are stored in Netlify Blobs. An already-created Daily Flight set stays fixed, and new questions can appear in subsequently created sets. Each game still has seven rounds.
