// Run from W2 avereth-engine with the absolute path to Kite/tape.jsonl.gz.
// Rebuild M0–56 in memory. No service access, original bytes unchanged.
import {gunzipSync} from 'node:zlib';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const load=path=>import(pathToFileURL(resolve(path)));
const {loadProductContent}=await load('tests/helpers.js');
const {tradeOf,ankaufGold}=await load('src/v4/counter.js');
const {emptyState,applyEvent}=await load('src/state.js');
const content=await loadProductContent();
const tape=gunzipSync(readFileSync(process.argv[2])).toString().trim().split('\n').map(l=>JSON.parse(l));
assert.equal(tape[0].commit,'a1ae950aff57da9b4c3c61443318ced1afd8e4e2');
const messages=tape[0].opening.slice();
for (const t of tape.slice(1)) {
    if(t.patch)messages.splice(t.patch.from,Infinity,...t.patch.tail);
    if(t.id?.endsWith('/117'))break;
}
assert.equal(messages.length,57);
const s=emptyState();
for (const [m,line] of messages.entries()) {
    for(const ev of line.extra?.avereth?.events||[])applyEvent(s,ev);
    if(![16,18,19,34,36,38,39,42,46,48,50,51,53,55].includes(m))continue;
    const id=m>=46?'npc.bladesmith':'npc.ludger_garside';
    const obj='obj.loot.indigo_silk_moth.chitin.f'+(m>=27?'.enc_t12':'');
    const qty=m>=27?5:6;
    const e=s.entities[id];
    const quote=state=>ankaufGold(state,content,id,obj,qty);
    const gold=s.entities.pc.sheet.gold;
    const row={m,here:s.scene.at,buyer:id,at:e?.at,present:s.scene.present.includes(id),
        trade:tradeOf(s,id,content),qty,price:quote(s),gold};
    assert.equal(gold,m<19?50:m<51?80:m<53?180:40);
    if([18,34,50].includes(m)){
        // Separate counterfactual, changing only the trade in a copy.
        const cmp={...s,entities:{...s.entities,[id]:{...e,trade:'loot'}}};
        row.ifLootTrader=quote(cmp);
        assert.equal(row.price,null);
        assert.equal(row.ifLootTrader,qty*2);
    }
    console.log(JSON.stringify(row));
}
