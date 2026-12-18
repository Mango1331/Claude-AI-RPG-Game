// Run from the engine directory. ESBUILD_MODULE may point to a separate
// esbuild 0.25 installation. No runtime dependency or web server.
import {createRequire} from 'node:module';
import {readFileSync as read,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {landscape,sheet} from './samples.mjs';
import {voices} from './voices.mjs';
import {duel} from '../stage_gallery/duels.mjs';
import {projectAtlas} from '../../src/ui/stage/world/projection.js';
import {voyageCast} from '../../src/ui/stage/voyage.js';
import {demoDefinitions} from '../../tests/ui/stage_recipes_fixtures.js';
import assert from 'node:assert/strict';

const target=resolve(process.argv[2]||'Sichtung.html');
const {build}=createRequire(import.meta.url)(process.env.ESBUILD_MODULE||'esbuild');
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const src='../../src/ui/stage/',path=src+'world/plates/';
const string=f=>read(f,'utf8');
const uri=(file,mime='image/webp')=>'data:'+mime+';base64,'+read(file).toString('base64');
const {content,index,town,address,from,plan,route,halt,result,pulse}=await landscape();
const encounters=['mage.flame_lance','mage.arcane_wave','mage.basic_attack','dyn.frost_arc'].map(id=>{
    const definition=demoDefinitions.find(x=>x.id===id);
    const {cast,timeline}=duel(content,id,{scene:'forest',definition}).result;
    const hits=timeline.filter(e=>e.kind==='hit');
    assert.deepEqual(cast.filter(f=>f.side==='hostile').map(f=>f.id),hits.map(e=>e.target));
    return {cast,timeline:timeline.map(({key,...visible})=>visible)};
});
const world=sheet('world'),blocks=world.filter(o=>o.realm).map(o=>sheet(o.id));
const keys=new Set();
for(const s of [town,from]){
    for(const o of Object.values(projectAtlas(s,content,index).db)){
        if(['world','realm'].includes(o.t))for(const suffix of ['-pol','-geo'])keys.add(o.id+suffix);
        if(['scene','city','village'].includes(o.t))keys.add(o.id);
    }
}
const plates=Object.fromEntries([...keys].map(id=>[id,read(path+id+'.webp').toString('base64')]));
const images=Object.fromEntries(['guild','guild-night','market','forest','road','mountain','meadow','river','road-night','forest-night'].map(id=>[id,uri(src+'scenery/'+id+'.webp')]));
const licenses=['inter','cinzel','alegreya'].map(key=>string(src+'fonts/LICENSE-'+key+'.txt')).join('\n');
const css=string(src+'frame.css').replace(/url\('\.\/(fonts\/[^']+)'\)/g,(_,s)=>'url('+uri(src+s,'font/woff2')+')');
const fonts=css.match(/@font-face\s*\{[^}]+\}/g).join('\n');
const data={town,address,from,plan,route,halt,result,pulse,rules:content.rules,world,blocks,
    cast:voyageCast({state:from,content,chat:[],hero:{label:'Alaric'}}),encounters,...voices(content)};
assert.doesNotMatch(JSON.stringify({encounters,cast:data.castNPC,lines:data.lines}),/input_hash|extraction|narration|chat_id|skill_defs|message_id|extra\.avereth|api_key/);
const study={...data,images,plates,css:css.replace(/@font-face\s*\{[^}]+\}/g,'')+string(src+'combat.css')+string(src+'voyage.css')};
// Only change asset resolution. Use the same projection, buttons, transitions,
// camera, poses and rendering code as the running product.
const output=await build({absWorkingDir:process.cwd(),entryPoints:['review.js'],bundle:true,format:'iife',target:'es2022',charset:'utf8',
    define:{'import.meta.url':'"file:///avereth/"'},write:false,legalComments:'none',plugins:[{
        name:'embedded-art',
        setup(b){
            b.onLoad({filter:/\/(view|navigator|spatial|voyage-art)\.js$/},args=>({
                contents:string(args.path)
                    .replace(/new URL\('\.\/plates\/'\s*\+\s*(\w+)\s*\+\s*'\.webp',\s*import.meta.url\)/g,'new URL(window.plate($1))')
                    .replace("new URL('./scenery/'+name+'.webp',import.meta.url)",'new URL(window.study.images[name])')
            }));
        }
    }]});
const script='window.study='+JSON.stringify(study)+';\n'+output.outputFiles[0].text;
const html=string('shell.html').replace('/* styles */',()=>fonts+'\n'+string('review.css'))
    .replace('/* gallery */',()=>script.replace(/<\/script/gi,'<\\/script'))
    .replace('<!-- licenses -->',()=>'<!--\n'+licenses.replaceAll('--','–')+'\n-->');
writeFileSync(target,html);
console.log(keys.size,'Kartenbilder',Object.keys(data.lines).join(', '),Math.round(html.length/1024)+' KiB');
