// Original two-ink cuts. SVG markup here contains drawing instructions only,
// never place names, descriptions, colours or identifiers from the campaign.
const path = (d, fill = 'none') => `<path d="${d}" fill="${fill}"/>`;
const gold = 'currentColor', dark = 'var(--cut)', mid = 'var(--wash)';
const group = (x, y, k, body) => `<g transform="translate(${x} ${y}) scale(${k})">${body}</g>`;
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
const circle = (x, y, r, fill = 'none') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const hut = path('M0 0v-19l12-14 12 14V0z', mid)
    + path('M-3-18l15-18 17 18H22L12-29 3-18Z', gold)
    + path('M10 0v-8q3-5 6 0v8M4-12h3v6H4zM18-12h3v6h-3zM11-21h3v4h-3z', dark)
    + path('M0-15h24M1-4h5M19-4h4');
const tower = path('M1 0v-37l-3-2v-3h22v3l-3 2V0z', mid)
    + path('M-3-41L9-65 21-41ZM9-65v-12l10 4-10 2', gold)
    + path('M3-43l6-19 2 17 6 2zM5-34h2v8H5ZM11-34h2v8h-2Z', dark)
    + path('M0-21h18M2-18h7M12-15h5M15-38V0M3-8h8');
const pine = path('M0 0v-5l-10 2 6-10-4 2 6-13H-5L0-36 6-21 3-22 8-11 5-12 11-2 0-5Z', dark)
    + path('M0-30v26M-4-16l4-5M-6-8l6-7M0-12l6 5');
const keep = group(15,77,.67,tower) + group(84,75,.8,tower) + group(44,76,1,tower)
    + group(25,77,.91,hut) + group(59,76,.8,hut)
    + path('M18 77V58l4 2v3l7 1v-3l6 1v3h6v-3l7 1v3h8v-3l7-1v3h6v-3l6-1v3l7-1v-3l6-2v19', mid)
    + path('M47 77V67q5-7 11 0v10Z', dark) + path('M20 66q32 10 66 0M22 73h7M72 71h5M33 76h7');
const peaks = path('M0 75l22-39 6 5L49 6l12 24 6 1 4 14 8-10 27 40Z', dark)
    + path('M0 74l22-38-2 14-7 6Zm17-3L49 6l-6 28-8 7 3 3-10 6 3 3ZM55 74l24-39-5 16-11 11 3 1Z', mid)
    + path('M31 36L49 6l12 24-10-6 2 8-8-10-4 10 1-7ZM59 29l8 3 3 10ZM77 39l3-4 8 13-7-6v8Z',gold)
    + path('M49 35l12 12M48 40l12 13M45 42l13 15M44 47l8 10M32 58l-9 10M77 55l11 12M86 56l10 12M19 54l-9 14');
const cuts = {
    realm: peaks + group(7,21,.72,keep) + group(87,80,.72,pine),
    city: group(5,75,.66,pine) + keep + group(98,80,.59,pine) + group(4,79,.6,hut),
    forest: group(9,75,.94,pine) + group(90,76,1,pine) + group(27,74,1.48,pine)
        + group(69,75,1.8,pine) + group(43,80,2.1,pine) + group(81,80,.9,pine),
    stone: path('M31 74l7-49 14-14 14 16 6 47Z',mid)
        + path('M52 11l-2 14 4 49H31l7-49z',dark) + path('M38 26h28M51 30l-7 13 7 10 7-10zM51 36v26')
        + group(15,75,.93,pine) + group(82,77,1.21,pine) + group(94,77,.72,pine),
    stall: path('M15 76V42H88V76zM8 42l18-24h52l17 24Z',mid)
        + path('M10 42l15-24h8L24 42h17l5-24h10l4 24h18l-8-24h8l17 24Z',gold)
        + path('M8 42q7 13 16 0 8 12 17 0 8 13 19 0 8 11 18 0 9 13 17 0M17 56h66v6H17M33 64v11m6-11v11m8-11v11m8-11v11m8-11v11'),
    house: group(81,79,1.4,pine) + group(9,78,1,pine) + group(29,77,1.79,hut)
        + path('M65 27V11h6v23ZM61 4q12-1 20-6M80 10l10-4',mid),
    gate: peaks + path('M21 77V46Q52 0 83 46V77Z',mid)
        + path('M30 77V49Q52 13 74 49V77Z',dark)
        + path('M35 77V51Q52 20 69 51V77M21 46l9 3M32 32l6 7M43 25l4 8M59 25l-2 8M70 31l-5 7M74 49l9-3M21 55h9M21 66h9M74 55h9M74 66h9M40 75h25M43 71h19M47 67h12'),
    guild: path('M14 4L70 56l6 3-5 7-49-46zM62 65l16-16M70 58l19 18M12 80L81 12',mid)
        + path('M82 0l8 9-6 9-9-7z',gold)
        + circle(49,44,28,dark) + circle(49,44,24,mid) + circle(49,44,16,dark)
        + path('M49 26l4 13 12 5-12 4-4 14-5-14-12-4 12-5Z',gold),
    chamber: path('M21 73V36l31-21 31 21v37Z',mid)
        + path('M26 73V38l26-17 26 17-11 9H37Z',dark)
        + path('M26 73l11-26M67 47l11 26M30 65h44M33 57h38M48 43V31q4-6 8 0v12z',dark),
};
const heraldry = [
    path('M17 25L27 36l8-10 15 14 15-14 8 10 10-11-7 32H24Z',mid)
        + path('M24 50h52M29 40l4 4 5-4-5-3ZM61 40l4 4 5-4-5-3ZM50 44l4-5-4-6-4 6Z',gold),
    path('M22 17h60l-3 32q-2 17-28 26-25-10-27-26Z',mid)
        + path('M51 18V73M23 39h56M36 17v22M65 39v27M22 27h29M51 54h27')
        + path('M66 21l4 5 5 1-4 3v6l-5-3-5 3v-6l-4-3 5-1ZM37 44l8 7-8 9-7-9Z', gold),
    path('M24 50Q47 27 80 37L74 55Q59 77 30 55Z',mid)
        + path('M31 49q14-18 40-12L67 47Q47 65 34 48ZM47 30V6M47 6l12 6-12 3M43 32L32 10l10 4 4 16ZM55 31l6-20 7 11Z',gold),
];
export function cut(kind, variant = 0) {
    return `<svg viewBox="-4 -5 112 94" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">
        ${kind === 'realm' ? cuts.realm + group(62,41,.52,heraldry[variant%heraldry.length]) : cuts[kind] || cuts.stone}${path('M4 78h96M18 81h25M56 82h32M40 85h22')}</svg>`;
}

function rose(cx, cy, k) {
    return group(cx, cy, k, circle(0,0,45) + circle(0,0,38)
        + repeat(36, i => `<path transform="rotate(${i * 10})" d="M0 -44v5"/>`)
        + repeat(8, i => `<g transform="rotate(${i * 45}) scale(${i % 2 ? .6 : 1})">
            ${path('M0-57L8-10 0 0-8-10Z',dark)}${path('M0-57L8-10 0 0Z',gold)}</g>`)
        + circle(0,0,6,dark) + circle(0,0,2,gold));
}

// The engraved margin is a fixed decorative print. It does not sample the
// world at all. In particular mountains and trees cannot hint at discoveries.
export function plate(style) {
    const sky = style === 'sky';
    const vault = style === 'vault';
    let seed = 9832;
    const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const line = (k, h) => {
        const points = [];
        for (let x = -20; x <= 1240; x += 5) {
            const y = h + k * 6 + 31*Math.sin(x/79 + k*.04) + 10*Math.sin(x/39) + 9*Math.sin(x/19) + rnd()*3;
            points.push(`${x} ${Math.round(y)}`);
        }
        return points.join('L');
    };
    const contour = (h, angle) => `<g transform="rotate(${angle} 600 400)">${repeat(17, i => path('M'+line(i,h)))}</g>`;
    const chain = (x, y) => repeat(10, i => group(x+49*i, Math.round(y+Math.sin(i/2)*61), (.55+rnd()*.8).toFixed(2), peaks));
    const grove = (x, y) => repeat(42, i => group(x+i*7, Math.round(y+Math.sin(i/9)*48+rnd()*40), (.41+rnd()*.4).toFixed(2), pine));
    // A coastline along the edge of the page, like the ornament on a portolan.
    const coast = () => {
        const points = [];
        for (let x = 0; x <= 1240; x += 4) {
            const y = 41 + 32*Math.sin(x/70) + 21*Math.cos(x/27) + rnd()*10
                + 12*Math.sin(x/8) + 115*Math.cos((x-674)/190);
            points.push(`${x} ${Math.round(y)}`);
        }
        const curve = 'M'+points.join('L');
        return `<g stroke-width="1.8">${path(curve+'V-50H0Z','#3c7976')}
          ${repeat(6, i => `<g transform="translate(0 ${(i+1)*-5})" stroke="#f1debb" opacity=".65">${path(curve)}</g>`)}
          ${repeat(42,i=>group(476+i*8,Math.round(20+rnd()*67), .7,path('M0 0h19 M7 4h6')))}
          </g>`;
    };
    const arcs = repeat(9, i => circle(600,400,111+i*50));
    const stars = repeat(460, () => circle(Math.floor(rnd()*1200),Math.floor(rnd()*800),rnd()>.98 ? 2 : .6, gold));
    const meridian = repeat(19, i => `<ellipse cx="600" cy="400" rx="${25+i*44}" ry="810"/>`);
    return `<svg aria-hidden="true" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" stroke="currentColor" stroke-width="1" stroke-linejoin="round" fill="none">
        ${sky ? `<g opacity=".24">${arcs}${circle(600,400,257)}${meridian}</g>${stars}${rose(600,400,2.1)}`
        : vault ? `<g opacity=".44">${contour(40,4)}${contour(635,-4)}</g>${stars}`
        : `<g opacity=".37">${contour(30,-5)}${contour(585,-5)}${contour(293,15)}</g>
        ${coast()}<g transform="rotate(180 600 400)">${coast()}</g>
        <g opacity=".93">${chain(-90,68)}${chain(748,565)}${grove(-20,535)}${grove(916,145)}</g>
        ${rose(1010,103,1.2)}${rose(165,670,.78)}`}
        </svg>`;
}
