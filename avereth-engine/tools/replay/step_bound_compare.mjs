// Run from any checkout: node step_bound_compare.mjs ENGINE_DIRECTORY DOCUMENTATION_CHECKOUT
// Local product pipeline; P and X read archived/reduced responses. No service is contacted.
// Measures message-content UTF-8 bytes, not provider tokens or a SillyTavern character card.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { gunzipSync } from 'node:zlib';

const [engineArg, docsArg] = process.argv.slice(2);
if (!engineArg || !docsArg) throw Error('Expected engine and documentation checkout paths');
const engine = path.resolve(engineArg);
const docs = path.resolve(docsArg);
const imp = file => import(pathToFileURL(path.join(engine, file)).href);
const { content, bare, archivedAnswers, archivedReport } = await imp('tests/helpers/movement_chain.js');
const { foldChat, rec } = await imp('src/host.js');
const { persistView } = await imp('src/v4/persist_view.js');
const { prepareGenerationAsync, processReplyAny, runExtraction } = await imp('src/v4/runtime.js');
const { attackTargetHere, sceneHandles } = await imp('src/v4/scene_handles.js');
const { actionPrefix, availableActions, validateActionSelection } = await imp('src/action_input.js');
const F = JSON.parse(gunzipSync(fs.readFileSync(path.join(engine,'tests/v4/fixtures/user26_286_originals.json.gz'))));
const O = n => F.answers[n].content;
const textOf = msg => typeof msg === 'string' ? msg : msg.mes;
const bytes = value => Buffer.byteLength(value || '', 'utf8');

function replies(recorded, ledger) {
    const used = new Map();
    return async ({ purpose, messages }) => {
        const role = purpose.replace(/_(repair|recovery)$/, '');
        const matching = recorded.filter(a => a.purpose.replace(/_(repair|recovery)$/, '') === role);
        const index = used.get(role) || 0;
        used.set(role, index + 1);
        // Controlled comparison: reuse the same last answer on schema repair. If a
        // physical role (e.g. board) has no recorded evidence, expose that failure.
        const candidate = matching[Math.min(index, matching.length - 1)];
        const input = messages.reduce((total,m) => total + bytes(m.content), 0);
        const value = candidate?.content;
        ledger.push({ purpose, input, output: bytes(value), missing: value === undefined });
        if (value === undefined) throw Error('No recorded ' + role + ' response');
        return value;
    };
}

async function turn(prefix, player, narrator, plan, extraction, storedPlayer = false) {
    const chat = structuredClone(prefix);
    const u = chat.length;
    const calls = [];
    let narratorBlock = null;
    if (storedPlayer) {
        chat.push(structuredClone(player));
    } else {
        const msg = typeof player === 'string' ? { name: 'You', is_user: true, is_system: false, mes: player, extra: {} } : bare(player);
        chat.push(msg);
        if (msg.extra?.avereth_action_input) msg.extra.avereth_action_input.base_revision = actionPrefix(chat,u);
        const prep = await prepareGenerationAsync(chat,content,{ type:'normal', llm:replies(plan,calls) });
        narratorBlock = bytes(prep.context?.text);
    }
    const x = chat.length;
    chat.push(typeof narrator === 'string' ? { name:'Avereth', is_user:false, is_system:false, mes:narrator, extra:{} } : bare(narrator));
    processReplyAny(chat,x,content,{});
    await runExtraction(chat,x,content,replies(extraction,calls));
    const { state, errors } = foldChat(chat);
    assert.deepEqual(errors,[]);
    const loaded = foldChat(JSON.parse(JSON.stringify(persistView(chat))));
    assert.deepEqual(loaded.errors,[]);
    assert.deepEqual(loaded.state,state,'Save/Reload');
    assert.deepEqual(loaded.failures,foldChat(chat).failures,'Save/Reload input receipts');
    const record = rec(chat[x]);
    return {chat,state,row:{ input:textOf(player), phase: storedPlayer ? 'original player record -> X' : 'P -> N context -> X',
        at:state.scene.at, present:sceneHandles(state,content), clock:state.clock.minute,
        targets:availableActions(state,content).targets.map(t=>[t.id,t.label,t.band]),
        encounter:state.encounter?.id || null, status:record?.extraction?.status || null, corrections:record?.corrections || [],
        denied:(record?.rejected||[]).map(r=>[r.type,r.rule]), costs:{ calls,narratorBlock,prose:bytes(textOf(narrator)) } }};
}
const X = value => [{purpose:'extract',content:typeof value === 'string' ? value : JSON.stringify(value)}];
const P = value => [{purpose:'plan',content:value}];

const rows = [];
let prefix = F.chat.slice(0,17);
for (const [m,plan,x] of [[17,P(O(23)),[...X(O(25)),...X(O(26))]],[19,[],X(O(28))],[21,[],X(O(30))]]) {
    const out = await turn(prefix,F.chat[m],F.chat[m+1],plan,x);
    prefix = out.chat;
    rows.push({case:'u26-chain-M'+(m+1),...out.row});
}
const original = JSON.parse(O(33));
const reduced = {...original, deltas:original.deltas.filter(d=>d.type==='time')};
for (const [name,report] of [['original',X(O(33))],['only_time',X(reduced)],['missing_response',[]]]) {
    const out = await turn(prefix,F.chat[23],F.chat[24],P(O(31)),report);
    const target = out.row.targets.find(([,label]) => label === 'Ditch Serpent B');
    const attack = target && { ...F.chat[19].extra.avereth_action_input.selection,target:target[0] };
    const allowed = !!attack && validateActionSelection(attack,out.state,content).ok;
    rows.push({case:'u26-M24-'+name, ...out.row, checks:{ 'visible serpent can be selected':allowed,
        'no auto-combat': !out.state.encounter && !out.state.pending_combat?.length,
        'no movement':out.state.scene.at === foldChat(prefix).state.scene.at }});
}

const abc = 'openrouter-20261204-abc2-langlauf';
const opt = 'openrouter-20261205-opt-reise';
const specs = [
    [opt,'K1-seed288-explorativ',20,'npc.alderwatch_guild_scribe','local'],
    [opt,'K1-seed288-explorativ',44,'npc.watcher_west_gate_a','away'],
    [opt,'K1-seed288-explorativ',73,'npc.grey_cloaked_woman','local'],
    [opt,'C2-seed289',64,'npc.ansel_marsh','local'],
    [opt,'C2-seed289',61,'npc.older_bandit','away'],
    [opt,'C2-seed289',49,'npc.tam_in_widows_house','away'],
    [abc,'C2-seed286',110,'npc.cookshop_woman','away'],
    [abc,'CM-seed285',103,'npc.inkwell_barwoman','local'],
    [abc,'C2-seed285-abbruch',21,'npc.high_street.tall_knife_man','inspect'],
    [abc,'C2-seed286',109,'bowl of onion stew','object'],
    [abc,'CM-seed285',138,'npc.boat_man_watcher','inspect'],
    [abc,'CM-seed285',155,'small pale thing in the bilge at the bow end','object'],
    [opt,'K1-seed287-explorativ',140,'npc.tam_tale_teller','inspect'],
    [opt,'K2-seed290',28,'npc.well_woman','away'],
    [opt,'K2-seed290',66,'npc.cart_woman','inspect'],
    [abc,'CM-seed285',57,'npc.toll_chief','halt'],
    [opt,'K2-seed290',26,'npc.toll_tall_man','halt'],
];
function archive(series,run) {
    const file = path.join(docs,'testrun_10b',series,run,'chat.jsonl.xz');
    return execFileSync('xz',['-dc',file],{encoding:'utf8',maxBuffer:32*1024*1024})
        .trim().split('\n').map(l=>JSON.parse(l)).filter(m=>'mes' in m);
}
for (const [series,run,t,id,expected] of specs) {
    const ch=archive(series,run), x=t*2, u=x-1;
    // Keep the historical player's autorisation for the arrival/order and window examples.
    // Re-evaluate the player on the two halt examples because PULSE is part of the treatment.
    const out=await turn(ch.slice(0,u),ch[u],ch[x],archivedAnswers(ch[u]),X(archivedReport(ch[x])),expected!=='halt');
    const local=out.state.scene.present.includes(id);
    const entity=out.state.entities[id];
    const object=Object.values(out.state.objects).find(o=>o.name===id);
    const observation={id,reportedAt:entity?.at || null,present:local,attackable:attackTargetHere(out.state,id),
        holder:object?.holder || null};
    const checks=['object','inspect'].includes(expected) ? {} : expected==='away' ? {'no local attack on person across/behind boundary':!attackTargetHere(out.state,id)}
        : {'local addressee from prose':local};
    const next=await turn(out.chat,ch[x+1],ch[x+2],archivedAnswers(ch[x+1]),X(archivedReport(ch[x+2])));
    rows.push({case:run+'-T'+t,...out.row,observation,checks,next:{input:next.row.input,at:next.row.at,present:next.row.present,
        status:next.row.status,denied:next.row.denied,corrections:next.row.corrections,calls:next.row.costs.calls,actions:rec(next.chat.at(-2))?.events?.findLast(e=>e.t==='outcome.recorded')?.d?.outcome?.actions || []}});
}
const commit=execFileSync('git',['-C',engine,'rev-parse','HEAD'],{encoding:'utf8'}).trim();
console.log(JSON.stringify({commit,units:'UTF-8 bytes, message contents only; no provider',rows},null,2));
