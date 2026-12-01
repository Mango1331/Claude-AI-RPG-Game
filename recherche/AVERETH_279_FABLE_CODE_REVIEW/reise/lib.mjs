export const P = process.env.AVERETH_ENGINE; if (!P) { console.error('AVERETH_ENGINE muss auf avereth-engine eines Checkouts zeigen (646f13ad; für den Vergleich cd5a9536).'); process.exit(2); }
const h = await import(`${P}/tests/helpers.js`);
export const lib = await import(`${P}/tests/v4/patch8_lib.js`);
export const host = await import(`${P}/src/host.js`);
export const content = await h.loadProductContent();
export const ASH = 'SYSTEM INITIALIZATION COMPLETE\n`Location: Public roadside verge outside Ashbridge, Duskreach`';
export const DUSK = 'realm.duskreach', AHALL = 'loc.ashbridge.guild_hall', WARRENS = 'loc.mossback_warrens';
export async function withForce(force, fn) {
    const was = content.rules.pulse.force;
    content.rules.pulse.force = force;
    try { return await fn(); } finally { content.rules.pulse.force = was; }
}
export const OPEN = (kind, more = {}) => ({ open: true, kind, ...more });
export const rejected = (ev) => ev.filter((e) => e.t === 'delta.rejected').map((e) => `${e.d.rule}: ${e.d.why}`);
export const moves = (ev) => ev.filter((e) => e.t === 'scene.moved' && e.d.at !== undefined).map((e) => e.d.at);
