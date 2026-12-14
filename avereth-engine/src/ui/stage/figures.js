// Original theatre miniatures. The motif depends on the public caption only, never on a concealed sheet.
const cast = new URL('./cast.png', import.meta.url).href;
const guests = new URL('./guests.png', import.meta.url).href;
function cameo(name) {
    // A repeatable costume for a known caption. Never derive age, appearance or gender from an unobserved fact.
    if(/apprentice|scribe|scholar/i.test(name))return 9;
    if(/buyer|merchant|seller|trader/i.test(name))return 10;
    if(/innkeep|tavern|hostess/i.test(name))return 11;
    if(/smith|armourer|artisan|woodcutter/i.test(name))return 8;
    let h=0;
    for(const c of name)h=(Math.imul(h,31)+c.codePointAt(0))>>>0;
    return [4,8,9,10,11][h%5];
}
export function art(f, style='paint') {
    const name=String(f.label || '');
    const index = /scorpion|skorpion/i.test(name)?12:/\brats?\b|ratte/i.test(name)?13:
        /spider|spinne/i.test(name)?14:/\bboar|wildschwein/i.test(name)?15:/wolf|warg/i.test(name) ? 6 : /goblin|orc/i.test(name) ? 5 : /skeleton|undead|wight|ghoul/i.test(name) ? 7 :
        /mage|wizard|sorcer/i.test(name) ? 0 : /rogue|thief|bandit/i.test(name) ? 1 :
        /warrior|guard|knight/i.test(name) ? 2 : /scout|ranger|archer/i.test(name) ? 3 :
        f.kind==='pc' ? 2 : ['monster','creature'].includes(f.kind) ? -1 : cameo(name);
    const slot=index%8;
    const motif=slot < 0 ? '<path fill="#29242d" stroke="#f0c983" stroke-width="6" d="M75 70l80 54q38-20 74 0l80-54-22 115 30 180-125 91-125-91 30-180z"/><path fill="#efb254" d="M108 216l58 18-21 17zm168 0-58 18 21 17z"/>' :
        `<image href="${index>=8?guests:cast}" x="${-384*(slot%4)}" y="${slot>=4?-512:0}" width="1536" height="1024"/>`;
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
