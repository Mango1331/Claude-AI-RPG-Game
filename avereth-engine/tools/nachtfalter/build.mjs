// Run from the engine directory. ESBUILD_MODULE may point to a separate
// esbuild 0.25 installation. No runtime dependency or web server.
import {createRequire} from 'node:module';
import {readFileSync as read,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {landscape,sheet} from './samples.mjs';
import {voices} from './voices.mjs';
import {duel} from '../stage_gallery/duels.mjs';
import {starterPool,startClasses} from '../../src/content.js';
import {itemAction} from '../../src/combat.js';
import {itemTraits} from '../../src/v4/items.js';
import {battleScore,combatResult} from '../../src/ui/stage/combat-timeline.js';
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
// Keep the roster tied to the active campaign. The extra examples are
// labelled separately and are never injected into the player's spell list.
const takes={
    flame_lance:[580,'Die Spitze setzt sich in Flugrichtung fort. Aus dem Feuer lösen sich aufsteigende Glutpunkte.'],
    basic_attack:[174,'Ein kleiner Lichtpunkt vom Stab, ein kurzer Funkenstoß am Ziel.'],
    arcane_bolt:[382,'Drei violette Fäden lösen sich aus dem Knoten, der am Stab entstanden ist.'],
    arcane_wave:[636,'Unter den getroffenen Wölfen schließt sich eine gemeinsame Lichtnaht.'],
    arcane_ward:[528,'Das Licht läuft entlang der gewölbten Schale aus.'],
    focused_ward:[760,'Der goldene Kompass schließt sich zu einer schmalen Linse.'],
    blink:[365,'Schräge Lichtspuren ziehen sich beim Verschwinden zusammen und lösen sich am gebuchten Ziel auf.']
};
const ruleset=content.start.ruleset,mage=startClasses(content,ruleset).find(c=>c.id==='mage');
assert.deepEqual(new Set(Object.keys(takes).map(k=>'mage.'+k)),
    new Set([mage.basic_attack,...starterPool(content,'mage',{meta:{ruleset}})]));
const encounters=[];
function example({cast,timeline},name,tail,caption){
    const score=battleScore({cast,timeline});
    const beat=score.at(-1);
    assert.ok(beat.contact+tail<beat.duration);
    assert.ok(beat.hits.every(h=>cast.some(f=>f.id===h.target)));
    if(beat.e.kind==='attack')assert.ok(beat.hits.length);
    else assert.equal(beat.hits.length,0);
    encounters.push({name,tail,caption,cast,timeline:timeline.map(({key,...visible})=>visible)});
}
for(const [key,details] of Object.entries(takes)){
    const {result,skill}=duel(content,'mage.'+key,{scene:'forest'});
    assert.deepEqual(result.timeline.filter(e=>e.kind==='hit').map(e=>e.target),
        skill.attack?result.cast.filter(f=>f.side==='hostile').map(f=>f.id):[]);
    example(result,skill.name+' · '+skill.rank,...details);
}
const block=duel(content,'mage.arcane_ward',{scene:'forest',reply:true});
const bite=block.result.timeline.at(-1);
assert.ok(bite.absorbed>0 && bite.before===bite.after);
example(block.result,'Absorption · Gegenangriff',233,'Biss nach Arcane Ward. Der Schild fängt den Treffer vollständig ab. Die HP bleiben gleich.');

// Start with an injured PC and a held potion in a disposable encounter.
// Resolve the item through the same engine path that caps the real HP gain.
const before=structuredClone(block.api.receipt.before),item='obj.stage_potion',name='healing potion';
before.objects[item]={id:item,name,kind:'item',qty:1,...itemTraits(content,{name},before.clock.minute),holder:{entity:'pc'}};
before.encounter.combatants.pc.current.hp-=14;
const enc=structuredClone(before.encounter);
const record=itemAction({content,state:before,enc},'pc',{kind:'item',item});
assert.equal(record.restore?.amount,14);
const receipt={before,events:[{t:'encounter.updated',d:{encounter:enc}},
    {t:'outcome.recorded',d:{outcome:{kind:'combat',records:[record]}}}]};
example(combatResult({content,revision:1,receipt,state:{...before,encounter:enc}}),
    'Heiltrank · Gegenstand',321,'Gebuchte Heilung am Anwender. Der Trank stellt hier 14 HP wieder her und gehört nicht zum Zauberangebot.');
const definition=demoDefinitions.find(x=>x.id==='dyn.frost_arc');
example(duel(content,definition.id,{scene:'forest',definition}).result,
    'Frost Arc · Testrezept',471,'Zusätzliches Testrezept aus dem Baukasten. Die Eiswand zerfällt in Splitter und Reif.');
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
assert.doesNotMatch(JSON.stringify({encounters,lines:data.lines}),/input_hash|extraction|narration|chat_id|skill_defs|message_id|extra\.avereth|api_key/);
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
console.log(keys.size,'Kartenbilder',encounters.length,'Kampfszenen',Object.keys(data.lines).join(', '),Math.round(html.length/1024)+' KiB');
