import { jointTransform } from './rig-arms.js';
import { group, place, pen, ink, fill, gold, sun, dot } from './cast-palette.js';
import { bipeds } from './cast-figures.js';
import { grotto } from './cast-grotto.js';
import { mantle, livery, jewel, many, thorn } from './cast-mantle.js';
import { fauna } from './cast-fauna.js';
import { anatomy } from './cast-types.js';

const sizes={
    goblin:[.86,.76],scout:[.82,.73],warband:[.93,.84],shaman:[.97,.91],brute:[1.1,.89],
    chief:[1.08,.94],ogre:[1.16,.96],ghast:[.88,.94],lord:[1.05,.91],
    beetle:[.72,.72],queen:[1.03,1.03],slime:[.86,.86],wisp:[1,1],
};
function details(t,v){
    const {c,text,accent:a,seed}=v;
    if(t==='wisp'){
        const bell=/bell/.test(text);
        return many(3,i=>place(i*22-24,(i===1?22:14),pen(a,'M0 -7V14')+
            (bell?ink('#bf784a','M-6 15 -4 5 0 2 4 5 7 15Z')+dot(sun,0,16,2):jewel(0,14,a,.62))))+
            pen(c[2],'M-19 -15Q-27 4 -14 15 M19 -9Q25 4 14 15',3);
    }
    if(t==='slime'||t==='beetle')return many(4,i=>place(-35+i*12,-8-(seed>>i&7),
        /prism|quill|glass/.test(text)?thorn(c,0,-12,(i-3)*14,.65):jewel(0,0,a,.42)));
    if(/echo|quill|scarp|imp|kobold/.test(text))return many(3,i=>thorn(c,-21+i*4,-36,-46+i*10,.68))+
        pen(a,'M-21 -30 -5 -20 12 -30',3)+jewel(-5,-19,a,.58);
    return '';
}
export function castBody(type,weapon,p,f) {
    const v=livery(f,type),family=anatomy(type);
    const j=(name,x,y,art)=>place(x,y,
        '<g data-joint="'+name+'" transform="'+jointTransform(p,name)+'">'+art+'</g>');
    if(family!=='grotto'&&family!=='biped')return fauna(j,type,v);
    const [sx,sy]=sizes[type]||[1,1];
    const y={slime:-42,wisp:-47,queen:-62,beetle:-38}[type];
    function bind(name,x,y0,art){
        if(name===(family==='biped'?'chest':'body')){
            const mantleArt=mantle(j,type,v);
            art=place(family==='biped'?-22:0,y??-59,group('scale('+(family==='biped'?.7:1)+')',mantleArt))+
                art+details(type,v)+((v.elite||v.boss)?place(0,y==null?-30:0,jewel(0,0,v.accent,.74)+
                pen(gold,'M-15 -4 -6 3 M6 3 15 -4')):'');
        }
        return j(name,x,y0,art);
    }
    let body=grotto(bind,type)||bipeds(bind,type,weapon);
    const tint=type==='wisp'?['#1c3e5b','#1d8087','#87ffcf','#9fe4ff']:
        type==='slime'?['#254068','#237ca2','#59dedb','#b4fff5']:
        type==='beetle'?['#171c44','#204e7e','#26a9e3','#bbf5ff']:[];
    tint.forEach((key,i)=>{body=body.replaceAll(key,v.c[i]);});
    const k=v.boss?1.035:v.elite?1.01:1;
    return group('translate(80 196) scale('+sx*k+' '+sy*k+') translate(-80 -196)',j('root',0,0,body));
}
