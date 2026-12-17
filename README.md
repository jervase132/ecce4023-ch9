# ECCE4023 · Chapter 9 · Interactive presentation with live polling

This is the interactive web version of *ECCE4023 Engineering Electromagnetics, Chapter 9: Time-Varying Fields and Maxwell’s Equations* (Fall 2026). It has 73 slides: the 55 original slides with each question merged with its answer slide, plus a join slide, the exercise answer screens and 15 interactive experiments. The project is a set of static files with no build step. It runs on GitHub Pages, Netlify or any web server.

| Who | Opens | Sees |
|---|---|---|
| You (projector) | `…/index.html?role=presenter` | Slides, live results, poll controls |
| You (laptop screen) | Press **P** | Presenter console: current and next slide, speaker notes, elapsed time, controls |
| Students | Scan the QR code (`…/index.html?session=CODE`) | The live slide on their phone, voting buttons and the experiments |

---

## 1. Quick start: rehearse in demo mode (no setup)

1. Serve the folder from your computer, for example `python3 -m http.server 8000` in this folder. Then open `http://localhost:8000/index.html?role=presenter`.
2. Choose a presenter PIN (at least 6 characters) and click **Start session**.
3. Open `http://localhost:8000/index.html?session=CODE` in **other tabs of the same browser** to act as students.

While `config.js` still contains `YOUR_API_KEY`, the app runs in **demo mode**. Votes travel only between tabs of one browser, so demo mode is for rehearsal only. Real phones need the live backend described in section 2.

## 2. Backend setup: Firebase Realtime Database (free Spark plan)

A static web page cannot collect votes from 60 phones by itself. The app therefore uses Firebase Realtime Database, with anonymous sign-in, to pass slide changes and votes between devices.

1. Go to <https://console.firebase.google.com>, click **Add project** (for example `ecce4023-ch9`) and finish the wizard. Google Analytics is not needed.
2. **Build → Authentication → Get started → Sign-in method → Anonymous → Enable.**
3. **Build → Realtime Database → Create database.** Choose the location nearest Oman (`europe-west1` is usually best) and start in **locked mode**.
4. In **Realtime Database → Rules**, replace the contents with the contents of `database.rules.json` and click **Publish**.
5. **Project settings (gear) → General → Your apps → Web (</>)**. Register an app (no hosting needed) and copy the `firebaseConfig` values into `config.js`:
   ```js
   firebase: { apiKey: "…", authDomain: "…", databaseURL: "https://…firebasedatabase.app", projectId: "…", appId: "…" }
   ```
   The web `apiKey` is not a secret. Access is controlled by the rules you published in step 4.
6. **Authentication → Settings → Authorized domains**: add your hosting domain, for example `<username>.github.io`.

### What the rules enforce (`database.rules.json`)

- Only someone who knows the session PIN can control the lecture: change slides, open, close, reveal and reset polls, and start timers. The PIN is never stored in plain text. Only a SHA-256 hash of `code:PIN` is stored, and nobody can read it back.
- A student can write **only their own vote**, only while that poll is **open**, and only for the current round. A vote sent after the poll closes is rejected by the server.
- There is one vote per device per round: votes are stored under the device’s anonymous ID. Changing an answer, or reconnecting after the phone sleeps, overwrites that vote instead of adding another.
- Votes are anonymous. No names, emails or student IDs are collected.

### Free-plan limits

The Spark plan allows 100 simultaneous connections and 1 GB of storage. One class of about 60 students uses a tiny fraction of this. With two sections at the same time, use separate session codes, which the app does automatically. If more than 100 devices will be connected at once, upgrade to the pay-as-you-go plan or split the sessions.

## 3. Deploying to GitHub Pages

1. Create a repository, for example `ecce4023-ch9`, and upload every file in this folder. Keep the folder structure.
2. **Settings → Pages → Build and deployment → Deploy from a branch → `main` / root → Save.**
3. After about a minute the site is live at `https://<username>.github.io/ecce4023-ch9/`.
4. Put that address in `config.js` → `publicUrl`. This is the address the QR code points to. You can leave it empty if you always present from the published site.

Netlify also works: drag the folder onto <https://app.netlify.com/drop>.

## 4. Running a lecture

1. Open `…/index.html?role=presenter`. Click **Start session** and enter your PIN. A 5-character session code is created, for example `K7MQX`.
2. Slide 2 shows the **QR code** and a live count of students who have joined. Press **Q** at any time to show the QR code again.
3. Press **P** to open the presenter console on your laptop screen, and put the main window on the projector (**F** for full screen). Either window can control the lecture.
4. If you reload the page or switch computers, use **Resume a session** with the code and PIN. Votes are kept.

### Keyboard shortcuts (presenter)

| Key | Action |
|---|---|
| → · Space · PgDn | Next build step or slide |
| ← · PgUp | Previous |
| Home / End | First / last slide |
| **O** / **C** | Open / close the poll or the exercise answers |
| **H** | Show or hide live results (hidden by default while voting) |
| **R** | Reveal the answer and the justification on every screen |
| **V** | Re-vote (peer instruction): starts round 2 and keeps round 1 for comparison |
| **X** | Reset this item (clears its responses after you confirm) |
| **T** | Start or stop the countdown on exercise slides |
| **Q** | QR code overlay |
| **P** | Presenter console |
| **F** | Full screen |
| **?** | Help |

The same controls are on the toolbar at the bottom of the screen, which appears when you move the mouse.

### Polls (Q1–Q7)

Each poll goes through four states: **closed → open → closed → revealed**.

- **While open:** students tap A–D and can change their answer. Your screen shows “N / joined responded”, with the histogram hidden until you press **H**.
- **After a vote:** students can also tap a 1–3 confidence level. The class totals are shown when you reveal.
- **On reveal:** every screen shows the correct option ✓ and the justification (“Why”). Each phone marks the student’s own answer ✓ or ✗.
- **Re-vote (V):** the reveal then shows a round 1 vs round 2 table.

### Exercises 1–3

Press **T** to start the timer (3:00, or 2:00 for Exercise 2) and **O** to open the answer boxes. Students type numbers and the presenter sees a dot plot for each part (**H**). **R** reveals the answer with the ±2 % tolerance band. The worked solution follows on the next slides, one step per click.

### Experiments

There are 15 experiments, each with sliders, live readouts, a **Reset** button and a “What to notice” line. They run on the projector and on every phone. The experiments placed directly after Q1, Q3, Q4 and Q7 stay **locked on phones until that answer is revealed**, so they cannot give the answer away. In the sliding-rod experiment, the Exercise 1 values appear as a preset button only after Exercise 1 is revealed.

### After the lecture

The last slide shows the % correct for each item and the class score for each learning outcome. The weakest outcome is highlighted. Click **Export CSV** for a spreadsheet of aggregate counts: session, item, option or part, round, count, responses and average confidence. No device IDs are exported.

## 5. Editing content

All slide content is in `js/slides.js`, written in plain JSON: titles, steps, equations (LaTeX rendered by KaTeX), notes, poll options and answers, and numeric answers. Edit it directly and reload. Figures are in `assets/img/`.

The `tools/` folder holds the scripts that generated `slides.js` from the original `.pptx`. You only need them if you change the PowerPoint file and want to regenerate everything.

## 6. Tests

```bash
node tests/physics.test.js     # every formula in the experiments against the deck's worked numbers (26 checks)
node tests/load-test.js        # 60 simulated students against an emulation of the security rules
npm i firebase@10 && node tests/load-test.js --firebase   # the same 60-client test against your real Firebase project
```

## 7. Files

```
index.html               single entry point (presenter, console and student views)
config.js                Firebase config and public URL  ← edit this
database.rules.json      Realtime Database security rules ← paste into Firebase
css/style.css            projector theme, phone layout, dark mode
js/slides.js             all slide content (generated, editable)
js/app.js                rendering, navigation, polling, timers, summary, CSV
js/sync.js               Firebase / demo-mode real-time store
js/experiments.js        the 15 interactive experiments
js/physics.js            formulas used by the experiments (unit-tested)
js/tally.js              vote counting (shared with the load test)
assets/img/              figures extracted from the deck
tests/                   unit tests and load test
tools/                   scripts that generated slides.js from the .pptx
CHANGES.md               every content change and correction, by slide
LECTURE-DAY-CHECKLIST.md
```

Libraries load from jsDelivr: KaTeX 0.16.11, qrcode-generator 1.4.4, Firebase 10.14.1 (compat) and the Lato font. The projector and phones therefore need internet access.
