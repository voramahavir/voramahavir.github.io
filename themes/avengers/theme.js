// The Avengers theme: what the shared core (core/*.js) needs to know about this theme.
// Every theme defines THEME with this shape. See themes/README.md for the whole contract.
const THEME={
 id:'avengers',
 // One entry per section, in page order, matching SLOTS in core/core.js.
 // label: the nav text. color: the section accent. was: the section's old id, so old links still work.
 slots:[
  {label:'About',color:'#ffd23f',was:'mind'},
  {label:'Skills',color:'#b48cff',was:'power'},
  {label:'Experience',color:'#3ee08a',was:'time'},
  {label:'Projects',color:'#5cb8ff',was:'space'},
  {label:'Recognition',color:'#ff5a64',was:'reality'},
  {label:'Contact',color:'#ff9a3c',was:'soul'}],
 // The six stones visitors collect, one hidden in each section (js/hunt.js); the core doesn't use them.
 items:{noun:'stone',names:['Mind','Power','Time','Space','Reality','Soul']},
 // Skill cards: display order (indices into skills in content/profile.js), and each skill's accent and role line.
 skills:{order:[5,4,3,0,1,2],
  colors:['#b48cff','#ff5a64','#5cb8ff','#3ee08a','#ffd23f','#ff9a3c'],
  roles:['UI architecture','Services and APIs','Data design','Delivery pipeline','System design','Standards and mentoring']},
 // Artwork the core places on the page. This theme's scripts fill these in: skill(i) and portal(color) return SVG.
 art:{}
};
// Shorthands this theme's own scripts use: the stone colors (the section accents) and stone names.
const SC=THEME.slots.map(s=>s.color),SN=THEME.items.names;
