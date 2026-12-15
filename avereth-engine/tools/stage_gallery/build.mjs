// node tools/stage_gallery/build.mjs DEST USER33.jsonl USER32.jsonl ESBUILD
// esbuild 0.25.12 is a build tool only. No package is needed to view the result.
import {mkdirSync,cpSync,writeFileSync,readFileSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import {reference} from './reference.mjs';
import {collect} from './collect.mjs';

const [dest,newer,older,exe='esbuild']=process.argv.slice(2);
const home=fileURLToPath(new URL('.',import.meta.url));
const stage=resolve(home,'../../src/ui/stage');
const gallery=await collect(newer,older);
const data=JSON.stringify(gallery);
if(/input_hash|extraction|narration|chat_id|skill_defs|message_id|extra\.avereth|api_key/.test(data))throw Error('Non-display record in sample');
mkdirSync(dest,{recursive:true});
for(const f of ['index.html','gallery.css'])cpSync(join(home,f),join(dest,f));
for(const f of ['fonts','scenery','cast-village.webp','travellers.png','townsfolk.png','guests.png','rewards.png',
    'frame.css','combat.css','voyage.css','interlude.css','rewards.css'])cpSync(join(stage,f),join(dest,f),{recursive:true});
// Audio is local even on file://, where fetch of a neighbouring file is blocked.
const wav=readFileSync(join(stage,'sfx.wav')).toString('base64');
writeFileSync(join(dest,'samples.js'),'const gallery='+data+';\nconst audioBank="data:audio/wav;base64,'+wav+'";\n');
execFileSync(exe,[join(home,'player.js'),'--bundle','--format=iife','--target=es2022','--define:import.meta.url=document.baseURI',
    '--outfile='+join(dest,'player.js'),'--minify','--charset=utf8','--legal-comments=none'],{stdio:'inherit'});
reference(home,dest,exe);
console.log(gallery.length+' Spielszenen');
