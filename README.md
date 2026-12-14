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

```
index.html            page markup, head tags, analytics
css/base.css          stone colors, fonts, layout and type
css/sections.css      nav, hero, sections, saga, mission log, contact
css/effects.css       portal intro, stone hunt, snap, realm, 4D shape
css/motifs.css        hero-inspired section art
css/sketches.css      comic-ink career panels and section screentone
js/data/profile.js    skills, roles, career span, awards, certifications
js/data/missions.js   the 15 client projects, their briefs and the four career stages
js/data/projects.js   the seven project portals
js/core.js            shared settings, found stones, basic sounds
js/features/*.js      sfx (effect sounds), intro, theme (title music), stones, sections, saga, motifs, sketches, realm, hyper (4D), score (six-stone fanfare)
```

The scripts are plain files loaded with `defer` in a fixed order and share one scope, so there is no build step. Opening index.html straight from disk works.

To add a project brief, edit `js/data/missions.js` and add an entry to `BRIEF`, for example:

```js
const BRIEF={
  "KOA": {challenge:"...", team:"...", approach:"...", outcome:"...", stack:"Angular, .NET 8"},
};
```

To deploy, upload index.html, the css and js folders, the three .webp files in photos/ and favicons/site.webmanifest to the repository root. The page asks for the .webp photos first, so upload them together with index.html. The updated site.webmanifest points the home screen icons at the favicons folder, where they live.

## Recorded sounds (optional)

The five big moments can play recorded sounds instead of the browser-made ones: portal, thunder, shield, snap and snapback.

1. Put short MP3 files in a `sounds/` folder at the repository root, named `portal.mp3`, `thunder.mp3`, `shield.mp3`, `snap.mp3` and `snapback.mp3`. Keep each under about 60 KB.
2. In `js/features/sfx.js`, list the names you added, for example `const RECORDED=['portal','thunder','shield','snap'];`.

Any moment without a file keeps its browser-made sound. The files load only after a visitor turns sound on, and never when the page is opened straight from disk. Use only recordings whose license allows use on a website, such as CC0.

## Features

- Project briefs: each of the fifteen projects opens a brief with its dates, length and status, and its challenge, team, approach, outcome and tech stack once added to BRIEF in js/data/missions.js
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
- Small connected details: section title flares, a chess line, a console message for developers (type assemble() in the console) and a post-credits scene with a Doomsday countdown
- Glowing power core in the nav that brightens as you scroll
- Skills shown as a team roster of original hero silhouettes
- Accessibility shield badge for the WCAG 2.2 AA work
- Experience on a green Time stone timeline
- Project portals with keyboard support (arrow keys)
- Page glow follows the current section's stone color
- All motion switches off under prefers-reduced-motion
- Lazy-loaded images
- Sticky navigation that scrolls sideways on small screens
- Contact form with best-effort delivery


## Speed and accessibility

- Code is about 48 KB zipped in total, with no build step and no libraries.
- The background effect runs at about 30 frames a second, waits behind the intro, and is skipped when the visitor has data saver on.
- Looping animations pause in sections that are off screen, and when the visitor switches Motion off in the top bar. The system's reduced-motion setting is honored too.
- Photos have WebP copies in photos/ (about 80% lighter), with the original files as fallback for old browsers.
- Keyboard: a Skip to content link, focus kept inside the intro while it shows, arrow, Home and End keys in the project tabs, and the project brief dialog returns focus when it closes.

## Links

- Live: https://voramahavir.github.io
- LinkedIn: https://linkedin.com/in/mahavir-vora
- Email: voramahavir@gmail.com
