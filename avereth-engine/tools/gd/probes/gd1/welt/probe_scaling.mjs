// Probe 5: do stealth, watch and spotting stay meaningful with rank? Fixed world values vs. a rank-bearing world.
const E='/home/user/Claude-AI-RPG-Game/avereth-engine';
const {loadProductContent}=await import(E+'/tests/helpers.js');
const {scaleCreature}=await import(E+'/src/npcgen.js');
const {checkChance}=await import(E+'/src/checks.js');
const c=await loadProductContent();
const anchor=id=>c.monsters.anchors.find(a=>a.id===id);
// PC stat model: 5 free points per level (rules.progression); focused = half of all points into the stat,
// some = one sixth, none = never raised (human baseline 5)
const stat=(lvl,share)=>Math.round(5+(lvl-1)*5*share);
const rows=[];
for(const lvl of [1,8,14,22,30,45,60,90]){
  const rank=c.rules.ranks.bands.find(b=>lvl>=b.min&&lvl<=b.max).rank;
  const R=c.rules.ranks.order.indexOf(rank);
  const wolf=scaleCreature(anchor('wolf'),lvl,'normal',c).init, goblin=scaleCreature(anchor('goblin'),lvl,'normal',c).init, bear=scaleCreature(anchor('bear'),lvl,'normal',c).init;
  const pc={focus:stat(lvl,0.5),some:stat(lvl,1/6),none:5};
  const ch=(a,o)=>Math.round(checkChance(a,o).chance);
  rows.push({lvl,rank,PER_focus:pc.focus,PER_some:pc.some,
    stealth_vs_fixed5:`${ch(pc.focus,5)}/${ch(pc.some,5)}/${ch(5,5)}`,
    stealth_vs_wolfInit:`${ch(pc.focus,wolf)}/${ch(pc.some,wolf)}/${ch(5,wolf)} (wolf init ${wolf})`,
    watch_vs_moderate6:`${ch(pc.focus,6)}/${ch(pc.some,6)}/${ch(5,6)}`,
    hard_feature_fixed10:`${ch(pc.focus,10)}/${ch(pc.some,10)}`,
    hard_feature_rank:`${ch(pc.focus,Math.round(10*(1+0.75*R)))}/${ch(pc.some,Math.round(10*(1+0.75*R)))} (DS ${Math.round(10*(1+0.75*R))})`,
    goblin_bear_init:`${goblin}/${bear}`});
}
console.table(rows);
