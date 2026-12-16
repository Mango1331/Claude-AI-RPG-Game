// Gegenreview AP-01: Viertel und Dienste von Alderwatch im Atlas (nur lesend, A0 6a32b6ca).
const A = process.env.A0 || '/home/user/a0/avereth-engine';
const { atlasPlaces } = await import(A + '/src/v4/geography.js');
const rows = [...atlasPlaces.values()];
console.log('rows', rows.length, 'keys', Object.keys(rows[0]).join(','));
const kids = rows.filter(r => String(r.up||r.parent||'').toLowerCase().includes('alderwatch'));
console.log(kids.slice(0,40).map(r => [r.id, r.type, r.name, r.up].join(' | ')).join('\n'));
