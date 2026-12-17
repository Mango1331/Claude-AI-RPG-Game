// Kleine Kausalprobe. Nur im isolierten Dokument und nur zum Eingrenzen der Ursache.
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';
const cwd=resolve(process.argv[2]||'.');
const root=pathToFileURL(cwd+'/');
const {lab}=await import(new URL('tools/living_stage/lab.mjs',root));
const {testBrowser}=await import(new URL('tests/helpers/browser.js',root));
const server=await lab(),b=await testBrowser();
const output={status:execFileSync('git',['status','--porcelain'],{cwd,encoding:'utf8'}).trim(),commit:execFileSync('git',['rev-parse','HEAD'],{cwd,encoding:'utf8'}).trim(),browser:b.version(),runs:[]};
try{
    for(const cancel of process.argv.includes("--kontrolle")?[false,true]:[false]){
        const p=await b.newPage({viewport:{width:1366,height:840}});
        const c=await p.context().newCDPSession(p);
        await p.addInitScript(cancel=>{
            window.animations=[];
            const animate=Element.prototype.animate;
            Element.prototype.animate=function(...args){
                const a=animate.call(this,...args);
                animations.push(new WeakRef(a));
                return a;
            };
            // Nur Versuch B setzt vor dem Entfernen der Figuren deren Animationen aus.
            if(cancel){
                const replace=Element.prototype.replaceChildren;
                Element.prototype.replaceChildren=function(...args){
                    if(this.id==='avs-scene'){
                        for(const a of this.getAnimations({subtree:true}))a.cancel();
                    }
                    return replace.call(this,...args);
                };
            }
        },cancel);
        await p.goto(server.url+'/?scene=duel');
        await p.waitForLoadState('networkidle');
        async function snap(count){
            await p.waitForTimeout(1000);
            await c.send('HeapProfiler.collectGarbage');
            const counts=await c.send('Memory.getDOMCounters');
            const animations=await p.evaluate(()=>{
                const tally={};
                for(const ref of window.animations){
                    const a=ref.deref();
                    if(!a || a.playState!=='running')continue;
                    const el=a.effect?.target;
                    const name=el?.isConnected?'live':el?.closest('.avs-combat,.avs-troupe')?.className||'other';
                    tally[name]=(tally[name]||0)+1;
                }
                return tally;
            });
            output.runs.push({cancel,count,counts,animations});
        }
        await snap(0);
        {
            await p.evaluate(async()=>{
                const frame=()=>new Promise(requestAnimationFrame);
                for(let i=0;i<5;i++){
                    probe.play();await frame();await frame();
                    document.querySelector('[data-ac-skip]').click();await frame();
                    probe.stop();await frame();await frame();
                }
            });
            await snap(5);
        }
        await p.close();
    }
    console.log(JSON.stringify(output,null,2));
}finally{await b.close();server.close();}
