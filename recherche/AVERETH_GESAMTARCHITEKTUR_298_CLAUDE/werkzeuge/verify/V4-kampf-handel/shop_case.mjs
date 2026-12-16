const { loadProductContent } = await import('/home/user/a0/avereth-engine/tests/helpers.js');
const { shopKind } = await import('/home/user/a0/avereth-engine/src/v4/counter.js');
const content = await loadProductContent();
const venueRe = /\b(shop|workshop|forge|smithy|armou?ry|apothecary|alchemy|store|market|marketplace|stall|bazaar|emporium|outfitter|trading post|exchange|trader|merchant|vendor|laden|markt|stand|apotheke|kontor|schmiede)\b/i;
for (const [role, place, kind] of [['monster-parts buyer','Hart & Hide — Buyer of Beast Parts','building'],['monster parts buyer','Hart & Hide — Buyer of Beast Parts','building'],['innkeeper','The Mitre and Key','inn'],['shopkeeper','Skill-Stone shop','shop']]) {
  const s = { places:{p:{id:'p',name:place,kind,tags:[]}}, facts:{f:{s:'npc.x',p:'occupation',o:role}}, entities:{'npc.x':{id:'npc.x',kind:'npc',name:'X',role}}, scene:{at:'p',present:['npc.x']}, mode:'story' };
  let k; try { k = shopKind(s,'npc.x',content); } catch(e) { k = 'ERR '+e.message; }
  console.log(JSON.stringify(role), '->', k, '| venue', venueRe.test(place) || ['shop','market','workshop','store','stall'].includes(kind));
}
