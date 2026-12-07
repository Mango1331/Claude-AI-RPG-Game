import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
import { execFileSync } from 'node:child_process';
import { openPane, closePane } from './hub_helpers.mjs';
import { archivedAnswers } from '../../tests/helpers/movement_chain.js';

const source = JSON.parse(gunzipSync(readFileSync(new URL('../../tests/v4/fixtures/user26_286_originals.json.gz', import.meta.url))));
function cases() {
    const answer = JSON.parse(source.answers[33].content);
    const hunts = ['full', 'timeOnly'].map(mode => ({ mode, prefix:source.chat.slice(0,23), input:source.chat[23].mes,
        answers:[{role:'plan',text:source.answers[31].content},{role:'narrator',text:source.chat[24].mes},
            {role:'extract',text:JSON.stringify(mode === 'full' ? answer : {...answer,deltas:answer.deltas.filter(d => d.type === 'time')})}]}));
    const archive = 'testrun_10b/openrouter-20261207-codex-ab-architektur/gegenprobe/B1-19018/chat.jsonl.xz';
    const packed = execFileSync('git',['show','8d885047:'+archive],{maxBuffer:32<<20});
    const messages = execFileSync('xz',['-dc'],{input:packed,encoding:'utf8',maxBuffer:96<<20}).trim().split('\n').map(l=>JSON.parse(l)).filter(m=>'mes' in m);
    const prefix = messages.slice(0,147);
    let removed = 0, stripped = 0;
    for (const msg of prefix) if (msg.extra?.avereth?.events) msg.extra.avereth.events = msg.extra.avereth.events.filter(e => {
        if(e.t !== 'scene.unplaced_objects') return true;
        removed++; return false;
    });
    const extract = archivedAnswers(messages[148]).map(a => {
        const raw = JSON.parse(a.content);
        for (const d of raw.deltas) if ('stop' in d) {delete d.stop; stripped++;}
        return {role:'extract',text:JSON.stringify(raw)};
    });
    if (removed !== 2 || stripped !== 5) throw Error(`foreign archive transport mismatch: ${removed}, ${stripped}`);
    return [...hunts, {mode:'satchel',prefix,input:messages[147].mes,redactions:{droppedForeignEvents:removed,droppedStopFields:stripped},
        answers:[...archivedAnswers(messages[147]).map(a=>({role:'plan',text:a.content})),{role:'narrator',text:messages[148].mes},...extract]}];
}
export async function runHuntIdentityBrowser({page, send, idle, onReload, out, setQueue, remaining}) {
    const reload = async () => {await page.evaluate(async () => {const c=SillyTavern.getContext();await c.saveChat();await c.reloadCurrentChat();});onReload();await idle();};
    const install = async rows => {await page.evaluate(rows => {const c=SillyTavern.getContext();c.chat.splice(0,c.chat.length,...rows.map(m=>({...m,name:m.is_user?c.name1:c.name2})));delete c.chatMetadata.pending_action_input;},rows);await reload();};
    async function snap(mode, dom) {
        const data = await page.evaluate(async mode => {
            const base='/scripts/extensions/third-party/avereth-engine/';
            const {foldChat,rec}=await import(base+'src/host.js');
            const {loadContentPack}=await import(base+'src/content.js');
            const content=await (window.akHuntBrowserContent??=loadContentPack(async n=>(await fetch(base+'content/'+n)).json()));
            const {availableActions}=await import(base+'src/action_input.js');
            const {defeatTally}=await import(base+'src/v4/guild.js');
            const {groundAccess}=await import(base+'src/v4/features.js');
            const chat=SillyTavern.getContext().chat, {state:s,errors}=foldChat(chat);
            const last=rec(chat.at(-1)), at=s.scene.at;
            if(mode==='satchel') {
                const canonical='obj.q.the_geologists_satchel_on_hornbeck_ledge.a2';
                const copies=Object.values(s.objects).filter(o=>o.id===canonical || /maren ostlin.s satchel/i.test(o.name||''));
                return {errors,at,canonical,copies:copies.map(o=>({id:o.id,holder:o.holder,container:o.in || o.in_name || null,source:o.source?.how,accessible:groundAccess(s,o).ok})),
                    reached:!!s.places[at],extractState:last?.extraction?.status};
            }
            const q=s.quests['quest.thin_the_ditch_serpents_by_the_verge'];
            const hunt=s.searches?.findLast(r=>r.turn===s.turn);
            const target=hunt?.result?.ref;
            return {errors,at,quest:q?.title, tally:defeatTally(s,content,q)[0], targets:availableActions(s,content).targets.map(a=>a.id),
                search:hunt?.result||null, target:target?{id:target,status:s.entities[target]?.status,source:s.entities[target]?.source?.why}:null,
                encounter:s.encounter?.id||null,extractState:last?.extraction?.status};
        }, mode);
        if (!dom || mode==='satchel') return data;
        await openPane(page,'present');
        data.visibleAttacks=await page.locator('#avereth-present [data-av-attack]:visible').evaluateAll(nodes=>nodes.map(el=>({target:el.dataset.avAttack,label:el.innerText,card:el.parentElement.parentElement.innerText})));
        await openPane(page,'quests');
        data.questPane=await page.locator('#avereth-quests').innerText();
        await page.locator('#avereth-quests').screenshot({path:path.join(out,mode+'-quests.png')});
        await openPane(page,'present');
        await page.locator('#avereth-present').screenshot({path:path.join(out,mode+'-present.png')});
        await closePane(page,'present');
        return data;
    }
    const original=await page.evaluate(()=>structuredClone(SillyTavern.getContext().chat));
    const results={},checks={};
    try {
        for(const c of cases()) {
            await install(c.prefix);
            const before=await snap(c.mode,false);
            setQueue([...c.answers]);
            await send(c.input);
            const after=await snap(c.mode,true);
            await reload();
            const loaded=await snap(c.mode,true);
            checks[c.mode+'Reload']=JSON.stringify(after)===JSON.stringify(loaded)&&!loaded.errors.length;
            checks[c.mode+'Replies']=remaining().length===0&&after.extractState==='applied';
            if(c.mode==='satchel') {
                const [o]=after.copies;
                checks.satchelBound=before.copies.length===0&&after.copies.length===1&&o.id===after.canonical&&o.holder.loc===after.at&&after.at==='loc.glassmere.verge.hornbeck_ledge'&&!o.accessible&&o.container==='feat.1';
            } else {
                const id=after.target?.id;
                checks[c.mode+'Individual']=after.search?.kind==='contact'&&after.target?.status==='alive'&&after.target?.source==='hunt'&&after.targets.length===1&&after.targets[0]===id&&!after.encounter;
                checks[c.mode+'VisibleAttack']=after.visibleAttacks.length===1&&after.visibleAttacks[0].target===id;
                checks[c.mode+'Tally']=before.tally.done===1&&after.tally.done===1&&after.tally.qty===3&&/1\s*\/\s*3/.test(after.questPane);
            }
            results[c.mode]={input:c.input,redactions:c.redactions,before,after,loaded,remaining:remaining()};
            writeFileSync(path.join(out,'hunt_identity.json'),JSON.stringify({results,checks},null,2));
        }
        return checks;
    } finally {setQueue(null);await install(original);}
}
