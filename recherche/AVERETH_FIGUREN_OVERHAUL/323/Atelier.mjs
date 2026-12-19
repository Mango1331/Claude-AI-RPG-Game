// From avereth-engine, with ESBUILD pointing to the gallery bundler:
// node --input-type=module < /path/to/Atelier.mjs
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {testBrowser} from './tests/helpers/browser.js';
import {loadProductContent} from './tests/helpers.js';
import {duel} from './tools/stage_gallery/duels.mjs';
import {evolution} from './tools/figures/scores.mjs';
import {atelierModel} from './src/ui/stage/atelier/model.js';
const c=await loadProductContent();
const js=execFileSync(process.env.ESBUILD||'esbuild',['--bundle','--global-name=trial','--format=iife','--target=es2022'],{
    input:"export {animate,practiceScore} from './src/ui/stage/atelier/vorschau.js'; export {rig} from './src/ui/stage/rig.js';",
    encoding:'utf8',maxBuffer:4000000});
const browser=await testBrowser(),page=await browser.newPage();
try{
    const errors=[],studies=[];
    page.on('pageerror',e=>errors.push(String(e)));
    await page.route('**/*',r=>r.abort());
    await page.setContent('<div class="vista demo aim" style="width:480px;height:540px"><div class="actor"></div><span class="mark"></span><canvas></canvas></div>');
    await page.addStyleTag({path:'src/ui/stage/atelier/atelier.css'});
    await page.addScriptTag({content:js});
    for(const id of ['mage.forked_ember','mage.folded_road','ranger.aimed_shot','warrior.bell_catch']){
        const opts=evolution(c,id,'rank');
        const {api}=duel(c,opts.definition.id,opts);
        const m=atelierModel({...api,chat:[]});
        const skill=m.skills.find(s=>s.id===opts.definition.id);
        const frames=await page.evaluate(({hero,skill})=>{
            // Sample the rehearsal clock, keeping the browser's real SVG, WAAPI and canvas.
            const jobs=new Map();let sequence=0,now=0;
            window.requestAnimationFrame=cb=>{jobs.set(++sequence,cb);return sequence;};
            window.cancelAnimationFrame=key=>jobs.delete(key);
            performance.now=()=>now;
            document.querySelector('.actor').innerHTML=trial.rig(hero);
            const view=trial.animate(document,hero,skill,false);
            const advance=t=>{now+=t;const q=[...jobs.values()];jobs.clear();for(const f of q)f(now);};
            const c=document.querySelector('canvas'),ctx=c.getContext('2d',{willReadFrequently:true});
            const frames=[];
            for(const b of trial.practiceScore(hero,skill)){
                const sample=(b.recipe.windup+b.contact)/2;
                advance(sample);
                const pixels=ctx.getImageData(0,0,c.width,c.height).data;
                const visible=new Uint32Array(pixels.buffer).some(p=>p>>>24);
                view.pause(true);
                if(jobs.size)throw Error('scheduled while paused');
                advance(500);view.pause(false);
                frames.push({variant:b.recipe.variant,visible});
                advance(b.duration-sample+1);
            }
            view.stop();
            if(jobs.size)throw Error('scheduled after stop');
            return frames;
        },{hero:m.avatar,skill});
        assert.ok(frames.every(f=>f.visible),id);
        studies.push({id,frames});
    }
    assert.deepEqual(errors,[]);
    console.log(JSON.stringify({browser:browser.version(),studies,errors},null,2));
}finally{await browser.close()}
