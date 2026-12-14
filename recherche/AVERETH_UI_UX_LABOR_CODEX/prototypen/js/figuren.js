// Avereth Phase-2-Prototyp: vorbereitete 2D-Assets im Stil "Papiertheater" (Silhouetten mit Bronzekante).
// Handgezeichnete SVG-Formen, keine generierten Bilder. Die Auswahl richtet sich nach Engine-Daten
// (Körperbau/Label der Figur, placeClass/atmosphereSituation des Ortes). Platzhalter, bis echte Assets existieren.
(function () {
  const RIM = '#b07f45', INK = '#140f0b', INK2 = '#21180f';
  const grad = (id, a, b) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>`;
  const body = (d, extra = '') => `<path d="${d}" fill="url(#g)" stroke="${RIM}" stroke-width="1.6" stroke-linejoin="round" ${extra}/>`;
  const eye = (x, y, c = '#ff5a3a', r = 1.8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"><animate attributeName="opacity" values="1;.4;1" dur="3s" repeatCount="indefinite"/></circle>`;
  const svg = (vb, inner, w) => `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" style="--fw:${w}px">${grad('g', INK2, INK)}${inner}</svg>`;

  const FIG = {
    // Alaric als Magier: Kapuzenmantel, Stab mit glimmender Spitze
    mage: (glow = '#ffcf7a') => svg('0 0 100 150', `
      ${body('M50 8c9 0 15 7 15 16 0 5-2 9-4 12 9 4 15 12 17 24l6 52c1 8-3 14-9 16l-4 18H29l-4-18c-6-2-10-8-9-16l6-52c2-12 8-20 17-24-2-3-4-7-4-12 0-9 6-16 15-16z')}
      <path d="M81 30l-6 118" stroke="${RIM}" stroke-width="3" stroke-linecap="round"/>
      <circle cx="81" cy="27" r="6" fill="${glow}" opacity=".9"><animate attributeName="r" values="5;7;5" dur="2.4s" repeatCount="indefinite"/></circle>
      <circle cx="81" cy="27" r="13" fill="${glow}" opacity=".18"/>
      <path d="M39 30c4 4 18 4 22 0" stroke="${RIM}" stroke-width="1" fill="none" opacity=".6"/>`, 96),
    warrior: () => svg('0 0 100 150', `
      ${body('M50 10c8 0 13 6 13 14 0 4-1 7-3 10 10 3 18 10 20 22l4 50c1 7-4 12-10 13l-3 25H29l-3-25c-6-1-11-6-10-13l4-50c2-12 10-19 20-22-2-3-3-6-3-10 0-8 5-14 13-14z')}
      <path d="M22 60l-16 70" stroke="#d9c7a0" stroke-width="3.5" stroke-linecap="round"/><path d="M14 92l-12-4" stroke="${RIM}" stroke-width="3"/>
      <rect x="62" y="62" width="26" height="34" rx="6" fill="${INK2}" stroke="${RIM}" stroke-width="1.6"/>`, 98),
    rogue: () => svg('0 0 100 150', `
      ${body('M50 12c8 0 14 6 14 14 0 4-2 8-4 11 8 4 13 11 15 21l5 46c1 7-3 12-9 13l-5 31H34l-5-31c-6-1-10-6-9-13l5-46c2-10 7-17 15-21-2-3-4-7-4-11 0-8 6-14 14-14z')}
      <path d="M74 84l18-26" stroke="#d9c7a0" stroke-width="2.5" stroke-linecap="round"/><path d="M26 84l-14-22" stroke="#d9c7a0" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M38 22l12-12 12 12" fill="none" stroke="${RIM}" stroke-width="1.2" opacity=".7"/>`, 90),
    human: () => svg('0 0 100 150', `
      ${body('M50 12c8 0 13 6 13 13 0 5-2 8-4 11 11 3 18 11 19 23l3 50c0 8-4 13-10 14l-2 25H31l-2-25c-6-1-10-6-10-14l3-50c1-12 8-20 19-23-2-3-4-6-4-11 0-7 5-13 13-13z')}
      <path d="M34 70h32v44H34z" fill="${INK}" stroke="${RIM}" stroke-width="1" opacity=".8"/>`, 86),
    companion: () => svg('0 0 100 150', `
      ${body('M50 10c8 0 13 6 13 14 0 4-1 7-3 10 10 3 17 10 19 21l4 50c1 7-4 12-10 13l-3 30H29l-3-30c-6-1-11-6-10-13l4-50c2-11 9-18 19-21-2-3-3-6-3-10 0-8 5-14 14-14z')}
      <path d="M70 40l14 100" stroke="#d9c7a0" stroke-width="2.6" stroke-linecap="round"/><path d="M84 30l-6 18 12 0z" fill="#d9c7a0"/>`, 92),
    goblin: () => svg('0 0 100 120', `
      ${body('M46 30c-4 0-9-6-16-9 4 7 6 12 10 14-4 4-6 9-6 15l-4 30c-1 6 2 10 7 11l-2 24h30l-2-24c5-1 8-5 7-11l-4-30c0-6-2-11-6-15 4-2 6-7 10-14-7 3-12 9-16 9z')}
      ${eye(42, 38)} ${eye(53, 38)}
      <path d="M74 112L92 6" stroke="#cbb88f" stroke-width="2.4" stroke-linecap="round"/><path d="M92 6l-5 14 9-3z" fill="#d9c7a0"/>`, 74),
    skeleton: (c = '#8fd0ff') => svg('0 0 100 150', `
      <g fill="none" stroke="#d8cdb4" stroke-width="3.2" stroke-linecap="round">
        <circle cx="50" cy="22" r="11" fill="${INK}" stroke="#d8cdb4"/><path d="M50 34v52"/><path d="M36 44h28M38 54h24M40 64h20M42 74h16"/>
        <path d="M50 40l-22 34M50 40l22 30"/><path d="M44 86l-8 56M56 86l8 56"/></g>
      ${eye(46, 21, c, 2.2)} ${eye(55, 21, c, 2.2)}
      <path d="M72 70l14-40" stroke="#a89a7a" stroke-width="3" stroke-linecap="round"/>`, 84),
    warden: (c = '#8fd0ff') => svg('0 0 120 170', `
      ${body('M60 6c11 0 18 8 18 18 0 6-2 10-5 13 14 4 24 14 27 28l6 58c1 9-5 15-12 17l-4 42H32l-4-42c-7-2-13-8-12-17l6-58c3-14 13-24 27-28-3-3-5-7-5-13 0-10 7-18 16-18z')}
      ${eye(54, 22, c, 2.6)} ${eye(66, 22, c, 2.6)}
      <path d="M100 40v120" stroke="#cbb88f" stroke-width="4"/><path d="M92 40h16l-8-22z" fill="#cbb88f"/>
      <path d="M30 70h60M34 86h52" stroke="${RIM}" stroke-width="1.2" opacity=".6"/>`, 124),
    wolf: () => svg('0 0 150 100', `
      ${body('M14 58c8-14 22-20 40-20h44c10-10 20-14 30-12l-4 8 12 4-8 6c-2 8-8 12-16 12l-6 30h-10l-2-22H60l-6 22H44l2-26c-10-2-20 0-28 8l-6-4 6-10z')}
      ${eye(120, 34, '#ffd24a', 1.8)}`, 120),
    boar: () => svg('0 0 150 100', `
      ${body('M12 62c2-20 20-34 46-36h36c18 0 30 10 36 22l10 2-4 8 6 6-10 2c-4 6-10 10-18 10l-2 18h-12l-2-16H62l-4 16H46l-2-18c-14-2-26-6-32-14z')}
      <path d="M124 64c6 0 10-4 12-10" stroke="#e9dcc0" stroke-width="2.4" fill="none" stroke-linecap="round"/>${eye(118, 46, '#ff6a3a', 1.7)}`, 124),
    beast: () => svg('0 0 150 100', `${body('M16 64c6-18 24-28 46-28h40c16 0 26 8 32 20l-6 6 4 8-12 0-4 26h-10l-2-20H58l-4 20H44l0-24c-12-2-22-2-28-8z')}${eye(116, 48)}`, 116),
  };

  /** Welche Figur passt zu einer Kampf- oder Szenenfigur? Nur nach dem, was der Spieler sieht (Label, Rolle, Art aus der Personenkarte) – kein Körperbau, kein Modell (FP-01). */
  function figureFor(f) {
    const t = `${f.label || ''} ${f.role || ''}`.toLowerCase();
    if (f.id === 'pc') return FIG.mage();
    if (/warden|guardian|wächter|gravekeeper|boss/.test(t)) return FIG.warden();
    if (/skelet|bone|undead|ghoul/.test(t)) return FIG.skeleton();
    if (/goblin/.test(t)) return FIG.goblin();
    if (/wolf|hound|dog/.test(t)) return FIG.wolf();
    if (/boar|sounder|swine|pig/.test(t)) return FIG.boar();
    if (/adventurer|mercenary|sword|warrior/.test(t) || f.party) return FIG.companion();
    if (f.kind === 'creature') return FIG.beast();
    return FIG.human();
  }

  // ------------------------------------------------------------------ Bühnenbilder (1600×900, slice)
  const SKY = { day: ['#3c4a5a', '#8a7a62'], evening: ['#2a2240', '#c27a4a'], night: ['#07080f', '#1b2032'] };
  const wrap = (inner, part = 'day', tint = null) => {
    const [a, b] = SKY[part] || SKY.day;
    return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>
      <radialGradient id="lamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".85"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient>
      <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1f15"/><stop offset="1" stop-color="#0d0906"/></linearGradient>
      <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c2219"/><stop offset="1" stop-color="#17110c"/></linearGradient></defs>
      ${inner}${tint ? `<rect width="1600" height="900" fill="${tint}"/>` : ''}
      ${part === 'night' ? '<rect width="1600" height="900" fill="#050816" opacity=".35"/>' : part === 'evening' ? '<rect width="1600" height="900" fill="#5a2a10" opacity=".12"/>' : ''}</svg>`;
  };
  const lamp = (x, y, r = 90) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#lamp)"><animate attributeName="opacity" values=".85;1;.8;.95;.85" dur="2.7s" repeatCount="indefinite"/></circle><circle cx="${x}" cy="${y}" r="7" fill="#ffe2a8"/>`;
  // Das Gildenzeichen, wie ENT-278 es festlegt: Schwert und Stab gekreuzt hinter rundem Schild, Bronze auf Dunkelgrün.
  // Vereinfachte Platzhalterform; Radius s, Mittelpunkt im Ursprung.
  const guildMark = (s = 12) => { const k = s / 12, B = '#b0844f', G = '#1f3b2c';
    return `<g class="guildmark" style="stroke-width:0"><circle r="${12 * k}" fill="${G}" stroke="${B}" stroke-width="${1.4 * k}"/>
      <path d="M${-8 * k} ${8 * k}L${8 * k} ${-8 * k}" stroke="${B}" stroke-width="${1.8 * k}" stroke-linecap="round"/><path d="M${6 * k} ${-9 * k}l${3 * k} ${3 * k}M${6.5 * k} ${-4.5 * k}l${-2 * k} ${-2 * k}" stroke="${B}" stroke-width="${1.6 * k}"/>
      <path d="M${8 * k} ${8 * k}L${-8 * k} ${-8 * k}" stroke="${B}" stroke-width="${1.6 * k}" stroke-linecap="round"/><circle cx="${-8.5 * k}" cy="${-8.5 * k}" r="${1.8 * k}" fill="${B}"/>
      <circle r="${5 * k}" fill="${G}" stroke="${B}" stroke-width="${1.6 * k}"/><circle r="${1.4 * k}" fill="${B}"/></g>`; };
  const arches = (n, y, h, fill = '#120d09') => Array.from({ length: n }, (_, i) => { const w = 1600 / n, x = i * w; return `<path d="M${x + 18} ${y + h} V${y + 70} Q${x + w / 2} ${y - 40} ${x + w - 18} ${y + 70} V${y + h} Z" fill="${fill}" stroke="#4a3826" stroke-width="3"/>`; }).join('');
  const hills = (y, c, amp = 60, seed = 1) => { let d = `M0 900 V${y}`; for (let x = 0; x <= 1600; x += 100) d += ` Q${x + 50} ${y - amp * Math.sin((x + seed * 37) / 180)} ${x + 100} ${y}`; return `<path d="${d} V900 Z" fill="${c}"/>`; };
  const tree = (x, y, s = 1, c = '#0f0c09') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-6 0 V-90 H6 V0 Z" fill="${c}"/><circle cx="0" cy="-120" r="60" fill="${c}"/><circle cx="-38" cy="-92" r="40" fill="${c}"/><circle cx="40" cy="-96" r="42" fill="${c}"/></g>`;
  const house = (x, y, w, h, c = '#100c09') => `<path d="M${x} ${y} V${y - h} L${x + w / 2} ${y - h - w * .45} L${x + w} ${y - h} V${y} Z" fill="${c}"/><rect x="${x + w * .35}" y="${y - h * .55}" width="${w * .18}" height="${h * .22}" fill="#ffcf7a" opacity=".55"/>`;

  const BACK = {
    gilde: (p) => wrap(`<rect width="1600" height="900" fill="url(#wall)"/>${arches(5, 120, 520, '#1a130d')}
      <rect x="1060" y="250" width="330" height="250" rx="6" fill="#3a2a1a" stroke="#6b4a2b" stroke-width="8"/>
      ${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${1085 + (i % 3) * 100}" y="${272 + Math.floor(i / 3) * 110}" width="80" height="92" fill="#d8c9a6" opacity="${.55 + (i % 2) * .2}" transform="rotate(${(i % 3 - 1) * 3} ${1125 + (i % 3) * 100} ${318 + Math.floor(i / 3) * 110})"/>`).join('')}
      <rect x="80" y="520" width="520" height="70" fill="#2a1d12" stroke="#6b4a2b" stroke-width="5"/><rect x="60" y="590" width="560" height="160" fill="#1c140d"/>
      <path d="M260 120 v80 M520 120 v80 M800 120 v80" stroke="#4a3826" stroke-width="4"/>
      <path d="M700 60 l40 0 l-6 230 l-14 20 l-14 -20z" fill="#1f3b2c" opacity=".9"/><path d="M880 60 l40 0 l-6 230 l-14 20 l-14 -20z" fill="#1f3b2c" opacity=".9"/>
      <g transform="translate(720 150)">${guildMark(16)}</g><g transform="translate(900 150)">${guildMark(16)}</g>
      ${lamp(260, 230)}${lamp(520, 230)}${lamp(800, 230)}${lamp(1240, 190, 70)}
      <rect y="700" width="1600" height="200" fill="url(#floor)"/>`, p),
    gasthaus: (p) => wrap(`<rect width="1600" height="900" fill="url(#wall)"/>
      ${[0, 1, 2, 3].map((i) => `<rect x="${i * 430}" y="0" width="34" height="700" fill="#24180f"/>`).join('')}<rect y="90" width="1600" height="30" fill="#24180f"/>
      <rect x="1100" y="300" width="330" height="330" fill="#1a110a" stroke="#3a2a1a" stroke-width="12"/><path d="M1160 630 q105 -170 210 0z" fill="#ff8a3d" opacity=".75"><animate attributeName="opacity" values=".6;.9;.7;.85;.6" dur="1.6s" repeatCount="indefinite"/></path>
      <circle cx="1265" cy="560" r="190" fill="url(#lamp)" opacity=".7"/>
      <rect x="180" y="220" width="200" height="240" fill="#0b1220" stroke="#3a2a1a" stroke-width="10"/><path d="M280 220 v240 M180 340 h200" stroke="#3a2a1a" stroke-width="6"/>
      <rect x="420" y="560" width="440" height="30" fill="#3a2716"/><rect x="450" y="590" width="20" height="120" fill="#2a1d12"/><rect x="810" y="590" width="20" height="120" fill="#2a1d12"/>
      ${lamp(640, 200, 80)}<rect y="700" width="1600" height="200" fill="url(#floor)"/>`, p),
    zimmer: (p) => wrap(`<rect width="1600" height="900" fill="#1a130d"/><rect x="200" y="200" width="220" height="260" fill="#0a1020" stroke="#3a2a1a" stroke-width="10"/>
      <circle cx="330" cy="280" r="26" fill="#e8e2c8" opacity=".7"/><rect x="700" y="470" width="620" height="200" rx="14" fill="#2a1d12"/><rect x="700" y="420" width="140" height="90" rx="10" fill="#d8c9a6" opacity=".5"/>
      <rect x="500" y="520" width="80" height="120" fill="#24180f"/>${lamp(540, 500, 120)}<rect y="700" width="1600" height="200" fill="url(#floor)"/>`, p),
    markt: (p) => wrap(`<rect width="1600" height="900" fill="url(#sky)"/>${house(0, 560, 260, 300)}${house(240, 560, 220, 360, '#0e0b08')}${house(1180, 560, 240, 330)}${house(1380, 560, 240, 280, '#0e0b08')}
      ${[0, 1, 2].map((i) => `<g transform="translate(${360 + i * 330} 0)"><path d="M0 420 h260 l-20 70 h-220z" fill="${['#7a2a20', '#2a4a5a', '#6b5a20'][i]}"/><path d="M0 420 h260" stroke="#d8c9a6" stroke-width="4" stroke-dasharray="26 26"/>
        <rect x="20" y="490" width="220" height="110" fill="#1a130d"/><rect x="30" y="500" width="200" height="30" fill="#3a2a1a"/></g>`).join('')}
      ${lamp(340, 400, 60)}${lamp(1300, 380, 60)}<rect y="600" width="1600" height="300" fill="#1a140e"/><path d="M0 640 H1600" stroke="#2a1f15" stroke-width="6"/>`, p),
    strasse: (p) => wrap(`<rect width="1600" height="900" fill="url(#sky)"/>${house(-20, 600, 300, 380)}${house(260, 600, 260, 300, '#0e0b08')}${house(520, 600, 220, 420)}${house(980, 600, 260, 340, '#0e0b08')}${house(1220, 600, 400, 300)}
      ${lamp(760, 420, 70)}<path d="M600 900 L760 600 H860 L1040 900Z" fill="#221a12"/><rect y="600" width="1600" height="300" fill="#140f0a" opacity=".7"/>`, p),
    umland: (p) => wrap(`<rect width="1600" height="900" fill="url(#sky)"/>${hills(470, '#2a3328', 50, 2)}${hills(540, '#1c241b', 70, 5)}
      <path d="M0 640 C400 600 700 700 1100 640 S1600 620 1600 640 V700 C1200 720 800 660 400 720 S0 700 0 700Z" fill="#3a5266" opacity=".8"><animate attributeName="opacity" values=".7;.85;.7" dur="4s" repeatCount="indefinite"/></path>
      <g transform="translate(1120 380)"><rect x="0" y="40" width="200" height="190" fill="#120e0a"/><path d="M-20 40 L100 -40 L220 40Z" fill="#0e0b08"/><circle cx="-20" cy="180" r="90" fill="none" stroke="#120e0a" stroke-width="14"/>
        <g><animateTransform attributeName="transform" type="rotate" from="0 -20 180" to="360 -20 180" dur="18s" repeatCount="indefinite"/>${[0, 45, 90, 135].map((a) => `<path d="M-20 180 l0 -90" stroke="#120e0a" stroke-width="10" transform="rotate(${a} -20 180)"/><path d="M-20 180 l0 90" stroke="#120e0a" stroke-width="10" transform="rotate(${a} -20 180)"/>`).join('')}</g></g>
      ${tree(160, 640, 1.1)}${tree(330, 660, .8)}${tree(1480, 650, 1)}<rect y="700" width="1600" height="200" fill="#11150f"/>${[...Array(40)].map((_, i) => `<path d="M${i * 41} 720 q6 -40 4 -60" stroke="#1d2a1a" stroke-width="3"/>`).join('')}`, p),
    wald: (p) => wrap(`<rect width="1600" height="900" fill="url(#sky)"/>${hills(520, '#1d261c', 40, 3)}
      ${[...Array(9)].map((_, i) => tree(80 + i * 190, 640 + (i % 2) * 30, .9 + (i % 3) * .15, i % 2 ? '#0d100b' : '#111510')).join('')}
      <rect y="0" width="1600" height="900" fill="#c8d0c0" opacity=".06"><animate attributeName="opacity" values=".04;.1;.04" dur="9s" repeatCount="indefinite"/></rect><rect y="690" width="1600" height="210" fill="#0e110c"/>`, p),
    reise: (p) => wrap(`<rect width="1600" height="900" fill="url(#sky)"/>${hills(500, '#2a2a22', 60, 7)}${hills(580, '#1e1d17', 80, 4)}
      <path d="M720 900 C760 760 860 700 820 600 C800 560 830 520 860 500" stroke="#3a3024" stroke-width="80" fill="none" stroke-linecap="round"/>
      <g opacity=".7">${house(1200, 500, 50, 40)}${house(1250, 500, 40, 55)}${house(1290, 500, 50, 36)}</g>${tree(260, 700, 1.2)}${tree(1460, 720, 1)}<rect y="760" width="1600" height="140" fill="#12110c"/>`, p),
    tor: (p) => wrap(`<rect width="1600" height="900" fill="url(#sky)"/>${hills(520, '#1c1c19', 30, 9)}
      <path d="M520 760 V380 Q800 160 1080 380 V760Z" fill="#2a2620" stroke="#4a4236" stroke-width="10"/><path d="M620 760 V420 Q800 270 980 420 V760Z" fill="#050403"/>
      ${lamp(600, 440, 70)}${lamp(1000, 440, 70)}${tree(220, 700, 1.1, '#0e0d0b')}${tree(1400, 700, 1, '#0e0d0b')}<rect y="760" width="1600" height="140" fill="#100e0b"/>`, p),
    katakombe: (p) => wrap(`<rect width="1600" height="900" fill="#0b0907"/>${arches(4, 150, 600, '#060504')}
      ${[...Array(4)].map((_, i) => `<g transform="translate(${i * 400 + 70} 300)">${[...Array(3)].map((__, r) => `<rect x="0" y="${r * 80}" width="80" height="60" fill="#18120d" stroke="#3a2e22" stroke-width="3"/><circle cx="40" cy="${r * 80 + 32}" r="12" fill="#d8cdb4" opacity=".35"/>`).join('')}</g>`).join('')}
      ${lamp(400, 260, 80)}${lamp(1200, 260, 80)}<rect y="0" width="1600" height="900" fill="#5a7a9a" opacity=".05"/><rect y="740" width="1600" height="160" fill="#0a0806"/>`, 'day'),
    lager: (p) => wrap(`<rect width="1600" height="900" fill="url(#sky)"/>${hills(540, '#151a14', 50, 6)}${[...Array(6)].map((_, i) => tree(120 + i * 290, 650, .9, '#0a0c09')).join('')}
      <path d="M760 690 l40 -90 l40 90z" fill="#ff8a3d" opacity=".85"><animate attributeName="opacity" values=".7;1;.75;.9;.7" dur="1.3s" repeatCount="indefinite"/></path><circle cx="800" cy="640" r="220" fill="url(#lamp)" opacity=".6"/>
      <rect y="700" width="1600" height="200" fill="#0c0d0a"/>`, p),
  };

  /** Bühnenbild nach dem Ortstyp der Engine (atmosphereSituation: frame, fn, motif, camp, part). */
  function backdropKey(sit, placeName = '') {
    if (!sit) return 'reise';
    if (sit.combat?.active && sit.frame === 'dungeon') return 'katakombe';
    if (sit.camp) return 'lager';
    if (sit.frame === 'gate') return 'tor';
    if (sit.frame === 'dungeon') return 'katakombe';
    if (sit.fn === 'guild_hall') return 'gilde';
    if (sit.fn === 'guest_room') return 'zimmer';
    if (sit.fn === 'inn') return 'gasthaus';
    if (sit.fn === 'market' || /market|buyer|stall|shop|hart/i.test(placeName)) return sit.frame === 'inside' ? 'gasthaus' : 'markt';
    if (sit.frame === 'inside') return 'gasthaus';
    if (sit.frame === 'street') return 'strasse';
    if (sit.frame === 'road') return 'reise';
    if (sit.motif === 'forest' || /wood|forest|orchard|grove/i.test(placeName)) return 'wald';
    return 'umland';
  }
  function backdrop(key, part = 'day') { return (BACK[key] || BACK.umland)(part); }

  window.AvFig = { FIG, figureFor, backdrop, backdropKey, guildMark, BACKDROPS: Object.keys(BACK) };
})();
