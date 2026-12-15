// Eigenständiges Zeichenwerkzeug für das Forschungsblatt. Nur Node-Standardbibliothek.
import {width as W,height as H,areas,coast,borders,rivers,lakes,seats} from './geografie.mjs';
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
console.table(countries.map(([id,a])=>[id,f(area(a)*1.25**2),f(area(a)/landArea*100)+' %']));
console.log('Festland',f(landArea*1.25**2),'km². Binnengewässer eingeschlossen.');
console.log('Breite, Höhe (km)',...[0,1].map(i=>{let b=mainland.map(p=>p[i]);return f((Math.max(...b)-Math.min(...b))*1.25)}));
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
const shape=ring(mainland), islands=skerries.map(ring).join(''), oceanEdge=shape+islands;
defs+='<clipPath id="mainland">'+path(shape,'#fff')+'</clipPath>\n';
const clip='clip-path="url(#mainland)"';

// Rahmenfarben und flache Küstengewässer
const dark='#102736',gold='#e0b76b',pale='#ffedb9',sea='#205973';
const seaGrad=grad('sea',['#327a88','#22556b','#153d54','#0c2336'],true);
ink+=rect(seaGrad);
for(let [w,c,t] of [[152,'#469fa8',.08],[101,'#61c4bb',.08],[70,'#6dddd2',.11],[44,'#88e2d6',.13],[27,'#88e2d6',.21],[16,'#a8e7d4',.4],[8,'#faf0c1',.84]]){
  ink+=path(shape,'none',c,w,'opacity="'+t+'"')
}
for(let [w,c,t] of [[27,'#6fc4bd',.25],[9,'#a6d9bb',.4],[5,'#ffecb2',.85]]){
  ink+=path(islands,'none',c,w,'opacity="'+t+'"')
}
let surf='';
for(let i=0;i<5500;i++){
 let x=rand(35,1765),y=rand(35,1215),l=rand(2,26);
 surf+='M'+f(x)+','+f(y)+'q'+f(l*.36)+' -1 '+f(l)+' 0';
}
ink+=path(surf,'none','#d2f2d5',.7,'opacity=".15"');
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
  ink+=path(ring(a),colour,palettes[i][2],.55,'id="'+id+'"');
});
layer('territories','02 · Reiche und offene Ränder');
const bodyBefore=out;
function political(){
  let b=Object.keys(borders).map(k=>d(map[k])).join('');
  return path(b,'none','#592d20',9,'opacity=".24"')+path(b,'none','#fff1ac',5.9)+path(b,'none','#723522',3.3,'stroke-dasharray="11 4"');
}
const waterFill=grad('lake',['#144e65','#25718a','#4fa5a2']);
function hydrology(){
 let z='';
 for(let [name,[width,pts]] of Object.entries(rivers)){
   let a=rough(pts,.135,2.1);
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
const suffix=makeLayer('borders','07 · Politische Grenzen',political())+makeLayer('waters','08 · Ströme und Seen',water,clip);
const coastLine=path(shape,'none','#0c3640',2.55)+path(shape,'none','#ffe3a3',1.14);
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
for(const [x,y,a,b,size,tilt] of [[321,546,'VERDANT','FANG COURT',30,-5],[613,426,'CAELRETH','',35,-7],[957,477,'VALEDORN','CROWN',39,0],[1352,411,'ASHEN SCALE','DOMINION',34,5],[1228,791,'DUSKREACH','',33,4]]){
 let lines='';
 for(let [k,t] of [a,b].entries())if(t)lines+=text(0,(k===0?0:size+1),t,size,'#31221d','#fff3c8',5.3,2.7,700);
 labels+='<g transform="translate('+pt([x,y])+') rotate('+tilt+')">'+lines+'</g>';
}
for(const [id,[x,y,name,,kind]] of Object.entries(seats)){
 const [dx,dy]=({'Thornheart':[0,45],'Asterhall':[-13,46],'Crownheart':[0,-30],'Blackgate':[0,-30],'Cinder Throne':[0,-31]})[name];
 centers+='<g id="'+id+'">'+caps(x,y,kind)+text(x+dx,y+dy,name,25,'#271d1b','#fff1bd',4,.45,700)+'</g>';
}
let landscape='';
for(let [x,y,word,s,tilt,sp,river] of [
 [902,241,'Rimewall',22,-5,4],[322,474,'Rainwood',21,-13,2.8],
 [591,528,'Glassmere',18,-3,.5,2],[541,774,'Mereflow',18,-52,1,1],
 [838,521,'Alder',20,49,1.4,1],[949,813,'Crownwash',18,-60,1,1],
 [991,385,'Honeyfields',21,3,2],[1463,667,'Emberback',20,42,2],
 [1130,873,'Greywater',19,65,1,1],[1285,1014,'Long Fen',20,-9,2],
 [758,970,'Saltgrass Downs',22,-10,2.3],[1031,693,'Reedmere',16,-20,.4,1]
]){
  landscape+=text(x,y,word,s,river===2?'#ffffdd':river?'#144766':'#463d28',river===2?'#13435b':'#f6e5bb',river===2?3:2.9,sp,600,tilt,'font-style:italic;');
}
for(let [x,y,word,s,tilt] of [[94,465,'VEIL SEA',22,-66],[1427,125,'PALE SEA',24,5],[1714,572,'EMBER SEA',22,76],[918,1170,'SUMMER SEA',23,2]]){
 landscape+=text(x,y,word,s,'#badbd5','#143747',2.1,5,400,tilt,'font-style:italic;')
}
const words=makeLayer('names','10 · Landschaften und Meere',landscape)+makeLayer('realms','11 · Reichsnamen',labels)+makeLayer('seats','12 · Hauptstädte und Sitze',centers);
function svg(file,body){
  const art='<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" xmlns:xlink="http://www.w3.org/1999/xlink" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'" stroke-linejoin="round" stroke-linecap="round" xml:lang="de">\n<title>Avereth · Die fünf Reiche</title>\n<desc>Kontinententwurf. Die alten Wälder des Court liegen westlich von Caelreth. Valedorn nimmt die Mitte ein. Im Osten erhebt sich das Dominion über den südöstlichen Marken von Duskreach. Nord- und Südrand bleiben politisch offen.</desc>\n<defs>\n'+defs+'</defs>\n'+body+'</svg>\n';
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
svg('Avereth',out+suffix+finalPart);
