// TEMPORÄRE GEGENPROBE (Claude-Fachplan, kein Produktcode): vorhandene Art-/Familienfunktionen an Namenspaaren.
const R = process.env.ROOT;
const { loadProductContent } = await import(R + '/tests/helpers.js');
const { kindOf, sameSpecies, namesKind, sameKinds, namesYoung } = await import(R + '/src/v4/domain.js');
const { speciesAnchor } = await import(R + '/src/content.js');
const content = await loadProductContent();
const pairs = [['wolf','grey wolf'],['grey wolf','grey she-wolf'],['wolf','grey she-wolf'],['wolf','alpha wolf'],['wolf','dire wolf'],['wolf','wild dog'],['wolf','werewolf'],['wolf','wolfhound'],['adder','large adder'],['adder','scarred adder'],['adder','banded adder'],['serpent','reed serpent'],['serpent','reed serpent yearling'],['serpent','water snake'],['snake','eel'],['stag','young stag'],['stag','red deer'],['arthropod','grey-green shell dam arthropod'],['feral dog','feral hound'],['boar','wild boar'],['lynx','scarred old lynx'],['rat','giant rat']];
const anchor = t => speciesAnchor(content, t)?.id || '-';
const same = sameKinds(content);
console.log('population | creature | head(pop) | head(cr) | anchor(pop) | anchor(cr) | sameSpecies | namesKind | young(cr)');
for (const [p, c] of pairs) {
  const a = speciesAnchor(content, p);
  console.log([p, c, kindOf(p,{species:true}).head, kindOf(c,{species:true}).head, anchor(p), anchor(c), sameSpecies(p,c), namesKind(p, c, a, same), namesYoung(content, c)].join(' | '));
}
