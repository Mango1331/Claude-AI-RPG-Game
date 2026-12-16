// One player, one disposable SillyTavern chat. Input/revision tests precede the historical long-chat replay.
// No UI injection, direct action calls, forced clicks, or generated personal media.
const field = '#send_textarea', sendButton = '#send_but', inventory = 'nav [data-avs-open="inventory"]';

export async function journey({page, idle, fixture, status, shot, hold, calls, turns, hud, check, details, greeting}) {
    const click = selector => page.locator(selector).click();
    const active = () => page.locator('#avs-stage').isVisible();
    const original = await page.evaluateHandle(() => [...document.querySelectorAll('#chat,#sheld,#send_textarea,#form_sheld')]);
    const connected = () => original.evaluate(nodes => nodes.length === 4 && nodes.every(n =>
        n === document.getElementById(n.id) && n.isConnected && n.getBoundingClientRect().width > 0));
    const sequence = start => calls.slice(start).map(c => c.purpose).join(',');
    const waitForCall = async (start, name) => {
        for (let i=0; i<300; i++) {
            if (calls.slice(start).some(c => c.purpose === name)) return;
            await page.waitForTimeout(50);
        }
        throw new Error('Missing ' + name + ' call, observed ' + sequence(start));
    };
    let located;
    async function checkAtlas(key, snapshot) {
        const before = calls.length;
        await click('.avs-head [data-avs-open=atlas]');
        // The current atlas restores the saved camera when the place is unchanged.
        const board = page.locator('.avs-world #board[data-ready]');
        await board.waitFor();
        const opened = await board.getAttribute('data-ready');
        check[key+'Camera'] = key === 'swipe' ? opened === 'world'
            : key === 'regenerate' ? opened === located : opened === 'world' || opened === located;
        await click('.avs-world #locate');
        await page.locator('.avs-world #board[data-ready]:not([data-ready=world])').waitFor();
        located = await board.getAttribute('data-ready');
        check[key+'Atlas'] = await page.locator('.avs-world .player').count() === 1
            && snapshot.place === (await status()).place && before === calls.length;
        await click('#avs-back');
    }
    const record = async (key,start) => {
        const s = {...await status(), calls:sequence(start)};
        if (await active()) {
            const pools = await page.locator('#avs-pools .avs-pool').evaluateAll(nodes =>
                Object.fromEntries(nodes.map(el=>[el.dataset.pool,Number(el.lastChild.textContent.split('/')[0])])));
            s.display = {hp:pools.HP, mp:pools.MP};
            check[key+'Pools'] = s.display.hp === s.hp && s.display.mp === s.mp;
        }
        return details[key] = s;
    };
    const events = () => page.evaluate(() => JSON.stringify(
        SillyTavern.getContext().chat.findLast(m => m.is_user)?.extra?.avereth?.events));
    const open = async () => {
        if (!await active()) await click('#avs-enter');
        await page.locator('#avs-stage').waitFor();
    };
    const leave = async () => {
        await click('#avs-exit');
        await page.locator('#avs-stage').waitFor({state:'hidden'});
        return await connected() && await page.locator('#avs-enter').isVisible();
    };

    let start = calls.length;
    check.nativeStart = greeting.some(e => e.t === 'campaign.started' && e.runtime === 'v4' && e.path === 'c')
        && (await status()).mode === 'creation' && !await active();
    await open();
    const choose = name => page.locator('.avs-create [data-start]').filter({hasText:name}).click();
    await choose('Mage');
    await shot('creation');
    await click('.avs-create [data-begin]');
    await idle();
    await choose('Flame Lance');
    check.needsTwoSkills = await page.isDisabled('.avs-create [data-begin]');
    await choose('Arcane Wave');
    await shot('skills');
    await click('.avs-create [data-begin]');
    await idle();
    const creation = await record('creation', start);
    check.creation = creation.n === 5 && creation.last.includes('creation.completed') && creation.mp === 72 &&
        creation.mode === 'story' && !creation.errors && !creation.calls.includes('plan');
    check.nativeControls = await connected();
    await shot('arrival');

    start = calls.length;
    await page.locator(field).pressSequentially('cijpq m123');
    await page.locator(field).press('ArrowLeft');
    check.keyboard = await page.inputValue(field) === 'cijpq m123' && calls.length === start;
    await page.fill(field, turns[0].player);
    await page.locator(field).press('Enter');
    await waitForCall(start,'narrator');
    await idle();
    const free = await record('free',start);
    check.free = free.n === 7 && free.user === turns[0].player && !free.typed && free.turns === 1 &&
        free.mode === 'combat' && free.extraction === 'applied' && free.calls === 'plan,narrator,extract' && !free.errors;
    await shot('encounter');

    start = calls.length;
    const messageHud = page.locator('#chat .last_mes .mes_text details[class*="avereth-combat-hud"]').first();
    check.hudDefault = await messageHud.count() === 1 && !await messageHud.isVisible();
    await click('#avs-hud');
    const seen = await messageHud.isVisible();
    await click('#avs-hud');
    check.hudFold = seen && !await messageHud.isVisible();
    await shot('reading-battle');
    await click('#avs-hud');
    check.hudRestored = await messageHud.isVisible() && (await status()).revision === free.revision;
    await page.locator(field).pressSequentially('123');
    check.combatKeys = await page.inputValue(field) === '123' && !await page.isVisible('#avereth-action-mode');
    await page.fill(field,'');
    const target = 'mon.barkscorpion_1';
    await click('[data-avs-action="skill:mage.flame_lance"]');
    await click('[data-avs-figure="'+target+'"]');
    await page.selectOption('#avereth-action-mode','hud_roleplay');
    await page.fill(field,hud.player);
    check.draftOnly = calls.length === start && (await status()).revision === free.revision;
    await shot('aim');

    // Keep both phases open independently. Observe only the installed DOM while ST is generating.
    hold('narrator');
    let booked;
    try {
        const sending = performance.now();
        await page.dblclick(sendButton);
        await waitForCall(start,'narrator');
        const narration = await record('narration',start);
        booked = await events();
        check.bookedDuringNarration = narration.mp === free.mp - 16 && narration.typed && narration.turns === 1
            && narration.last.includes('outcome.recorded') && narration.calls === 'narrator';
        const moving = page.locator('#avs-motion .ac-results [role=status]');
        await moving.waitFor();
        details.motion = {msToObserved:Math.round(performance.now()-sending), text:await moving.innerText()};
        check.motionDuringNarration = !!details.motion.text && calls[start].finished == null;
        await shot('narration');
        await click('#avs-motion .ac-results [data-ac-skip]');
        check.skip = !await moving.isVisible() && await events() === booked;
        hold('extract');
        await waitForCall(start,'extract');
        await page.waitForFunction(() => SillyTavern.getContext().chat.at(-1)?.extra?.avereth?.extraction?.status === 'pending');
        await page.fill(field,'m123');
        await page.locator(field).press('Enter');
        details.pendingClick = await page.isVisible(sendButton) && await page.isEnabled(sendButton);
        if (details.pendingClick) await click(sendButton);
        const during = await record('extract',start);
        check.pending = during.extraction === 'pending' && during.draft === 'm123' &&
            during.calls === 'narrator,extract' && during.turns === 1 && during.mp === narration.mp && await events() === booked;
        await shot('extract');
    } finally { hold(null); }
    await idle();
    const turn = await record('hud',start);
    const sameTurn = async s => s.typed && s.user === hud.player && s.mp === free.mp-16 && s.turns === 1 &&
        s.n === free.n+2 && s.calls === 'narrator,extract' && s.extraction === 'applied' && !s.errors && await events() === booked;
    check.singleRoleplayBooking = await sameTurn(turn) && turn.draft === 'm123' && await page.evaluate(target => {
        const u = SillyTavern.getContext().chat.findLast(m => m.is_user);
        const input = u.extra?.avereth_action_input;
        return input?.mode === 'hud_roleplay' && input.text === u.mes && input.selection.target === target
            && input.selection.skill === 'mage.flame_lance';
    },target);
    await page.fill(field,'');
    await shot('battle');

    for (const [key,selector] of [['swipe','#chat .last_mes .swipe_right'], ['regenerate','#avs-again']]) {
        start = calls.length;
        await click(selector);
        await waitForCall(start,'narrator');
        await idle();
        const s = await record(key,start);
        await checkAtlas(key,s);
        check[key] = await sameTurn(s) && (key !== 'swipe' || s.swipe === 1);
    }
    start = calls.length;
    hold('narrator');
    try {
        const again = await page.locator('#avs-again').boundingBox();
        await click('#avs-again');
        await waitForCall(start,'narrator');
        const cancel = page.locator('#avs-stop');
        await cancel.waitFor();
        const pos = await cancel.boundingBox();
        // The second click must be outside the 12 px protection radius even on a fast ST.
        details.stopSeparation = Math.round(Math.abs((again.x+again.width/2)-(pos.x+pos.width/2)));
        check.distinctStop = details.stopSeparation > 12;
        await cancel.click();
        // Keep the mock pending until the native abort reaches it.
        for (let i=0; i<200 && calls[start].finished==null; i++) await page.waitForTimeout(25);
        check.stopDisconnected = calls[start].finished === false;
    } finally { hold(null); }
    await idle();
    const stop = await record('stop',start);
    check.stop = stop.calls === 'narrator' && stop.n === turn.n-1 && stop.mp === turn.mp && await events() === booked;

    const mes = '#chat .mes[mesid="'+(free.n-1)+'"]';
    await page.locator(mes).hover();
    await click(mes+' .mes_edit');
    const edit = '#curEditTextarea';
    const revised = await page.inputValue(edit) + ' The air is still.';
    start = calls.length;
    await page.fill(edit,revised);
    // ST's Translate listener may save during MESSAGE_UPDATED. A click alone hasn't finished the edit.
    const updated = await page.evaluateHandle(() => {
        const c = SillyTavern.getContext(), marker = {done:false};
        c.eventSource.once(c.eventTypes.MESSAGE_UPDATED, () => {marker.done=true;});
        return marker;
    });
    await click(mes+' .mes_edit_done');
    await page.waitForFunction(marker=>marker.done,updated,{timeout:45000});
    await updated.dispose();
    await idle();
    const edited = await record('edited',start);
    await checkAtlas("edit",edited);
    check.nativeEdit = await page.evaluate(text => SillyTavern.getContext().chat.some(m=>m.mes === text),revised)
        && edited.events < stop.events && edited.mp === free.mp && edited.revision !== stop.revision && !edited.calls;
    await page.evaluate(() => SillyTavern.getContext().reloadCurrentChat());
    await idle();
    await page.waitForSelector('#avs-stage');
    check.restoredOnReload = await active();
    await page.locator('#avs-pools .avs-pool').first().waitFor();
    const reload = await record('reload',start);
    await checkAtlas("reload",reload);
    check.reload = reload.revision === edited.revision && reload.events === edited.events && reload.mp === edited.mp && !reload.calls;
    check.returnToST = await leave() && (await status()).revision === edited.revision;
    await shot('native');
    await longChat({page,fixture,shot,check,details,status,click,open,leave,calls});
}

async function longChat({page,fixture,shot,check,details,status,click,open,leave,calls}) {
    const start = calls.length;
    await fixture('user30',199);
    const prior = await status();
    check.historical = prior.n === 199 && prior.events === 1742 && prior.gold === 558 && !prior.errors;
    await open();
    await shot('market');
    const measure = () => page.locator('#chat').evaluate(el => ({
        visible:el.checkVisibility({visibilityProperty:true,checkVisibilityCSS:true}), inert:el.inert,
        width:Math.round(el.getBoundingClientRect().width), scrollHeight:el.scrollHeight,
        field:Math.round(document.querySelector('#avs-field').getBoundingClientRect().width)
    }));
    const reader = [await measure()];
    for (const label of ['wide','closed','normal']) {
        await click('#avs-read');
        await shot('reading-'+label);
        reader.push(await measure());
    }
    details.reader = reader;
    const [normal,wide,closed,restored] = reader;
    check.reader = normal.visible && wide.visible && wide.width > normal.width && !closed.visible && closed.inert &&
        closed.field > normal.field && restored.visible && !restored.inert && restored.width === normal.width;
    check.closedReader = closed.scrollHeight <= Math.max(normal.scrollHeight,restored.scrollHeight)*1.1;
    await page.emulateMedia({colorScheme:'light',reducedMotion:'reduce'});
    details.contrast = await page.evaluate(() => {
        const rgb = color => color.match(/[0-9.]+/g).slice(0,3).map(Number);
        const luminance = color => rgb(color).map(x=>x/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4)
            .reduce((sum,v,i)=>sum+v*[.2126,.7152,.0722][i],0);
        const text = getComputedStyle(document.querySelector('#chat .last_mes .mes_text')).color;
        const background = getComputedStyle(document.querySelector('#chat')).backgroundColor;
        const [low,high] = [luminance(text),luminance(background)].sort((a,b)=>a-b);
        return {text, background, plainTextRatio:+((high+.05)/(low+.05)).toFixed(2)};
    });
    check.readability = details.contrast.plainTextRatio >= 4.5;
    await page.locator('#avs-options').press('Enter');
    await page.selectOption('#avs-tempo','off');
    await page.selectOption('#avs-scenery','fit');
    await shot('options');
    check.reduced = await page.locator('#avs-stage').getAttribute('data-motion') === 'off';
    await page.keyboard.press('Escape');
    await page.setViewportSize({width:760,height:820});
    await shot('narrow');
    check.narrow = await page.evaluate(() => ['#avs-stage','#send_textarea','#send_but'].every(sel=>{
        const r=document.querySelector(sel)?.getBoundingClientRect();
        return r?.width>0 && r.left>=-1 && r.right<=innerWidth+1 && r.top>=-1 && r.bottom<=innerHeight+1;
    }));
    await click(inventory);
    await page.locator('.avs-sheet').waitFor();
    check.book = (await page.locator('#lab').innerText()).length > 100;
    await shot('inventory');
    await page.keyboard.press('Escape');
    check.escape = !await page.locator('.avs-sheet').isVisible();
    await page.setViewportSize({width:1600,height:940});

    // Sampling after Chromium GC avoids presenting transient allocations as retained nodes.
    const cdp = await page.context().newCDPSession(page);
    const sample = async () => {
        await cdp.send('HeapProfiler.collectGarbage');
        return {...await cdp.send('Memory.getDOMCounters'), bytes:(await cdp.send('Runtime.getHeapUsage')).usedSize,
            stageNodes:await page.locator('#avs-stage *').count()};
    };
    details.memory = [await sample()];
    details.inventoryMs = [];
    for (let i=1;i<=12;i++) {
        const begin = performance.now();
        await click(inventory);
        await page.locator('.avs-sheet').waitFor();
        details.inventoryMs.push(Math.round(performance.now()-begin));
        await click('#lab [data-a=exit]');
        await page.locator('.avs-sheet').waitFor({state:'hidden'});
        if (i%6 === 0) details.memory.push(await sample());
    }
    await cdp.detach();
    check.noStageNodeGrowth = details.memory.at(-1).stageNodes === details.memory[0].stageNodes;
    const after = await status();
    details.historical = {n:prior.n,events:prior.events,mp:prior.mp,gold:prior.gold};
    check.longChatUnchanged = await leave() && prior.revision === after.revision && prior.events === after.events &&
        prior.mp === after.mp && prior.gold === after.gold && calls.length === start;
}
