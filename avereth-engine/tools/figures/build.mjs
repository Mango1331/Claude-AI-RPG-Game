import {execFileSync} from 'node:child_process';
import {readFileSync as read,writeFileSync as write,mkdirSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {catalogue} from './catalogue.mjs';
import {scores} from './scores.mjs';
import {loadProductContent} from '../../tests/helpers.js';
import {bank} from '../../src/ui/stage/sfx-bank.js';
import {gestureVariants} from '../../src/ui/stage/rig-martial.js';
const home=fileURLToPath(new URL('.',import.meta.url));
const root=resolve(home,'../..');
const out=resolve(process.argv[2]),base=resolve(process.argv[3]);
mkdirSync(out,{recursive:true});
const src='src/ui/stage',files={};
function data(dir,name,mime){
    return 'data:'+mime+';base64,'+read(join(dir,src,name)).toString('base64');
}
function product(dir,name){
    const exports={rig:['rig','playRig'],'combat-art':['battleArt'],'rig-resident':['resident'],'combat-timeline':['battleScore'],'combat-scene':['createScene']};
    const input=Object.entries(exports).map(([m,list])=>'export {'+list.join(',')+'} from "./'+m+'.js";').join('\n');
    const js=execFileSync(process.env.ESBUILD||'esbuild',['--bundle','--format=iife','--global-name='+name,'--minify','--target=es2022','--define:import.meta.url=document.baseURI'],{input,cwd:join(dir,src),encoding:'utf8',maxBuffer:8000000});
    return js.replace(/new URL\("\.\/([a-z-]+\.(?:png|webp))",document.baseURI\).href/g,(_,file)=>{
        files[file]=data(dir,file,'image/'+file.split('.')[1]);
        return 'media["'+file+'"]';
    });
}
const code=product(base,'Before')+product(root,'After');
if(Object.keys(files).length!==7)throw Error('Missing .322 sheets');
const animals=catalogue(),models=scores(await loadProductContent());
const json=JSON.stringify({...models,animals,bank,gestureVariants,sheets:files,sound:data(root,'sfx.wav','audio/wav'),
    places:Object.fromEntries(['forest-night','quarry','crypt','forest','street'].map(f=>[f,data(root,'scenery/'+f+'.webp','image/webp')]))});
const shell=read(join(home,'index.html'),'utf8');
const css=read(join(root,src,'combat.css'),'utf8');
const js='const library='+json+';\n'+read(join(home,'media.js'),'utf8')+code+read(join(home,'review.js'),'utf8');
write(join(out,'Sichtung.html'),shell.replace('/*combat*/',()=>css).replace('/*script*/',()=>js.replace(/<\/script/gi,'<\\/script')));
write(join(out,'Katalog.json'),JSON.stringify({animals,kits:models.kits,skills:models.cases.map(({id,name,group,result})=>({id,name,group,records:result.timeline.map(e=>e.kind)}))},null,2)+'\n');
console.log(animals.length,'forms',new Set(animals.map(x=>x.type)).size,'rigs',models.cases.length,'scenes');
