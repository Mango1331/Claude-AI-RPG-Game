import {iconPath} from './world/icons.js';
export {rig as art} from './rig.js';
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
 hunt:iconPath('hunt'),ruin:iconPath('ruin'),tent:iconPath('tent'),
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
