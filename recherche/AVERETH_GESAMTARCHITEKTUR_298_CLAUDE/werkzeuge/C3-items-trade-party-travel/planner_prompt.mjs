const P = await import('/home/user/a0/avereth-engine/src/v4/planner.js');
const { loadContent } = await import('/home/user/a0/avereth-engine/src/content.js').catch(() => ({}));
const re = /\b(offer|bid|sells?|selling|buy|buys|buying|purchase|pay|paying|price|gold|coin|trade|seller|buyer|merchant|fee|wares?|goods|shop|card)\b/i;
for (const k of ['MECH_RULES','CONTRACT_RULES','HANDOVER_RULES','ORDER_RULES','LEARNING_RULES','FIGHT_RULES','MECH_EXAMPLES','MECH_COMMANDS']) {
  const t = P[k]; if (typeof t !== 'string') continue;
  const lines = t.split('\n'); const hit = lines.filter(l => re.test(l));
  console.log(k, 'Zeichen gesamt', t.length, '| Zeilen', lines.length, '| Handelszeilen', hit.length, 'Zeichen', hit.reduce((n,l)=>n+l.length,0));
}
console.log(Object.keys(P).filter(k=>/content|load/i.test(k)));
