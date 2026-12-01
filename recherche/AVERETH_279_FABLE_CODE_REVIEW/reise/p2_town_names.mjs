// Probe 2: townExposure / pauseSafety / crowdCount for plausible place names of a town (kind site, no open mark, no tags).
import { lib, content, ASH, P } from './lib.mjs';
const { townExposure, crowdCount } = await import(`${P}/src/v4/settlement.js`);
const { pauseSafety, sceneFrame } = await import(`${P}/src/v4/pulse.js`);
const g = await lib.campaign(content, { greeting: ASH });
const s = g.state();
const names = ["Bishop's Square", 'Temple Square', 'Chapel Street', 'Mill Lane', 'Tower Bridge', 'Mushroom Green', "Marshall's Yard", 'Whitehall Street', 'Guildhall Square', 'Market Hall Steps', 'Keep Gate', 'Fish Market', 'the weapon shop on the market square', "Maren's millhouse", 'Old Well', 'Riverside Wharf', 'the Tannery Rows', 'Stable Yard', 'Inn Yard of the Gilded Carp', 'the alley behind the tavern', 'Fountain Court'];
s.clock.minute = 12 * 60;
for (const n of names) {
    s.places['x'] = { id: 'x', name: n, kind: 'site', parent: 'loc.ashbridge', realm: 'realm.duskreach', tags: [] };
    s.scene.at = 'x';
    console.log(n.padEnd(40), 'exposure=' + String(townExposure(s, content, 'x')).padEnd(7), 'frame=' + sceneFrame(s, content).padEnd(7), 'pause=' + pauseSafety(s, content).padEnd(7), 'crowd=' + crowdCount(s, content));
}
