#!/usr/bin/env node
// Chooses which theme the home page (/) shows. Every theme keeps its own page at /themes/<theme>/;
// the home page is a copy of the default theme's page, so it loads as fast as before, with no redirect.
//
//   node tools/set-default.mjs                 show the default theme and the themes there are
//   node tools/set-default.mjs <theme>         make <theme> the default (rewrites index.html)
//   node tools/set-default.mjs --sync          copy the default theme's page again after editing it
//   node tools/set-default.mjs --check         exit with an error if index.html is out of date
//
// Edit themes/<theme>/index.html, never index.html: the next sync overwrites it.
import {readFileSync,writeFileSync,readdirSync,existsSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';

const root=join(dirname(fileURLToPath(import.meta.url)),'..');
const home=join(root,'index.html');
const page=t=>join(root,'themes',t,'index.html');
const themes=readdirSync(join(root,'themes'),{withFileTypes:true}).filter(d=>d.isDirectory()&&existsSync(page(d.name))).map(d=>d.name);
const MARK=/<!-- Home page: the "([\w-]+)" theme\./;
const current=()=>{if(!existsSync(home))return null;const m=readFileSync(home,'utf8').match(MARK);return m&&m[1]};

const fail=m=>{console.error(m);process.exit(1)};
// The home page is the theme's page with one note after the doctype saying where it came from.
const SITE='https://voramahavir.github.io/';
const build=t=>{const src=readFileSync(page(t),'utf8');const i=src.indexOf('\n')+1;
 if(!/^<!DOCTYPE html>/i.test(src))fail(`themes/${t}/index.html must start with <!DOCTYPE html>`);
 if(/<meta name="robots" content="[^"]*noindex/i.test(src))fail(`themes/${t}/index.html tells search engines to skip it (noindex). Remove that before making it the home page`);
 if(/(?:href|src)="(?!https?:|mailto:|#|\/|data:)/.test(src))fail(`themes/${t}/index.html has a relative link; use paths from the site root (/core/…) so it works at / too`);
 return src.slice(0,i)+`<!-- Home page: the "${t}" theme. Made from themes/${t}/index.html by tools/set-default.mjs. Edit that file, then run: node tools/set-default.mjs --sync -->\n`+
  // a visitor who picked another theme in the footer switcher goes back to it
  `<script>try{var t=localStorage.getItem('theme');if(t&&t!=='${t}'&&/^[a-z-]+$/.test(t))location.replace('/themes/'+t+'/'+location.hash)}catch(e){}</script>\n`+
  // the home copy names the site root as its address, whichever theme it shows
  src.slice(i).replace(/(<link rel="canonical" href=")[^"]*/,'$1'+SITE).replace(/(<meta property="og:url" content=")[^"]*/,'$1'+SITE)};

const arg=process.argv[2];
if(!arg){console.log(`Default theme: ${current()||'(none)'}\nThemes: ${themes.join(', ')}`);process.exit(0)}
if(arg==='--check'){const t=current();
 if(!t){console.error('index.html was not made by tools/set-default.mjs. Run: node tools/set-default.mjs <theme>');process.exit(1)}
 if(readFileSync(home,'utf8')!==build(t)){console.error(`index.html is out of date with themes/${t}/index.html. Run: node tools/set-default.mjs --sync`);process.exit(1)}
 console.log(`index.html matches themes/${t}/index.html`);process.exit(0)}
const t=arg==='--sync'?current():arg;
if(!t||!themes.includes(t)){console.error(`Unknown theme "${arg}". Themes: ${themes.join(', ')}`);process.exit(1)}
writeFileSync(home,build(t));
console.log(`Home page now shows the "${t}" theme (from themes/${t}/index.html).`);
