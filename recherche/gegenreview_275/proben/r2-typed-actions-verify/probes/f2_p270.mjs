const ROOT = process.env.ROOT;
const AI = await import(`${ROOT}/src/action_input.js`);
console.log('SELECTION_TYPES exported:', typeof AI.SELECTION_TYPES, 'turn_in type:', !!AI.SELECTION_TYPES?.['quest.turn_in'], 'abandon:', !!AI.SELECTION_TYPES?.['quest.abandon'], 'board.read:', !!AI.SELECTION_TYPES?.['board.read'], 'train:', !!AI.SELECTION_TYPES?.train, 'study:', !!AI.SELECTION_TYPES?.study);
let g = null; try { g = await import(`${ROOT}/src/ui/model/growth.js`); } catch (e) { g = 'missing: ' + e.code; }
console.log('ui/model/growth.js on this build:', typeof g === 'string' ? g : 'present');
