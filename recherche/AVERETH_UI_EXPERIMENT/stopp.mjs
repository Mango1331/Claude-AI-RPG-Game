// Run from the pinned avereth-engine checkout. Requires the disposable, marked ST 1.19.1 installation.
// The product harness provides the lock, ST and mock server, installation and teardown.
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import assert from 'node:assert/strict';
const { runPlaytest } = await import(pathToFileURL(resolve('tools/st_live/stage_smoke.mjs')));

await runPlaytest(async ({page, idle, status, turns, hud, hold, calls, check, details}) => {
    const click = selector => page.locator(selector).click();
    const open = async () => {
        if (!await page.isVisible('#avs-stage')) await click('#avs-enter');
        await page.locator('#avs-stage').waitFor();
    };
    if (await page.isVisible('#avereth-action-retry')) {
        const first = await status();
        assert.equal(first.events, 1);
        await click('#avereth-action-retry');
        await idle();
        assert.equal(first.revision, (await status()).revision);
    }
    await open();
    for (const step of [['Mage'], ['Flame Lance', 'Arcane Wave']]) {
        for (const label of step) await page.locator('.avs-create [data-start]').filter({hasText:label}).click();
        await click('.avs-create [data-begin]');
        await idle();
    }
    await page.fill('#send_textarea',turns[0].player);
    await page.locator('#send_textarea').press('Enter');
    await idle();
    await click('[data-avs-action="skill:mage.flame_lance"]');
    await click('[data-avs-figure="mon.barkscorpion_1"]');
    await page.selectOption('#avereth-action-mode','hud_roleplay');
    await page.fill('#send_textarea',hud.player);
    await click('#send_but');
    await idle();
    const start = await status();
    assert.equal(start.n, 9);
    assert.equal(start.mp, 56);
    const events = () => page.evaluate(() => JSON.stringify(
        SillyTavern.getContext().chat.findLast(m=>m.is_user)?.extra?.avereth?.events));
    const paid = await events();
    details.trials = [];
    // ST dispatches a nested native click. Observe both and the actual generation event.
    const trace = await page.evaluateHandle(() => {
        const c = SillyTavern.getContext(), log = [];
        document.addEventListener('click',e=>{
            if(['avs-again','avs-stop'].includes(e.target.id))
                log.push([e.target.id+'@'+e.clientX+','+e.clientY,performance.now()]);
        },true);
        for (const id of ['avs-stop','mes_stop'])
            document.getElementById(id).addEventListener('click',()=>log.push([id,performance.now()]),true);
        c.eventSource.on(c.eventTypes.GENERATION_STOPPED,()=>log.push(['stopped',performance.now()]));
        return log;
    });
    // One cancellation per installation. Do not waive a pending provider check for another trial.
    {
        const delay = 0;
        assert.equal(await events(),paid);
        const first = calls.length;
        await trace.evaluate(log => {log.length=0;});
        hold('narrator');
        let close;
        try {
            await click('#avs-again');
            for (let i=0; i<300 && !calls[first]; i++) await page.waitForTimeout(50);
            assert.equal(calls[first]?.purpose,'narrator');
            await page.waitForTimeout(delay);
            const t = performance.now();
            await click('#avs-stop');
            // Keep the mock blocked until ST closes its upstream connection. A timeout is a failed check.
            for(let i=0;i<200 && calls[first].finished==null;i++) await page.waitForTimeout(25);
            close = Math.round(performance.now()-t);
        } finally { hold(null); }
        await idle();
        const s = await status();
        const log = await trace.evaluate(log=>log.map(([key,at])=>[key,Math.round((at-log[0][1])*10)/10]));
        const finished = calls[first].finished;
        details.trials.push({delay, log, clickToDisconnectMs:close, finished, messages:s.n, mp:s.mp,
            events:s.events, turns:s.turns, errors:s.errors, calls:calls.slice(first).map(c=>c.purpose)});
        check['signals'+delay] = log.filter(r=>!r[0].includes('@')).map(r=>r[0]).join(',')==='avs-stop,mes_stop,stopped';
        check['closed'+delay] = finished===false && calls.length===first+1;
        check['sameTurn'+delay] = (await events())===paid && s.n===8 && s.turns===1 && s.mp===56 && !s.errors;
    }
    await trace.dispose();
});
