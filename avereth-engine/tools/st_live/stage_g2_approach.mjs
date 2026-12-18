// G2 (GPT-Gegenreview Naturtest .305, P2): browser check of the melee opener against an animal of no threat
// ("Außenstehend", MEDIUM) on the stage. Disposable, marked sandbox only:
// AVERETH_ST_DIR=/tmp/<sandbox>/SillyTavern node tools/st_live/stage_g2_approach.mjs
// The warrior seed of the HUD matrix (K13-W #49), the lynx at MEDIUM, unaware and marked as no threat. Played with clicks:
// Kampf → Basic Attack → the lynx → the offered step → Aktion senden; then the booked step is read from the saved chat.
import assert from 'node:assert/strict';
import {seedChat} from './hud_matrix_cases.mjs';
import {runPlaytest} from './stage_smoke.mjs';
import {campaignStart} from '../../src/v4/campaign_start.js';
import {ENGINE_VERSION} from '../../src/util.js';

await runPlaytest(async ({page,idle,seed,shot,check,details})=>{
    const {chat,last,target}=seedChat({cls:'warrior',fight:'pre',band:'MEDIUM',aware:false,act:'approach',way:'hud'});
    last.extra.avereth.events.push({t:'entity.updated',d:{id:target,set:{threat:false}}});
    // a campaign of this build (.305 and later refuse older chats); the seed's play is unchanged
    campaignStart(chat).engine_version=ENGINE_VERSION;
    const first=chat.find(m=>m.extra?.avereth?.events?.some(e=>e.t==='campaign.started'));
    if(first.swipe_info?.[first.swipe_id ?? 0])first.swipe_info[first.swipe_id ?? 0].extra=structuredClone(first.extra);
    if(last.swipe_info?.[last.swipe_id ?? 0])last.swipe_info[last.swipe_id ?? 0].extra=structuredClone(last.extra);
    await seed(chat);
    const read=()=>page.evaluate(async id=>{
        const {foldChat,rec}=await import('/scripts/extensions/third-party/avereth-engine/src/host.js');
        const c=SillyTavern.getContext().chat,{state,errors}=foldChat(c),u=c.findLast(m=>m.is_user);
        return {band:state.encounter?.combatants?.[id]?.current?.band || state.scene.positions?.[id]?.band,
            outcome:rec(u)?.events?.findLast(e=>e.t==='outcome.recorded')?.d?.outcome || null,
            selection:u?.extra?.avereth_action_input?.selection || null,errors:errors.length};
    },target);
    if(!await page.locator('#avs-stage').isVisible())await page.locator('#avs-enter').click();
    const fight=page.locator('[data-avs-action="skill:warrior.basic_attack"]');
    if(!await fight.isVisible())await page.getByRole('button',{name:'Kampf',exact:true}).first().click();
    await fight.waitFor();
    details.tabs=await page.locator('.ac-tabs button').allTextContents();
    assert.ok(details.tabs.includes('Bewegung'),'the stage offers Bewegung before the fight: '+details.tabs.join(', '));
    await fight.click();
    await page.locator(`[data-avs-figure="${target}"]`).click();
    const offer=page.locator('[data-avs-approach]');
    await offer.waitFor();
    details.offer=(await offer.textContent()).trim();
    details.refused=(await page.locator('.ac-plan').textContent()).trim();
    await shot('g2-offer');
    await offer.click();
    await page.locator('#avereth-action-send').waitFor({state:'visible'});
    details.plan=(await page.locator('.ac-plan').textContent()).trim();
    await shot('g2-draft');
    await page.selectOption('#avereth-action-mode','hud_roleplay');
    await page.locator('#avereth-action-send').click();
    await idle();
    const after=await read();
    details.after=after;
    assert.equal(after.errors,0);
    assert.equal(after.selection?.kind,'phase');
    assert.deepEqual(after.selection.steps.map(s=>s.kind),['move','attack']);
    assert.ok(after.outcome,'the engine booked the HUD action');
    assert.notEqual(after.band,'MEDIUM','he stepped closer');
    await shot('g2-after');
    check.g2Approach=true;
});
