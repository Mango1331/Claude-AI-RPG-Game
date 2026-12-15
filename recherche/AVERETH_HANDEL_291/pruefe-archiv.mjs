// Archivprobe für Handelsversuch 291. Nur Kopien im Speicher, keine Ausgabe in Kampagnen.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';

const here = dirname(fileURLToPath(import.meta.url));
const archive = resolve(here, '../../testrun_10b');
const engine = resolve(process.argv[2] || './avereth-engine');
const fromEngine = name => import(pathToFileURL(join(engine, name)));
const commit = execFileSync('git',['-C',engine,'rev-parse','HEAD'],{encoding:'utf8'}).trim();
const {loadProductContent} = await fromEngine('tests/helpers.js');
const {foldChat,rec} = await fromEngine('src/host.js');
const {actionPrefix} = await fromEngine('src/action_input.js');
const {counterOffers,tradeDraft} = await fromEngine('src/trade_input.js');
const {prepareGenerationAsync} = await fromEngine('src/v4/runtime.js');
const content = await loadProductContent();
const runs = [
    'user-20261212-025145-287', 'user-20261212-092111-287', 'user-20261213-083903-288',
    'user-20261214-180151-290', 'user-20261215-024428-290'
];
function longest(folder) {
    const dir=join(archive,folder);
    return readdirSync(dir,{recursive:true}).filter(file=>file.endsWith('.jsonl'))
        .map(file=>readFileSync(join(dir,file),'utf8').trim().split(/\r?\n/).slice(1))
        .sort((a,b)=>b.length-a.length)[0].map(line=>JSON.parse(line));
}
const chats=runs.map(longest);
function income(chat,i) {
    const created=new Map();
    const out={run:runs[i], units:0, guide:0, half:0, trial:0, guild:0};
    for (const msg of chat) for (const {t,d} of rec(msg)?.events || []) {
        if (t==='object.created') {
            const o=d.object;
            if (o.kind==='resource' && o.material && o.source?.how==='loot' && o.value_gold>0) created.set(o.id,o);
        }
        if (t==='coin.changed' && d.id==='pc' && d.delta>0 && d.why?.startsWith('Guild payout')) out.guild+=d.delta;
    }
    for (const {value_gold:v,qty:q} of created.values()) {
        out.units+=q;
        out.guide+=v*q;
        out.half+=Math.max(1,Math.floor(v/2))*q;
        out.trial+=Math.max(1,Math.round(v*0.75))*q;
    }
    return out;
}
const comparison=chats.map(income);
const trades=[];
for (const [run,index,expected] of [[3,67,[24,18]],[4,75,[12,49]],[4,81,[40,5]]]) {
    const messages=chats[run];
    const actual=rec(messages[index]).events.find(e=>e.t==='transaction.completed').d;
    for (const [part,n] of [index-2,index].entries()) {
        const copy=structuredClone(messages.slice(0,n));
        const {state,errors}=foldChat(copy);
        assert.deepEqual(errors,[]);
        const party=actual.from;
        const offer=counterOffers(state,content,party).find(o=>o.bid);
        assert.ok(offer);
        const rows=offer.lines.map(l=>({id:l.id,units:l.qty}));
        const draft=tradeDraft(state,content,{kind:'trade.accept',party,offer:offer.id,rows});
        assert.ok(draft.routine);
        const rules=structuredClone(content);
        rules.rules.pulse.force={open:false,kind:'life'};
        const action={v:1,id:'input',revision:1,selection:{id:'select',...draft.selection},
            mode:'hud_roleplay',base_revision:actionPrefix(copy),text:draft.label,label:draft.label,tradeRoutine:true};
        copy.push({is_user:true,mes:action.text,extra:{avereth_action_input:action}});
        let calls=0;
        const result=await prepareGenerationAsync(copy,rules,{llm:async()=>{calls++;throw Error('offline');}});
        const after=foldChat(copy);
        const gold=after.state.entities.pc.sheet.gold-state.entities.pc.sheet.gold;
        assert.deepEqual(after.errors,[]);
        assert.equal(result.action,'panels');
        assert.equal(calls,0);
        assert.equal(gold,expected[part]);
        assert.equal(gold,offer.price_gold);
        if (part) assert.equal(gold,actual.gold);
        const events=rec(copy.at(-1)).events;
        assert.equal(events.filter(e=>e.t==='transaction.completed').length,1);
        assert.equal(events.filter(e=>e.t==='turn.begun').length,1);
        trades.push({run:runs[run],before:n,source:part?'agreed':'counter',gold,calls,errors:after.errors.length});
    }
}
console.log(JSON.stringify({commit,comparison,trades},null,2));
