// Disposable ST 1.19.1 only. A copy of each original User33 prefix is saved and
// reloaded before the clicks. The two responses are LOCAL ADAPTED MOCKS built
// from the archived prose and parsed extraction, delivered after shorter waits.
// Same sandbox, ST ports and browser variables as stage_smoke.mjs. Needs ffmpeg with libx264.
// node tools/st_live/stage_film.mjs <User33.jsonl> [15,17,25,29,57,59] [2,0]
// Third argument: comma-separated reader settings (2 hidden, 0 standard, 1 wide). Default 2.
// AVERETH_FILM_WAIT_MS can lengthen the first mock, e.g. 9000 for an extended journey.
// AVERETH_FILM_AUDIO=1 records the actual SFX bus in builds that include the mixer.
// AVERETH_FILM_FIGURES=1 opens via the opponent's popover if outside combat,
// shows the marked target before selecting the skill and holds the next decision.
// For these clips with audio the in-game effects slider is set to 100%.
// AVERETH_ST_OUT/<Mnumber>[-read|-wide].mp4, timings and checks in result.json.
// User data stays in the disposable host. Do not publish the output directory or logs.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { toJsonLines } from '../extract_adapter.mjs';
import { film } from './stage_film_capture.mjs';
import { runPlaytest } from './stage_smoke.mjs';
import { foldChat, rec } from '../../src/host.js';
import { actionPrefix } from '../../src/action_input.js';

const file = readFileSync(process.argv[2]);
const sha = '8cc6a544a5180543da4701ccc731306ccf253c86bf4490f32ad5585a335ab8a1';
assert.equal(createHash('sha256').update(file).digest('hex'), sha, 'Expected original User33');
const chat = file.toString().trim().split('\n').slice(1).map(l => {
    const { mes, is_user, is_system, extra } = JSON.parse(l);
    return { name: is_user ? 'Player' : 'Avereth', mes, is_user, is_system,
        extra: Object.fromEntries(Object.entries(extra || {}).filter(([k]) => k.startsWith('avereth') || k === 'display_text')) };
});
const numbers = (process.argv[3] || '15,17,25,29,57,59').split(',').map(Number);
const readers = (process.argv[4] || '2').split(',').map(Number);
const figures = process.env.AVERETH_FILM_FIGURES === '1';
const narratorMs = Number(process.env.AVERETH_FILM_WAIT_MS || 2100);
assert.ok(Number.isInteger(narratorMs) && narratorMs >= 0 && narratorMs <= 15000);
assert.ok(readers.every(n => [0,1,2].includes(n)));
assert.ok(numbers.every(n => [11,15,17,25,27,29,31,33,39,41,43,45,47,55,57,59,63,75,81].includes(n)));

function answer(text, stream) {
    const packet = { id: 'film', object: stream ? 'chat.completion.chunk' : 'chat.completion', model: 'mock-narrator', created: 0 };
    if (!stream) return { contentType: 'application/json', json: { ...packet, choices: [{index: 0, message: { role:'assistant', content:text }, finish_reason:'stop'}] } };
    const delta = (d,finish_reason=null) => 'data: '+JSON.stringify({...packet,choices:[{index:0,delta:d,finish_reason}]})+'\n\n';
    return {contentType:'text/event-stream',body:delta({content:text}) + delta({},'stop') + 'data: [DONE]\n\n'};
}
function summary(s) {
    const { hp, mp, level, gold, xp } = s.entities.pc.sheet;
    return { place: s.scene.at, minute: s.clock.minute, hp, mp, level, gold, xp, mode: s.mode,
        targets: Object.entries(s.encounter?.combatants || {}).map(([id,f]) => [id, f.current.hp]) };
}

async function markFigure(page,source,marks) {
    if(await page.isVisible('.avs-troupe')) {
        await page.locator('.avs-troupe [data-continuity="'+source.target+'"]').click();
        const mark=page.locator('.avs-interact button',{hasText:'Ziel markieren'});
        await mark.waitFor({state:'visible'});
        await page.waitForTimeout(880);
        marks.target=Date.now();
        await mark.click();
    } else {
        marks.target=Date.now();
        await page.locator('[data-avs-figure="'+source.target+'"]').click();
    }
    await page.waitForSelector('[data-avs-figure="'+source.target+'"][data-chosen]');
    marks.aim=Date.now();
    await page.waitForTimeout(1100);
}

async function travelDraft(page,source) {
    const quiet=page.locator('.avs-doors .avs-sneak input');
    const onStage=source.stealth && await quiet.isVisible();
    if(onStage)await quiet.check();
    if(source.enter)await page.locator('.avs-doors [data-route=door]',{hasText:'Eintreten'}).click();
    else if(source.to?.new)await page.locator('.avs-doors [data-route=steps]',{hasText:'Weitergehen'}).click();
    else await page.locator('#avs-pin [data-avs-guild=travel]').click();
    if(source.stealth && !onStage)await page.locator('#avereth-travel-stealth input').check();
}

async function tradeDraft(page,source) {
    await page.locator('nav [data-avs-open=trade]').click();
    await page.selectOption('#avs-book [aria-label="Handelspartner"]',source.party);
    const submit=page.locator('#avs-book .g-actions .g-primary');
    assert.match(await submit.innerText(),/Verkaufen/);
    assert.ok((await submit.innerText()).includes(String(source.total_gold)));
    return submit;
}

await runPlaytest(async ({page, idle, seed, status, check, calls, details, out}) => {
    await page.setViewportSize({width:1280,height:840});
    const sound=process.env.AVERETH_FILM_AUDIO==='1'
        ?await (await import('./stage_film_sound.mjs')).captureStageAudio(page):null;
    const greeting=await page.evaluate(()=>SillyTavern.getContext().chat);
    const click=selector=>page.locator(selector).click();
    const wait=ms=>page.waitForTimeout(ms);
    details.source=sha;
    details.narratorMs=narratorMs;
    let n, requests;
    const endpoint='**/api/backends/chat-completions/generate';
    await page.route(endpoint, async route=>{
        const body=route.request().postDataJSON();
        const system=body.messages?.[0]?.content || '';
        const extract=system.startsWith('You read one reply');
        const kind=extract?'extract':'narrator';
        requests.push({kind,at:Date.now()});
        console.log('local replay',n,kind);
        const text=extract?toJsonLines(rec(chat[n+1]).extraction.raw):chat[n+1].mes;
        await wait(extract?1200:narratorMs);
        await route.fulfill(answer(text,body.stream));
    });
    try {
        for(const reader of readers)for(n of numbers) {
            requests=[];
            const key='M'+n+['-read','-wide',''][reader];
            const source=chat[n].extra.avereth_action_input.selection;
            const combat=source.kind==='attack';
            const trade=source.kind==='trade.accept';
            const prefix=chat.slice(0,n);
            const expected=summary(foldChat(chat,n+2).state);
            await seed(prefix);
            const start=await status();
            assert.equal(start.errors,0);
            assert.equal(start.revision,actionPrefix(prefix));
            if(!await page.isVisible('#avs-stage')){
                await page.locator('#avs-enter').focus();
                await click('#avs-enter');
            }
            const selected='body[data-avs-read="'+reader+'"]';
            for(let i=0;i<2 && !await page.isVisible(selected);i++)await click('#avs-read');
            assert.ok(await page.isVisible(selected));
            assert.equal(await page.isVisible('#chat'),reader!==2);
            if(figures && sound && await page.inputValue('#avs-level')!=='100') {
                await click('#avs-sound');
                await page.locator('#avs-level').press('End');
                assert.equal(await page.inputValue('#avs-level'),'100');
                await click('#avs-sound');
            }
            await page.mouse.move(2,2);
            await wait(600);
            console.log('begin',n,start.mode,source.kind,source.skill);
            const capture=await film(page,out,key,async()=>{
                if(figures && combat)await wait(1080);
                const marks={select:Date.now()};
                let submit=page.locator('#avereth-action-send');
                if(trade)submit=await tradeDraft(page,source);
                else if(!combat)await travelDraft(page,source);
                else {
                    if(figures)await markFigure(page,source,marks);
                    else {
                        if(!await page.isVisible('[data-avs-action]'))await click('nav [data-avs-open=fight]');
                        await wait(450);
                    }
                    marks.skill=Date.now();
                    await click('[data-avs-action="skill:'+source.skill+'"]');
                    if(!figures) {
                        await wait(480);
                        marks.target=Date.now();
                        await click('[data-avs-figure="'+source.target+'"]');
                    } else {
                        await wait(650);
                        // Marking an opponent in the scene opens the formation.
                        // A target-band attack still needs its explicit anchor.
                        if(source.aim==='target' && !await page.isVisible('#avereth-action-mode')) {
                            marks.anchor=Date.now();
                            await click('[data-avs-figure="'+source.target+'"]');
                            await wait(650);
                        }
                    }
                }
                if(!trade)await page.selectOption('#avereth-action-mode','hud_roleplay');
                await wait(650);
                marks.send=Date.now();
                await submit.click();
                await page.mouse.move(2,2);
                await page.waitForFunction(index=>SillyTavern.getContext().chat[index]?.extra?.avereth?.events
                    ?.some(e=>e.t==='outcome.recorded'),n);
                marks.booked=Date.now();
                if(combat)await page.waitForSelector('#avs-motion .ac-results',{state:'attached'});
                await idle();
                if(combat)await page.waitForSelector('#avs-motion.ac-playing',{state:'hidden',timeout:42000});
                await page.waitForSelector('#avs-transit .avs-passage',{state:'detached',timeout:12000});
                marks.done=Date.now();
                if(await page.isVisible('.avr-toast .avr-close')) {
                    await wait(1600);
                    if(await page.isVisible('.avr-toast .avr-close'))await click('.avr-toast .avr-close');
                    await page.mouse.move(2,2);
                }
                if(figures && combat) {
                    const next=expected.mode==='combat'?'[data-avs-action]:enabled':'.avs-troupe [data-actor="0"]';
                    await page.waitForSelector(next);
                    marks.ready=Date.now();
                    await wait(1800);
                } else await wait(750);
                assert.equal(await page.isVisible('#chat'),reader!==2);
                for (const r of requests)marks[r.kind]=r.at;
                return marks;
            },sound);
            console.log('clip',key,capture.duration,capture.sourceFrames,capture.cues);
            const actual=await status();
            assert.equal(actual.n,n+2);
            assert.deepEqual(requests.map(r=>r.kind),['narrator','extract']);
            assert.equal(actual.extraction,'applied');
            assert.equal(actual.errors,0);
            assert.equal(actual.turns,1);
            const result=await page.evaluate(()=>SillyTavern.getContext().chat.slice(-2));
            const chosen=result[0].extra.avereth_action_input.selection;
            assert.deepEqual({...chosen,id:null},{...source,id:null});
            const current=summary(foldChat([...prefix,...result]).state);
            assert.deepEqual(current,expected);
            const booked=events=>events.filter(e=>['resource.changed','xp.changed','dungeon.cleared','level.up','object.created','pulse.rolled','coin.changed','object.moved','transaction.completed'].includes(e.t));
            assert.deepEqual(booked(rec(result[0]).events),booked(rec(chat[n]).events));
            assert.ok(result[1].mes.trim()===chat[n+1].mes.trim(),'Narrative differs from original');
            details[key]={...capture,state:current};
            check[key]=true;
        }
    } finally {
        await sound?.restore();
        await page.unroute(endpoint);
        await seed(greeting);
    }
    check.noProvider=calls.length===0;
});
