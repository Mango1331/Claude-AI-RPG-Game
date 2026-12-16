// Measures the static prompt parts of A0 (no model call).
const E = '/home/user/a0/avereth-engine/';
const { loadProductContent } = await import(E + 'tests/helpers.js');
const P = await import(E + 'src/v4/planner.js');
const X = await import(E + 'src/v4/extract.js');
const I = await import(E + 'src/v4/interpret.js');
const { estimateTokens } = await import(E + 'src/util.js');
const content = await loadProductContent();
const tok = (s) => estimateTokens(s);
const row = (name, s) => console.log(`${name.padEnd(48)} chars=${String(s.length).padStart(6)} tok~${String(tok(s)).padStart(5)} lines=${s.split('\n').length}`);
const vocab = content.commandVocab;
const story = P.plannerSystem(vocab, { fight: false, privateQuests: false, ruleset: 2 });
const fight = P.plannerSystem(vocab, { fight: true, privateQuests: false, ruleset: 2 });
row('planner system (story, R2, no private quests)', story);
row('planner system (fight, R2)', fight);
row('  of which interpreterSystem', I.interpreterSystem(P.planVocab(I.commandVocabFor(vocab,false),2), { needs: true, plan: true }));
for (const k of ['MECH_RULES','MECH_COMMANDS','MECH_EXAMPLES','CONTRACT_RULES','HANDOVER_RULES','ORDER_RULES','LEARNING_RULES','FIGHT_RULES','RELATION_RULE','UNLISTED_RULE']) {
  const v = P[k]; if (typeof v === 'string') row('  '+k, v); else if (Array.isArray(v)) row('  '+k+' (array)', v.join('\n'));
}
// extractor
const wv = X.worldVocab ? X.worldVocab(content.deltaVocab, null) : content.deltaVocab;
let req;
try { req = X.extractorRequest(content.deltaVocab, { catalog: '', actions: '', player: '', expectedKeys: {}, reply: '' }); } catch (e) { console.log('extractorRequest err', e.message); }
if (req) { row('extractor system (empty catalog)', req.messages[0].content); row('extractor user (empty)', req.messages.slice(1).map(m=>m.content).join('\n')); }
let em;
try { em = X.extractorRequest(content.deltaVocab, { catalog: '', actions: '', player: '', expectedKeys: {}, reply: '' }, { emergency: true }); } catch (e) { console.log('emergency err', e.message); }
if (em) row('extractor emergency system', em.messages[0].content);
row('extract COMPACT', X.COMPACT || '');
console.log('MECH_TYPES', P.MECH_TYPES.length, P.MECH_TYPES.join(','));
console.log('command vocab commands', vocab.commands.length, vocab.commands.map(c=>c.type).join(','));
console.log('delta vocab types', (content.deltaVocab.types||content.deltaVocab.deltas||[]).length, Object.keys(content.deltaVocab));
