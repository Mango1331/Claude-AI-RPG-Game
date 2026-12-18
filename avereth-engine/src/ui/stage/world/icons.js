// Ein gemeinsamer Satz von 24-Punkt-Symbolen für die vier Ansichten.
const paths={
 back:'M20 12H4M11 5l-7 7 7 7',next:'M9 5l7 7-7 7',expand:'M3 4h18v16H3zM15 4v16',
 filter:'M3 6h6m4 0h8M3 12h12m4 0h2M3 18h3m4 0h11M9 4v4m6 2v4m-9 2v4',
 geo:'M1 19l8-14 6 10 3-6 5 10zM6 11l3 2 3-2',pol:'M5 21V3c6-4 9 5 15 0v11c-8 5-9-5-15 0',
 here:'M12 2l8 19-8-5-8 5zM12 10v6',quest:'M12 1L22 12 12 23 2 12zM12 6v7m0 4h.1',
 book:'M12 6Q8 3 2 4v15q5-1 10 2 5-3 10-2V4q-5-1-10 2v15',
 town:'M4 21V5h3v3h3V3h4v5h3V5h3v16H4zm6 0v-5q2-4 4 0v5',
 crown:'M3 6l5 4 4-7 4 7 5-4-2 11H5zM6 21h12',
 hut:'M2 12L12 3l10 9M5 10v11h14V10M10 21v-7h4v7',
 tree:'M12 2l-7 9h3l-5 7h18l-5-7h3zM12 18v4',
 cave:'M2 20V10l5-6h10l5 6v10H2zm6 0v-6a4 4 0 0 1 8 0v6',
 ruin:'M2 20h20M6 17V9h3v8m5 0v-7h4v7M3 6l9-4 9 4',
 hunt:'M12 21c-6 2-10-2-5-6l3-3q2-2 4 0l3 3c5 4 1 8-5 6M4 8a1.6 2 0 1 0 0 4 1.6 2 0 1 0 0-4M9 3a1.5 2.4 0 1 0 0 5 1.5 2.4 0 1 0 0-5M15 3a1.5 2.4 0 1 0 0 5 1.5 2.4 0 1 0 0-5M20 8a1.6 2 0 1 0 0 4 1.6 2 0 1 0 0-4',
 tent:'M5 3l14 18H2L16 3m-6 9 6-7 7 16h-5',
 ward:'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15',
 store:'M3 11l2-7h14l2 7q-2 4-6 0-3 4-6 0-4 4-6 0M5 14v7h14v-7M10 21v-6h4v6',
 forge:'M2 6h8v2h11q0 5-7 6l-1 3 4 3H5l4-3-1-4Q3 12 2 6zM14 2v3m4 0 2-2',
 heal:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z',
 flask:'M8 3h8m-6 0v7l-6 9q0 2 2 2h12q2 0 2-2l-6-9V3M8 14l5 1 4-1',
 inn:'M4 5h12v15H4zM16 8h4q4 6-4 8M8 9v7m4-7v7',
 trade:'M12 2v18M6 21h12M3 6h18M6 6l-5 8h10zm12 0-5 8h10z',
 shrine:'M4 21h16M6 21V10L12 5l6 5v11m-8 0v-5q2-4 4 0v5M12 1v6',
 star:'M12 1l3 8 8 3-8 3-3 8-3-8-8-3 8-3z',
 risk:'M12 2L22 21H2zM12 9v5m0 3h.1',
 route:'M7 6q14-4 10 4T6 15q-4 4 10 4M7 6a2 2 0 1 0-4 0 2 2 0 1 0 4 0M21 19a2 2 0 1 0-4 0 2 2 0 1 0 4 0',
 talk:'M3 4h18v13H10l-5 4v-4H3zM7 9h10M7 13h7'
}
export const iconPath=name=>paths[name]||paths.star;
export function icon(name){return `<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${iconPath(name)}"/></svg>`}
export function emblem(o){
 const byType={realm:'pol',scene:'geo',wild:'tree',city:o.art==='Seat of power'?'crown':'town',village:'hut',ward:'ward',D:'cave',R:'ruin',F:'tree',H:'hunt'}
 const service={'Lodging':'inn','Guild':'town','Market':'store','Buying':'trade','Hunting supplies':'hunt','Magic':'star','Library':'book','Administration':'crown','Guard':'town','Harbor':'route','Alchemy':'flask','Equipment':'store','Supplies':'store','Healing':'heal','Worship':'shrine','Education':'book','Smithy':'forge'}
 const previous={guild:'town',vats:'trade',market:'store',chapel:'shrine',temple:'shrine',academy:'book',ward:'heal',palace:'crown',throne:'crown',keep:'town',root:'tree',farm:'hut',lodge:'hut',pit:'cave',cairn:'ruin'}
 return byType[o.t]||service[o.tag]||previous[o.sym]||o.sym
}
