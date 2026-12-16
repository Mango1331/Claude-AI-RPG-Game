// Size of quest-related text in the extractor system prompt for a supported (private_quests:false) campaign.
const A = '/home/user/a0/avereth-engine';
const { loadProductContent } = await import(A + '/tests/helpers.js');
const { worldVocab, extractorSystem } = await import(A + '/src/v4/extract.js');
const content = await loadProductContent();
const state = { meta: { private_quests: false, ruleset: 2 } };
const vocab = worldVocab(content.deltaVocab, state);
const sys = extractorSystem(vocab);
const v1 = [/Quest GATHER objective/, /proof\/verification is narrative guidance/, /An escort contract \(ESCORT\)/];
const v1rules = vocab.rules.filter((r) => v1.some((p) => p.test(r)));
const readyRule = vocab.rules.find((r) => /you MUST emit quest.ready/.test(r)) || '';
const lines = sys.split('\n');
const questLines = lines.filter((l) => /quest\.(ready|close|progress|detail)|listing\.gone/.test(l));
console.log(JSON.stringify({
  system_chars: sys.length,
  v1_only_rule_chars: v1rules.reduce((n, r) => n + r.length + 3, 0),
  ready_must_rule_chars: readyRule.length,
  quest_line_type_chars: questLines.reduce((n, l) => n + l.length, 0),
  quest_offer_present: /quest\.offer/.test(sys),
}, null, 1));
for (const l of questLines) console.log(l.length, l.slice(0, 160));
