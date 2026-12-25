# Themes

Each theme is one folder here plus one page that loads it. The facts (`content/`) and the shared parts (`core/`) are the same for every theme; a theme decides how they look, sound and move.

## What a theme provides

**`theme.js`** defines `THEME`, loaded before `core/core.js`:

| Field | What it is |
|---|---|
| `id` | the folder name, e.g. `avengers` |
| `slots` | six entries, one per section in page order (about, skills, experience, projects, recognition, contact): `label` for the nav, `color` for the section accent, optional `was` for an old id that should still work |
| `items` | the six hidden collectibles: `noun` (e.g. `stone`) and `names` |
| `skills` | `order` (indices into `skills` in content/profile.js), and one `colors` and `roles` entry per skill |
| `art` | filled in by the theme's scripts before `core/sections.js` runs: `skill(i)` returns the SVG for skill card i, `portal(color)` the SVG behind a featured project |

**A global `sfx(name)`** that plays the theme's sound for an action. The core calls `sfx('portal')` when a featured project opens and `sfx('blip')` for project briefs and the early-career toggle. It may play nothing.

**Its styles**: the core writes plain markup with class names (`.panel`, `.door`, `.stage`, `.job`, `.mchip`, `.list`…) and each section carries `data-s="<slot>"`. Everything visual comes from the theme's CSS.

**Everything else is optional**: intro, music, 3D hero, scroll backgrounds, section art, the hunt and its finale. The page works without them.

## The page

The theme's page holds its own wording: headlines, hero text, intro, footer note. Keep the section ids and the element ids the core fills in (`links`, `skillgrid`, `span`, `jobs`, `stage`, `doors`, `awards`, `certs`, `f`, `credits`, `cdown`, `replay`). Load the scripts in this order:

1. `content/*.js`
2. `themes/<id>/theme.js`
3. `core/core.js`
4. the theme's sound, intro and art scripts (anything that sets `THEME.art` or defines `sfx`)
5. `core/sections.js`, then `core/saga.js`
6. the rest of the theme's scripts

## Rules for every theme

- Genre only: no film or book names, characters, logos, crests or lettering that copies a real brand.
- Respect `still()` (reduced motion or the Motion button) and `snd` (sound off by default).
- Load heavy 3D after the page has loaded, as `themes/avengers/js/vault.js` does, so the page stays fast.
