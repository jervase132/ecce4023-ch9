// ─────────────────────────────────────────────────────────────────────────────
// ECCE4023 Chapter 9 — interactive presentation: configuration
//
// 1. Paste your Firebase web-app config below (README.md, "Backend setup").
//    While apiKey still says "YOUR_API_KEY", the app runs in DEMO MODE:
//    presenter and students must be tabs of the same browser on one computer.
// 2. publicUrl: the address students' phones will open (encoded in the QR code).
//    Leave it empty to use the address the presenter page is served from.
// ─────────────────────────────────────────────────────────────────────────────
window.APP_CONFIG = {
  firebase: {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    databaseURL: "https://YOUR_PROJECT-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "YOUR_PROJECT",
    appId: "YOUR_APP_ID"
  },
  publicUrl: "",            // e.g. "https://<username>.github.io/ecce4023-ch9/"
  numericTolerance: 0.02,   // ±2 % counts as correct for numeric answers
  minPinLength: 6
};
