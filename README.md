# Abhinandan Kumar Rai — Portfolio Website

A personal portfolio site built with plain HTML, CSS, and JavaScript, designed as an
"open code editor" — a title bar, file tabs for navigation (`about.js`, `projects.js`,
`skills.json`, `contact.md`), a typing terminal hero, and a JSON-styled skills block.

**Live site:** _add your deployed URL here once published_

## Why this design

As a full-stack developer, I wanted the site itself to feel like the tools I use every
day rather than a generic template. Each section is framed as a file you'd find open in
an editor, and the whole page reads top to bottom like a single coding session.

## Tech stack

- HTML5, CSS3 (custom properties, no framework), vanilla JavaScript
- Google Fonts: Space Grotesk (headings), Inter (body), JetBrains Mono (code/UI labels)
- No build step, no dependencies — works by opening `index.html` directly

## Project structure

```
portfolio/
├── index.html      # Page structure and content
├── style.css       # Design system + responsive layout
├── script.js       # Typing effect, active-tab highlighting, mobile nav
└── README.md
```

## Running locally

No build tools required. Either:

1. Open `index.html` directly in a browser, **or**
2. Serve it locally for a closer-to-production experience:
   ```bash
   python3 -m http.server 8080
   # then visit http://localhost:8080
   ```

## Deployment

This is a static site, so it can be deployed for free on any of the following:

### GitHub Pages
1. Push this repo to GitHub.
2. Go to **Settings → Pages**.
3. Under "Build and deployment", set **Source** to `Deploy from a branch`, branch `main`, folder `/root`.
4. Your site will be live at `https://<your-username>.github.io/<repo-name>/`.

### Netlify
1. Drag and drop this folder into [app.netlify.com/drop](https://app.netlify.com/drop), or connect the GitHub repo for automatic deploys on every push.

### Vercel
1. Import the GitHub repo at [vercel.com/new](https://vercel.com/new). No build command needed — set the output directory to the repo root.

## To-do before going live

- [ ] Replace the placeholder GitHub/LinkedIn links in `index.html` (`contact` section and each project's "Source" / "Live demo" links) with your real URLs.
- [ ] Add real GitHub repo / live demo links for ShareBite and Career Quest once deployed.
- [ ] Update the favicon and `og:image` meta tag with a personal image if you'd like richer social-media link previews.
- [ ] Point a custom domain at your deployment, if you get one.

## Content sources

Skills, education, and project details are pulled directly from my resume to keep
everything accurate and honest.

## License

Personal project — feel free to fork the structure for your own portfolio, but please
swap in your own content.
