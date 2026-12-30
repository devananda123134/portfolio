# Devananda A M — Personal Portfolio

A clean, responsive, zero-dependency portfolio website built from your resume using HTML, CSS, and vanilla JavaScript.

## Files

- `index.html` — Semantic page structure and resume content
- `styles.css` — Warm alabaster light theme, deep obsidian dark theme, responsive layout, animations, and print styles
- `script.js` — Theme toggle, mobile navigation, scroll-spy, skill category filter, interactive project architecture modal, copy-to-clipboard buttons, and `mailto:` contact form

## Quick Preview

Double-click `index.html` to open it in your browser, or run a local server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Customize Your Profile Links

Open `script.js` and fill in `SITE_CONFIG` at the top of the file:

```js
const SITE_CONFIG = {
  email: "devanandaam8@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/your-handle",
  githubUrl: "https://github.com/your-handle",
};
```

Leave `githubUrl` blank to keep the GitHub button hidden, or add your URL to automatically show it in the Contact section.

## Deploy for Free

- **GitHub Pages:** Push this folder to a repository, go to **Settings → Pages**, and deploy from the `main` branch root.
- **Netlify / Vercel:** Drag and drop the folder or connect the GitHub repository (no build command required).
