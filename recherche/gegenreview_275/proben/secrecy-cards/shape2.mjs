import { mod, fixture, content as loadContent } from './lib.mjs';
const { foldChat } = await mod('src/host.js');
const content = await loadContent();
const SC = fixture('tests/ui/fixtures/scenarios.json.gz').scenarios;
for (const [k, v] of Object.entries(SC)) console.log(k, v.source, v.index, v.chat.length);
const cut = (x, n = 900) => JSON.stringify(x)?.slice(0, n);
for (const key of ['s09_party', 's08_handel']) {
    const s = foldChat(SC[key].chat).state;
    console.log('=====', key);
    console.log('scene', cut(s.scene, 1200));
    console.log('party', cut(s.party, 2500));
    console.log('relations', cut(s.relations, 1200));
    console.log('claims', cut(s.claims, 600));
    console.log('knowledge', cut(s.knowledge, 1500));
    console.log('memories', cut(s.memories, 1200));
    console.log('threads', cut(s.threads, 1500));
    console.log('decisions', cut(s.decisions, 800));
    console.log('offers', cut(s.offers, 1500));
    console.log('growth', cut(s.growth, 800));
    console.log('pulse', cut(s.pulse, 500));
    console.log('intents', cut(s.intents, 500), 'pending_intents', cut(s.pending_intents, 300));
    console.log('career', cut(s.career, 400), 'deeds', cut(s.deeds, 400), 'credits', cut(s.credits, 300));
    for (const id of s.scene.present.filter((x) => x !== 'pc')) console.log('PRESENT', id, cut(s.entities[id], 1800));
    const vis = {}; for (const f of Object.values(s.facts)) vis[f.visibility] = (vis[f.visibility] || 0) + 1; console.log('fact visibilities', vis);
    const preds = {}; for (const f of Object.values(s.facts)) preds[f.p] = (preds[f.p] || 0) + 1; console.log('fact predicates', cut(preds, 1500));
}
