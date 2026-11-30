// Q1 (part C): randomized sequences of the writes SillyTavern and the product apply to a chat (always as new record /
// extra objects or as flag, text, swipe and length changes; never an event object changed in place), with reads at random
// moments, with invalidate() called correctly, with a wrong index, or not at all. After every read: head == plain full
// fold (state, errors, failures), revision == actionPrefix, turn models == models from plain folds.
// usage: node p12_fuzz.mjs [seeds=40] [steps=120]
import { foldChat, createProjection, actionPrefix, rec, setRec, same, firstDiff, U20, SCENARIOS, content, mod } from './lib.mjs';
const { turnChanges } = await mod('src/ui/model/turn_changes.js');
const { turnPairs } = await mod('src/ui/view/turncard.js');
const SEEDS = Number(process.argv[2] || 40), STEPS = Number(process.argv[3] || 120);
const SC = SCENARIOS();
const pools = [U20().chat, SC.s01_stadt.chat, SC.s07_kampf.chat, SC.s08_handel.chat, SC.s09_party.chat, SC.s06_dungeon.chat, SC.s10_charakter.chat];
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
let reads = 0, bad = 0, opsDone = {}, cardChecks = 0;
for (let seed = 1; seed <= SEEDS; seed++) {
    const rnd = rng(seed), pick = (n) => Math.floor(rnd() * n);
    const base = pools[seed % pools.length];
    const start = 8 + pick(Math.max(1, base.length - 20));
    const chat = structuredClone(base.slice(0, start));
    let next = start;
    const p = createProjection();
    const mode = seed % 3; // 0: invalidate correctly, 1: never, 2: sometimes with a random index
    const inv = (k) => { if (mode === 0) p.invalidate(k); else if (mode === 2 && rnd() < 0.6) p.invalidate(rnd() < 0.5 ? k : rnd() < 0.5 ? pick(chat.length + 3) : 'all'); };
    const withRec = () => { const xs = chat.map((m, i) => (rec(m)?.events ? i : -1)).filter((i) => i >= 0); return xs.length ? xs[pick(xs.length)] : -1; };
    const ops = [
        ['append', () => { if (next >= base.length) return false; chat.push(structuredClone(base[next++])); return true; }],
        ['appendBare', () => { if (next >= base.length) return false; const m = structuredClone(base[next]); delete m.extra.avereth; chat.push(m); return true; }],
        ['recordArrives', () => { const i = chat.length - 1; if (i < 1 || rec(chat[i]) || next >= base.length || !rec(base[next])) return false; setRec(chat[i], structuredClone(rec(base[next]))); next++; inv(i); return true; }],
        ['swipeLast', () => { const i = chat.length - 1, m = chat[i]; if (m.is_user) return false; m.swipe_id = (m.swipe_id ?? 0) + 1; m.mes += ' Again.'; m.extra = structuredClone(m.extra); inv(i); return true; }],
        ['textLast', () => { chat.at(-1).mes += ' tok'; return true; }],
        ['deleteEnd', () => { if (chat.length < 6) return false; chat.length -= 1 + pick(2); inv(chat.length); return true; }],
        ['deleteMid', () => { if (chat.length < 10) return false; const i = 3 + pick(chat.length - 5); chat.splice(i, 1); inv(chat.length); return true; }],
        ['insertMid', () => { const i = 2 + pick(chat.length - 2); chat.splice(i, 0, { is_user: false, is_system: true, mes: 'note', extra: {} }); inv(i); return true; }],
        ['editText', () => { const i = 1 + pick(chat.length - 1); chat[i].mes += ' (e)'; inv(i); return true; }],
        ['editTextBack', () => { const i = chat.findIndex((m) => / \(e\)$/.test(m.mes)); if (i < 0) return false; chat[i].mes = chat[i].mes.replace(/ \(e\)$/, ''); inv(i); return true; }],
        ['recordReplaced', () => { const i = withRec(); if (i < 0) return false; const r = rec(chat[i]); setRec(chat[i], { ...r, events: rnd() < 0.5 ? r.events.slice(0, -1) : [...r.events] }); inv(i); return true; }],
        ['eventsListReplaced', () => { const i = withRec(); if (i < 0) return false; const r = rec(chat[i]); r.events = r.events.filter(() => rnd() < 0.9); inv(i); return true; }],
        ['failingEvent', () => { const i = withRec(); if (i < 0) return false; const r = rec(chat[i]); setRec(chat[i], { ...r, events: [...r.events, { t: 'no.such.event', d: {} }] }); inv(i); return true; }],
        ['failingHealed', () => { const i = chat.findIndex((m) => rec(m)?.events?.some((e) => e.t === 'no.such.event')); if (i < 0) return false; const r = rec(chat[i]); setRec(chat[i], { ...r, events: r.events.filter((e) => e.t !== 'no.such.event') }); inv(i); return true; }],
        ['recordDeleted', () => { const i = withRec(); if (i < 1) return false; delete chat[i].extra.avereth; inv(i); return true; }],
        ['flagInactive', () => { const i = 1 + pick(chat.length - 1); if (chat[i].avereth_inactive) delete chat[i].avereth_inactive; else chat[i].avereth_inactive = true; inv(i); return true; }],
        ['flagUnplayed', () => { const i = 1 + pick(chat.length - 1); if (chat[i].avereth_unplayed) delete chat[i].avereth_unplayed; else chat[i].avereth_unplayed = true; inv(i); return true; }],
        ['flagSystem', () => { const i = 1 + pick(chat.length - 1); chat[i].is_system = !chat[i].is_system; inv(i); return true; }],
        ['inputReplaced', () => { const i = chat.findIndex((m) => m.extra?.avereth_action_input); if (i < 0) return false; chat[i].extra.avereth_action_input = { ...chat[i].extra.avereth_action_input, revision: (chat[i].extra.avereth_action_input.revision || 1) + 1 }; inv(i); return true; }],
        ['reloadInPlace', () => { const copy = JSON.parse(JSON.stringify(chat)); chat.length = 0; chat.push(...copy); inv('all'); return true; }],
        ['swapNeighbours', () => { if (chat.length < 8) return false; const i = 3 + pick(chat.length - 5); [chat[i], chat[i + 1]] = [chat[i + 1], chat[i]]; inv(i); return true; }],
    ];
    const read = (label) => {
        reads++;
        const head = p.current(chat), full = foldChat(chat);
        const diff = [!same(head.state, full.state) && 'state', !same(head.errors, full.errors) && 'errors', !same(head.failures, full.failures) && 'failures'].filter(Boolean);
        const rev = p.revision(chat) === actionPrefix(chat);
        if (diff.length || !rev) { bad++; if (bad <= 8) console.log(`  MISMATCH seed ${seed} [${label}] ${diff} ${rev ? '' : 'REVISION'} ${firstDiff(head.state, full.state) || ''}`); }
    };
    read('first');
    for (let k = 0; k < STEPS; k++) {
        const [name, fn] = ops[pick(ops.length)];
        let done = false;
        try { done = fn(); } catch (e) { console.log(`  (seed ${seed} ${name} threw ${String(e.message).slice(0, 80)})`); }
        if (!done) continue;
        opsDone[name] = (opsDone[name] || 0) + 1;
        if (rnd() < 0.75) read(`step ${k} after ${name}`);        // sometimes several writes pile up before a read
        if (rnd() < 0.15) {
            cardChecks++;
            const pairs = turnPairs(chat), build = (b, a, u, r) => turnChanges(b, a, chat[u].extra?.avereth || null, chat[r].extra?.avereth || null, content);
            let got; try { got = p.turns(chat, pairs, build); } catch (e) { bad++; console.log(`  turns() threw seed ${seed}: ${String(e.message).slice(0, 100)}`); continue; }
            for (const [u, r] of pairs) {
                const pre = foldChat(chat, u), post = foldChat(chat, r + 1);
                let ref; try { ref = pre.failures.length || post.failures.length ? null : build(pre.state, post.state, u, r); } catch { continue; }
                if (!same(got.get(r), ref)) { bad++; if (bad <= 8) console.log(`  TURN MODEL MISMATCH seed ${seed} step ${k} after ${name} answer ${r}: ${firstDiff(got.get(r), ref)}`); }
            }
        }
    }
    read('end');
}
console.log(`seeds ${SEEDS}, reads ${reads}, turn-card checks ${cardChecks}, mismatches ${bad}`);
console.log('writes applied', JSON.stringify(opsDone));
console.log(bad ? 'FAIL' : 'OK');
