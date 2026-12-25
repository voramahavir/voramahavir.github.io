# Themes

Each theme is one folder here plus one page that loads it. The facts (`content/`) and the shared parts (`core/`) are the same for every theme; a theme decides how they look, sound and move.

To start a new theme, copy `themes/starter/`. It is the smallest theme the core accepts: a manifest, one stylesheet and a page, with no art, sound, intro or 3D. Open `/themes/starter/` to see it.

| Theme | Page | State |
|---|---|---|
| `avengers` | `/themes/avengers/` | Full: intro, 3D vault hero, art, sound, stone hunt. The default |
| `wizard` | `/themes/wizard/` | Full: intro (`js/intro.js`, a book that opens), 3D hero (`js/library.js`, a floating book before a castle), sounds (`js/sfx.js`), section art (`js/art.js`) and a rune hunt (`js/runes.js`, six hidden runes that wake the castle). Ready to be the default: `node tools/set-default.mjs wizard` |
| `starter` | `/themes/starter/` | The template to copy |

## What the core gives every theme

- **Layout** (`core/core.css`): where everything sits: grids, columns, spacing, sizes, the nav, the timeline, the project stage, the brief dialog, the form. No colors or fonts.
- **Sections** (`core/sections.js`, `core/saga.js`): skill cards, career span, timeline with every project, project briefs, featured projects, awards and certifications, nav highlighting, contact form.
- **Shared text** (`core/page.js` with `content/site.js`): about paragraphs, motto, photo, facts, highlights, chess photos, posts, contact details, footer links and copyright, placed wherever the page puts `data-fill="<key>"`.
- **Settings** (`core/core.js`): section slots and nav, old-link redirects, the Motion and Sound buttons when the page has them, `still()` and `snd`.

## What a theme provides

**`theme.js`** defines `THEME`, loaded before `core/core.js`:

| Field | What it is |
|---|---|
| `id` | the folder name, e.g. `avengers` |
| `slots` | six entries, one per section in page order (about, skills, experience, projects, recognition, contact): `label` for the nav, `color` for the section accent, optional `was` for an old id that should still work |
| `skills` | `order` (indices into `skills` in content/profile.js), and one `colors` and `roles` entry per skill |

**Its styles**: colors, fonts, borders, backgrounds, shadows and motion for the markup the core writes (`.panel`, `.door`, `.stage`, `.job`, `.phase`, `.mchip`, `.list`, `.post`, `#mfile`…). Each section carries `data-s="<slot>"`. Load the theme's CSS after `core/core.css`.

**Its page**: its own wording (headlines, hero, intro, footer note), the section ids, and the element ids the core fills: `links`, `skillgrid`, `span`, `jobs`, `stage`, `doors`, `awards`, `certs`, `f`. Optional: `mot` and `snd`, the Motion and Sound buttons.

## Optional parts

Leave any of these out and the page still works:

| Part | How the theme adds it |
|---|---|
| Skill card art, project art | `THEME.art.skill(i)` and `THEME.art.portal(color)` return markup. Without project art the project text takes the full width (`.stage.noart`) |
| Sounds | `THEME.sfx(name, arg)`; the core asks for `blip` |
| Moments | `THEME.fx.project(stage, color)` runs when a visitor opens a project (Avengers: the spark ring and portal sound) |
| Extras on shared sections | `THEME.art.pin(place, i)` returns markup the core adds to a skill card (`'skill'`, i), the current role (`'now'`) or a featured project (`'project'`, i). The Avengers theme pins three of its hidden stones this way |
| Intro, music, 3D hero, scroll worlds, section art, games (the Avengers stone hunt and snap), closing credits, finale | the theme's own scripts |

## Script order

1. `content/*.js`
2. `themes/<id>/theme.js`
3. `core/core.js`, then `core/page.js`
4. the theme's scripts that set `THEME.art`, `THEME.fx` or `THEME.sfx`
5. `core/sections.js`, then `core/saga.js`
6. the rest of the theme's scripts

`themes/avengers/index.html` and `themes/starter/index.html` both follow it.

## The page and the home page

Each theme's page is `themes/<id>/index.html`, served at `/themes/<id>/`. Use paths from the site root (`/core/core.js`, `/photos/…`) everywhere, so the same page also works as the home page. The home page is a copy of the default theme's page: `node tools/set-default.mjs <id>` switches it, and `--sync` refreshes it after you edit that page (see the main README).

**Theme switcher.** `core/page.js` lists the finished themes in `THEMES` (id, name, one line) and gives each of their pages a switch button in the top bar, which opens a menu with a preview (`photos/theme-<id>.webp`, 400×210), plus a Theme row in the footer. Switching keeps your place: you land in the section you were reading and no intro plays again. The pages change with a view transition: the name morphs, and each page names its own way in and out in `<html data-switch="iris|turn|fade">` (styles in `core/core.css`, under Theme switch; the inline script in each page's head picks them). Motion off or reduced motion: no animation. The choice is remembered on that device: the home page sends a returning visitor to the theme they picked last (a one-line script that `set-default.mjs` adds). To add a theme: put it in `THEMES`, add its preview, and copy the head script and `data-switch` from another theme's page.

**Portrait.** A theme may set `THEME.photo={src:'photos/…'}` to show its own version of the portrait (same person, its own backdrop); the alt text stays the one in `content/site.js`. The wizard uses `photos/mahavirvora-wizard.webp`.

**Social card.** Each theme can have its own share image (`og:image`, `twitter:image`, 1200×630 in `photos/`): `og-card.jpg` for Avengers, `og-wizard.jpg` for the wizard, made from the theme's own hero. When a theme becomes the default, the home page shares its card.

## Rules for every theme

- Genre only: no film or book names, characters, logos, crests or lettering that copies a real brand.
- Respect `still()` (reduced motion or the Motion button) and `snd` (sound off by default).
- Load heavy 3D after the page has loaded, as `themes/avengers/js/vault.js` does, so the page stays fast.
- A page other than the home page keeps `<link rel="canonical" href="https://voramahavir.github.io/">` so search engines treat it as the same site, and gets its own social card.
