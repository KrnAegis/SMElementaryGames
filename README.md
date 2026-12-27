# 📖 Sunday School Games 🎉

A cheerful classroom game hub for mixed ages K–6. Choose **Birth of Jesus Trivia**, **Bible Emoji Challenge**, or **Bible Trivia** on the festive Christmas front page. No accounts, API keys, build tools, internet connection, or backend are needed to play.

## 🌟 Birth of Jesus Trivia — Christmas special

A separate 40-question game about the birth and early infancy of Jesus, including the angel’s message, Bethlehem, shepherds, wise men, and the temple visit. Questions reference Luke 1–2, Matthew 1–2, and Micah 5:2, with short explanations and acceptable alternatives. The library distinguishes biblical details from traditions: Matthew does not give the number of wise men and describes their visit to a house.

- **15 Easy (K–2), 15 Medium (grades 3–4), 10 Hard (grades 5–6).**
- Same teacher controls as regular Trivia: 1–4 teams, editable names, and 100 / 200 / 300 point awards. Choose 10, 15, 20, 30, or all 40 questions.
- After judging or skipping, the question clears and the three difficulty options appear. Scores stay visible. Undo restores a question for correction; deliberate review remains available.
- No repeats within a game. An exhausted difficulty is disabled, so the teacher can choose another level.
- Christmas progress uses **`bibleNativity.game.v1`**. Regular Trivia still uses `bibleTrivia.game.v1`, and Emoji Challenge keeps `bibleEmoji.*`. Continue each game from its own card. Starting a new Christmas game replaces only the Christmas save.
- The Christmas theme applies across the site: evergreen and cranberry panels, gold accents, decorative string lights, and seasonal details. Existing reduced-motion settings suppress the animated decoration.

## Bible Trivia

- **1–4 teams**, editable names, and 10, 15, 20, 30, 60, or all 120 questions.
- **120 questions:** 40 Easy (K–2), 40 Medium (grades 3–4), 40 Hard (grades 5–6), from both Testaments. Each includes an answer, acceptable alternatives where useful, a Bible reference, and a short explanation.
- Choose the **first question’s difficulty**, then choose **Easy, Medium, or Hard after every question**. Difficulties are never chosen automatically.
- Scores: **Easy 100**, **Medium 200**, **Hard 300**. Incorrect or Skip earns 0. Teams take turns; the teacher may award the question to any team.
- Answers stay hidden until **Reveal Answer**. Select the winning team, then **Correct · Award Points**. A question can be scored once. After judging or skipping, the question and answer disappear and the three difficulty buttons take their place. Scores remain visible. Undo restores an unanswered question; Review Last Question lets you deliberately view a finished one.
- **Undo Score** reverses the latest award, incorrect result, skip, or manual adjustment. If an earlier question becomes unjudged, review it before adding another question. It does not delete newer questions.
- **± Score** adds or subtracts whole points. Previous / Return to Latest lets the teacher review played questions.
- No question repeats. When a difficulty is exhausted, its button is disabled; choose another difficulty. End Game can finish early after confirmation. The results screen celebrates all tied winners.
- Trivia saves automatically in `bibleTrivia.game.v1`; Emoji Challenge retains its existing `bibleEmoji.*` keys. Switching games never resets the other game. Refresh opens the hub; choose **Continue Trivia** or **Continue Emoji Game** to resume.
- Keyboard shortcuts: **R** reveal, **U** undo, **1 / 2 / 3** choose Easy / Medium / Hard when difficulty choices are available. These are disabled while typing or in dialogs. The shared **F** shortcut toggles fullscreen.
- Trivia runs without a countdown so the teacher can allow discussion. The Emoji timer and sound settings remain available in Emoji Challenge.

The root `index.html` now opens the game-selection hub. Existing Emoji Challenge saved games, question edits, and settings remain compatible. The old `Bible-Emoji-Challenge.zip` in the repository is an archive of the original single-game release; use GitHub **Code → Download ZIP** for the latest three-game site.

## Play immediately

Open **index.html** in Chrome, Edge, Safari, or a mobile browser. Start a new game, name your teams, and choose your settings. The teacher controls the game; children give answers verbally. For a tablet or phone, hosting on GitHub Pages or Netlify is usually easier than opening a downloaded HTML attachment.

The root `index.html` is self-contained: all styles, JavaScript, and all three game libraries are embedded. You can upload **just that one file** to a website, or copy it to a laptop and play offline. Keep the file in the same location and browser to retain its local saved data. Emoji appearance varies by operating system.

## Upload manually to GitHub

1. Unzip the download on your computer.
2. Open your repository on GitHub. Choose **Add file → Upload files**.
3. Upload `index.html` at the root of the repository. Optionally upload the other files and folders to retain the editable source and instructions. Upload the extracted files, not the ZIP itself.
4. Commit the upload.
5. To play on GitHub Pages: go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select your branch and **/(root)**, then Save. Open the website link once GitHub finishes deploying.

A GitHub repository page does not run HTML directly; use GitHub Pages or Netlify to play the hosted game.

## Deploy to Netlify

Either drag the extracted folder containing `index.html` onto Netlify's manual deploy area, or import your GitHub repository. No build command is needed. Publish the repository root (`.`). The included `netlify.toml` sets this automatically. The game uses only static files and relative paths, so it also works under a GitHub Pages repository path.

For reliable offline play, download and open the single HTML file locally. A hosted page needs a connection for its initial load; this project does not register a service worker.

## Emoji Challenge teacher guide

- Default: four teams, mixed difficulty, 20 questions, 30 seconds, one double-points question, and a final challenge. Sound and music start muted. Speed rounds are optional.
- Correct: **100 points**, **70 after hint 1**, **40 after hint 2**. Double points: **200 / 140 / 80**. Incorrect: **0**.
- Reveal does not award points. Choose the team, then press **Correct · Award Points**. Another team can earn a question even when it is not their turn.
- A regular question can be scored once. **Undo Score** reverses the latest score action, including adjustments and score resets. It restores question scoring to the state before that action, while keeping hints, reveals, and countdown progress. Up to 100 actions are retained.
- **± Score** adds or subtracts a whole number. Scores may go below zero when manually adjusted.
- **Reset Scores** resets totals but keeps already judged questions locked. Undo can reverse the reset.
- Timer expiry never judges the answer. Pause, reveal, or skip as you see fit. Opening a dialog suspends countdown; hiding the tab or returning Home pauses it. After refresh, Continue opens with the timer paused.
- Previous questions retain hints, reveal status, timer time, and scoring. Skipped puzzles can be revisited. No question appears twice in the question order.
- The selected count includes special rounds. If fewer enabled puzzles match your difficulty, all matching puzzles are used.
- Mixed games start with easy puzzles, gradually add medium and hard puzzles, and reserve easy puzzles for later turns where available. Shuffle randomizes within difficulty groups.
- Speed round: five consecutive puzzles before the final challenge, using at most 15 seconds per puzzle (15 seconds even if the regular timer is off). At least 6 available puzzles are needed. Without a final challenge, the speed round occupies the last five puzzles.
- Double points: one randomly selected **regular** question. If every question belongs to a speed/final round, there is no eligible double-points question.
- Final challenge: everyone discusses and shares a guess **before the reveal**. After revealing, choose each correct team and press Correct once for each. Hints affect all teams equally. Finish Judging locks the question; Next finishes the game. All teams tied for first are celebrated.
- Play Again keeps teams and game settings and draws a fresh game from the current library. New Game opens setup. Ending or replacing an active game asks for confirmation.
- Sound effects, background music, and ticking are generated locally using Web Audio. Enable them in Settings. The top Sound button mutes/unmutes everything. Background music plays only during gameplay while the tab is visible.

### Keyboard shortcuts

| Key | Action |
| --- | --- |
| R | Reveal answer |
| H | Next hint |
| Space | Pause / resume countdown |
| Right arrow | Next question after reveal |
| Left arrow | Previous question |
| S | Skip question |
| U | Undo latest score action |
| F | Toggle fullscreen |

Shortcuts are disabled in dialogs and when a form field or button has focus. All actions have touch controls. Native fullscreen availability varies by device; Safari on some mobile devices may require its own toolbar controls.

## Question library

Includes **15 Easy**, **15 Medium**, and **10 Hard** puzzles from both Testaments. Each has a unique ID, emojis, answer, acceptable alternatives, difficulty, two hints, Bible reference, explanation, and enabled flag. References identify passages rather than quoting a particular Bible translation. Teachers can adapt accepted answers and phrasing for their church.

Open Question Library to search, filter, preview, edit, enable/disable, or add puzzles. Only custom puzzles have a Delete button; built-in puzzles can be disabled. Reset to Defaults restores the original 40 and removes customizations after confirmation.

Export JSON regularly to back up changes. Import accepts an array of 1–500 complete puzzles, validates fields and unique IDs, and asks before replacing the library. Invalid imports leave the library unchanged. Library changes affect new games; active games keep snapshots of their questions.

## Saved data and privacy

Settings, library edits, game questions, team scores, countdown, and undo history use browser `localStorage`. Important actions save immediately; active countdown saves each second. Nothing is transmitted anywhere. Browser clearing, private browsing restrictions, moving the file, or changing the website origin can remove or separate saved data. A visible notice appears if saving is unavailable. If so, keep the tab open and export your library before closing it.

## Source and maintenance

- `index.html`: ready-to-play, self-contained distribution.
- `src/index.template.html`: editable page structure.
- `src/styles.css`: responsive theme, animation, reduced-motion support.
- `src/questions.js`: the organized default question library.
- `src/engine.js`: pure question selection, scoring, undo, ranking, and JSON validation rules.
- `src/app.js`: game-selection hub plus Emoji teacher interface, editor, storage, keyboard, timer, and local sound.
- `src/trivia-questions.js`: 120 editable regular trivia questions.
- `src/nativity-questions.js`: 40 Christmas questions (15 Easy / 15 Medium / 10 Hard).
- `src/trivia-engine.js`: trivia selection, scoring, undo, rankings, and save validation.
- `src/trivia.js`: shared regular/Christmas trivia setup, teacher controls, difficulty choices, and independent saved progress.
- `tests/trivia.test.cjs`: trivia rules checks.
- `tests/trivia.browser.test.cjs`: hub, trivia workflow, and cross-game persistence checks.
- `tests/nativity.test.cjs` and `tests/nativity.browser.test.cjs`: Christmas content, rules, workflow, and independent-save checks.
- `build.py`: embeds the source into `index.html`, using only Python's standard library.
- `tests/engine.test.cjs`: rules tests using Node's built-in test/assert modules.
- `tests/browser.test.cjs`: optional Playwright workflow test.
- `TESTING.md`: verification details.

After editing source, run `python3 build.py`. No build is needed for the provided HTML. You can preview the modular source by running `python3 -m http.server 8000` and visiting `/src/index.template.html`.

Run rules tests: `node tests/engine.test.cjs`, `node tests/trivia.test.cjs`, and `node tests/nativity.test.cjs`. For browser checks, install Playwright in your development environment and provide Chromium using `CHROMIUM_PATH=/path/to/chromium node tests/browser.test.cjs`. Run the Trivia workflow with `CHROMIUM_PATH=/path/to/chromium node tests/trivia.browser.test.cjs`. Run the Christmas workflow with `CHROMIUM_PATH=/path/to/chromium node tests/nativity.browser.test.cjs`. These are development-only tools; game players need none of them.

## Accessibility and classroom layout

Responsive laptop/projector/tablet layouts, large emoji puzzles, labeled form controls, visible keyboard focus, semantic buttons, native modal dialogs, and reduced-motion support are included. Large score panels stay visible throughout gameplay. Answer content is not inserted into the game screen until the teacher reveals it. The teacher may scroll vertically on small displays, especially after revealing an explanation. Use fullscreen and browser zoom to fit your classroom.
