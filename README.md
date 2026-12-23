# Hussien — portfolio site

One static page. No framework, no build step, no dependencies. The design lives in
`index.html` + `assets/style.css`. The work on the page comes from `content/works.json`.

Live site: https://jrhussienn.github.io/

## Add or change work

1. Open https://app.pagescms.org/github/jrhussienn/jrhussienn.github.io/main
   (or the short link: https://jrhussienn.github.io/admin) and sign in with GitHub.
2. **Selected work** in the sidebar.
3. Edit a work, or **Add item** for a new one.
4. **Save**. The live site updates in about a minute.

Each work has:

- **Title** — the name of the film or the brand.
- **Label** — the small caps line on the right, e.g. `CAMPAIGN FILM — PERSONAL CUT`.
- **Short line** — one line under the frame.
- **Video link** — paste a YouTube, Vimeo or Instagram reel link. It plays inside the frame.
- **Poster frame** — the still shown before the video plays. JPG or PNG, 2.35:1 (e.g. 2000×851).

A work appears on the site once it has a **poster frame** or a **video link**.
Drag the handle on the left of a work to change its order. Deleting a work is the
three-dot menu on the right of its row.

Videos are added by link on purpose: free hosting will not carry large video files.
Upload the film to YouTube or Vimeo, then paste the link here.

Poster frames are uploaded under **Media** (or straight from the Poster frame field);
they are stored in `media/` in this repository.

## Files

```
index.html            the page
assets/style.css      the design
assets/main.js        reads content/works.json and builds the work list
assets/fonts/         Instrument Serif (OFL), self-hosted
content/works.json    the work (edited from the editor, not by hand)
media/                poster frames
admin/index.html      short link that opens the editor
.pages.yml            the editor's configuration
.nojekyll             serve the files as they are on GitHub Pages
```
