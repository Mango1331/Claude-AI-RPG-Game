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
    const arcs = repeat(9, i => circle(600,400,111+i*50));
    const stars = repeat(460, () => circle(Math.floor(rnd()*1200),Math.floor(rnd()*800),rnd()>.98 ? 2 : .6, gold));
    const meridian = repeat(19, i => `<ellipse cx="600" cy="400" rx="${25+i*44}" ry="810"/>`);
    return `<svg aria-hidden="true" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" stroke="currentColor" stroke-width="1" stroke-linejoin="round" fill="none">
        ${sky ? `<g opacity=".24">${arcs}${circle(600,400,257)}${meridian}</g>${stars}${rose(600,400,2.1)}`
        : `<g opacity=".44">${contour(40,4)}${contour(635,-4)}</g>${stars}`}

        </svg>`;
}

// A fixed illustrated game board, independent of campaigns and discoveries.
// Only the markers and the separately drawn travel history carry game data.
export function gamePlate(genre) {
    const town = genre==='city', globe = genre==='world', wild = genre==='region';
    let seed = 1169;
    const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const coast = 'M-15 32L72 55l31-13 110 30 88-38 49 12 57-29 85 43 114-16 46-31 80 36 134-22 57 41 45-16 55 18 98-30 65 17 74 105-45 60 17 73-64 50 38 39-66 24-44-11 9 35 99 40 14 48-36 22 17 48-89 16-39 49-64-17-40 23-61-65-43 44-27-8-10 15-63 2 15 34-109-3-31 24-63-14-61 14-99-47-58 6-14 33-72-19-14-42-86 1-32-53-52 2 13-38-66-43 26-21-26-38 10-86 28-29-36-57 37-50-54-32-41 31-23-143Z';
    const river = 'M404 -16 Q495 89 425 164T515 273 Q655 291 580 353T709 439 Q788 449 768 520T836 620 Q881 657 873 744';
    const line = (d,stroke,w,opts='') => `<path d="${d}" stroke="${stroke}" stroke-width="${w}" fill="none" ${opts}/>`;
    const wave = path('M0 0q6-5 12 0t12 0q6 5 12 0');
    const strand = line(coast,'#9ccabc',24,'stroke-opacity=".45"') + line(coast,'#477f83',21)
        + line(coast,'#aad7c9',11) + line(coast,'#bb9454',4) + path(coast,'#c7c388');
    const grove = (x,y,k=1) => group(x,y,k,repeat(25,i=>{
        const a = i*2.35, r = Math.sqrt(i)*13;
        const t = Math.round(Math.cos(a)*r), u = Math.round(Math.sin(a)*r*.60);
        return group(t,u,.65+random()*.5,
            path('M-3 -7L0-33 10 -21 5 -19 12 -11 8 -9 14 -3 4 0z','#365a45') +
            path('M0-33L-7-21H-4L-10-12H-6L-13-3L0-6Z','#689157') +
            path('M0-34l-4 9 5-2 2 1z','#c8d08b'));
    }));
    const crag = path('M-48 0l32-39 4 3L0-62l22 36 7-5 16 31Z','#736d60')
        + path('M-48 0l32-39 4 3L0-62l-3 28 5 5-15 6 9 4-24 13Z','#b29973')
        + path('M-21-32l5-7 4 3L0-62l17 28-11-6 2 11-11-8-9 10 2-7Z','#f3e5b7')
        + line('M-31-10l11-12m8 16 9-9M9-20l9 12m-5-21 17 19','#584b43',2);
    const ridge = (x,y,n) => group(x,y,1,repeat(n,i=>group(i*43,Math.round(random()*28),.75+random()*.65,crag)));
    const house = (x,y) => {
        const tiles = ['#9b513b','#b8663b','#886340','#a66a4a','#6e6c63'];
        const roof = tiles[Math.floor(random()*tiles.length)];
        return group(x,y,.8+random()*.2,path('M1 1H29V20H1Z','#765031') + path('M0 0H28V17H0Z',roof)
            + path('M0 0L6 7H22L28 0Z','#e7b471') + path('M28 0V17L22 7Z','#824126')
            + path('M0 0L6 7 0 17Z','#f1cd8a') + path('M4 3h4v4H4Z','#72523a'));
    };
    const quarter = (x,y,a) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(.79)">${repeat(4,i=>
        group(0,22*i,1,repeat(5,j=>house(30*j,0))))}</g>`;
    const wall = 'M95 250L235 70 714 40 968 95 1112 205 1130 388 1020 532 765 665 338 646 93 568 46 384Z';
    const city = path(wall,'#d7c295')+line(wall,'#735d41',22)+line(wall,'#a78d64',16)
        +line(wall,'#e1cda5',13,'stroke-dasharray="11 4"')
        +[[95,250],[235,70],[714,40],[968,95],[1112,205],[1130,388],[1020,532],[765,665],[338,646],[93,568],[46,384]]
            .map(([x,y])=>circle(x,y,22,'#74543a')+circle(x,y,19,'#ebd6a5')+circle(x,y,15,'#995d3f')
                +path(`M${x} ${y-15}l-14 11 2 13 12-9 10-10Z`,'#d18852')).join('');
    const quarters = [[235,110,15],[120,269,-18],[225,335,-20],[155,445,-14],[392,352,-14],[521,105,4],
        [688,82,8],[853,140,11],[632,264,8],[918,240,-18],[874,353,-12],[845,496,-18],[261,492,23],
        [429,480,-8],[617,511,14],[741,350,2],[283,417,-3]];
    const woods = [[120,235,1.1],[336,448,1.2],[385,414],[522,112],[792,276,1.3],[1091,302],[688,561],[236,584],[665,107]];
    const regions = 'M346 38L309 163 380 280 333 391 371 532 279 712M856 31L812 144 861 228 794 346 877 441 809 567 853 716M-20 354L156 308 333 391 551 358 674 394 794 346 969 338 1220 366';
    const boughs = town ? [[73,163],[815,225],[445,584],[350,255],[1078,540],[129,520]]
        : wild ? [...woods,[88,430],[177,457],[232,330],[295,310],[652,209],[997,412],[956,362],[1032,253],[581,510]] : woods;
    return `<svg viewBox="0 0 1200 720" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke="none" stroke-linejoin="round" stroke-linecap="round">
        <rect width="1200" height="720" fill="#326174"/>
        <g opacity=".55" stroke="#88b9b2">${repeat(200,()=>group(Math.floor(random()*1200),Math.floor(random()*720),1,wave))}</g>
        ${town || wild ? '<rect width="1200" height="720" fill="#9cb276"/>' : strand}
        <g opacity=".45">
        ${path('M35 90L268 110 302 90 359 85 322 169 380 280 333 391 156 308 95 322 52 235Z','#8eb271')}
        ${path('M380 280L309 163 402 68 640 87 792 73 820 144 861 228 794 346 674 394 551 358 333 391Z','#dfb376')}
        ${path('M333 391L551 358 674 394 794 346 862 442 794 569 696 613 448 646 401 570Z','#7dae74')}
        ${path('M794 346L970 338 1089 374 1075 473 1012 605 892 561 877 441Z','#c28c68')}
        </g>
        ${globe ? line(regions,'#60483b',3,'stroke-dasharray="6 4"') : ''}
        ${town ? city+quarters.map(p=>quarter(...p)).join('') : ''}
        ${line(river,'#aaa466',24)+line(river,'#f1dea0',18)+line(river,'#4c8f99',13)+line(river,'#9ec6b2',2)}
        <g opacity=".7" stroke="#8c874e" stroke-width="1.5">${repeat(240,()=>group(80+Math.floor(random()*995),96+Math.floor(random()*490),1,path('M-4 -1l-2-4m6 5v-8m3 6 4-4')))}</g>
        ${town ? '' : ridge(260,123,4)+ridge(750,140,6)+ridge(215,544,3)+ridge(902,506,4)}
        ${boughs.map(p=>grove(...p)).join('')}
        ${circle(1110,630,58,'#263944')+circle(1110,630,55,'#1c3448')}
        <g color="#fee5a5" stroke="currentColor">${rose(1110,630,1.05)}</g>
    </svg>`;
}
