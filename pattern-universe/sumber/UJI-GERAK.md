# Taklimat ujian gerakan (3 ejen, satu cabaran setiap ejen)
The owner played the game on an iPhone (inside the Claude iOS app, page in a sandboxed cross-origin iframe) and says: "many games don't move properly". No more detail. Existing tests pass, so they do not represent real fingers. Find out what really goes wrong for a human finger on iPhone and Android, for YOUR challenge only.

Game: dist/pattern-universe.html (opens at #uji with window.PU = {dunia, main, simpan}; PU.dunia.debug() gives pixel positions). Input code: src/world.js (pointer handlers), src/world/puzzles.js (your class), src/main.js (HUD, setInsets, cakap). Helpers: tests/alat.mjs (Chromium; CDP Input.dispatchTouchEvent example is in tests/e2e.mjs `sentuh`), tests/webkit.mjs (REAL WebKit engine, mouse-type pointers only, use `bukaWK({port})`).

Do NOT edit src/, dist/, or another agent's files. Copy dist/pattern-universe.html to your own /tmp folder and test the copy. No installs, no subagents. At most 2 browsers at once (3 agents share 4 cores). Kill only your own processes. Finish within about 12 minutes; a script should run in about a minute.

Play like a human, at all 3 levels, on 390x844, 390x664 (iPhone with browser bars), 360x640 and 412x915:
- imprecise finger (10-20 px off target), slow drag, fast flick, curved drag, long press then drag, drag released slightly off, second finger touching, re-grab after a miss, input during the entrance animation and immediately after a round starts, continuing after a wrong answer, starting right at screen edges and bottom (iOS home-swipe zone is the last ~34 px)
- interrupted gestures: pointercancel mid-drag, a pointerup that never arrives, then try to play on: is input stuck?
- layout moving under the finger: does anything jump or rescale when a hint or message appears?
- does the object follow the finger 1:1 and visibly, or stick, lag, jump? Measure visual position versus finger position per frame.
- things a pupil will naturally try that give no response at all
- 30 fps throttling (iOS low power / cross-origin iframe): simulate by wrapping requestAnimationFrame; does quality degrade or motion slow down?
- page inside an iframe from another origin (serve parent and child on two local ports) with a scrollable parent.

Deliver tests/gerak-<name>.mjs exporting `async function uji({buka, cek})`-style checks that FAIL on the current build for each defect found (self-running with `node tests/gerak-<name>.mjs`, optional argument = path of the html file; one Malay line per check, exit 1 on failure). Tests should assert behaviour a player sees, not internals.
Report: ordered defects with evidence numbers (px, ms), file:line root cause, minimal fix. Separate confirmed from suspected. Be brief.
