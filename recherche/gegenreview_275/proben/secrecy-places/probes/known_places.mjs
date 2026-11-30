// Q2: is every destination the UI offers (all groups, also "Weiter weg" and "Mehr") a place the hero knows?
// For archived chats: per offered destination the knowledge evidence in the state and in the story so far; compared with
// the planner's own place list (catalogPlaces) and with what "#go" accepted in .270 (knownRoutes).
import { foldChat, T, D, DOM, PB, KR, CAT, content, rec } from './lib_ui.mjs';
import { listChatFiles, loadChat } from './lib_chats.mjs';
const files = listChatFiles();
const limit = Number(process.env.LIMIT || 0);
const tally = {}, beyond = {}, examples = {};
let states = 0, offered = 0, chats = 0, failed = 0;
const norm = (t) => String(t || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
for (const file of limit ? files.slice(0, limit) : files) {
    let chat; try { chat = loadChat(file); } catch { continue; }
    if (chat.length < 4) continue;
    const short = file.replace('/home/user/Claude-AI-RPG-Game/testrun_10b/', '');
    // the prefixes looked at: the end and four more
    const ns = [...new Set([0.3, 0.5, 0.7, 0.85, 1].map((f) => Math.max(2, Math.round(chat.length * f))))];
    const been = new Set();
    let storyText = '';
    let upto = 0;
    let ok = true;
    for (const n of ns) {
        let s;
        try { s = foldChat(chat, n).state; } catch (e) { ok = false; break; }
        for (; upto < n; upto++) { storyText += ' ' + norm(chat[upto].mes); const r = rec(chat[upto]); for (const e of r?.events || []) if (e.t === 'scene.moved' && e.d?.at) been.add(e.d.at); }
        if (!s?.scene?.at || !s.places?.[s.scene.at] || !s.entities?.pc?.sheet) continue;
        (s.scene.history || []).forEach((x) => been.add(x)); been.add(s.scene.at);
        const t = T.travelOptions(s, content);
        if (t.blocked) continue;
        states++;
        const cat = new Set(CAT.catalogPlaces(s).map((p) => p.id));
        const kr = new Set(KR.knownRoutes(s, Infinity));
        const realm = DOM.realmOf(s, s.scene.at);
        for (const o of t.options) {
            if (typeof o.to !== 'string') continue;
            offered++;
            const p = s.places[o.to];
            const ev = [];
            if (been.has(o.to) || p.visited || p.known === 'visited') ev.push('visited');
            if (p.known === 'reported') ev.push('reported');
            if (Object.values(s.quests || {}).some((q) => [q.hunt?.at, q.clear?.dungeon, q.dungeon, q.source?.board].includes(o.to))) ev.push('contract');
            if (Object.values(s.intents || {}).some((i) => i.place === o.to)) ev.push('goal');
            if (D.dungeonOf(s, o.to) && D.dungeonOf(s, o.to) !== o.to) ev.push('known-room');
            const named = norm(p.name).length > 3 && storyText.includes(norm(p.name));
            if (named) ev.push('named-in-story');
            // children of a place he has been at / the parent of where he was
            if ([...been].some((b) => s.places[b]?.parent === o.to)) ev.push('contains-visited');
            const cls = ev.length ? ev[0] : `NONE:by=${p.by}:${p.kind}${p.dungeon?.real ? ':dungeon' : ''}${(p.tags || []).includes('guild_hall') ? ':hall' : ''}${p.realm === realm ? ':same-realm' : ':other-realm'}`;
            const key = `${o.group}${o.more ? '(Mehr)' : ''} | ${cls}`;
            tally[key] = (tally[key] || 0) + 1;
            if (!ev.length) { (examples[key] ||= new Set()).add(`${p.name} [${o.to}]`); }
            if (!cat.has(o.to)) { const k2 = `beyond planner list: ${o.group}${o.more ? '(Mehr)' : ''} | ${cls}`; beyond[k2] = (beyond[k2] || 0) + 1; }
            if (!kr.has(o.to)) beyond['beyond .270 #go (knownRoutes)'] = (beyond['beyond .270 #go (knownRoutes)'] || 0) + 1;
        }
    }
    if (ok) chats++; else failed++;
}
console.log(`chats ${chats} (fold failed ${failed}); states ${states}; offered destinations ${offered}`);
console.log('\nEvidence class of each offered destination (first matching: visited > reported > contract > goal > known-room > named-in-story > contains-visited):');
for (const k of Object.keys(tally).sort()) console.log(String(tally[k]).padStart(7), k, examples[k] ? `\n          e.g. ${[...examples[k]].slice(0, 6).join(' · ')}` : '');
console.log('\nOffered by the UI but not in the planner\'s own place list of the same state (catalogPlaces), by class:');
for (const k of Object.keys(beyond).sort()) console.log(String(beyond[k]).padStart(7), k);
