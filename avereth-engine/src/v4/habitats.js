// Each line fixes one hunting population of a landscape. Numbers index the
// approved F/E windows below. Group maximum describes this pack, herd or colony.
import {atlasPlaces} from './geography.js';
const landscapes = {
vale: [
'crag ibex|deer|2|4|licks mortar from leeward walls',
'snow wolf|wolf|3|7|skirts the bells and cuts off stragglers',
'crown griffin|raptor|6|2|drops bones on the same flat step',
'abbey stag|deer|2|3|rubs antlers against waxed hives',
'honey fox|feline|1|2|digs for grubs below the straw skeps',
'goldscale viper|serpent|3|1|coils in warm washing pans',
'raft otter|aquatic|1|4|stores shells between branded logs',
'peat boar|boar|3|3|rips up the white bark of wet bridges',
'leaf wolf|wolf|2|5|follows fallen apples to deer beds',
'splitwater pike|aquatic|2|1|ambushes birds on the silt line',
'heath horse|horse|2|6|circles scorched slabs before drinking',
'barrow guardian|skeleton|6|2|footprints begin at open chalk seams',
'malt spirit|spirit|2|2|turns whole sheaves towards the kiln',
'reed serpent|serpent|3|3|weaves discarded skin into floating mats',
'ford otter|aquatic|1|3|plays around the lowest gauge notch'
],
cael: [
'quill lynx|feline|4|1|caches prey in hollow writing pines',
'lens eagle|raptor|3|2|dives out of sand glare',
'ice ram|deer|4|3|charges reflections on frozen pits',
'mirror doe|deer|2|4|wades backwards to mask its trail',
'spring adder|serpent|2|2|warms its eggs in discarded sieves',
'crystal beetle|arthropod|3|6|answers grinding wheels in chorus',
'slate crow|raptor|1|4|wedges snails in split tablets',
'indigo silk moth|arthropod|1|5|spins blue ladders down wet trunks',
'pond beaver|rat|2|3|plugs measuring channels overnight',
'glass fox|feline|3|2|mimics flashes between cairns',
'wheel goat|deer|2|3|balances on dripping flumes',
'giant crayfish|arthropod|4|4|clips the cress down in moving arcs',
'flax grouse|raptor|1|3|flushes only as the loom falls silent',
'squall petrel|raptor|3|4|mobs the tallest mast before rain',
'ink snake|serpent|3|2|leaves clear coils in black mud'
],
dusk: [
'wain wolf|wolf|2|5|runs beneath the timber sleds at dusk',
'cleft wolf|wolf|4|9|a lone caller draws prey across side tracks',
'resin bear|bear|6|1|tears signal pines open at head height',
'river boar|boar|2|4|roots in the white run-off below tanners',
'iron adder|serpent|3|2|sleeps under the last uncut turf',
'quarry viper|serpent|4|1|strikes at stone dust shaken loose',
'horn gull|raptor|1|5|screams over stranded lambs',
'hide wolf|wolf|3|6|takes lame deer from the crossing',
'madder boar|boar|4|3|red tusk scores mark a defended wallow',
'hearth wisp|spirit|2|3|reflects a roof fire in empty pools',
'widow wolf|wolf|6|8|two trails pinch together below the firs',
'fen snapper|armored_beast|4|1|waits below pale reed islands',
'weir snake|serpent|2|3|hunts eels on the falling tide'
],
ash: [
'rime fox|feline|2|2|follows warm furrows beneath snow',
'guest vulture|raptor|3|4|watches the last empty table',
'ash monitor|serpent|4|2|changes burrows as the steam turns',
'sulphur moth|arthropod|2|6|gnaws the yellow crust of old cords',
'ochre ray|aquatic|4|1|shadows the painted floats',
'plate boar|armored_beast|6|2|polishes its flanks on terrace edges',
'furnace spirit|spirit|7|2|answers a bellows stroke from below',
'black swift|raptor|1|5|follows insects over the warm basin',
'glass eel|aquatic|3|3|schools where splinters glitter',
'surge crab|arthropod|3|5|loosens wheel pegs at slack tide',
'charcoal wolf|wolf|4|6|tests the ashy firebreak before crossing',
'kiln toad|aquatic|2|4|leaves thumbprints in wet oath clay',
'ember beetle|arthropod|6|5|lays hot eggs beneath the sinter lip',
'salt runner|raptor|2|3|picks salt flies off the hanging cloth',
'thorn jackal|wolf|3|6|drags old nets into sheltered gullies'
],
fang: [
'velvet lynx|feline|4|1|hangs scraps beside shed antlers',
'step wolf|wolf|3|5|guards the nearest dry watering ledge',
'giant rook|raptor|4|3|steals bright quills for windbreaks',
'mist cat|feline|6|1|pounces from overflowing bark cups',
'canopy snake|serpent|3|2|hangs in a second loop below the vines',
'storm seal|aquatic|3|4|drives fish against the nesting wall',
'hush spirit|spirit|4|2|repeats a hunter’s hand signals in leaves',
'crown marten|feline|2|2|curls inside warm guest baskets',
'white hart|deer|3|2|only browses in fresh windfalls',
'brine bear|bear|7|1|approaches the racks against the wind',
'reed cat|feline|3|2|stalks fry along a floating log',
'silver wolf|wolf|6|7|leaves grey fur on memorial cuttings',
'cave bear|bear|7|1|drags whole nut boughs underground',
'cliff otter|aquatic|2|4|rides pale driftwood through the surf'
],
nord: [
'antler lynx|feline|4|1|waits beyond the salt circle',
'wreck petrel|raptor|2|5|nests inside upturned hulls',
'white bear|bear|8|1|waits at a warm seal hole',
'snow goat|deer|3|4|stamps warning beneath the guide ropes',
'ice diver|raptor|2|2|comes up behind the boat',
'cinder worm|serpent|7|1|cuts dark tunnels towards warm rock',
'snow grouse|raptor|1|4|answers singing ice from snow pockets',
'rime griffin|raptor|8|2|wings scour the cornice before a dive',
'fjord narwhal|aquatic|6|3|breaks a star of holes to breathe',
'candle fox|feline|2|2|shelters kits behind resin lamps',
'milk worm|serpent|7|2|follows vibrations up the melt channel',
'cliff eagle|raptor|4|2|steals drying meat in crosswinds',
'woolly rhinoceros|armored_beast|8|2|scrapes whole rings of lichen bare'
],
sued: [
'wool fox|feline|1|2|lines its den with combed fleece',
'dune horse|horse|3|7|defends the shade of broken hurdles',
'fair harrier|raptor|2|2|circles rodents above packing straw',
'lime gull|raptor|1|6|steals shellfish from the cooling pits',
'brine toad|aquatic|2|3|burrows where the filters leak',
'steppe cat|feline|4|1|follows the green edge behind the herd',
'granary adder|serpent|2|2|waits in the shared grain scoops',
'fork spirit|spirit|4|3|drums beneath the closed sluice',
'giant fan crab|arthropod|6|4|opens holes in the shell dikes',
'fleece sandpiper|raptor|1|4|picks lice from rinsed wool',
'glass jelly|slime|4|5|drifts into the last sunlit salt pan',
'cave lark|raptor|1|2|mimics the post boat whistle',
'oyster viper|serpent|3|2|hides in reseeded beds'
]};

const families={
 Frostwürmer:'frost worm|serpent|6|1|hollow drum beneath the crust',
 Eisgreife:'ice griffin|raptor|7|2|talon holes above the ledge',
 Felsottern:'scree adder|serpent|2|2|a coil of pale cast skin',
 Geröllwächter:'scree sentinel|armored_beast|6|1|boulders move uphill',
 Nadelluchse:'needle lynx|feline|3|1|a tuft of fur high in a fork',
 Harzschleime:'resin slime|slime|1|3|sticky amber pools moving uphill',
 Flussschleime:'river slime|slime|1|4|floating foam against the flow',
 Kieslinge:'shingle crawler|arthropod|2|5|ridges of clean gravel',
 Windgeister:'gale spirit|spirit|3|2|grass bends into a still circle',
 Kammgreife:'ridge griffin|raptor|6|2|a moving shadow without a cloud',
 Waldgeister:'bough spirit|spirit|3|2|knocks follow every footfall',
 Rindenwandler:'bark walker|armored_beast|4|1|splinters caught in hoof prints',
 Kornwichtel:'grain imp|goblin|1|4|tiny ladders cut into stalks',
 Ährenschleime:'husk slime|slime|0|3|grain bleached in narrow strips',
 Dornläufer:'thorn runner|raptor|2|3|quills snagged on low branches',
 Heckenkobolde:'hedge kobold|goblin|2|7|lookouts trade short whistles',
 Moorlichter:'bog wisp|spirit|4|3|lights that cast no reflection',
 Schlammgeister:'mud spirit|spirit|3|2|footprints fill with steaming mud',
 Schilfschleime:'reed slime|slime|1|4|hissing mats of stripped reeds',
 Wasserschatten:'water shade|spirit|4|1|two wakes behind one swimmer',
 Gischtgeister:'spray spirit|spirit|4|3|foam hangs in the air',
 Klippenrochen:'cliff ray|aquatic|6|2|a dark sail at the tide line',
 Riffnattern:'reef adder|serpent|3|2|fish scatter from a quiet pool',
 Glasquallen:'glass jelly|slime|3|5|prisms drift across still water',
 Schlackengeister:'slag spirit|spirit|7|2|a cold hearth begins to sing',
 Glutkäfer:'coal beetle|arthropod|4|6|pinpricks glow beneath black stone',
 Eisrochen:'ice ray|aquatic|6|2|a pressure crack moving sideways',
 Frostschatten:'frost shade|spirit|7|1|breath freezes on one side only',
 Spiegelaale:'mirror eel|aquatic|3|4|fish scales glint beneath a boat'
};
const spans=[[1,1],[1,3],[4,7],[8,11],[12,14],[15,15],[15,17],[18,21],[22,25],[26,29]];
function profile(line) {
    const [species,anchor,w,max,sign]=line.split('|');
    return {species,anchor,levels:spans[w],group:[1,Number(max)],sign,regional:true};
}
const fauna=new Map(Object.entries(families).map(([name,line])=>[name,profile(line)]));
const plains=new Map();
for(const [realm,rows] of Object.entries(landscapes)) rows.forEach((line,i)=>
    plains.set(realm+'-'+String(i+1).padStart(2,'0'),profile(line)));
export function regionalProfiles(id) {
    const row=atlasPlaces.get(id);
    if (row?.type==='scene') return [plains.get(id)];
    if (row?.type!=='wild') return [];
    const core=plains.get(row.up), local=fauna.get(row.family);
    return core.species===local.species ? [core] : [local,core];
}
