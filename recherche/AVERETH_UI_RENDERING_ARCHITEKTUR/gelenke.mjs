// node gelenke.mjs /pfad/zu/avereth-engine  · Nur JS-Aufbereitung, kein DOM, keine Rasterung.
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
const {rig,playRig}=await import(pathToFileURL(resolve(process.argv[2],'src/ui/stage/rig.js')));
const actors=['mage','wolf','warrior','skeleton','rogue'].map(type=>{
    const xml=rig({archetype:type});
    const nodes=[...xml.matchAll(/data-joint="([^"]+)"/g)].map(([,joint])=>({
        dataset:{joint}, animate:(frames,options)=>({frames,options})
    }));
    return {matches:()=>true,dataset:{rig:type},querySelectorAll:()=>nodes};
});
const sample=()=>{
    let tracks=0;
    const start=performance.now();
    for(let i=0;i<200;i++){
        const a=actors[i%actors.length], move=['idle','walk','attack','hit'][i%4];
        tracks+=playRig(a,move,1000,{loop:move==='walk'}).length;
    }
    return {ms:+(performance.now()-start).toFixed(2),tracks};
};
const cold=sample(), times=Array.from({length:11},sample).map(x=>x.ms).sort((a,b)=>a-b);
console.log(JSON.stringify({node:process.version,cold,times,median:times[5]}));
