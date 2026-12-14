// Original theatre miniatures. Only the public illustration model may choose a costume.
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
        const trade = /buyer|merchant|seller|trader|händler|innkeep|hostess/i.test(job);
        const guard = /guard|knight|warden|sentry|wache/i.test(job);
        const shepherd = /shepherd|hirte/i.test(job);
        if (f.dress === 'woman') {
            if(f.older && (guard || desk || /priest|temple/i.test(job)))return 32;
            return guard ? 33 : desk ? 16 : shepherd ? 38 : /innkeep|hostess/i.test(job) ? 11 : trade ? 37 : 8;
        }
        if (f.dress === 'man') {
            if(/smith|armourer|schmied/i.test(job))return 39;
            if(trade)return f.stout ? 36 : 10;
            return guard ? 34 : desk ? 9 : shepherd ? 17 : 4;
        }
        if (desk) return 18;
        if (trade) return 23;
        if (guard) return 35;
        return 19;
    }
    const beast = f.kind === 'monster' || f.kind === 'creature';
    const species = beast && f.species || name;
    if(beast) {
        const animal = [/\b(ewe|sheep|ram|schaf)\b/i,/\b(elk|deer|stag|hirsch)\b/i,/\b(horse|mare|stallion|pferd)\b/i,
            /\b(bear|grizzly|bär)\b/i,/\b(hawk|falcon|eagle|bird|adler)\b/i,/dragon|drake|wyvern|drache/i,
            /snake|serpent|viper|schlange/i,/golem/i].findIndex(rx=>rx.test(species));
        if(animal!==-1) return 24+animal;
    }
    return /\b(dog|hound|collie|hund)\b/i.test(species)?20:
        /scorpion|skorpion/i.test(species)?12:/\brats?\b|ratte/i.test(species)?13:
        /spider|spinne/i.test(species)?14:/\bboar|wildschwein/i.test(species)?15:/wolf|warg/i.test(species) ? 6 : /goblin|orc/i.test(species) ? 5 :
        /skeleton|skeletal|undead|wight|ghoul/i.test(species) ? (/armo[u]?red|plate|warden|knight/i.test(species) ? 21 : 7) :
        beast ? 22 : /mage|wizard|sorcer/i.test(name) ? 0 : /rogue|thief|bandit/i.test(name) ? 1 :
        /scout|ranger|archer/i.test(name) ? 3 : 2;
}
export function art(f, style='paint') {
    const index = motifIndex(f);
    const slot=index%8;
    const source=index>=32?townsfolk:index>=24?beasts:index>=16?travellers:index>=8?guests:cast;
    const motif=`<image href="${source}" x="${-384*(slot%4)}" y="${slot>=4?-512:0}" width="1536" height="1024"/>`;
    return `<svg aria-hidden="true" focusable="false" class="avs-mini ${style==='ink'?'avs-ink':''}" viewBox="${index>=8?'1 1 382 510':slot>=4?'1 17 382 493':'1 1 382 504'}" width="100%" height="100%" style="overflow:hidden">${motif}</svg>`;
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
