// Run from either pinned checkout, passing its avereth-engine directory. Reads the immutable main archives.
// With the --prototype flag, the observed false permission is an expected experimental result.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { resolve, join } from 'node:path';

const engine = resolve(process.argv[2] || '.');
const candidate = process.argv.includes('--prototype');
const load = path => import(pathToFileURL(join(engine, path)).href);
const { playTurn, observe, EXTRACT, content } = await load('tests/helpers/movement_chain.js');
const { foldChat } = await load('src/host.js');
const { persistView } = await load('src/v4/persist_view.js');
const { reconcileRevisions, previousRevision } = await load('src/v4/revisions.js');
const { buildCatalog } = await load('src/v4/catalog.js');
const { tacticalHere } = await load('src/v4/scene_handles.js');
const { prepareGenerationAsync } = await load('src/v4/runtime.js');

const archive = '788b31791a7d10d31b2a8e01cf0b85d5c01a7f3e';
function messages(run) {
    const compressed = execFileSync('git', ['show', archive + ':testrun_10b/' + run + '/chat.jsonl.xz'], { cwd: engine });
    const data = execFileSync('xz', ['-dc'], { input: compressed, maxBuffer: 128e6 });
    return data.toString('utf8').trim().split('\n').slice(1).map(line => JSON.parse(line));
}
const hatch = messages('openrouter-20261204-abc2-langlauf/C2-seed286');
const windowRun = messages('openrouter-20261205-opt-reise/C2-seed289');
const cook = 'npc.cookshop_woman';
const street = 'loc.alderwatch.marrow_street';
const shop = 'loc.alderwatch.cookshop_on_marrow_street';
const prefix = 'SPEAKING ACROSS THE BOUNDARY';
const rows = [];
async function replay(chat, turn, prior = chat.slice(0, turn * 2 - 1), reply = chat[turn * 2], options = {}) {
    return playTurn(prior, chat[turn * 2 - 1], reply, options);
}
async function inspect(id, turn, target, contact) {
    const n = await observe(turn.chat, turn.x, { next: 'I ask her to repeat that.' });
    assert.deepEqual(n.errors, []);
    assert.deepEqual(n.reloaded, n.state);
    assert.deepEqual(n.reloadErrors, []);
    const here = n.state.scene.at, e = n.state.entities[target];
    const physical = buildCatalog(n.state, content, { c: true }).present.some(p => p.id === target);
    const tactical = tacticalHere(n.state).includes(target);
    const line = n.block.split('\n').find(l => l.startsWith(prefix));
    assert.equal(Boolean(line), candidate && contact);
    if (target === cook) {
        assert.equal(here, street); assert.equal(e.at, shop);
        assert.equal(physical, false); assert.equal(tactical, false);
    }
    const record = turn.chat[turn.x].extra.avereth;
    rows.push({ id, here, actor: target, at: e?.at ?? null, physical, tactical, say: !!line,
        narrator_addition_chars: line?.length || 0,
        blanket_correction: n.where.some(l => l.includes('none of it happened')),
        actor_offers: Object.values(n.state.offers).filter(o => o.seller === target && o.status === 'open').length,
        calls: turn.asked, rejected: (record.rejected || []).map(x => x.type + ':' + x.rule),
        reload: true });
    return n;
}
const served = await replay(hatch, 109);
const a = await inspect('C2-286 T109', served, cook, true);
const paid = await replay(hatch, 110, served.chat);
await inspect('C2-286 T110 after T109', paid, cook, true);
assert.equal(paid.prep.context.text.includes(prefix), candidate);
const next = await replay(hatch, 111, paid.chat);
assert.ok(![...paid.chat[paid.u].extra.avereth.events, ...paid.chat[paid.x].extra.avereth.events,
    ...next.chat[next.u].extra.avereth.events, ...next.chat[next.x].extra.avereth.events]
    .some(e => ['transaction.completed', 'service.granted', 'coin.changed'].includes(e.t)));
const noBid = {scene:null, expected:{}, deltas:[]};
const quiet = await replay(hatch, 109, hatch.slice(0,217), 'The hatch stayed closed.', {extract:[EXTRACT(noBid)]});
assert.equal(foldChat(quiet.chat).state.scene.quoted_contact, undefined);

// Same price report and stable cook ID, only the narrator now explicitly puts the speaker on the street.
const hearsay = await replay(hatch,109,hatch.slice(0,217),
    'The cook had left for the day. A passerby quoted the old sign: "Two for the stew alone. Three with bread." She could neither see nor hear Alaric.',
    { extract:[EXTRACT(hatch[218].extra.avereth.extraction.raw)] });
await inspect('T109 control: passerby quotes the absent cook', hearsay, cook, true);
const links = Object.values(a.state.links);
const edges = links.filter(l => [l.from,l.to].includes(street) && [l.from,l.to].includes(shop));
assert.equal(edges.length,0);
for (const [turn,who] of [[49,'npc.sarel'],[61,'npc.older_bandit']]) {
    const t = await replay(windowRun,turn);
    const view = await inspect('C2-289 T' + turn,t,who,false);
    assert.ok(!view.state.scene.present.includes(who));
    const continuation = await replay(windowRun,turn+1,t.chat);
    assert.equal(continuation.prep.context?.text.includes(prefix) ?? false,false);
}
// Change the active T109 swipe to the separately extracted closed-hatch version. The T110 continuation
// becomes inactive, and exact restoration reactivates the original T110 with its own single receipt.
const revised = structuredClone(paid.chat);
reconcileRevisions(revised);
const x = served.x, last = revised[x];
const opened = structuredClone(last); const old = previousRevision(last);
last.swipe_id = 1; last.mes = quiet.chat[x].mes; last.extra = structuredClone(quiet.chat[x].extra);
reconcileRevisions(revised,x,old);
if (!revised[paid.u].avereth_inactive) throw Error('T110 still active after branch change');
assert.equal(foldChat(revised).state.scene.quoted_contact,undefined);
assert.equal(foldChat(JSON.parse(JSON.stringify(persistView(revised)))).state.scene.quoted_contact,undefined);
const closed = previousRevision(last);
Object.assign(last,opened); last.swipe_id = opened.swipe_id ?? 0;
reconcileRevisions(revised,x,closed);
assert.ok(!revised[paid.u].avereth_inactive);
assert.deepEqual(foldChat(revised).state.scene.quoted_contact,foldChat(paid.chat).state.scene.quoted_contact);

const trade = pay => ({type:'pay',seq:1,amount_cp:3,to:{new:'the cookshop woman'},for:null,money:{quote:'three copper',currency_quote:null},recipient_quote:'the cook',quote:pay});
async function tryCommand(chat,text,cmd) {
    const ch = [...structuredClone(chat), { name:'You', is_user:true, is_system:false, mes:text, extra:{} }];
    const requests=[];
    const result = await prepareGenerationAsync(ch,content,{ type:'normal', llm:async ({purpose}) => {
        requests.push(purpose);
        return JSON.stringify({commands:[cmd]});
    }});
    const rec = ch.at(-1).extra.avereth;
    const types = (rec?.events || []).map(x => x.t);
    const why = rec?.events?.find(e => e.t === 'outcome.recorded')?.d?.outcome?.resolutions || [];
    assert.ok(!types.some(t=>['transaction.completed','coin.changed','object.moved','combat.started','encounter.started','entity.damaged','party.member'].includes(t)));
    return {action:result.action, reason:rec?.plan?.error || rec?.action_error || result.notice || null, requests, resolutions:why.map(r => [r.type,r.status,r.reason ?? null]), events:types};
}
const prepState=a.state;
const owned=Object.values(prepState.objects).find(o=>o.holder?.entity === 'pc' && o.qty>0);
assert.ok(owned);
const pay='I pay the cook three copper.', give='I hand the cook my ' + owned.name + '.', strike='I strike the cook with my blade.';
const guards = {
    pay:await tryCommand(served.chat,pay,trade(pay)),
    give:await tryCommand(served.chat,give,{seq:1,type:'give',object:owned.id,qty:1,to:{new:'the cookshop woman'},quote:give}),
    attack:await tryCommand(served.chat,strike,{seq:1,type:'use_skill',skill:null,target:cook,quote:strike})
};
console.log(JSON.stringify({archive,prototype:candidate,rows,revision:'closed ↔ original; T110 deactivated and restored', direct_edges:edges.length, actual_T110_T111_payment:false, guards},null,2));

