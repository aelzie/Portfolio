# Aaron Elzie · Portfolio

Personal site for Aaron Elzie: data center operations, network operations and cloud infrastructure.

Plain HTML, CSS and a little JavaScript. No build step.

## Files

- `index.html` – the whole site (about, experience, skills, credentials, projects, contact)
- `styles.css` – styles, with light and dark themes that follow the visitor's system setting
- `main.js` – mobile menu, current-section highlight, footer year
- `404.html` – not-found page
- `favicon.svg` – tab icon

## Preview locally

Open `index.html` in a browser, or run a small server from this folder:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Deploy

Any static host works. On Netlify, point the site at this repo with no build command and `.` as the publish directory.
