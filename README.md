CYBER ARENA ULTIMATE — setup
Run locally (demo mode)

Serve the folder over http (python3 -m http.server) and open http://localhost:8000. With no Firebase config the app runs in local demo mode: progress, posts and the demo admin panel are stored only in your browser.

Enable Firebase
console.firebase.google.com → create a project → add a Web app and copy its config.
Authentication → Sign-in method → enable Email/Password and Google. Authentication → Settings → Authorized domains → add <your-username>.github.io.
Firestore Database → create (production mode) → Rules → paste firestore.rules → Publish.
Paste the config values into FIREBASE_CONFIG near the top of the script in index.html (these keys are public by design; the rules protect your data).
Register in the app, then in Firestore open users/<your uid> and set role to admin. This is the only way to create the first admin; afterwards admins promote others in the Admin panel. Rules enforce all admin actions server-side.
Deploy on GitHub Pages

Push index.html (and these files) to a repo → Settings → Pages → Deploy from branch main / root. Open https://<user>.github.io/<repo>/.

AI Tutor

Runs in clearly labelled demo mode (keyword answers). To use a real model, deploy your own backend (e.g. a Cloud Function) that verifies the Firebase ID token, holds the AI key as a server secret and returns {answer}. Put only its URL in AI_ENDPOINT. Never put an API key in index.html.

Known limits
XP and flag checks run in the browser. Rules cap XP jumps, but ranked competitions need server-side validation (Cloud Function).
The terminal is a simulator, not a real shell.
Pro plan is a UI demo; no payments exist.
