# [Mahavir Vora](https://voramahavir.github.io) — Solutions Architect

Personal portfolio showcasing 11+ years of experience in full-stack development, engineering leadership, and solutions architecture.

## Sections

- **Hero** — Overview, stats, and call-to-action
- **About** — Background, philosophy, and tech focus
- **Skills** — Frontend, backend, databases, DevOps, AI
- **Experience** — Four career stages on the green timeline (Early career, Growth, Leadership, Architecture), each with its roles and client projects
- **Projects** — Seven projects, each opening as its own colored portal, plus a project history of all fifteen client projects
- **Recognition** — Awards, certifications and the chess championships
- **Writing and contact** — Blog posts, form and direct links

## Theme

A dark, cinematic theme inspired by the Avengers films, with Avengers: Doomsday as the main mood reference. Each section takes one of the six stone colors: About (Mind, yellow), Skills (Power, purple), Experience (Time, green), Projects (Space, blue), Recognition (Reality, red), Contact (Soul, orange). It is an original fan homage: no studio logos, characters or film artwork.

## Built With

- HTML, CSS, vanilla JavaScript
- Google Fonts (Chakra Petch, Inter), IntersectionObserver for the active-section nav and glow, CSS scroll-driven animations where supported
- Google Analytics, Google Forms (contact)
- Fully responsive, no framework and no build step

## Project structure

The site is split so it can wear more than one theme: the facts live in `content/`, the parts every theme shares live in `core/`, and everything that makes a theme look and sound the way it does lives in its own folder under `themes/`.

```
index.html                    the home page: a copy of the default theme's page, made by tools/set-default.mjs
tools/set-default.mjs         chooses the default theme (see below)
content/profile.js            skills, roles, career span, awards, certifications
content/missions.js           the 15 client projects, their briefs and the four career stages
content/projects.js           the seven featured projects
content/site.js               page text every theme shares: about, motto, facts, highlights, posts, contact details
core/core.css                 shared layout: where everything sits; no colors or fonts
core/core.js                  section slots and nav, old-link redirects, motion and sound settings, optional theme parts
core/page.js                  places the shared page text wherever a page asks for it (data-fill)
core/sections.js              skills, career span, featured projects, recognition, nav highlights, contact form
core/saga.js                  the career timeline, project briefs, the hero numbers
core/hunt.js                  the six-item hunt: score, finds, announcements
themes/README.md              what a theme must provide, and what it may add
themes/starter/               the smallest working theme, to copy for a new one (/themes/starter/, not indexed)
themes/avengers/index.html    the Avengers page (/themes/avengers/): markup, head tags, analytics
themes/avengers/theme.js      the manifest: section labels and colors, stone names, skill order, accents and roles
themes/avengers/css/*.css     how the page looks: base (colors, type, sections), effects, art (section motifs, comic panels)
themes/avengers/js/*.js       sfx, music (title theme), intro, vault (3D hero room), art (skill figures, portals and their sparks),
                              stones (ring, hunt dressing, snap), credits (stats readout, closing credits), light, motifs, sketches,
                              realm (3D scroll worlds), hyper (4D), finale
```
The sections have neutral ids shared by every theme: `#about`, `#skills`, `#experience`, `#projects`, `#recognition`, `#contact`. Old links such as `#soul` still land on the right section.

The scripts are plain files loaded with `defer` in a fixed order and share one scope, so there is no build step. Pages use paths from the site root (`/core/core.js`), so preview them through a local server, for example `python3 -m http.server` in the repository root, rather than opening the file from disk.

## Default theme

Every theme has its own page at `/themes/<theme>/`. The home page (`/`) shows the default theme: `index.html` is a copy of that theme's page, so it loads as fast as before, with no redirect. The Avengers theme is the default today.

```bash
node tools/set-default.mjs              # show the default theme and the themes there are
node tools/set-default.mjs wizard       # make another theme the default
node tools/set-default.mjs --sync       # after editing the default theme's page, copy it to the home page again
node tools/set-default.mjs --check      # fail if index.html is out of date
```

Edit `themes/<theme>/index.html`, never `index.html`: the next sync overwrites it. A theme page marked noindex (like the starter) can't become the home page until that is removed.

To add a project brief, edit `content/missions.js` and add an entry to `BRIEF`, for example:

```js
const BRIEF={
  "Project name": {challenge:"...", team:"...", approach:"...", outcome:"...", stack:"Angular, .NET 8"},
};
```

To deploy, run `node tools/set-default.mjs --check`, then push the repository root: index.html, the content, core, themes, blog, docs and favicons folders, and photos/. The page shows the .webp photos; photos/mahavirvora.jpg is only the link-preview image for LinkedIn and X (og:image). Keep every file in favicons/: index.html and site.webmanifest both point at them.

## Recorded sounds (optional)

The five big moments can play recorded sounds instead of the browser-made ones: portal, thunder, shield, snap and snapback.

1. Put short MP3 files in a `sounds/` folder at the repository root, named `portal.mp3`, `thunder.mp3`, `shield.mp3`, `snap.mp3` and `snapback.mp3`. Keep each under about 60 KB.
2. In `themes/avengers/js/sfx.js`, list the names you added, for example `const RECORDED=['portal','thunder','shield','snap'];`.

Any moment without a file keeps its browser-made sound. The files load only after a visitor turns sound on, and never when the page is opened straight from disk. Use only recordings whose license allows use on a website, such as CC0.

## Features

- Project briefs: each of the fifteen projects opens a brief with its dates, length and status, and its challenge, team, approach, outcome and tech stack once added to BRIEF in content/missions.js
- Profile summary in the hero, with the numbers counting in once the intro ends
- Hero-inspired section art, all original: a tech-suit display around the portrait (About), lightning arcs on the skill panels (Skills), turning spell rings at each career stage (Experience), web lines linking the project history (Projects), concentric shield rings with a pulse on each award (Recognition) and a woven pattern with energy running through it behind the contact form (Contact)
- Plain professional wording in all headings and labels; the hidden stone game keeps its playful lines
- 4D hero: a 24-cell, a shape that only exists in four dimensions, turns through the fourth dimension in the hero. Its 24 corners come in six sets of four, one per stone, and each set lies in one of the six planes a 4D shape can turn in; finding a stone sets its plane turning. Visitors can drag it to turn it through the fourth dimension
- 3D realm journey: one WebGL canvas behind the page flies through six realms as you scroll: golden thought threads (Mind), purple plasma (Power), turning green clock rings (Time), a warping starfield (Space), red flowing ink (Reality) and a dusk sea (Soul). The Snap drains the color from the world until Snap back. No libraries; it adapts its resolution to the device, pauses in background tabs, draws still frames under reduced motion and falls back to the flat page without WebGL
- Sound only on moments: each sound belongs to an effect or an action, nothing plays while you simply browse, and finding all six stones plays one short fanfare (only with sound on)
- Effect sounds: crackling sparks and a whoosh when a project portal opens, thunder when the skill lightning first strikes and a short zap on hover, a ringing metal shield for Recognition, a quick zip as the project web spins out, a power-up whine for the About display, a crystal chime when a stone is found, a finger snap with dust sweeping away, the same sweep in reverse for Snap back, and a holographic blip when a project brief opens
- Portal intro: the visitor enters with sound or quietly, the six stones ignite one by one around the hero ring, and a Reality-stone red portal opens onto the page with each stone landing in its place (once per visit, skippable, replayable from the post-credits scene)
- Optional sound, off until the visitor turns it on ("Enter with sound" or the Sound button). The browser makes every sound with the Web Audio API, so there are no audio files to download unless you add recorded ones (see below)
- Stone hunt: six stones are hidden across the page (About, Skills, the current role on the timeline, the first project portal, the accessibility shield and the footer). Each one flies into the nav when found; the hero ring tracks progress
- Find all six to unlock a Snap button that turns half the page to dust, which stays until the visitor presses Snap back
- Small connected details: section title flares, a chess line, a console message for developers (type assemble() in the console) and a closing post-credits scene
- Glowing power core in the nav that brightens as you scroll
- Skills shown as a team roster of original hero silhouettes
- Accessibility shield badge for the WCAG 2.2 AA work
- Experience on a green Time stone timeline
- Project portals with keyboard support (arrow keys)
- Page glow follows the current section's stone color
- All motion switches off under prefers-reduced-motion
- Lazy-loaded images
- Sticky navigation: on small screens the section links move to their own row and scroll sideways, with a fade at the edge that has more links
- Contact form with best-effort delivery

## Links

- Live: https://voramahavir.github.io
- LinkedIn: https://linkedin.com/in/mahavir-vora
- Email: voramahavir@gmail.com
