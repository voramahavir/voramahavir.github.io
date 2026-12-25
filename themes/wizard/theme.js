// The wizard theme: a candlelit library at night. Same content as every theme; its own wording, colors,
// type, art, sound, intro and 3D hero (see js/).
const THEME={
 id:'wizard',
 // the same portrait, lifted off its white backdrop onto candlelight (made from photos/mahavirvora.jpg)
 photo:{src:'photos/mahavirvora-wizard.webp'},
 slots:[
  {label:'About',color:'#e3c06a'},
  {label:'Skills',color:'#b9a2f2'},
  {label:'Experience',color:'#7fd3a2'},
  {label:'Projects',color:'#8fbaf2'},
  {label:'Recognition',color:'#f19a7b'},
  {label:'Contact',color:'#ee9cbc'}],
 skills:{order:[5,4,3,0,1,2],
  colors:['#8fbaf2','#f19a7b','#7fd3a2','#e3c06a','#b9a2f2','#ee9cbc'],
  roles:['UI architecture','Services and APIs','Data design','Delivery pipeline','System design','Standards and mentoring']},
 art:{}
};
