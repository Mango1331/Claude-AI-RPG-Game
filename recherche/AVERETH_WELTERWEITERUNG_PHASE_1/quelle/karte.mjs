// Eigenständiges Zeichenwerkzeug für das Forschungsblatt. Nur Node-Standardbibliothek.
import {width as W,height as H,areas,coast,borders,rivers,lakes,seats,margins,kmPerUnit} from './geografie.mjs';
import {writeFileSync} from 'node:fs';
import {deflateSync} from 'node:zlib';
import {crc32} from 'node:zlib';
let seed=91;
function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const rand=(a,b)=>a+(b-a)*rnd(), pick=a=>a[Math.floor(rnd()*a.length)], f=x=>+x.toFixed(2);
const pairs=a=>a.slice(1).map((b,i)=>[a[i],b]), dist=([x,y],[u,v])=>Math.hypot(x-u,y-v);
const pt=p=>p.map(f).join(','), d=a=>'M'+a.map(pt).join(' '), ring=a=>d(a)+'Z';
const makeLayer=(id,name,body,att='')=>'<g id="'+id+'" inkscape:groupmode="layer" inkscape:label="'+name+'" '+att+'>\n'+body+'\n</g>\n';
let defs='', out='', ink='';
function path(data,fill,stroke='none',sw=1,attr=''){
  return '<path d="'+data+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+f(sw)+'" '+attr+'/>\n';
}
const rect=(fill,w=W,h=H,x=0,y=0,att='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'" '+att+'/>\n';
const circle=(x,y,r,fill,att='')=>'<circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+f(r)+'" fill="'+fill+'" '+att+'/>\n';
function layer(id,name,att=''){out+=makeLayer(id,name,ink,att);ink=''}
function grad(id,colors,radial=false,angle='x1="0" y1="0" x2="0.35" y2="1"'){
  let type=radial?'radialGradient':'linearGradient';
  defs+='<'+type+' id="'+id+'" '+(radial?'':angle)+'>'+colors.map((c,i)=>'<stop offset="'+f(i/(colors.length-1))+'" stop-color="'+c.split('/')[0]+'" stop-opacity="'+(c.split('/')[1]||1)+'"/>').join('')+'</'+type+'>\n';
  return 'url(#'+id+')';
}
// Deterministische Verästelung. Bei den Flüssen bleiben alle Mündungspunkte erhalten.
function rough(points,k,limit=2){
  const res=[points[0]];
  function edge(a,b){
    let l=dist(a,b);
    if(l<limit){
      // Winzige Schleifen an spitzen Kaps beim Zeichnen zusammenziehen.
      const turn=([x,y],[u,v],[p,q])=>(u-x)*(q-y)-(v-y)*(p-x);
      for(let j=res.length-2;j>Math.max(0,res.length-55);j--){
        let p=res[j-1],q=res[j],t=res.at(-1);
        if(turn(p,q,t)*turn(p,q,b)<0&&turn(t,b,p)*turn(t,b,q)<0)res.length=j
      }
      res.push(b); return
    }
    let t=rand(.41,.59), q=rand(-k,k), dx=b[0]-a[0],dy=b[1]-a[1];
    let mid=[a[0]+t*dx-q*dy,a[1]+t*dy+q*dx];edge(a,mid);edge(mid,b);
  }
  for(const [a,b] of pairs(points))edge(a,b);
  return res;
}
function chains(names,map) {
  let res=[];
  for(const name of names){
    let a=name.startsWith('-')?map[name.slice(1)].toReversed():map[name];
    if(res.length && dist(res.at(-1),a[0])>0)throw Error('Lücke vor '+name);
    res.push(...(res.length?a.slice(1):a));
  }
  if(dist(res.at(-1),res[0]))throw Error('Ring offen');
  return res;
}
const poly=(a,k=.24,step=2)=>rough([...a,a[0]],k,step), map={};
for(const [name,pts] of Object.entries(coast))map[name]=rough(pts,.195,1.45);
for(const [name,pts] of Object.entries(borders))map[name]=rough(pts,.135,2.1);
// An gemeinsam genutzten Knoten laufen die Linien ohne Auslenkung ein.
for(let a of Object.values(map)){
  for(let turn=0;turn<2;turn++){
    let end=Math.min(13,Math.floor(a.length/3));
    for(let i=1;i<end;i++)a[i]=a[0].map((x,k)=>x+(a[end][k]-x)*i/end);
    a.reverse()
  }
}
const mainland=chains(Object.keys(coast),map);
const countries=Object.entries(areas).map(([id,seq])=>[id,chains(seq,map)]);
const waters=Object.entries(lakes).map(([id,a])=>[id,poly(a,.16,1.6)]);
function inside(x,y,points){
  let test=false;
  for(let i=1;i<points.length;i++){
    let [u,v]=points[i-1],[s,t]=points[i];
    if((v>y)!=(t>y)&&x<(s-u)*(y-v)/(t-v)+u)test=!test
  }
  return test;
}
const area=a=>pairs(a).reduce((k,[[x,y],[u,v]])=>k+(x*v-y*u)/2,0);
function simple(a,id){
  const cross=([x,y],[u,v],[p,q])=>(u-x)*(q-y)-(v-y)*(p-x);
  for(let i=1;i<a.length;i++){
    const p=a[i-1],q=a[i], x0=Math.min(p[0],q[0]),x1=Math.max(p[0],q[0]),y0=Math.min(p[1],q[1]),y1=Math.max(p[1],q[1]);
    for(let j=i+2;j<a.length;j++){
      const u=a[j-1],v=a[j];
      if(Math.min(u[0],v[0])>x1||Math.max(u[0],v[0])<x0||Math.min(u[1],v[1])>y1||Math.max(u[1],v[1])<y0)continue;
      if(cross(p,q,u)*cross(p,q,v)<0&&cross(u,v,p)*cross(u,v,q)<0)throw Error('Kreuzung '+id+': '+pt(p)+' / '+pt(u))
    }
  }
}
const landArea=area(mainland);
simple(mainland,'Küste');
if(Math.abs(countries.reduce((s,[,a])=>s+area(a),0)-landArea)>.01)throw Error('Flächensumme');
for(let [id,a] of [...countries,...waters])simple(a,id);
for(const [id,[x,y,,realm]] of Object.entries(seats))if(!inside(x,y,new Map(countries).get(realm)) || waters.some(([,a])=>inside(x,y,a)))throw Error(id);
for(let [id,[,a,end]] of Object.entries(rivers)){
  const target=id==='delta'?mainland:(rivers[end]?.[1]||lakes[end]||mainland);
  if(!target.some(p=>dist(p,a.at(-1))===0))throw Error('Mündung '+id);
}
console.table(countries.map(([id,a])=>[id,f(area(a)*kmPerUnit**2),f(area(a)/landArea*100)+' %']));
console.log('Festland',f(landArea*kmPerUnit**2),'km². Binnengewässer eingeschlossen.');
console.log('Breite, Höhe (km)',...[0,1].map(i=>{let b=mainland.map(p=>p[i]);return f((Math.max(...b)-Math.min(...b))*kmPerUnit)}));
// Vorgelagerte Schären nahe der Festlandküste
const skerries=[];
function oval(x,y,r,h,ang){
  const p=[];
  for(let i=0;i<13;i++){
    const a=2*Math.PI*i/13, u=Math.cos(a)*r*rand(.6,1.2),v=Math.sin(a)*h*rand(.7,1.3);
    p.push([x+u*Math.cos(ang)+v*Math.sin(ang),y+u*Math.sin(ang)-v*Math.cos(ang)])
  }return p
}
for(const [x,y,r,h,rot] of [[494,208,27,11,-.6],[536,191,15,7,-.9],[654,116,31,11,.5],[1227,230,31,9,-.77],[1270,184,19,9,-1],[1573,321,25,11,.75],[1632,360,12,7,.4],[1650,537,27,11,-.74],[1595,830,36,13,-.86],[1542,883,20,10,-.76],[1352,1128,20,6,-.9],[1065,1126,22,10,.4],[899,1050,18,8,-.4],[586,1102,30,10,.85],[528,1063,17,7,.74],[488,965,39,13,1.08],[384,877,23,11,-.55],[281,892,23,12,-.78],[139,767,25,11,1.05],[107,732,19,7,1.25],[191,394,29,12,-.83],[240,365,14,7,-.5],[270,289,26,12,.31]]){
  skerries.push(poly(oval(x,y,r,h,rot),.2,1.1));
  for(let i=0;i<8;i++){
    const u=x+rand(-56,56),v=y+rand(-46,46);
    if(Math.hypot(x-u,y-v)<r||inside(u,v,mainland)||u<53||v<53)continue;
    skerries.push(poly(oval(u,v,rand(1,6),rand(1,2.4),rot),.18,1));
  }
}
const shape=ring(mainland), islands=skerries.filter(ps=>ps.every(p=>!inside(...p,mainland))&&!ps.some(([x,y])=>y>1134&&x>730&&x<1010)).map(ring).join(''), oceanEdge=shape+islands;
defs+='<path id="shore" d="'+shape+'"/><path id="rocks" d="'+islands+'"/>';
const edge=(id,c,w,t)=>'<use xlink:href="#'+id+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" opacity="'+f(t)+'"/>\n';
defs+='<clipPath id="mainland">'+path(shape,'#fff')+'</clipPath>\n';
const clip='clip-path="url(#mainland)"';

// Rahmenfarben und flache Küstengewässer
const dark='#102736',gold='#e0b76b',pale='#ffedb9',sea='#205973';
const seaGrad=grad('sea',['#327a88','#22556b','#153d54','#0c2336'],true);
ink+=rect(seaGrad);
for(let w=134;w>12;w-=8)ink+=edge('shore',w>66?'#4bafad':'#86dec5',w,2.4/w);
for(let [w,c,t] of [[34,'#9bede1',.08],[18,'#8bd7c3',.25],[9,'#feefbe',.82]]){
  ink+=edge('shore',c,w,t)
}
for(let [w,c,t] of [[27,'#6fc4bd',.25],[9,'#a6d9bb',.4],[5,'#ffecb2',.85]]){
  ink+=edge('rocks',c,w,t)
}
let surf='';
for(let i=0;i<5500;i++){
 let x=rand(35,1765),y=rand(35,1215),l=rand(2,26);
 surf+='M'+f(x)+','+f(y)+'q'+f(l*.36)+' -1 '+f(l)+' 0';
}
ink+=path(surf,'none','#d2f2d5',.7,'opacity=".13"');
for(let i=0;i<140;i++){
 let x=rand(43,1710),y=rand(45,1200);
 ink+='<g transform="translate('+pt([x,y])+') scale('+f(rand(.5,1.3))+')" opacity=".25">'+path('M0 0q5 1 11 -3 4 4 10 1 4 3 12 1 M6 4q6 -2 17 0','none','#b8e3d2',1)+'</g>';
}
ink+=path(oceanEdge,'#c7c78c','#143d45',3);
layer('ocean','01 · Randmeere und Schären');
const palettes=[
  ['#abd0d3','#e4e6d3','#bec7b5'], ['#679774','#a4c67f','#6f9e6d'],
  ['#b2cfa0','#d3da99','#98b690'], ['#e1c780','#f7dd93','#d6ae5b'],
  ['#d79b65','#edad73','#bd7456'], ['#ab927f','#ddbb9e','#ac8c81'],
  ['#b9b385','#dfce90','#c09464']
];
countries.forEach(([id,a],i)=>{
  let colour=grad('ground'+i,palettes[i]);
  const kind=margins.includes(id)?'margin':'realm';
  ink+=path(ring(a),colour,palettes[i][2],.55,'id="'+id+'" data-area-kind="'+kind+'" data-atlas-level="2"');
});
layer('territories','02 · Reiche und unabhängige Randgebiete');
const bodyBefore=out;
function political(){
  let b=Object.keys(borders).map(k=>d(map[k])).join('');
  return path(b,'none','#592d20',9,'opacity=".24"')+path(b,'none','#fff1ac',5.9)+path(b,'none','#723522',3.3,'stroke-dasharray="11 4"');
}
const waterFill=grad('lake',['#144e65','#25718a','#4fa5a2']);
const channel={};
function hydrology(){
 let z='';
 for(let [name,[width,pts]] of Object.entries(rivers)){
   let a=rough(pts,.135,2.1);channel[name]=a;
   const v=a.map(([x,y],i)=>{
      const [u,v]=a[Math.max(0,i-1)], [s,t]=a[Math.min(a.length-1,i+1)];
      const l=dist([u,v],[s,t])||1, w=(.38+.62*Math.sqrt(i/a.length))*width*.5;
      return [(v-t)*w/l,(s-u)*w/l]
   });
   const side=sign=>a.map(([x,y],i)=>[x+sign*v[i][0],y+sign*v[i][1]]);
   const river=ring(side(1).concat(side(-1).reverse()));
   z+='<g id="river-'+name+'">'+path(river,'#1b6380','#23738d',.54)+path(d(a),'none','#86d3cb',width*.23,'opacity=".85"')+'</g>\n';
 }
 for(let [name,a] of waters){
    z+=path(ring(a),waterFill,'#22576a',2,'id="lake-'+name+'"')+path(ring(a),'none','#98ddd0',.95);
 }
 return z;
}
const water=hydrology();
if(process.argv.includes('--pruefen')){
  const realms=Object.keys(areas).filter(id=>id.startsWith('realm.'));
  if(realms.length!==5 || margins.length!==2 || new Set([...realms,...margins]).size!==7 ||
     countries.length!==7 || !margins.every(id=>areas[id]))throw Error('Atlasflächen');
  const valedorn=areas['realm.valedorn_crown'];
  if(!valedorn.includes('va') || !areas['realm.ashen_scale_dominion'].includes('-va') ||
     valedorn.some(k=>coast[k.replace(/^-/, '')]))throw Error('Grenzen Valedorns');
  for(const arm of [channel.crown,channel.delta]){
    if(!coast.south.some(p=>dist(p,arm.at(-1))===0))throw Error('Crownwash-Mündung');
  }
  const seat=seats['loc.crownheart'];
  if(dist(channel.alder.at(-1),seat)!==0 || !channel.crown.some(p=>dist(p,seat)===0))throw Error('Crownheart');
  console.log('Fünf Reiche, zwei unabhängige Randgebiete, Grenzen Valedorns und Crownheart am Zusammenfluss geprüft.');
  const cross=([x,y],[u,v],[p,q])=>(u-x)*(q-y)-(v-y)*(p-x);
  for(const [id,a] of Object.entries(channel)){
    simple(a,id);
    for(let p of a.slice(1,-1)){
      if(!inside(...p,mainland)||waters.some(([,b])=>inside(...p,b)))throw Error('Gewässerverlauf '+id+' '+pt(p));
    }
    for(const [name,b] of Object.entries(channel)){
      if(id>=name)continue;
      for(let [p,q] of pairs(a))for(let [u,v] of pairs(b)){
        if(cross(p,q,u)*cross(p,q,v)<0&&cross(u,v,p)*cross(u,v,q)<0)throw Error('Flusskreuzung '+id+' / '+name)
      }
    }
  }
  for(const [id,a] of waters){
    if(!a.every(p=>inside(...p,mainland)))throw Error('Seelage '+id);
    if(!Object.values(channel).some(b=>a.some(p=>dist(p,b[0])===0)))throw Error('See ohne Abfluss '+id);
  }
  console.log(Object.keys(channel).length+' Flusszüge, '+waters.length+' Seen und '+Object.keys(seats).length+' Sitzlagen geprüft.');
  process.exit(0);
}
const suffix=makeLayer('borders','07 · Politische Grenzen',political())+makeLayer('waters','08 · Ströme und Seen',water,clip);
const coastLine=edge('shore','#0c3640',2.55,1)+edge('shore','#ffe3a3',1.14,1);
function caps(x,y,kind,size=1){
 let art=circle(0,0,18,'#fff2b1','stroke="#4a281d" stroke-width="1.7"');
 if(kind==='capital'){
  art+=circle(0,0,15,'#712c24','stroke="#b47638" stroke-width="1.5"')+
       path('M-10 -5L-5 -2 0 -9 5 -2 10 -5 7 4H-7ZM-7 6H7V8H-7Z','#ffdf77','#fff4ba',.9);
 }else{
  art+=path('M0 -21L21 0 0 21 -21 0Z','#123d3b','#412726',1.5)+path('M0 -17L17 0 0 17 -17 0Z','none','#ffda7d',1.6)+
       path('M0 -13Q2 -2 12 0Q2 2 0 13Q-2 2 -12 0Q-2 -2 0 -13','#ffec93','#fff2c0',1)
 }
 return '<g transform="translate('+pt([x,y])+') scale('+size+')">'+art+'</g>';
}
const font="Liberation Serif, Times New Roman, serif";
function text(x,y,label,size,fill,halo='none',sw=0,space=0,weight=400,angle=0,extra=''){
 const attrs='transform="translate('+pt([x,y])+') rotate('+angle+')" style="font-family:'+font+';font-size:'+size+'px;font-weight:'+weight+';letter-spacing:'+space+'px;text-anchor:middle;paint-order:stroke fill;'+extra+'"';
 return '<text '+attrs+' fill="'+fill+'" stroke="'+halo+'" stroke-width="'+sw+'">'+label+'</text>\n';
}
let labels='',centers='';
for(const [x,y,a,b,size,tilt] of [[321,546,'VERDANT','FANG COURT',30,-5],[613,426,'CAELRETH','',35,-7],[957,477,'VALEDORN','CROWN',39,0],[1352,411,'ASHEN SCALE','DOMINION',34,5],[1216,790,'DUSKREACH','',33,4]]){
 let lines='';
 for(let [k,t] of [a,b].entries())if(t)lines+=text(0,(k===0?0:size+1),t,size,'#31221d','#fff3c8',5.3,2.7,700);
 labels+='<g transform="translate('+pt([x,y])+') rotate('+tilt+')">'+lines+'</g>';
}
for(const [id,[x,y,name,,kind]] of Object.entries(seats)){
 const [dx,dy]=({'Thornheart':[0,45],'Asterhall':[-13,46],'Crownheart':[10,-44],'Blackgate':[0,-30],'Cinder Throne':[0,-31]})[name];
 centers+='<g id="'+id+'">'+caps(x,y,kind)+text(x+dx,y+dy,name,25,'#271d1b','#fff1bd',4,.45,700)+'</g>';
}
let landscape='';
for(let [x,y,word,s,tilt,sp,river] of [
 [904,238,'Rimewall',22,-5,4],[322,474,'Rainwood',21,-13,2.8],
 [591,528,'Glassmere',18,-3,.5,2],[589,806,'Mereflow',18,-64,1,1],
 [832,521,'Alder',20,49,1.4,1],[949,813,'Crownwash',18,-60,1,1],
 [965,395,'Honeyfields',21,3,2],[1473,657,'Emberback',20,42,2],
 [1126,877,'Greywater',19,65,1,1],[1285,1014,'Long Fen',20,-9,2],
 [758,970,'Saltgrass Downs',22,-10,2.3],[1034,694,'Reedmere',16,-20,.4,1]
]){
  landscape+=text(x,y,word,s,river===2?'#ffffdd':river?'#144766':'#463d28',river===2?'#13435b':'#f6e5bb',river===2?3:2.9,sp,600,tilt,'font-style:italic;');
}
for(let [x,y,word,s,tilt] of [[94,465,'VEIL SEA',22,-66],[1427,125,'PALE SEA',24,5],[1702,563,'EMBER SEA',22,76],[875,1168,'SUMMER SEA',23,2]]){
 landscape+=text(x,y,word,s,'#badbd5','#143747',2.1,5,400,tilt,'font-style:italic;')
}
const words=makeLayer('names','10 · Landschaften und Meere',landscape)+makeLayer('realms','11 · Reichsnamen',labels)+makeLayer('seats','12 · Hauptstädte und Sitze',centers);
function svg(file,body){
  const art='<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" xmlns:xlink="http://www.w3.org/1999/xlink" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'" stroke-linejoin="round" stroke-linecap="round" xml:lang="de">\n<title>Avereth · Die fünf Reiche</title>\n<desc>Kontinententwurf. Die alten Wälder des Court liegen westlich von Caelreth. Valedorn nimmt die Mitte ein. Im Osten erhebt sich das Dominion über den südöstlichen Marken von Duskreach. Valedorn grenzt unmittelbar an das Dominion und besitzt keine Küste. Crownheart liegt am Zusammenfluss von Alder und Crownwash. Die unabhängigen Randgebiete im Norden und Süden sind keine weiteren Länder.</desc>\n<defs>\n'+defs+'</defs>\n'+body+'</svg>\n';
  writeFileSync(new URL('../'+file+'.svg',import.meta.url),art)
}

// Messingrahmen, Windrose und Schrift
const metal=grad('metal',['#fff0af','#edc773','#b78743','#ecd08e']);
function star(r,ri,count=4){
 return ring(Array.from({length:count*2},(_,i)=>{let a=i*Math.PI/count;return [Math.sin(a)*(i%2?ri:r),-Math.cos(a)*(i%2?ri:r)]}))
}
function put(x,y,content,a=0,scale=1){return '<g transform="translate('+pt([x,y])+') rotate('+a+') scale('+scale+')">'+content+'</g>\n'}
function filigree(x,y,s){
 let wing=path('M12 0C48 0 42 -18 67 -8S112 0 127 -3Q105 6 79 0C55 -4 73 -18 87 -5M21 0Q33 6 51 3Q36 11 21 0M112 0L150 0','none',gold,1.3)+path('M35 0Q47 -7 53 -5Q53 -1 35 0 M128 0L138 -2 163 0 138 2Z',gold);
 return put(x,y,wing+'<g transform="scale(-1 1)">'+wing+'</g>'+path(star(14,4),pale,gold,.75),0,s)
}
ink+=filigree(290,87,.94)+text(290,163,'AVERETH',76,metal,'#0c1a28',4.5,8,400)+
  text(290,198,'DIE FÜNF REICHE',19,'#ffecbb',dark,2,4.8,400)+filigree(290,225,.55);
let rose=circle(0,0,93,'#0c2637','stroke="#ad935c" stroke-width="1" opacity=".8"');
for(let r of [90,81,75,60,55,24,20])rose+=circle(0,0,r,'none','stroke="'+gold+'" stroke-width="'+(r===81?2:1)+'"');
for(let i=0;i<64;i++){
 rose+=put(0,0,path('M0 -89V-'+(i%4?85:76),'none',gold,i%4?.9:2),i*360/64)
}
for(let i=0;i<16;i++){
 let n=i%2?52:i%4?73:98;
 rose+=put(0,0,path('M-10 -11L0 -'+n+'L10 -11 0 0Z',i%2?'#8f875d':pale,dark,1.5)+path('M0 -'+n+'L9 -11 0 0Z',i%2?'#346073':'#b37a36'),i*22.5)
}
rose+=circle(0,0,14,dark,'stroke="'+gold+'" stroke-width="2.3"')+path(star(12,4),metal);
for(const [x,y,t] of [[0,-108,'N'],[115,8,'O'],[0,123,'S'],[-115,8,'W']])rose+=text(x,y,t,24,pale,dark,1);
ink+=put(212,1039,rose,-0,.94);
ink+=filigree(1576,968,.81)+filigree(1576,1148,.81);
for(let [i,t] of ['Hauptstadt','Herrschaftssitz','Reichsgrenze'].entries()){
 let y=1012+i*46;
 ink+=i===2?path('M1461 '+y+'h38','none',pale,5)+path('M1461 '+y+'h38','none','#913d26',3,'stroke-dasharray="9 3"'):caps(1480,y,i===0?'capital':'seat',.82);
 ink+=text(1516,y+7,t,23,'#fff0c4',dark,1.5,.4,400,0,'text-anchor:start;')
}
layer('cartouche','13 · Titel, Windrose und Zeichenschlüssel');
ink+=rect('none',W-22,H-22,11,11,'stroke="#071825" stroke-width="22"');
for(let [i,w] of [[11,2],[18,1],[24,3],[29,.9]])ink+=rect('none',W-2*i,H-2*i,i,i,'stroke="'+metal+'" stroke-width="'+w+'"');
const scroll=path('M21 142V21H142C86 22 51 51 45 67S54 89 65 78C80 59 51 42 46 72 M21 142Q24 87 49 64M29 36H99L66 48M36 29V99L48 66','none',gold,1.6)+
  path('M17 17Q21 39 15 50L24 45 28 29 45 24 50 15Q39 21 17 17M33 33L41 58 47 45 58 41Z',metal)+
  put(73,73,path(star(16,3),metal))+put(24,156,path(star(9,4),pale))+put(156,24,path(star(9,4),pale));
for(let [x,y,a] of [[0,0,0],[W,0,90],[W,H,180],[0,H,270]])ink+=put(x,y,scroll,a);
for(let [x,y,a] of [[W/2,24,0],[W-24,H/2,90],[W/2,H-24,180],[24,H/2,270]]){
 ink+=put(x,y,path('M-108 0H-38L0 -14 38 0H108L38 4 0 20 -38 4Z',dark,gold,2)+path('M-71 0H-21L-9 -5 -14 0 -9 5 -21 1ZM71 0H21L9 -5 14 0 9 5 21 1Z',gold)+path(star(14,4),pale),a)
}
layer('frame','14 · Messingrahmen');
const finalPart=makeLayer('coast','09 · Küstensaum',coastLine)+words+out.slice(bodyBefore.length);
out=bodyBefore;
if(process.argv.includes('--grenzen')){
  svg('Grenzstudie',out+suffix+finalPart);
  process.exit(0);
}
// Handgezeichnete Reliefzeichen mit gemeinsamem Licht aus Nordwesten.
// Die Kulisse wird unabhängig vom Hoheitsgebiet angelegt.
function glyph(id,art){defs+='<g id="'+id+'">'+art+'</g>\n'}
function stamp(id,x,y,rx,ry,alpha=1){
 return '<use xlink:href="#'+id+'" transform="translate('+pt([x,y])+') scale('+pt([rx,ry])+')" opacity="'+f(alpha)+'"/>\n'
}
function haze(x,y,rx,ry,col,opacity=1,angle=0){
 if(!clouds.has(col)){
    grad('mist'+col.slice(1),[col,col+'/.74',col+'/.31',col+'/0'],true);clouds.add(col);
 }
 return '<ellipse transform="translate('+pt([x,y])+') rotate('+angle+')" rx="'+f(rx)+'" ry="'+f(ry)+'" opacity="'+f(opacity)+'" fill="url(#mist'+col.slice(1)+')"/>\n'
}
const clouds=new Set();
for(let [x,y,rx,ry,c,o,tilt] of [
 [845,175,357,135,'#f3ffff',.97,0],[570,305,245,80,'#8eac98',.7,-10],
 [925,599,180,270,'#ffe294',.72,0],[910,871,131,144,'#84a25c',.72,35],
 [636,726,180,112,'#c6c07e',.73,-48],[574,528,133,156,'#b5cd86',.67,0],
 [1228,990,161,96,'#879c70',.84,20],[1173,838,122,114,'#a5a779',.82,20],
 [1422,488,248,173,'#f8cb7c',.65,0],[1488,723,125,155,'#934b31',.67,-28],
 [1133,407,112,175,'#a47548',.65,0],[626,1091,187,78,'#dca460',.52,0],
 [921,985,99,66,'#b4b983',.74,22],[315,564,121,186,'#53874f',.7,30]
])ink+=haze(x,y,rx,ry,c,o,tilt);
// Kleine Trockenterrassen, Heiden und Wiesen
for(let i=0;i<870;i++){
  const x=rand(110,1660),y=rand(60,1120),r=rand(6,46);
  const c=pick(['#653918','#fff6c1','#236944','#815025','#fff4ba']);
  ink+=path(ring(oval(x,y,r,r*.49,rand(-.7,.7))),c,'none',1,'opacity="'+f(rand(.02,.087))+'"')
}
for(let i=0;i<2;i++){
 let a='';
 for(let j=0;j<3200;j++){
   let x=rand(123,1650), y=rand(57,1140), l=rand(2,15);
   a+='M'+pt([x,y])+'q'+pt([l*.6,rand(-3,0)])+' '+pt([l,rand(-1,1)]);
 }
 ink+=path(a,'none',i?'#635332':'#fff9c8',i?.7:1.1,'opacity="'+(i?.18:.45)+'"')
}
const mountainRanges=[ // x, Grundlinie, Höhe. Die Basis wird an mehreren Punkten variiert.
 ['snow',[[425,342,22],[503,323,44],[583,309,41],[640,287,68],[695,275,37],[755,266,46],[823,298,72],[877,293,39],[936,284,57],[987,305,55],[1065,282,66],[1124,303,43]]],
 ['snow',[[766,205,28],[809,171,47],[864,162,20]]],
 ['snow',[[936,157,24],[966,184,39],[1002,189,12]]],
 ['slate',[[747,354,25],[732,406,38],[709,446,17]]],
 ['slate',[[500,344,30],[490,375,18],[457,413,37],[427,456,31]]],
 ['slate',[[471,663,22],[486,728,39],[439,762,28],[392,764,24]]],
 ['slate',[[725,583,19],[720,628,28],[748,683,54],[723,741,32],[717,787,22]]],
 ['brown',[[1077,323,25],[1116,378,48],[1134,429,22],[1144,470,34],[1128,537,49],[1105,571,24]]],
 ['brown',[[851,802,20],[819,813,37],[745,856,23],[658,868,27],[631,902,16]]],
 ['brown',[[558,751,12],[517,791,34],[509,834,17]]],
 ['fire',[[1417,302,38],[1379,334,47],[1323,347,65],[1282,382,32]]],
 ['fire',[[1241,422,24],[1232,495,59],[1254,543,75],[1279,587,41],[1316,639,66],[1372,682,42],[1427,742,61],[1473,799,25]]],
 ['fire',[[1471,447,32],[1481,493,67],[1518,529,27]]],
 ['brown',[[1332,805,16],[1385,833,31],[1444,859,22]]]
];
const shades={
 snow:['#344756','#fcf6db','#7c9a9e','#49606b','#b6c4ac','#f9fcff'],
 slate:['#424639','#f8e2a2','#867d55','#535647','#aca677','#fff4ca'],
 brown:['#68472c','#ffdc91','#be8242','#80512f','#d2a062','#ffebac'],
 fire:['#462e29','#eba562','#925139','#51322b','#bf7042','#ffbc66']
};
for(const [id,[edge,sun,shade,deep,midtone,light]] of Object.entries(shades)){
 for(let n=0;n<6;n++){
  let h=n===5, top=rand(-6,4),l=h?-9:top,r=h?9:top;
  let left=[[-33,0],[-26,-6],[-20,rand(-14,-9)],[-16,-13],[-12,-22],[l,-34]],
      right=[[r,-34],[12,-24],[15,-24],[20,-13],[24,-12],[28,-5],[36,0]];
  if(h){left[4][0]=-14;right[1][0]=15;right[2][0]=17}
  let a=rough(left,.17,2.4),b=rough(right,.17,2.4),ridge=rough([[(l+r)/2,-34],[-1,-26],[3,-22],[-4,-13],[0,-12],[-8,-2]],.2,1.9);
  let fill=path('M-34 0L-14 -4L30 -6 46 2 28 5 17 4 9 7 -14 5Z',edge,'none',0,'opacity=".26"')+
       path(ring([...a,...b,[19,3],[8,1],[0,4],[-14,1]]),sun)+
       path(ring([...ridge,...[[6,2],[13,-1],[24,2]],...b.toReversed()]),shade)+
       path('M-7 -2L9 -21 7 -15 20 -4 9 -9 16 -1 4 -8 3 -5 -1 -7Z M17 -21L21 -13 24 -12 28 -5 33 -1 24 -5 25 -3 19 -8Z',deep)+
       path('M-29 -2L-15 -16 -18 -9 -9 -14 -16 -6 -11 -7 -19 -1Z M-17 -2L-4 -21 -7 -10 -10 -6Z',midtone);
  if(!h)fill+=path('M'+pt([l,-34])+'L-12 -20 -6 -24 -8 -18 -1 -26 1 -21 3 -25 10 -21Z',light);
  fill+=path(d(a)+d(b)+d(ridge),'none',edge,1.1)+path('M-26 0l11 -2m-5 4l13 -2M7 2l9 -2m-2 4l14 -1','none',edge,.63);
  for(let i=0;i<9;i++){
     let x=rand(2,16),y=rand(-18,-5);
     fill+=path('M'+pt([x,y])+'l'+pt([rand(3,8),rand(3,6)]),'none',edge,.54)
  }
  if(h)fill+=path('M-10 -34Q0 -38 10 -34Q0 -29 -10 -34Z','#481c1c',edge,1)+path('M-7 -34Q-1 -32 7 -34L0 -35Z','#ffcf69')+path('M-1 -32L4 -28 0 -26 8 -22','none','#ff702b',1.8);
  glyph(id+n,fill)
 }
}
let peaks=[],hills=[];
for(let [type,chain] of mountainRanges){
 for(let [[x,y,h],[u,v,w]] of pairs(chain)){
   let count=Math.max(1,Math.round(Math.hypot(x-u,y-v)/((h+w)*.29)));
   for(let j=0;j<count;j++){
     let a=j/count,px=x+a*(u-x),py=y+a*(v-y),size=(h+a*(w-h))*rand(.75,1.12);
     ink+=haze(px,py-size*.35,size*2.7,size*1.35,shades[type][3],.48);
     peaks.push([type,px,py,size,Math.floor(rand(0,5))]);
     for(let q=0;q<3;q++){
       let s=size*rand(.32,.68);
       peaks.push([type,px+rand(-size,size),py+rand(-size*.32,size*.33),s,Math.floor(rand(0,5))]);
     }
   }
 }
}
peaks.push(['fire',1285,550,83,5],['fire',1379,345,63,5],['fire',1432,737,65,5],['fire',1492,493,48,5]);
const woods=[// Zentrum, Ausdehnung, Dichte, Art und Richtung
 [307,450,86,59,135,0,-12],[225,533,82,94,189,0,17],[397,493,52,98,122,0,24],
 [327,576,148,97,292,0,-23],[249,677,73,102,183,0,10],[386,680,51,60,78,0,0],
 [299,759,120,51,140,0,-11],[459,525,41,108,66,1,16],[535,328,66,49,66,1,26],
 [357,371,96,44,55,1,-32],[617,267,116,31,76,1,-8],[704,346,75,27,64,1,-9],
 [682,562,41,42,38,2,-44],[564,633,54,32,51,2,21],[509,696,80,40,44,0,27],
 [611,819,78,46,87,1,-28],[742,467,45,57,51,1,-15],[860,301,109,33,86,1,-8],
 [1025,320,99,34,89,1,-13],[813,514,31,62,39,2,8],[925,625,31,109,38,2,-27],
 [1080,575,78,49,89,2,-20],[806,696,68,35,48,2,19],[889,770,63,30,39,2,-31],
 [1076,754,59,41,53,0,-24],[1253,739,82,51,109,1,17],[1312,833,69,27,38,0,4],
 [1341,908,58,50,59,0,-13],[1193,944,54,42,23,2,22],[1488,395,61,24,24,3,38],
 [1216,585,43,82,57,3,2],[1561,615,71,24,35,3,0],[1339,568,29,53,19,3,-17],
 [635,931,42,27,31,2,12],[976,976,65,29,33,2,17],[1101,210,56,35,36,1,-32]
];
for(let [i,[shade,body,sun]] of [['#163e36','#427c4b','#a1b950'],['#1b3d3b','#356457','#80a572'],['#464728','#7c8b3c','#d2c75e'],['#593123','#994929','#e68a40']].entries()){
 let trunk=path('M-5 0Q1 3 10 0L1 -3Z',shade,'none',1,'opacity=".59"')+path('M0 0v-7','none','#442819',1.7);
 glyph('leaf'+i,trunk+path('M-4 -4Q-9 -6 -6 -10Q-6 -15 -3 -14Q1 -20 5 -13Q8 -12 7 -8Q8 -4 3 -4L0 -3Z',body,shade,1.2)+path('M-6 -9Q-6 -15 -3 -14Q0 -18 3 -14L-1 -12 0 -10 -4 -11Z',sun)+path('M-4 -6L0 -4 5 -10 6 -6 3 -4 -2 -3Z',shade));
 glyph('pine'+i,trunk+path('M-7 -4L-3 -10H-5L-2 -15H-4L0 -23 4 -15H2L6 -10H4L8 -4 1 -2Z',body,shade,1.2)+path('M0 -21L-3 -15 -1 -16 -5 -10 -1 -12 -6 -5 -1 -8Z',sun)+path('M3 -12L2 -8 7 -4 0 -3 1 -7Z',shade))
}
const trees=[];
for(let [x,y,w,h,n,t,r] of woods){
 let col=['#1b5b3e','#375e43','#637730','#a64f27'][t];
 ink+=haze(x,y,w*1.4,h*1.4,col,.76,r);
 for(let i=0;i<n;i++){
   let a=rand(0,6.28),l=Math.sqrt(rnd()),u=w*Math.cos(a)*l,v=h*Math.sin(a)*l,
       px=x+u*Math.cos(r*.01745)-v*Math.sin(r*.01745),py=y+u*Math.sin(r*.01745)+v*Math.cos(r*.01745);
   if(i%4===0)ink+=haze(px,py,rand(12,37),rand(10,25),col,.52);
   if(l>.83&&rnd()<.44)continue;
   if(peaks.some(([,a,b,k])=>Math.hypot(a-px,(b-py-k*.38)*1.5)<k*.68))continue;
   trees.push([px,py,(rnd()<[.24,.94,.18,.79][t]?'pine':'leaf')+t,rand(.46,.93)])
 }
}
layer('terrain','03 · Hänge, Talgründe und Waldsäume',clip);

glyph('hill',path('M-16 0Q-10 -1 -4 -7Q0 -11 4 -7Q11 -2 17 0Z','#f3d288')+path('M0 -8Q2 -9 6 -5L17 0 3 -2 4 -1 -2 -1Z','#8d623b')+path('M-16 0Q-10 -1 -4 -7Q0 -11 4 -7Q11 -2 17 0M6 -2l4 2 M-4 2h13','none','#62482e',1.25));
glyph('fen',path('M-13 0h8M3 0H19M-7 4H7M-2 0L-5 -7M0 0L1 -10M2 0l4 -6M-5 -8v-2M1 -10v-4','none','#414525',1.45)+path('M-12 2H-5M9 2h8M-5 6H2','none','#ecdfa3',1));
for(let [x,y,w,h,n] of [[508,436,44,33,12],[595,380,58,27,19],[691,580,27,35,15],[649,719,71,37,14],[807,397,28,47,14],[798,665,27,43,9],[1067,423,44,40,9],[1022,611,54,24,14],[1020,781,51,30,9],[1229,852,26,26,9],[1266,630,65,41,11],[1401,607,52,21,11],[1551,466,38,44,15],[620,991,50,16,5],[751,1008,57,38,15],[1039,1006,52,28,10],[1123,920,20,36,9],[760,186,58,14,9],[1005,236,48,17,6]]){
 for(let i=0;i<n;i++)hills.push([x+rand(-w,w),y+rand(-h,h),rand(.4,1.05)])
}
for(let [x,y,size] of hills.sort((a,b)=>a[1]-b[1]))ink+=stamp('hill',x,y,size,size*rand(.7,1.4),.84);
for(let [x,y,w,h,n] of [[1269,1003,65,65,44],[1123,820,38,21,14],[1071,705,33,26,11],[842,594,37,27,10],[810,613,37,29,17],[270,718,43,18,14],[899,923,48,30,19],[787,906,43,32,12]]){
  ink+=haze(x,y,w*1.6,h*1.4,'#548679',.48);
  for(let i=0;i<n;i++){
    let a=rand(0,6.28),l=Math.sqrt(rnd()),rx=x+l*w*Math.cos(a),ry=y+l*h*Math.sin(a);
    ink+=stamp('fen',rx,ry,rand(.37,.95),rand(.49,.95),.83);
  }
}
layer('lowland','04 · Hügel, Auen und Moore',clip);
for(let [x,y,id,s] of trees.sort((a,b)=>a[1]-b[1]))ink+=stamp(id,x,y,s,s,.94);
layer('woods','05 · Laubwald und Nadelwald',clip);
for(let [type,x,y,s,i] of peaks.sort((a,b)=>a[2]-b[2])){
 ink+=stamp(type+i,x,y,s/34*rand(.81,1.1),s/34);
}
// Kleiner, nach Osten ausgebrochener Calderarand und Terrassen von Cinder Throne
ink+=haze(1372,533,57,38,'#722f1b',.59);
for(let a=.46;a<5.96;a+=.29){
 const x=1372+Math.cos(a)*44,y=534+Math.sin(a)*26,k=rand(.24,.43);
 ink+=stamp('fire'+Math.floor(rand(0,5)),x,y,k,k,1)
}
for(let [x,y,t] of [[1217,315,'fire'],[1509,367,'brown'],[1322,689,'fire'],[1126,250,'snow'],[565,270,'snow'],[944,141,'snow'],[639,1023,'brown'],[892,837,'brown']]){
 for(let i=0;i<6;i++)ink+=stamp(t+i%4,x+rand(-27,27),y+i*4,rand(.37,.68),rand(.29,.64),.8)
}
// Windrippen und alte Strandwälle in den flachen Südlanden
for(let [x,y] of [[689,923],[764,1042],[656,1015],[1021,927],[956,963],[615,1031],[860,986]]){
 for(let i=0;i<6;i++){
   let l=rand(10,32);
   ink+=put(x+rand(-31,25),y+i*3,path('M0 0q'+f(l/2)+' -7 '+f(l)+' -2','none',i%2?'#7a5927':'#fff4bf',1.22,'opacity=".66"'),-13);
 }
}
layer('relief','06 · Gebirge und Vulkane',clip);
// Die feine Körnung liegt separat über den Flächen.
function grainTile(){
 const n=512, field=new Float32Array(n*n);
 // Periodisch interpolierte Zufallsfelder, vom Faserpunkt bis zur Aquarelllasur.
 for(let w=2;w<=n;w*=2){
  let a=Float32Array.from({length:w*w},()=>rand(-1,1));
  const get=(x,y)=>a[(x%w)+(y%w)*w];
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    let u=x*w/n,v=y*w/n,i=Math.floor(u),j=Math.floor(v),t=u-i,s=v-j;
    field[x+y*n]+=((1-t)*((1-s)*get(i,j)+s*get(i,j+1))+t*((1-s)*get(i+1,j)+s*get(i+1,j+1)))*(w===n?1.8:.61);
  }
 }
 const data=Buffer.alloc(n*(n+1));
 for(let y=0;y<n;y++)for(let x=0;x<n;x++)data[y*(n+1)+x+1]=Math.max(0,Math.min(63,Math.round(32+field[x+y*n]*8)));
 const num=x=>{let b=Buffer.alloc(4);b.writeUInt32BE(x);return b};
 function chunk(tag,bytes=Buffer.alloc(0)){
   const content=Buffer.concat([Buffer.from(tag),bytes]);return Buffer.concat([num(bytes.length),content,num(crc32(content))])
 }
 const rgb=Buffer.from(Array.from({length:64},(_,i)=>i<32?[34,16,2]:[255,242,179]).flat());
 const alpha=Buffer.from(Array.from({length:64},(_,i)=>Math.abs(i-32)*2.6));
 return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',Buffer.concat([num(n),num(n),Buffer.from([8,3,0,0,0])])),chunk('PLTE',rgb),chunk('tRNS',alpha),chunk('IDAT',deflateSync(data)),chunk('IEND')]).toString('base64');
}
defs+='<pattern width="360" height="360" id="grain" patternUnits="userSpaceOnUse"><image width="360" height="360" xlink:href="data:image/png;base64,'+grainTile()+'"/></pattern>';
ink+=rect('url(#grain)',W,H,0,0,'opacity=".72"');
layer('grain-overlay','06b · Papierkorn');
svg('Avereth',out+suffix+finalPart);
