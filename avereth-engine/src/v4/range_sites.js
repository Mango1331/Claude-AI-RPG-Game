// Fixed occupations in specific districts, like the named trail territories.
// A place and its occupants only come into existence on actual discovery.
// Each camp occupies one local F/E window. The outlaw template stops at L6.
const posts = new Map();
function post(id,kind,name,leader,sign,levels,group) {
    posts.set(id,{id,kind,name,leader,sign,levels,group});
}
const outlaws=(id,name,leader,sign,novice=false)=>
    post(id,'bandit',name,leader,sign,novice?[1,3]:[4,6],novice?[2,2]:[2,3]);
const goblins=(id,name,leader,sign,levels=[4,7])=>
    post(id,'goblin',name,leader,sign,levels,levels[0]>=8?[3,5]:[2,4]);
const orcs=(id,name,leader,sign,levels=[15,17])=>
    post(id,'orc',name,leader,sign,levels,[2,3]);

// Toll collectors have followed the old river trade into Valedorn's uplands.
outlaws('vale-05c','The Wax Toll','Magpie Fen','sealed jars bob on a rope across the shallows',true);
outlaws('vale-04c','The Second Tithe','Orren Sevenpence','two different tariffs hang on one nail');
goblins('vale-04e','Hookthorn Warren','Tippet','briar loops hang at ankle height');
goblins('vale-02b','The Ringers','Boss Clinker','a line of tiny bells spans the ford');
orcs('vale-06a','Hammer Court','Dross the Smelter','bright slag trickles down the scree');
orcs('vale-03a','The Rime Stakes','Rhauk','hide banners snap above the snow line');

// Stolen glass, dye and lamp oil travel out through Caelreth's back country.
outlaws('cael-13c','The Lamp Gang','Soot Nell','oilskins hang on the wrong side of the fence',true);
outlaws('cael-11a','The Cut Thread','Spindle Tom','cut dye cords catch on a submerged cart');
goblins('cael-09c','The Bent Survey','Boss Plumb','measuring stakes have been sharpened into spears');
goblins('cael-08d','Dyepot Stockade','Scald','blue smoke stains the undersides of leaves',[8,11]);
orcs('cael-02c','Shard Watch','Vek Half-Mask','mirror flashes trade across the ridge');
orcs('cael-14a','The Bent Yew','Grala the Bowyer','stripped staves dry on a cliff rack');

// In Duskreach even the peat cutters have to reckon with the old signal lines.
outlaws('dusk-13d','The Eel Nets','Pike Merrit','stolen coats hang on the eel poles',true);
outlaws('dusk-01a','The Timber Levy','Kett Red Palm','axe cuts mark the only easy climb');
goblins('dusk-10a','The Turf Crown','Sod King','tiny shields are stacked between the peat bricks');
goblins('dusk-06b','False Beacon','Jinks','a hooded flame gives the wrong signal',[8,11]);
orcs('dusk-03c','The Tusk Ring','Gorr Tanner','a wall of hides cuts across the ridge');
orcs('dusk-11b','Pitch Ward','Yarra Blackhand','blazing pine knots mark a double watch');

// The Ashen Scale Dominion's old roads are cooled enough to shelter raiders.
outlaws('ash-08d','The Empty Bowl','Thimble Venn','pilgrims’ bowls lie strung on a wire',true);
outlaws('ash-02c','Vulture Toll','Hessa Flint','a pulley lifts saddlebags over the lip');
goblins('ash-12a','The Clay Teeth','Potbreaker','a ditch bristles with broken pottery');
goblins('ash-04c','The Ash Sifters','Boss Scoria','spades so small they look like spoons scrape the ash',[12,14]);
orcs('ash-06d','The Iron Fold','Drav Shank','the hurdle posts are forged from salvaged blades');
orcs('ash-07c','Oathbreak Forge','Vaska Emberlung','hammer blows ring between columns of steam',[18,21]);

// Rope ways and false hunting blinds in the green country.
outlaws('fang-09c','The Borrowed Herd','Briar Jen','a stolen brand smoulders in a furrow',true);
outlaws('fang-08b','The Snare Men','Linden Pike','a purse dangles as bait above a root snare');
goblins('fang-09a','The Green Ladders','Six Knots','a ladder retracts under the hedge');
goblins('fang-05c','Canopy Lookout','Grey Pip','a basket rises into the branches on a hidden cord',[8,11]);
orcs('fang-06d','The Seal Hooks','Brann the Hook','a pulley hauls full barrels up the face');
orcs('fang-12a','The Winter Cask','Harka','tree stumps carry an axe mark and a painted cup');

// Sled runners leave signatures even on the hardest crust.
outlaws('nord-07a','The Sledge Thieves','Rusk Whiteheel','sled tracks turn back without the draft team',true);
outlaws('nord-02a','The Iron Tax','Sella Knucklebone','a nail trap lies buried under shingle');
goblins('nord-05b','The Chisel Crew','Quickchip','small saws cut a chain of narrow channels');
goblins('nord-10c','Wick Fort','Tallow','lamp flames wink in the hollow pines',[8,11]);
orcs('nord-04d','The High Roost','Torg Slate','horn calls echo between the ridge posts');
orcs('nord-06d','The Split Glacier','Nura Frost-Eye','ice blocks form a double breastwork',[18,21]);

// The salt coast's customs war has moved inland.
outlaws('sued-10a','The Last Rinse','Gannet Lew','dyed fleeces conceal a flat-bottomed skiff',true);
outlaws('sued-07a','The Narrow Span','Edda Farthing','an extra chain crosses the shallows');
goblins('sued-03c','The Kite Line','Stringcut','a low kite carries a sentry whistle');
goblins('sued-08d','The Mud Steps','Mudshoe','webbed footprints end at a reed screen',[8,11]);
orcs('sued-02a','The Grey Corrals','Korg White Mane','heavy horse tack clanks behind a screen of hides',[8,11]);
orcs('sued-09c','The Shell Wall','Charr','a barricade of carapaces overlooks the tide line');

export function rangePost(id) {
    return posts.get(id) || null;
}
