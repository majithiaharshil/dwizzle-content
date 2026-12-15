# Dwizzle web app and content

This repository is the website at `https://dwizzle.hamsway.com`. It holds two things:

- **The web app** (`index.html` and the `fonts` folder): Dwizzle playable in any browser at `https://dwizzle.hamsway.com`.
- **The privacy policy** (`privacy.html`): shown at `https://dwizzle.hamsway.com/privacy.html`. Google Play and the App Store both ask for this link.
- **The DwizSheets** (`dwizsheets.json`): the list of lands, stickers and DwizSheets that the web app and every installed
  Android app download from `https://dwizzle.hamsway.com/dwizsheets.json`.

Change a file, push, and the website updates within a minute or two. New DwizSheets reach children the next time they
open Dwizzle with an internet connection. No app-store update is needed for DwizSheets.

## One-time setup

1. Create a **public** GitHub repository named `dwizzle-content` and push this folder to it.
2. In the repository, open Settings → Pages. Under "Build and deployment", choose "Deploy from a branch", branch `main`, folder `/ (root)`.
3. On the same page, enter `dwizzle.hamsway.com` as the custom domain.
4. At your domain provider, add a DNS record: type `CNAME`, name `dwizzle`, value `YOUR-USERNAME.github.io`.
5. When DNS has updated, tick "Enforce HTTPS" on the Pages settings page.
6. Open `https://dwizzle.hamsway.com/dwizsheets.json` in a browser. If you see the file, the apps can too.
7. Open `https://dwizzle.hamsway.com` in a browser. Dwizzle should start.

Adding the `dwizzle` DNS record does not affect `hamsway.com` itself or any other subdomain.

## Updating the web app

`index.html` here is a copy of `www/index.html` from the Android project. Whenever the app changes, copy the new
`index.html` into this folder and push. The Android app and the web app are then on the same version.

## How the file works

Each land has a `name` and a list of `stickers`. **One sticker = one DwizSheet.** A land with six stickers has six DwizSheets.

By default a DwizSheet is six questions chosen automatically from the built-in puzzles at the child's own level.
To add a land of automatic DwizSheets, add one line:

```json
{ "name": "Beach", "stickers": ["🏖️", "🐚", "🦀", "⛵", "🌴", "🐬"] }
```

To write a DwizSheet yourself, add a `sheets` list to the land. The first entry is for the first sticker, the second
for the second, and so on. Leave an entry out (or write `null`) to keep that DwizSheet automatic.

A question is one of two kinds:

**A built-in puzzle.** `level` is optional (1 easy, 2 medium, 3 hard). Without it the child's own level is used.

```json
{ "puzzle": "count", "level": 1 }
```

Puzzle names: `pattern`, `odd`, `compare`, `shadow`, `count`, `size`, `memory`.

**Your own question.** The app speaks `ask` aloud and shows the `options` as buttons.

```json
{ "puzzle": "pick", "ask": "Which one can fly?", "options": ["🐦", "🐟", "🐢"], "answer": "🐦" }
```

- `ask`: up to 70 characters.
- `options`: 2 to 4, all different, each an emoji, a number, or a short word (up to 12 characters).
- `answer`: must be exactly one of the options.
- `show` (optional): up to 10 pictures or numbers displayed above the options, for example `["🍎", "🍎", "🍎"]`.
- `skill` (optional): a built-in puzzle name, so the result counts towards that puzzle in the parent report.

A DwizSheet can have 1 to 10 questions. A land can have 1 to 12 stickers.

## Rules that protect children's progress

- **Only add new lands at the end.** A child's progress is their position in this list.
- **Never reorder or delete lands or stickers** that are already live. Earned stickers would change or vanish.
- Changing the questions inside a DwizSheet is always safe.
- Update `version` and `updated` when you change the file. Parents see the `updated` text in the app.
- Use emoji from before 2018. Newer ones show as empty boxes on older phones.

## If you make a mistake

The app checks the file before using it. If the file is broken (a missing comma, an answer that is not in the
options), the app ignores it and keeps the last good copy, so children are never affected. Fix the file and push again.

Before pushing, you can check the file at https://jsonlint.com or by running `node check.js` in this folder.
