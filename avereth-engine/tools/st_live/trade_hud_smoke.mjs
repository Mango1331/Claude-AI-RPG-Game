// The isolated runner supplies real ST, mock model roles and commit/read-back telemetry.
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {watchInput,inputTiming} from './safe_input_timing.mjs';
// ADAPTED MOCK (Arch-P5): the recorded campaigns predate the area model of Arch-Paket 3; their hunting state is carried over
// as in the tests (tests/helpers/area_model.js areaChat), so the final status line reads no historic hunt as a problem
import {areaChat} from '../../tests/helpers/area_model.js';
import {foldChat} from '../../src/host.js';

const f = JSON.parse(gunzipSync(fs.readFileSync(new URL('../../tests/v4/fixtures/user08_205_trade.json.gz',import.meta.url))));
const bid = 'offer.t60.3', seller = 'npc.npchide_buyer', fixed = 'offer.smoke.fixed', service = 'offer.smoke.service';
export const tradeTurns = [
    {key:'hud207sale',player:'I sell 3 × F-Rank Risen Bones Bone',reply:f.reply,answer:f.report},
    {key:'hud207ask',player:'Who buys Skill Stones nearby?',reply:'The buyer studies the materials. She has not paid Alaric, and he keeps hold of the Skill Stone.',answer:{expected:{1:{sold:false,price_gold:null},2:{sold:false,price_gold:null}},deltas:[]}},
    {key:'hud207buy',player:'I buy 2 × Rations, 3 × Bandages',reply:'The merchant counts the rations and bandages into Alaric’s bag and receives the agreed payment.'},
    {key:'arch1service',player:'I buy 1 × guiding him to the north gate',reply:'The buyer pockets the fee and sets off through the market with Alaric, toward the north gate.'},
];
import {openPane} from './hub_helpers.mjs';
export async function tradeHudSmoke(args) {
    const checks={};
    try { return await tradeHudChecks(args,checks); }
    catch (e) { console.log('[trade_hud] checks before the failure: '+JSON.stringify(checks)); throw e; }
}
async function tradeHudChecks({page,calls,worldTimings,idle,onReload,out},checks) {
    const timings=[];
    const panel=page.locator('#avereth-trade'),source=panel.getByRole('combobox',{name:'Waren und Gebote'});
    // ADAPTED U28-08/24: a single piece is added with its own button (data-single), a stack keeps its quantity field
    const pick=async(id,n)=>{const one=panel.locator('button[data-single="'+id+'"]');
        if(await one.count()){if(n>0 && await one.getAttribute('aria-pressed')!=='true')await one.click();}
        else await panel.locator('[data-row="'+id+'"]').fill(String(n));};
    const rowOf=id=>panel.locator('[data-row="'+id+'"], button[data-single="'+id+'"]');
    const seed=async(length=f.chat.length, campaign=f.chat)=>{
        const chat=areaChat(campaign.slice(0,length),(c)=>foldChat(c)),m=chat.at(-1);
        if(campaign===f.chat && length===f.chat.length) m.extra.avereth.events.push({t:'offer.created',d:{offer:{id:fixed,status:'open',seller,at:'loc.alderwatch.alderwatch_market_district',lines:[
            {id:'ration',kind:'goods',what:'Rations',qty:5,price_gold:15},{id:'bandage',kind:'goods',what:'Bandages',qty:5,price_gold:25},
        ]}}},{t:'offer.created',d:{offer:{id:service,status:'open',seller,at:'loc.alderwatch.alderwatch_market_district',lines:[
            {id:'guide',kind:'service',service:'other',what:'guiding him to the north gate',qty:1,price_gold:5,terms:'firm'},
        ]}}});
        await page.evaluate(async msgs=>{
            const c=SillyTavern.getContext();
            c.chat.splice(0,c.chat.length,...msgs.map(m=>({...m,name:m.is_user?c.name1:c.name2,send_date:'2026-11-22',is_system:!!m.is_system})));
            await c.saveChat(); await c.reloadCurrentChat();
        },chat);
        onReload(); await idle();
        if (length!==27 && !await panel.evaluate(e=>e.open) && (await page.locator('#avereth-tab-trade').isVisible().catch(()=>false) || await panel.isVisible())) await openPane(page,'trade');
    };
    const world=()=>page.evaluate(async()=>{
        const {foldChat}=await import('/scripts/extensions/third-party/avereth-engine/src/host.js');
        const c=SillyTavern.getContext(), {state:s,errors}=foldChat(c.chat), u=c.chat.findLast(m=>m.is_user);
        return {clock:s.clock.minute, services:s.services,coin:s.entities.pc.sheet.gold,offers:s.offers,objects:s.objects,errors,events:u.extra.avereth?.events,
            stats:s.entities.pc.sheet.stats,points:s.entities.pc.sheet.free_points,
            input:u.extra.avereth_action_input,applied:c.chat.at(-1).extra?.avereth?.extraction?.status};
    });
    async function turn(button, doubleClick=false) {
        const n=calls.length,w=worldTimings.length;
        await watchInput(page);
        if (doubleClick) await button.evaluate(b=>{b.click();b.click();});
        else await button.click();
        await idle();
        const timing=await inputTiming(page,worldTimings.slice(w)), before=await world();
        await page.evaluate(()=>SillyTavern.getContext().reloadCurrentChat());onReload();await idle();
        const after=await world(),roles=calls.slice(n).map(c=>c.purpose);
        timings.push({roles,timing,reloaded:JSON.stringify(before)===JSON.stringify(after)});
        return {s:after,roles};
    }
    // Arch P1D (Fachplan §13.2.3, GPT-W-01/02): a paid service is a row of the one offer system; the click (a double click
    // too) books it once in the engine, grants the service and leaves the delivery (the walk itself) to the story. First,
    // on its own seed, so a later step cannot hide it (the run log carries the checks of a failed run)
    await seed();
    const hired=await world();
    // User29 P08 (Fachplan §9.3 item 2): the panel opens on an offer he can choose now, never on one that is only information
    // (the newest choosable offer, here the open bid offer.t60.3; an offer that is only information comes after all of them)
    const opened=await source.evaluate(e=>({value:e.value,text:e.selectedOptions[0]?.text||'',order:[...e.options].map(o=>o.value.startsWith('offer.')?(o.text.includes('nur Auskunft')?'info':'open'):'other')}));
    checks.u29P08DefaultChoosable=opened.value.startsWith('offer.') && !opened.text.includes('nur Auskunft') && opened.order.lastIndexOf('open')<(opened.order.indexOf('info')<0?Infinity:opened.order.indexOf('info'));
    if(!checks.u29P08DefaultChoosable) console.log('[trade_hud] u29P08 opened on '+JSON.stringify(opened));
    await source.selectOption(service);
    checks.serviceRow=await rowOf('guide').count()===1;
    await pick('guide',1);
    const guided=await turn(panel.getByRole('button',{name:'Kaufen · 5 gold',exact:true}),true);
    checks.serviceOnce=guided.roles.join(',')==='narrator,extract' && guided.s.coin===hired.coin-5
        && guided.s.events.filter(e=>e.t==='transaction.completed').length===1
        && guided.s.events.filter(e=>e.t==='service.granted').map(e=>e.d.service).join(',')==='other'
        && guided.s.offers[service].status==='accepted' && guided.s.clock===hired.clock;
    await seed();
    const start=await world(),n=calls.length;
    await source.selectOption(fixed);
    await pick('ration',2);await pick('bandage',3);
    checks.preview21=(await panel.locator('output').innerText()).includes('21 gold');
    checks.previewFree=JSON.stringify(await world())===JSON.stringify(start) && calls.length===n;
    await page.setViewportSize({width:800,height:844});
    const first=panel.locator('[data-row="ration"]');
    // ADAPTED U28-08/24: Tab goes from the quantity to its own "Alles", then to the next good's quantity
    await first.focus();await page.keyboard.press('Tab');
    const own=await page.evaluate(()=>document.activeElement.dataset.avAll);
    await page.keyboard.press('Tab');
    checks.narrowAndKeyboard=own==='ration' && await panel.evaluate(e=>e.scrollWidth<=e.clientWidth+2 && document.activeElement.dataset.row==='bandage');
    // D2 (UI masterplan §6.3, build .272): the quantity fields wear the one Bronze/Gold design. The requirement of .207 is
    // legible digits (its first draft showed 1.38:1, its white on #171717 17.93:1): the WCAG contrast of the digits
    // against the field, laid over white and over black (the worst a translucent field can show), is at least 7:1 (AAA).
    // (Until .271: the exact colours of .207.)
    const contrast=await first.evaluate(e=>{
        const css=getComputedStyle(e);
        const parse=t=>{const v=t.match(/[\d.]+/g).map(Number);return {r:v[0],g:v[1],b:v[2],a:v[3]??1};};
        const lin=c=>{c/=255;return c<=0.03928?c/12.92:((c+0.055)/1.055)**2.4;};
        const L=c=>0.2126*lin(c.r)+0.7152*lin(c.g)+0.0722*lin(c.b);
        const ratio=(a,b)=>{const [x,y]=[L(a),L(b)].sort((p,q)=>q-p);return (x+0.05)/(y+0.05);};
        const ink=parse(css.color), field=parse(css.backgroundColor);
        const over=u=>({r:field.r*field.a+u*(1-field.a),g:field.g*field.a+u*(1-field.a),b:field.b*field.a+u*(1-field.a)});
        return {white:ratio(ink,over(255)),black:ratio(ink,over(0)),color:css.color,background:css.backgroundColor};
    });
    checks.quantityContrast=Math.min(contrast.white,contrast.black)>=7;
    await panel.screenshot({path:out+'/trade-cart-narrow.png'});
    await page.setViewportSize({width:1280,height:900});
    checks.noAllocationPanel=await page.locator('#avereth-assign').count()===0;
    await page.fill('#send_textarea','Only if the bandages are clean.');
    const buy=panel.getByRole('button',{name:'Kaufen · 21 gold',exact:true});
    await buy.click();
    checks.conditionalTextProtected=calls.length===n && JSON.stringify(await world())===JSON.stringify(start)
        && await page.inputValue('#send_textarea')==='Only if the bandages are clean.';
    await panel.getByRole('button',{name:'Als freien Text vorbereiten',exact:true}).click();
    const freeText=await page.inputValue('#send_textarea');
    checks.freeDraft=freeText.includes('21 gold') && freeText.endsWith('Only if the bandages are clean.') && calls.length===n;
    await page.fill('#send_textarea','');
    // Arch-P5 (host item of Paket 5 §7; failing since .280, also at A0): since .280 (Fable U1, hud.js hudMode) the old
    // character panel is built into a reply only while "Altes Charakter- und Party-HUD" is on; until then this smoke expected it
    // in every reply, hidden by .277's default. The setting is turned on before the purchase, so its reply carries the panel
    const legacy = (on) => page.evaluate((on) => { const el = document.querySelector('#avereth_legacyhud'); if (!el) return false; el.checked = on; el.dispatchEvent(new Event('change', { bubbles: true })); return document.body.classList.contains('av-legacy-hud') === on; }, on);
    checks.legacyHudShownOnRequest = await legacy(true);
    const bought=await turn(buy,true);
    // Arch-P5 (P1 note, ENT-360 since .281): 2 of 5 rations and 3 of 5 bandages leave a rest on offer, so the offer stays
    // open (until .280 a partial purchase closed it as 'accepted'; the old expectation was outdated, the booking is unchanged)
    checks.onePurchase=bought.roles.join(',')==='narrator,extract' && bought.s.coin===99
        && bought.s.events.filter(e=>e.t==='transaction.completed').length===1 && bought.s.offers[fixed].status==='open'
        && ['Rations','Bandages'].every((name,i)=>Object.values(bought.s.objects).some(o=>o.name===name && o.holder?.entity==='pc' && o.qty===i+2));
    const sheet = page.locator('#chat details.avereth-hud, #chat details.custom-avereth-hud');
    checks.persistedSkillOverview = (await sheet.allTextContents()).some(text =>
        /P[1-5] \(\d+\/\d+ PP\).*Rank F.*Raw Power/.test(text));
    const readCount = calls.length;
    // .277 (decision E4): the old character panel is hidden by default; the player shows it with the setting "Altes
    // Charakter- und Party-HUD" (the same switch a player uses, turned on above), and its Skill details read as before
    const skillRow = page.locator('#chat .mes').last().locator('details.avereth-skill-detail,details.custom-avereth-skill-detail').first();
    const skillGroup = skillRow.locator('xpath=ancestor::details[1]');
    if (!await skillGroup.evaluate(e => e.open)) await skillGroup.locator(':scope > summary').click();
    await skillRow.locator('summary').click();
    checks.skillDetailsReadOnly = await skillRow.locator('pre').isVisible()
        && /P[1-5]/.test(await skillRow.innerText()) && calls.length === readCount
        && JSON.stringify(await world()) === JSON.stringify(bought.s);
    await skillRow.locator('summary').click();
    checks.legacyHudHiddenAgain = await legacy(false) && !(await skillGroup.isVisible());
    // Exercise the host click on the rendered candidates of a prepared clarification.
    const clarification = await page.evaluate(async () => {
        const c = SillyTavern.getContext(), path = '/scripts/extensions/third-party/avereth-engine/';
        const {foldChat} = await import(path+'src/host.js');
        const {targetChoices} = await import(path+'src/hud.js');
        const {loadContentPack} = await import(path+'src/content.js');
        const content = await loadContentPack(async name => (await fetch(path+'content/'+name)).json());
        const state = foldChat(c.chat).state, idx = c.chat.length-2;
        const candidates = state.scene.present.filter(id=>id!=='pc');
        const box = document.createElement('div');
        box.id='rank263-clarification';
        box.innerHTML=targetChoices(state,content,candidates,idx);
        document.querySelector('#chat').append(box);
        return {text:c.chat[idx].mes, id:candidates[0]};
    });
    const choice = page.locator('#rank263-clarification button').first();
    await choice.click();
    const selected = await page.inputValue('#send_textarea');
    checks.targetChoicePreparesOnly = selected.startsWith(clarification.text) && selected.includes(clarification.id)
        && calls.length===readCount && JSON.stringify(await world())===JSON.stringify(bought.s);
    await page.fill('#send_textarea','');
    await page.locator('#rank263-clarification').evaluate(el=>el.remove());
    await seed();await source.selectOption('inventory');
    const lot=start.offers[bid].lines;
    await pick(lot[0].object,2);
    await pick(lot[2].object,1);
    await page.fill('#send_textarea','Who buys Skill Stones nearby?');
    const asked=await turn(panel.getByRole('button',{name:'Gebot erfragen',exact:true}));
    checks.quoteOnly=asked.roles.join(',')==='plan,narrator,extract' && asked.s.coin===120
        && asked.s.offers[bid].status==='open' && JSON.stringify(asked.s.objects)===JSON.stringify(start.objects)
        && asked.s.events.filter(e=>e.t==='decision.opened').length===2;
    await seed();await source.selectOption(bid);
    const sold=await turn(panel.getByRole('button',{name:'Verkaufen · 352 gold',exact:true}));
    checks.originalSale=sold.roles.join(',')==='narrator,extract' && sold.s.coin===472
        && sold.s.events.filter(e=>e.t==='object.moved').length===5 && sold.s.offers[bid].status==='accepted'
        && Object.values(sold.s.objects).some(o=>/skill stone/i.test(o.name) && o.holder?.entity==='pc');
    checks.savedAndReloaded=timings.every(t=>t.timing.verified && t.reloaded)
        && [asked,bought,sold,guided].every(t=>t.s.errors.length===0 && t.s.applied==='applied');
    const afterTrade=calls.length;
    await seed(13);
    const primers=panel.locator('input[data-row], button[data-single]');
    checks.guildSameView=await primers.count()===5 && (await source.inputValue()).includes('manuals')
        && (await panel.innerText()).includes('Primer of Strike') && (await panel.innerText()).includes('1 for 80 gold');
    await seed(27);
    const before=await world();
    await page.fill('#send_textarea','#assign INT 3 WIL 2');
    await page.click('#send_but');await idle();
    await page.evaluate(()=>SillyTavern.getContext().reloadCurrentChat());onReload();await idle();
    const assigned=await world();
    checks.assignReload=assigned.points===0 && assigned.stats.INT===before.stats.INT+3
        && assigned.stats.WIL===before.stats.WIL+2 && !assigned.errors.length && calls.length===afterTrade;
    if (process.env.AVERETH_USER15_CHAT) {
        const original = fs.readFileSync(process.env.AVERETH_USER15_CHAT, 'utf8').trim().split('\n').slice(1).map(JSON.parse);
        await seed(73,original);
        await source.selectOption('offer.t72.3');
        const old = await world();
        await pick('l1',1);
        await pick('l2',1);
        const inn = await turn(panel.getByRole('button',{name:'Kaufen · 5 gold',exact:true}),true);
        checks.user15Inn = inn.roles.join(',') === 'narrator,extract' && inn.s.coin === old.coin-5
            && inn.s.events.filter(e => e.t === 'transaction.completed').length === 1
            && inn.s.events.filter(e => e.t === 'service.granted').map(e=>e.d.service).join(',') === 'lodging,meal'
            && inn.s.clock === old.clock;
        await seed(29,original);
        const rest = page.locator('#avereth-rest'), prior = await world(), count = calls.length;
        await openPane(page,'rest');
        await rest.getByLabel('Rastdauer',{exact:true}).selectOption('120');
        await rest.getByRole('button',{name:'Rast beginnen'}).click();
        await idle();
        await page.evaluate(()=>SillyTavern.getContext().reloadCurrentChat());onReload();await idle();
        const rested = await world();
        checks.user15Rest = calls.length === count && rested.clock === prior.clock+120
            && rested.events.filter(e=>e.t==='pulse.rolled').length===1;
        await seed(125,original);
        const reads = calls.length;
        await page.fill('#send_textarea','#item superior F-Rank sceptre');
        await page.click('#send_but');await idle();
        checks.user15Item = calls.length === reads && /MATK 18/.test(await page.locator('#chat .mes').last().innerText());
    }
    fs.writeFileSync(out+'/trade-hud.json',JSON.stringify({checks,timings,contrast},null,2));
    return checks;
}
