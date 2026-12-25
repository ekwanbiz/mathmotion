# Kontrak modul Transformation Realm

Read `src/geo.js` (maths, `TR.txt` wording), `src/stage.js` (SVG stage API), `src/core.js` (`TR.ui`, `play()` = the ctx you receive) and `src/style.css` first. They are shared: DO NOT edit them, nor another module's files. If you need a change there, work around it and report it.

You write only: `src/mod-<id>.js`, optional `src/mod-<id>.css` (every selector starts with `.m-<id>`), and `tests/e2e-<id>.js`.

```js
TR.modules = TR.modules || {};
TR.modules.<id> = {
  name, about,                       // about: one Malay sentence shown on the mission list
  missions: [{ id:'<id>-1', title, brief, hint, par, R, unit?, solution, ...your data }],   // exactly 6, rising difficulty
  sandbox: { R, ...data }, free: 'one Malay sentence',   // Makmal bebas: everything adjustable, no win
  simulate(mission, solution) -> { ok, used, why? },     // PURE, no DOM. Replays a list of actions with the same rule functions the UI uses.
  start(ctx, mission) -> { destroy?, ...test hooks }     // builds the UI. ctx.free true in sandbox.
};
```
The file is loaded in Node by tests/misi.test.js: no DOM at top level (only inside start). Wrap in an IIFE.
ctx: stage, panel (append controls), actions (sticky bottom row: append the main `TR.ui.btn(label,'pri',fn)` + secondary), brief(html), moves(used), toast(html,'bad'?), sfx('tick|pick|go|orb|bad'), win({used, explain: html, at:[x,y]}), restart(), free, ended.
`TR.inst` is what start returned, so e2e tests can call your hooks. `TR.play('<id>', index)` opens a mission directly (index -1 = sandbox).
`par` MUST be the proven minimum: brute-force it with a throwaway script and make sure the mission has no unintended shorter solution and `solution` achieves it.

## Rules of the game
- NOT a quiz. No multiple-choice questions. The transformation is the verb: the player drags, tunes, previews live, commits, watches it animate, and the board responds.
- Everything is direct manipulation first (drag on the board, 22px+ touch radius on a 390px phone), and every drag has an equivalent control in the panel (stepper/seg) kept in sync both ways.
- Live: ghost image (`kind:'ghost'`, labels with prime ′) and the coordinates table (`TR.ui.coords`) update while dragging. Both object and image coordinates always visible.
- Committing animates with `stage.run(handle, pts, T)`; ignore input while animating; check `ctx.ended`. Clear, friendly failure feedback (toast + shake + sfx bad) which explains WHY in maths terms; never a dead end (Undur/undo or auto return).
- Win: compute with exact integer geometry (`TR.geo.same` / `cover`), then ctx.win with `explain` = `TR.txt.explain(T, pts)` for each committed transformation (max 3 blocks), plus your own sentence if useful.
- Missions use integer coordinates only; object, image and targets always stay inside [-R, R]. Prefer R 6..8 on phones (R 8 is the maximum). Use asymmetric shapes so orientation is visible; avoid labels colliding with walls or each other.
- KSSM Tingkatan 2 Bab 11 wording: objek, imej, vektor translasi (column vector `TR.txt.vec(a,b)`), paksi pantulan, pusat putaran, sudut putaran, arah (ikut arah jam / lawan arah jam), orientasi. All UI text in natural, short Malaysian Malay. No emoji, no em dashes, no slang, no hype. A little fantasy flavour is welcome in titles.
- Look: colours come from CSS variables. cyan = object, purple = image, gold dashed = target/goal, white = vector, blue-white = mirror, pink-red = hazard. No extra hues, no rounded card boxes, no nested cards, no SVG filters (slow on phones). Make the board feel like a place in this module's world, not a worksheet.
- Phone first: at 390x844 the board, controls, coordinates and main button should all fit without scrolling; at 360x640 it must be usable. Desktop 1280x800 too.
- No alert/confirm/prompt.

## Checking
`node build.js /tmp/<id>.html <id>` builds a page with only your module. Tests: `node --test tests/misi.test.js`. Use Playwright from `/opt/node22/lib/node_modules/playwright` against file:///tmp/<id>.html, viewport 390x844 with hasTouch, plus 1280x800. In `tests/e2e-<id>.js` (takes the html path as argv[2], exits non-zero on failure) play ALL 6 missions through the real UI to the win sheet, at least two of them by real pointer dragging on the board, check that the table equals TR.geo results, and that there are no console errors. Look at your screenshots and fix what looks poor (overlaps, clipped text, tiny controls). Unlock everything in tests with `TR.save.set({all:true})`.
Keep the code compact and readable. Final report: under 200 words: mission list with par, what you tested, anything in shared files that needs changing. Work alone, don't spawn agents, don't use mcp tools.

## Conventions set by the finished modules (follow them)
Look at `src/mod-translation.js` and `src/mod-mirror.js` for tone, code style and board dressing, and at `/tmp/j_translation.png`, `/tmp/j_mirror.png` for the finished look. The goal is called "dok" (dok emas). The undo button is `TR.ui.btn(TR.icon('undo') + 'Undur', 'sec', ...)`; CSS puts the main button first. Undo refunds a move. `ctx.moves(n, 'putaran')` labels the counter with the module's own noun, and set mission.unit to the same noun.
Keep each test command under 60 s; run different viewports in parallel.
