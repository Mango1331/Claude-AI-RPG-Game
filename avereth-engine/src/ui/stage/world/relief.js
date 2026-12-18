import {random} from '../ink.js';
import {hash32} from '../../../util.js';

// One decorative SVG group in the same viewBox as the native plate.
// Symbols never handle input. Only the atlas projection supplies geography.
const symbols=`<defs>
 <linearGradient id="rg" x1="0" x2="95%" y2="30%"><stop stop-color="#b66a36"/><stop offset=".43" stop-color="#ffe2a1"/><stop offset="1" stop-color="#ba774c"/></linearGradient>
 <radialGradient id="rl"><stop stop-color="#fff5a0"/><stop offset=".36" stop-color="#fd7b2c" stop-opacity=".62"/><stop offset="1" stop-color="#ff981a" stop-opacity="0"/></radialGradient>
 <g id="rr"><ellipse cx="-5" rx="22" ry="5" fill="#12112799"/>
  <path d="M-14 -20V-2L2 3L15 -2V-24Z" fill="#f3b77b" stroke="#13172b"/>
  <path d="M2 3V-17L15 -24V-2Z" fill="#68354b"/>
  <path d="M-19 -18L-8 -36L10 -39L20 -21L2 -15Z" fill="currentColor" stroke="#281e31" stroke-width="2"/>
  <path d="M-19 -18L-8 -36L2 -15Z" fill="#e1ae84"/><path d="M-19 -18L-8 -36L10 -39" stroke="#ffe0a2" stroke-width="2" fill="none"/>
  <path d="M-10 -12v6h4v-6ZM-3 -11v6h3v-6ZM6 -13v6h3v-6ZM12 -15v5h2v-5Z" fill="#492635"/>
  <circle cy="-10" r="20" fill="url(#rl)"/><path d="M-9 -12v5h2v-5ZM6 -13v6h3v-6ZM12 -15v5h2v-5Z" fill="#fff3a7"/>
 </g>
 <g id="rt"><path d="M-14 -45V0L1 4L15 -2V-48Z" fill="#e5b985" stroke="#33253a"/>
  <path d="M0 -39V4L15 -2V-48Z" fill="#76414b"/>
  <path d="M-19 -46L0 -90L19 -46L0 -39Z" fill="#234365" stroke="#1b1b38" stroke-width="2"/>
  <path d="M-19 -46L0 -90V-39" fill="#487392" stroke="#ffe696" stroke-width="2"/>
  <path d="M0 -90V-109L27 -104L0 -99" fill="#ef623c" stroke="#ffd679" stroke-width="2"/>
  <circle cy="-23" r="26" fill="url(#rl)"/><path d="M-9 -31v9M-2 -29v8M6 -30v9M-9 -12v7M6 -15v8" stroke="#fff1a1" stroke-width="3"/>
 </g>
 <g id="rp"><path fill="#123548" d="M-17 1L-5 -14H-12L0 -39L11 -14H6L16 -2Z"/><path d="M-17 1L-5 -14H-12L0 -39V-7Z" fill="#63978c"/><path d="M-7 -22L0 -39L3 -30" fill="#f4daae"/></g>
</defs>`;
export function relief(model,page,frame){
    const o=model.db[page], local=['city','village','ward'].includes(o.t);
    const wards=local?(o.t==='ward'?[o]:model.targets(page).map(id=>model.db[id]).filter(a=>a.t==='ward')):[];
    const national=o.t==='world';
    const border=national?model.targets(page).map(id=>model.db[id].d).filter(Boolean):[o.d].filter(Boolean);
    const [x,y,w,h]=frame,unit=Math.max(w,h)/1460;
    const rng=random(parseInt(hash32(page),16));
    const pieces=[];
    function put(id,a,b,s){
        const color=rng()<.5?'#903747':'#244968';
        pieces.push([b,'<use href="#'+id+'" color="'+color+'" transform="translate('+a+' '+b+') scale('+s*unit+')"/>'])
    }
    // Clusters are ornament confined to known ward outlines. Never
    // manufacture an address or assign a coordinate to a loose guest.
    for(const ward of wards){
        if(!ward.d||!ward.box)continue;
        const pen=document.createElement('canvas').getContext('2d'),outline=new Path2D(ward.d);
        const [l,t,b,h]=ward.box;
        for(let i=0;i<75;i++){
            const u=l+b*rng(),v=t+h*rng();
            if(pen.isPointInPath(outline,u,v))put(i%32?'rr':'rt',u,v,.44+rng()*.58);
        }
    }
    if(!local){
        const mask=border.map(d=>new Path2D(d)),pen=document.createElement('canvas').getContext('2d');
        for(let i=0;i<215;i++){
            const u=x+w*rng(),v=y+h*rng();
            if(mask.some(p=>pen.isPointInPath(p,u,v)))put('rp',u,v,.25+rng()*.54)
        }
    }
    for(const id of model.targets(page)){
        const a=model.db[id];
        if(!a.p||a.loose||!['city','village','ward'].includes(a.t))continue;
        for(let i=-2;i<=2;i++)put(i===0&&a.t!=='village'?'rt':'rr',a.p[0]+unit*i*22,a.p[1]+unit*Math.abs(i)*3,.86-Math.abs(i)*.15)
    }
    const outlines=border.map(d=>'<path d="'+d+'"/>').join('');
    const depth=outlines?`<defs><g id="rim">${outlines}</g></defs>
     <use href="#rim" fill="#14172b" stroke="#ac7741" stroke-width="${unit*2}" transform="translate(0 ${unit*25})"/>
     <use href="#rim" fill="#2c3047" stroke="#e0b879" stroke-width="${unit*3}" transform="translate(0 ${unit*13})"/>`:'';
    const trim=outlines?'<use href="#rim" fill="none" stroke="url(#rg)" stroke-width="'+unit*4+'"/>':'';
    return {depth: symbols+depth,top:trim+pieces.sort((a,b)=>a[0]-b[0]).map(e=>e[1]).join('')}
}
