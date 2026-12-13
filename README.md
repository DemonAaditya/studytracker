# Study Tracker

A mobile-friendly study app that runs entirely in the browser: homework, exam datesheet, calendar with reminders, subject-wise notes, focus timer, study streak, themes and a flip clock. All data stays on the device (localStorage / IndexedDB). It can be installed to the home screen and works offline.

## Files

```
index.html        page markup
css/style.css     styles
js/app.js         app logic
js/config.js      optional settings (AI helper endpoint)
manifest.json     home-screen install info
sw.js             offline cache
icons/            app icons
.nojekyll         tells GitHub Pages to serve files as-is
```

## Publish on GitHub Pages

1. Create a new repository on GitHub (e.g. `study-tracker`).
2. Upload all files and folders from this project to the repository root (drag and drop works under **Add file → Upload files**).
3. Go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
4. After a minute your site is live at `https://YOUR-USERNAME.github.io/study-tracker/`.
5. On a phone, open the link and use **Add to Home Screen** to install it.

## Study Helper chatbot (optional)

GitHub Pages is static hosting, so the chatbot is off by default. Never put an AI API key in these files, since anyone could read it. To enable it, deploy a small proxy (for example a Cloudflare Worker) that holds your key, then set its URL in `js/config.js`:

```js
window.STUDY_CONFIG = { chatEndpoint: "https://your-worker.example.workers.dev" };
```

The page sends `POST { system, history, question }` and expects `{ "reply": "..." }`.

## Updating

After changing any file, bump `VERSION` in `sw.js` so phones pick up the new version.

## Notes

- Data is stored per browser and per device; clearing site data deletes it.
- Reminders and notifications work only while the page is open.
