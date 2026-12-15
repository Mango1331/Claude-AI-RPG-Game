// Atlas address -> immutable design. Each group is ONE slot. Only its first
// member can hold a special role. The other members use the level's minion span.
const body=(species,anchor,band='SHORT',range=null)=>({species,anchor,band,...(range?{range}:{})});
const rear=(species,anchor)=>body(species,anchor,'MEDIUM');
const volley=species=>body(species,'arthropod','MEDIUM','MEDIUM');
const pack=(n,m)=>Array(n).fill(m);
const patrol=(...formations)=>({role:'minion',formations});
const key=(name,...members)=>({name,role:'guard',formations:[members]});
const master=(name,...members)=>({name,role:'boss',formations:[members]});
function floor(rank,manifest,pace,...groups) {
    return {rank,manifest,pace,slots:groups.map((g,i)=>({
        ...g,id:'watch'+(i+1),species:g.formations[0][0].species,anchor:g.formations[0][0].anchor
    }))};
}
const hall=(theme,text,...levels)=>({theme,gate:{text,requires:null},floors:Object.fromEntries(levels.map((f,i)=>[i+1,f]))});
const dog=body('cleft wolf','wolf'), cat=body('steam lynx','feline'), bear=body('spring bear','bear');
const scout=body('scarp goblin','goblin'), caller=rear('goblin echo caller','goblin_shaman');
const quill=volley('shale quill beetle'), bat=rear('vault bat','raptor');
const bell=rear('bell spirit','spirit'), bone=body('bell keeper skeleton','skeleton'), ghoul=body('crypt ghoul','ghoul');
const grit=body('crystal beetle','arthropod'), lens=volley('prism beetle'), ooze=body('quartz slime','slime');
const ember=body('ember beetle','arthropod'), ash=rear('slag spirit','spirit'), shell=body('kiln crawler','armored_beast');
const root=body('root adder','serpent'), shade=rear('graft spirit','spirit'), bark=body('bark walker','armored_beast');
const crab=body('fan crab','arthropod'), tide=rear('brine spirit','spirit'), ray=body('vault ray','aquatic');
const ice=body('milk worm','serpent'), frost=rear('frost shade','spirit'), tusk=body('rime tusker','armored_beast');
export const designs={
 'dusk.scarp-hold':hall('goblin signal galleries and trained quill beetles','a torn signal cord above the old toll stair',
   floor('F','the last relay goes quiet and the signal kites drift down',[0,0,1],
     patrol([scout,scout,quill],[scout,quill,quill]),patrol([caller,scout],[scout,scout,scout,scout]),
     key('the Toll Captain',scout,quill),master('the Throat of the Scarp',caller,scout))),
 'dusk.howling-cleft':hall('a wolf run descending to warm bear dens','a hot updraft carries the sound of answering calls',
   floor('F','pawprints converge at an open steam vent below',[0,1],
     patrol(pack(5,dog),pack(3,dog)),patrol([cat],[dog,dog]),key('the Split Ear',dog,dog)),
   floor('E','clear water fills the long-abandoned drinking trough',[1,2],
     patrol([cat,cat],[bear]),master('the Copper Sleeper',bear))),
 'vale.bellwater-crypt':hall('a drowned choir of oath keepers','bronze tongues strike in time with the mill race',
   floor('F','the bell rope rises from the black water',[1],
     patrol([bone,bone,bell],[ghoul,bone]),master('the Ninth Witness',bell,bone))),
 'vale.blind-ledger':hall('tax vaults invaded by carrion feeders','two counting slits open on a mound of white chaff',
   floor('F','a draught blows the last husks from the scales',[0,1],
     patrol(pack(7,body('tally rat','rat')),pack(5,body('tally rat','rat'))),
     patrol([ghoul,bat],[bat,bat,bat]),master('the Last Collector',ghoul))),
 'cael.singing-seam':hall('a resonating colony feeding on cut crystal','a broken tuning fork hums over pale grit',
   floor('F','a single low note opens the seam to daylight',[0,1],
     patrol([grit,grit,lens],[ooze,lens]),patrol([ooze,ooze],[grit,grit,grit]),
     master('the Choir Shell',grit,lens))),
 'cael.crayfish-vault':hall('blind spring crayfish in flooded waterworks','frost flowers grow beside a hot outflow',
   floor('E','the spring runs cold for the first time in living memory',[1,2],
     patrol([crab,crab,ray],[ray,ray]),key('the Plug',shell),master('the Pearl Diver',ray,crab))),
 'ash.nine-furnaces':hall('abandoned crucibles haunted by cooling slag','the ninth throat draws air through a dead kiln',
   floor('E','an unused chimney exhales a ribbon of clear air',[0],
     patrol(pack(5,ember),[ember,ember,ash]),patrol([shell,ash],[shell,shell]),master('the Blue Draught',ash,ember))),
 'fang.heartwell':hall('ancestral grafts sheltering territorial spirits','water runs uphill along a root into a hollow trunk',
   floor('E','the root releases a cupful of clear water',[1,2],
     patrol([root,shade],[root,root,root]),key('the Hollow Bark',bark,root),master('the Last Cutting',shade))),
 'nord.frozen-fold':hall('ice tunnels under the old winter pasture','an antler fence rings above blue ice',
   floor('E','for once the ice returns a true echo',[2],
     patrol([ice,frost],[ice,ice]),master('the White Plough',tusk))),
 'sued.thirteenth-gate':hall('a tidal archive guarded by shell colonies','a spiral of shell steps runs down below the tide',
   floor('F','the sluice coughs up a chain of empty shells',[0,1],
     patrol([crab,crab,tide],pack(5,crab)),key('the Toll Ray',ray),master('the Drowned Clerk',tide,crab)))
};
export function dungeonAddress(id) {
    const design=designs[id];
    if (!design) return {};
    const levels=Object.fromEntries(Object.entries(design.floors).map(([k,f])=>[k,{min:f.rank,max:f.rank}]));
    const range=Object.values(levels);
    return {rooms:true,dungeon:{real:true,theme:design.theme,rank:{min:range[0].min,max:range.at(-1).max},
        levels,control:null,hidden:['theme','rank',...Object.keys(levels).map(k=>'level:'+k)],heard:[],guild:[]}};
}
