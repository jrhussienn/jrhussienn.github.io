# Hussien — portfolio site

One static page. No framework, no build step, no dependencies. The design lives in
`index.html` + `assets/style.css`. The work on the page comes from `content/works.json`.

## Add or change work

Open `/admin` on the site, sign in, then **Selected work → Works**.

Each work has:

- **Title** — the name of the film or the brand.
- **Label** — the small caps line on the right, e.g. `CAMPAIGN FILM — PERSONAL CUT`.
- **Short line** — one line under the frame.
- **Video link** — paste a YouTube, Vimeo or Instagram reel link. It plays inside the frame.
- **Poster frame** — the still shown before the video plays. JPG or PNG, 2.35:1 (e.g. 2000×851).

A work appears on the site once it has a **video link** or a **poster frame**.
Drag a work up or down in the admin to change its order on the page. Hit **Publish**,
and the live site updates in about a minute.

Videos are added by link on purpose: free hosting will not carry large video files.
Upload the film to YouTube or Vimeo, then paste the link here.

## Files

```
index.html            the page
assets/style.css      the design
assets/main.js        reads content/works.json and builds the work list
assets/fonts/         Instrument Serif (OFL), self-hosted
content/works.json    the work (edited by the admin panel, not by hand)
media/                poster frames uploaded from the admin panel
admin/                the admin panel (Decap CMS)
.pages.yml            fallback editor config (pagescms.org), same content file
netlify.toml          publish settings (no build)
```
