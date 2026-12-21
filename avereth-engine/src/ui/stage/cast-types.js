// Public nouns only. A title never assigns rank, and body plans never
// consult the simulation's anchors, encounter slots or private templates.
export const bipeds='goblin scout warband brute chief shaman ogre gravekeeper bones ghoul ghast lord warden skeleton'.split(' ');
export const families={
    herd:'deer doe horse ox ram goat boar rhino',
    prowler:'wolf dog fox lynx lion bear otter',
    small:'hare rat beaver',
    wing:'bird crow owl bat moth wasp',
    hybrid:'griffin dragon',
    shell:'turtle armadillo walker croc toad',
    swarm:'spider scorpion ant crawler crab crayfish',
    coil:'serpent worm eel',
    tide:'pike shark ray seal narwhal',
    grotto:'beetle queen slime wisp',
    giant:'golem',
    veil:'unknown'
};
const groups=new Map(Object.entries(families).flatMap(([k,v])=>v.split(' ').map(t=>[t,k])));
export const anatomy=type=>groups.get(type) || (bipeds.includes(type)?'biped':'human');
export const stature=type=>({small:.45,shell:.58,swarm:.52,coil:.64,tide:.83,herd:.83,prowler:.68,
    grotto:type==='wisp'?.9:type==='slime'?.42:.62,veil:.85})[anatomy(type)]||1;
const patterns=[
    ['shaman',/goblin (?:echo caller|shaman|mystic|hexer|caster)|kobold shaman|quill shaman|moss shaman/],
    ['chief',/palisade chief|goblin chief/],['brute',/goblin brute/],
    ['warband',/goblin (?:warrior|spearman|guard|krieger)/],['scout',/goblin (?:scout|lookout|sentry|späher)/],
    ['goblin',/\b(goblins?|gobs?|kobolds?|imps?|orcs?)\b/],['ogre',/\b(ogres?|oger|trolls?)\b/],
    ['warden',/barrow guardian|(?:armou?red|plate|warden|knight|gepanzert).*skelet|skelet\w* (?:warden|knight)/],
    ['gravekeeper',/skelet\w* gravekeeper|bell keeper skeleton/],['bones',/risen bones/],
    ['skeleton',/skeleton|skeletal|skelett|animated bones|bone warrior|bone walker|undead|wight/],
    ['lord',/ghoul lord|ossuary lord/],['ghast',/ghast/],['ghoul',/ghoul|zombie|(?:flesh|corpse) eater/],
    ['queen',/beetle queen|glimmer queen/],['beetle',/beetle|käfer/],
    ['slime',/slime|ooze|schleim|jell(?:y|ies)/],['wisp',/\b(spirits?|wisps?|geist|ghosts?|spectres?|specters?|wraiths?|shades?|elementals?)\b/],
    ['golem',/golem|scree sentinel/],['walker',/bark walker/],['griffin',/griffin|gryphon/],
    ['bird',/\b(?:waterfowl|mallards?|ducks?|geese|goose|herons?)\b/],
    ['dragon',/dragon|drake|wyvern|drache/],['rhino',/rhinoceros|tusker/],
    ['turtle',/tortoise|turtle|snapper|bulwark/],['armadillo',/armo[u]?red beast|armadillo|kiln crawler/],
    ['croc',/crocodile|alligator|monitor/],['toad',/\b(toads?|frogs?)\b/],['beaver',/beaver/],
    ['hare',/\b(hares?|rabbits?)\b/],['rat',/\b(rats?|mouse|mice|voles?|vermin|rodents?|ratte)\b/],
    ['boar',/\b(boars?|pigs?|hogs?|swine|wildschwein)\b/],['bear',/\b(bears?|grizzly|bär|bären)\b/],
    ['wolf',/\b(wolf|wolves|wargs?|canids?|jackals?|coyotes?)\b/],
    ['dog',/\b(dogs?|hounds?|collies?|hund|curs?|mutts?|mongrels?)\b/],['fox',/\bfox(es)?\b/],
    ['lion',/\blions?\b/],['lynx',/panther|cats?\b|feline|cougar|leopard|lynx|tiger|marten/],
    ['otter',/otters?\b/],['ox',/\b(ox(?:en)?|cows?|cattle|bulls?)\b/],
    ['horse',/horse|mare\b|stallion|pon(?:y|ies)|donkey|mule|pferd/],
    ['ram',/\b(ewes?|sheep|rams?|schaf|lambs?)\b/],['goat',/goat|ibex/],
    ['doe',/\b(does?|roe|fawns?)\b/],['deer',/\b(elks?|deer|stags?|harts?|hirsch|antelope)\b/],
    ['crow',/\b(crows?|ravens?|rooks?)\b/],['owl',/\bowls?\b/],['bat',/\bbats?\b/],
    ['bird',/\b(hawks?|falcons?|kestrels?|eagles?|raptors?|birds?|adler|grouse|petrels?|gulls?|vultures?|swifts?|harriers?|divers?|sandpipers?|larks?|runners?)\b/],
    ['worm',/\bworms?\b/],['eel',/\beels?\b/],['serpent',/snake|serpent|viper|\badders?\b|schlange/],
    ['scorpion',/scorpion|skorpion/],['spider',/spider|spinne/],['crayfish',/crayfish|lobster/],
    ['crab',/crab/],['crawler',/centipede|crawler/],['moth',/moth|butterfl/],['wasp',/wasp|hornet/],
    ['ant',/\b(ants?|insects?|arthropods?|insectoids?)\b/],['ray',/\brays?\b/],['seal',/\bseals?\b/],['narwhal',/narwhal/],
    ['shark',/shark/],['pike',/\b(pikes?|fish|aquatic)\b/]
];
// Public species from the generated ruin and camp rosters. These are
// illustration keys only. A combat anchor can describe a different body.
const roster=new Map([
    ['sluice keeper','crab'],['glassblower shaman','shaman'],
    ['thorn shell','armadillo'],['orc raider','ogre']
]);
export function creatureType(words){
    const s=String(words||'').toLowerCase().replace(/[_-]/g,' ');
    return roster.get(s) || patterns.find(([,re])=>re.test(s))?.[0] || 'unknown';
}

// Public costume keys for named encounters on reload when the original
// describing message is absent. Neither the name nor this table grants rank.
const titles=new Map([
    ['gallery warden','armoured skeleton'],['last collector','crypt ghoul'],
    ['ossuary lord','ghoul lord'],['palisade chief','goblin chief'],
    ['throat of the scarp','goblin echo caller'],['moss shaman','goblin shaman'],
    ['ninth witness','bell spirit'],['drowned clerk','brine spirit'],
    ['choir shell','crystal beetle'],['glimmer queen','crystal beetle queen'],
    ['last cutting','graft spirit'],['blue draught','slag spirit'],
    ['white plough','rime tusker'],['split ear','cleft wolf'],
    ['copper sleeper','spring bear'],['pearl diver','vault ray']
]);
export function publicCostume(f){
    if(f.grade && f.species==='goblin raider')return 'goblin chief';
    return f.species || (f.grade && titles.get(String(f.label).toLowerCase().replace(/^the /,''))) || f.label;
}
