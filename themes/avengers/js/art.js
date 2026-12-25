// This theme's artwork for the shared sections: a hero figure on each skill card, and a portal behind each featured project.
// Original figures and shapes in the superhero-film style, not copies of any character.
const hero=i=>{const c=THEME.skills.colors[i],id='hf'+i;
 const body='<circle cx="40" cy="17" r="9"/><path d="M27 30 L53 30 L49 63 L31 63Z"/><path d="M32 62 L29 104 L37 104 L40 72 L43 104 L51 104 L48 62Z"/>';
 const armsDown='<path d="M27 31 L19 61 L25 62 L32 40Z"/><path d="M53 31 L61 61 L55 62 L48 40Z"/>';
 const x=[
  armsDown+'<rect x="34" y="14" width="12" height="3" rx="1.5" fill="#06070c" opacity=".7"/><circle cx="40" cy="42" r="4.5" fill="#fff"/><circle cx="40" cy="42" r="8" fill="#fff" opacity=".25"/>',
  '<path d="M23 30 L57 30 L51 64 L29 64Z"/><path d="M24 31 L12 56 L20 60 L31 42Z"/><path d="M56 31 L68 56 L60 60 L49 42Z"/><circle cx="15" cy="59" r="5"/><circle cx="65" cy="59" r="5"/>',
  '<path d="M27 30 Q16 70 18 104 L62 104 Q64 70 53 30Z" opacity=".45"/>'+armsDown,
  '<path d="M28 34 L1 18 L9 46 L28 48Z" opacity=".55"/><path d="M52 34 L79 18 L71 46 L52 48Z" opacity=".55"/>'+armsDown,
  '<path d="M27 31 L19 61 L25 62 L32 40Z"/><path d="M53 31 L64 12 L69 15 L57 38Z"/><circle cx="67" cy="9" r="6" fill="#fff" opacity=".9"/><circle cx="67" cy="9" r="11" fill="#fff" opacity=".2"/>',
  '<path d="M27 31 L19 61 L25 62 L32 40Z"/><path d="M53 31 L63 50 L58 53 L48 40Z"/><rect x="61" y="6" width="3.5" height="98" rx="1.5"/><path d="M58 6 L62.75 -2 L67.5 6Z"/>'];
 return `<svg viewBox="-2 -4 84 112" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="#1b1830"/></linearGradient></defs><ellipse cx="40" cy="105" rx="24" ry="3" fill="#000" opacity=".5"/><g fill="url(#${id})">${i===1?'<circle cx="40" cy="17" r="9"/><path d="M32 62 L29 104 L37 104 L40 72 L43 104 L51 104 L48 62Z"/>':body}${x[i]}</g><path d="M31 17 A9 9 0 0 1 40 8" stroke="#fff" stroke-width="1.5" fill="none" opacity=".6"/></svg>`};
const gate=w=>`<svg viewBox="0 0 300 300" aria-hidden="true"><defs><radialGradient id="pg"><stop offset="0" stop-color="#06070c"/><stop offset=".45" stop-color="#06070c"/><stop offset=".62" stop-color="${w}" stop-opacity=".55"/><stop offset="1" stop-color="${w}" stop-opacity="0"/></radialGradient></defs>
<circle cx="150" cy="150" r="148" fill="url(#pg)"/>
<g class="swirl">${Array.from({length:18},(_,j)=>{const a=j*20*Math.PI/180;return `<path d="M${(150+92*Math.cos(a)).toFixed(1)} ${(150+92*Math.sin(a)).toFixed(1)} A70 70 0 0 1 ${(150+100*Math.cos(a+.55)).toFixed(1)} ${(150+100*Math.sin(a+.55)).toFixed(1)}" stroke="${w}" stroke-width="${2+j%3}" fill="none" opacity="${(.35+(j%4)*.15).toFixed(2)}" stroke-linecap="round"/>`}).join('')}</g>
<g class="swirl2"><circle cx="150" cy="150" r="112" fill="none" stroke="${w}" stroke-width="1.5" stroke-dasharray="3 10" opacity=".7"/></g>
<circle cx="150" cy="150" r="84" fill="none" stroke="${w}" stroke-width="3"/>
<circle cx="150" cy="150" r="80" fill="#06070c"/>
<circle cx="150" cy="150" r="80" fill="${w}" opacity=".08"/></svg>`;
THEME.art.skill=hero;THEME.art.portal=gate;
