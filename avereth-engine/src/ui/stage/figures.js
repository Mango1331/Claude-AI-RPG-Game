// Original theatre miniatures. Only the public illustration model may choose a costume.
import { castType, creatureIndex } from './cast-types.js';
import { castMini } from './cast-art.js';
const wildlife = new URL('./cast-wildlife.webp', import.meta.url).href;
const village = new URL('./cast-village.webp', import.meta.url).href;
const cast = new URL('./cast.png', import.meta.url).href;
const guests = new URL('./guests.png', import.meta.url).href;
const townsfolk = new URL('./townsfolk.png', import.meta.url).href;
const beasts = new URL('./beasts.png', import.meta.url).href;
const travellers = new URL('./travellers.png', import.meta.url).href;
export function motifIndex(f) {
    const name=String(f.label || '');
    if (f.kind === 'npc') {
        const job = [f.role,name].join(' ');
        const desk = /clerk|scribe|scholar|registrar|schreiber/i.test(job);
        const trade = /buyer|merchant|seller|trader|shopkeeper|händler|innkeep|hostess|tanner/i.test(job);
        const herbalist = /apothecar|alchemi|herbalist|potion|apothek/i.test(job);
        const guard = /guard|knight|warden|sentry|wache/i.test(job);
        const shepherd = /shepherd|hirte/i.test(job);
        if (f.dress === 'woman') {
            if(herbalist)return 42;
            if(/smith|armou?rer|schmied/i.test(job))return 43;
            if(f.older && desk)return 46;
            if((f.older && trade || /tanner/i.test(job)) && !/innkeep|hostess/i.test(job))return 40;
            if(f.older && (guard || desk || /priest|temple/i.test(job)))return 32;
            return guard ? 33 : desk ? 16 : shepherd ? 38 : /innkeep|hostess/i.test(job) ? 11 : trade ? 37 : 8;
        }
        if (f.dress === 'man') {
            if(herbalist)return 41;
            if(/innkeep|tavern keeper/i.test(job))return 44;
            if(f.older && desk)return 45;
            if(/smith|armou?rer|schmied/i.test(job))return 39;
            if(trade)return f.stout ? 36 : 10;
            return guard ? 34 : desk ? 9 : shepherd ? 17 : 4;
        }
        if (desk) return 18;
        if (trade || herbalist) return 23;
        if (guard) return 35;
        if (/villager|travell?er|pilgrim|porter|wanderer|farmer/i.test(job)) return 47;
        return 19;
    }
    const beast = f.kind === 'monster' || f.kind === 'creature';
    const species = beast && f.species || name;
    if(beast) {
        const creature=creatureIndex(species);
        if(creature!=null)return creature;
        const wild = [/\b(?:panther|wildcat|feline|cougar|leopard|lynx(?:e)?)s?\b/i,/\bfox(?:es)?\b/i,/\b(?:hare|rabbit)s?\b/i,/\b(?:goat|ibex)s?\b/i,
            /\b(?:crow|raven)s?\b/i,/\bowls?\b/i,/\b(?:crocodile|alligator)s?\b/i,/\b(?:tortoise|turtle)s?\b/i].findIndex(rx=>rx.test(species));
        if(wild!==-1) return 64+wild;
        const animal = [/\b(ewe|sheep|ram|schaf)\b/i,/\b(elks?|deer|stags?|hirsch)\b/i,/\b(horses?|mares?|stallions?|pony|ponies|pferde?)\b/i,
            /\b(bears?|grizzly|bär|bären)\b/i,/\b(hawks?|falcons?|eagles?|raptors?|birds?|adler)\b/i,/dragon|drake|wyvern|drache/i,
            /snake|serpent|viper|\badders?\b|schlange/i,/golem/i].findIndex(rx=>rx.test(species));
        if(animal!==-1) return 24+animal;
    }
    return /\b(dog|hound|collie|hund)s?\b/i.test(species)?20:
        /scorpion|skorpion/i.test(species)?12:/\b(?:rats?|mouse|mice)\b|ratte/i.test(species)?13:
        /spider|spinne/i.test(species)?14:/\b(?:boars?|wild pigs?|hogs?|swine|wildschwein)\b/i.test(species)?15:/wolf|wolves|warg/i.test(species) ? 6 : /goblin|\borcs?\b/i.test(species) ? 5 :
        /skeleton|skeletal|undead|wight|ghoul/i.test(species) ? (/armo[u]?red|plate|warden|knight/i.test(species) ? 21 : 7) :
        beast ? 22 : /mage|wizard|sorcer/i.test(name) ? 0 : /rogue|thief|bandit/i.test(name) ? 1 :
        /scout|ranger|archer/i.test(name) ? 3 : 2;
}
export function art(f) {
    const index = motifIndex(f);
    const type=castType(index);
    if(type)return castMini(type,f.weapon);
    const slot=index%8;
    const source=index>=64?wildlife:index>=40?village:index>=32?townsfolk:index>=24?beasts:index>=16?travellers:index>=8?guests:cast;
    // Clip the source tile itself as well. A wide viewport can expose the
    // adjacent characters in the letterbox on either side of the viewBox.
    // The crocodile's snout extends into the blank margin beside the owl.
    const left=index===70?728:384*(slot%4), top=slot>=4?512:0;
    const width=index===70?424:index===69?344:384;
    const height=index>=8?510:slot>=4?493:504;
    const y=index<8 && slot>=4?17:1;
    const inset=[top+y,1537-left-width,1024-top-y-height,left+1].map(n=>n+'px').join(' ');
    const motif=`<image href="${source}" x="${-left}" y="${-top}" width="1536" height="1024" style="clip-path:inset(${inset}) fill-box"/>`;
    return `<svg aria-hidden="true" focusable="false" class="avs-mini" viewBox="1 ${y} ${width-2} ${height}" width="100%" height="100%" style="overflow:hidden">${motif}</svg>`;
}
export function landscape(cls, name='') {
    if(cls?.fn==='guild_hall')return 0;
    if(cls?.frame==='inside')return 4;
    if(/outside|roadside|verge/i.test(name))return 7;
    if(cls?.frame==='street')return 3;
    if(/ford|river|furt|stream/i.test(name))return 1;
    if(/wood|forest|grove|wald/i.test(name))return 5;
    if(/cave|cavern/i.test(name))return 6;
    if(['gate','dungeon'].includes(cls?.frame))return 2;
    return 7;
}
const glyphs={
 door:'M2 21h20M4 20V9a8 8 0 0 1 16 0v11M7 20V9a5 5 0 0 1 10 0v11M12 5v15M14 13h1',
 exit:'M11 3H4v18h7M8 12h13M16 7l5 5-5 5',
 steps:'M2 20h6v-5h6v-5h6V4M3 11l7-7m-6 0h6v6',
 talk:'M2 5q0-2 2-2h16q2 0 2 2v10q0 2-2 2h-9l-6 5v-5H4q-2 0-2-2zM7 8h10M7 12h6',
 atlas:'M12 2l9 5v10l-9 5-9-5V7z M9 15l2-5 5-2-2 5z',
 spellbook:'M12 6Q7 2 2 4v15q5-2 10 1 5-3 10-1V4q-5-2-10 2v14M6 9h2m8 0h2M6 13h2m8 0h2',
 character:'M12 2l8 3v7q0 6-8 10-8-4-8-10V5z M12 7l3 5-3 5-3-5z',
 inventory:'M5 8h14l2 12H3z M9 8V5q3-5 6 0v3M5 12h14M11 12v3h2v-3',
 quests:'M5 3h14q4 1 2 5h-4M7 3q-3 0-3 4v10h13V6q0-3 2-3M4 17q-3 5 1 5h12q4 0 3-5h-3M8 8h5M8 12h4',
 people:'M11 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M1 20q6-15 13 0M15 5a4 4 0 0 1 0 8q6 0 8 7',
 trade:'M12 2v19M6 21h12M2 7l10-3 10 3M5 6l-4 9q4 4 8 0zM19 6l-4 9q4 4 8 0z',
 chronicle:'M12 6Q6 2 2 4v15q5-2 10 2 5-4 10-2V4q-5-2-10 2v15',
 fight:'M3 3l5 1 11 13-2 2L4 8zM14 20l6-6M18 18l4 4M3 21l6-6M4 14l6 6M14 8l4-5h4l-1 4-5 4',
};
export function icon(name){
    return `<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><path d="${glyphs[name]}"/></svg>`;
}
