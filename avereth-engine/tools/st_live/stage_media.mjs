// Additional real-host check. Reuse the sandbox guard, names and artificial media of the IMM smoke.
// No model credentials, no writes outside the explicitly marked ST clone and its test output.
import { runPlaytest } from './stage_smoke.mjs';
import { silentWav } from './atmosphere_smoke.mjs';
import { solidPng } from './bg272_smoke.mjs';
import { assertSandbox } from './sandbox.mjs';
import { join } from 'node:path';
import { writeFileSync, unlinkSync } from 'node:fs';

await runPlaytest(async ({page,fixture,shot,status,calls,check,details})=>{
    const {st}=assertSandbox(process.env.AVERETH_ST_DIR);
    const written=[];
    const put=(file,data)=>{
        const dest=join(st,'data','default-user',file);
        writeFileSync(dest,data,{flag:'wx'});
        written.push(dest);
    };
    const enter=async()=>{
        if(await page.locator('#avs-stage').isHidden())await page.click('#avs-enter');
        await page.waitForSelector('#avs-stage');
    };
    const measure=()=>page.evaluate(()=>{
        const rect=id=>document.getElementById(id).getBoundingClientRect();
        return {stage:rect('avs-stage').height,scene:rect('avs-scene').height,input:rect('send_textarea').top,
            max:innerHeight,w:innerWidth,read:rect('chat').width,tools:rect('avs-tools').bottom,form:rect('form_sheld').top};
    });
    try {
        const greeting=await page.evaluate(()=>{
            const initial=structuredClone(SillyTavern.getContext().chat[0]);
            initial.extra={};
            return initial;
        });
        await page.setViewportSize({width:760,height:740});
        await enter();
        await shot('creation-760');
        const noMedia=await page.locator('#avs-land').getAttribute('data-scene');
        check.noMediaFallback=!!noMedia && noMedia!=='local';
        put('backgrounds/avereth_guild_hall.png',solidPng(8,8,[25,70,72]));
        put('assets/bgm/avereth_music_guild_kings_feast.wav',silentWav());
        put('assets/ambient/avereth_ambient_interior_indoor_murmur.wav',silentWav());
        await page.evaluate(()=>document.getElementById('avereth_media_check').click());
        await page.waitForFunction(()=>/Bilder 1\//.test(document.getElementById('avereth_media_report')?.textContent || ''));
        await fixture('s02_gildenbrett');
        await enter();
        const s0=await status(), c0=calls.length;
        await page.click('#avs-options');
        check.pack=await page.inputValue('#avs-scenery')==='pack' && !await page.locator('#avs-art').count();
        await page.selectOption('#avs-scenery','local');await page.click('#avs-back');
        await page.click('#avs-sound');
        const expand=page.locator('[data-av-atmo="expand"]');
        if(await expand.isVisible())await expand.click();
        await page.waitForFunction(()=>['ambient','music'].every(k=>window.averethAtmosphere.state()[k].status==='playing'));
        const audio=()=>page.evaluate(()=>{
            const {music,ambient}=window.averethAtmosphere.state();
            return [music,ambient].map(({file,vol,status})=>({file,vol,status}));
        });
        details.initial=await audio();
        await page.locator('[data-av-atmo="vol"][data-ch="music"]').focus();
        await page.keyboard.press('ArrowRight');
        details.music=await audio();
        await page.locator('[data-av-atmo="vol"][data-ch="ambient"]').focus();
        await page.keyboard.press('ArrowLeft');
        details.ambient=await audio();
        check.channels=details.music[0].vol===details.initial[0].vol+1 && details.music[1].vol===details.initial[1].vol
            && details.ambient[0].vol===details.music[0].vol && details.ambient[1].vol===details.initial[1].vol-1;
        await page.locator('#avs-level').focus();await page.keyboard.press('ArrowRight');
        await page.click('#avs-mix button[aria-pressed=false]');
        check.sfx=await page.inputValue('#avs-level')==='46' && await page.isVisible('#avs-mix button[aria-pressed=true]') &&
            JSON.stringify(details.ambient)===JSON.stringify(await audio());
        await page.click('#avs-mix button[aria-pressed=true]');
        await shot('audio-760');
        check.picture=await page.locator('#avs-land').getAttribute('data-scene')==='local';
        const s1=await status();
        check.noBooking=s0.revision===s1.revision && calls.length===c0;
        await page.click('#avs-sound');
        await fixture('user30',43);await enter();
        if(await page.isVisible('#avs-hud[aria-pressed=true]'))await page.click('#avs-hud');
        await page.waitForSelector('[data-avs-skill]');
        for(const [width,height] of [[760,740],[1440,900],[980,770],[760,820]]){
            await page.setViewportSize({width,height});
            await page.waitForTimeout(300);
            const key='frame'+width+'x'+height;
            const r=details[key]=await measure();
            check[key]=r.scene>165 && r.stage>300 && r.input>0 && r.input<r.max && r.read>230;
            await shot(key);
        }
        const before=await status();
        await page.locator('[data-avs-skill="1"]').focus();
        await page.keyboard.press('2');
        await page.waitForTimeout(180);
        check.hotkey=await page.locator('[data-avs-skill="2"]').getAttribute('aria-pressed')==='true';
        await page.locator('#send_textarea').fill('123');
        await page.keyboard.press('1');
        check.typing=await page.inputValue('#send_textarea')==='1231' && (await status()).revision===before.revision;
        await page.click('#avs-options');
        await page.selectOption('#avs-scenery','pack');
        await page.selectOption('#avs-tempo','off');
        await page.keyboard.press('Escape');
        await shot('pack-760');
        check.noInk=!await page.locator('.avs-ink').count();
        await page.click('#avs-exit');
        // Inject a host metadata change between the prior-revision read and the first campaign write.
        // Leave the native protection intact. A human click is needed to persist the pending greeting.
        let injected=false;
        await page.route('**/api/chats/get',async r=>{
            if(!injected)injected=await page.evaluate(()=>{
                const c=SillyTavern.getContext();
                if(c.chat.length!==1 || !c.chat[0].extra?.avereth?.events?.length)return false;
                c.chatMetadata.stage_greeting_test=true;
                return true;
            });
            await r.continue();
        });
        await page.evaluate(async initial=>{
            const c=SillyTavern.getContext();
            c.chat.splice(0,c.chat.length,initial);
            await c.saveChat();await c.reloadCurrentChat();
        },greeting);
        await page.waitForSelector('#avereth-action-retry');
        const blocked=await status();
        check.greetingBlocked=injected && await page.locator('#avereth-action-status').getAttribute('data-blocked')==='true';
        await shot('greeting-blocked');
        await page.click('#avereth-action-retry');
        await page.waitForSelector('#avereth-action-retry',{state:'hidden'});
        await page.evaluate(()=>SillyTavern.getContext().reloadCurrentChat());
        const recovered=await status();
        check.greetingRecovered=blocked.revision===recovered.revision && blocked.events===recovered.events
            && recovered.n===1 && recovered.errors===0 && calls.length===c0;
        details.greeting={revision:recovered.revision,events:recovered.events};
    }finally{
        for(const file of written)unlinkSync(file);
    }
});
