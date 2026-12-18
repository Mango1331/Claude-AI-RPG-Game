// Deterministic comparison without recording screenshots in timing runs.
// argv[2] is a clean avereth-engine export of .311. argv[3] is an output folder.
import {lab} from './lab.mjs';
import {testBrowser} from '../../tests/helpers/browser.js';
import {foldChat} from '../../src/host.js';
import {gunzipSync} from 'node:zlib';
import {readFileSync,mkdirSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {resolve,join} from 'node:path';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';

const {scenarios}=JSON.parse(gunzipSync(readFileSync(new URL('../../tests/ui/fixtures/scenarios.json.gz',import.meta.url))));
const {chat}=scenarios.s01_stadt;
const output=resolve(process.argv[3]);
mkdirSync(output,{recursive:true});
const browser=await testBrowser(),results={};
const hash=data=>createHash('sha256').update(data).digest('hex');
try{
    for(const [side,path] of [['base',process.argv[2]],['new','.']]){
        const server=await lab(0,pathToFileURL(resolve(path)+'/'));
        const p=await browser.newPage({viewport:{width:1280,height:800}});
        try{
            await p.goto(server.url+'/?scene=contract&bench');
            await p.waitForSelector('body.avs-selection .avs-rig');
            await p.evaluate(()=>document.fonts.ready);
            for(const [id,index] of [['room',19],['fight',20],['clear',26],['back',19]]){
                await p.evaluate(sample=>probe.switchTo(sample),{chat:chat.slice(0,index),state:foldChat(chat,index).state});
                await p.waitForTimeout(900);
                const tracks=await p.evaluate(()=>{
                    const root=document.querySelector('#avs-field');
                    for(const a of root.getAnimations({subtree:true})){
                        if(a.effect.getTiming().iterations===Infinity){a.pause();a.currentTime=1024;}
                    }
                    return [...root.querySelectorAll('.avs-rig')].map(svg=>
                        [...svg.querySelectorAll('[data-joint]')].map(n=>[n.dataset.joint,
                            n.getAnimations().map(a=>[a.effect.getTiming(),a.effect.getKeyframes()])]));
                });
                assert.ok(tracks.length);
                const bytes=await p.locator('#avs-field').screenshot({path:join(output,id+'-'+side+'.png')});
                const sample={rigs:tracks.length,keyframes:hash(JSON.stringify(tracks)),png:hash(bytes)};
                (results[id]??={})[side]=sample;
                if(side==='new')assert.equal(results[id].base.keyframes,sample.keyframes,id);
            }
            // Invalidate a playing receipt, then reload during the replay.
            await p.reload();
            await p.waitForSelector('body.avs-selection .avs-rig');
            await p.evaluate(()=>probe.play());
            await p.waitForSelector('.avs-voice');
            await p.evaluate(()=>{
                probe.chat.at(-1).avereth_inactive=true;
                probe.stage.schedule();
            });
            await p.waitForSelector('.avs-voice',{state:'hidden',timeout:2000});
            await p.evaluate(()=>probe.play());
            await p.waitForSelector('.avs-voice');
            await p.reload();
            await p.waitForSelector('body.avs-selection .avs-rig');
            await p.waitForTimeout(500);
            assert.equal(await p.locator('.avs-voice:visible,.ac-results,.avr-toast,.avv-journey').count(),0);
            assert.ok(await p.evaluate(()=>probe.unchanged()));
        }finally{await p.close();server.close()}
    }
    console.log(JSON.stringify(results,null,2));
}finally{await browser.close()}
