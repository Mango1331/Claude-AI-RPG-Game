// Fachplan §4.1 (R1) / case 23: outside a fight choosing a target and a skill only marks (no event, no state change);
// the SENT draft attacks. Node level: the composer's own functions for the section (availableActions) and the turn
// path for the sent draft (hud_roleplay, as the composer sends it).
import { foldChat, content, SC, FX, AI, typed, outcomeOf, rec, evs, scripted, prepareGenerationAsync } from './lib.mjs';
const chats = [['user20', FX.chat], ...Object.entries(SC).map(([k, v]) => [k, v.chat])];
let tried = 0, started = 0, withTarget = 0, tactical = 0; const rows = [];
for (const [name, chat] of chats) {
    for (let n = 1; n < chat.length && tried < 40; n++) {
        if (chat[n].is_user || chat[n].is_system) continue;
        if (n + 1 < chat.length && !chat[n + 1].is_user) continue;
        const prefix = structuredClone(chat.slice(0, n + 1));
        const s = foldChat(prefix).state;
        if (!s?.entities?.pc?.sheet || s.encounter || s.mode !== 'story' || s.pending_combat?.length) continue;
        const a = AI.availableActions(s, content);
        const attacks = a.actions.filter((x) => x.kind === 'attack');
        if (!a.targets.length || !attacks.length) continue;
        withTarget++; if (a.tactical) tactical++;
        // one probe per distinct (chat, target)
        const t = a.targets[0], act = attacks[0];
        if (rows.some((r) => r.name === name && r.target === t.id)) continue;
        const sel = { id: 'sel-r1', kind: 'attack', skill: act.skill, target: t.id, approach: false };
        const before = JSON.stringify(s);
        const v = AI.validateActionSelection(sel, s, content);
        const pure = JSON.stringify(foldChat(prefix).state) === before && JSON.stringify(s) === before;
        if (!v.ok) { rows.push({ name, n, target: t.id, ok: false, why: v.reason }); continue; }
        tried++;
        const calls = [];
        try {
            await typed(prefix, sel, { text: `${act.label} → ${t.label}`, calls });
        } catch (e) { rows.push({ name, n, target: t.id, ok: true, error: String(e.message).slice(0, 120) }); continue; }
        const r = rec(prefix.at(-1));
        const after = foldChat(prefix).state;
        const fight = !!after.encounter || (r.events || []).some((e) => /^(encounter|combat)\./.test(e.t));
        if (fight) started++;
        rows.push({ name, n, target: t.id, label: t.label, hostile: t.hostile, tactical: a.tactical, pure, calls: calls.join(','), fight, err: r.action_error || '', ev: [...new Set((r.events || []).map((e) => e.t))].slice(0, 8).join(' ') });
    }
}
console.log(`states outside a fight with an attackable target and an attack: ${withTarget} (foes present/tactical: ${tactical}) | drafts sent: ${tried} | fight started: ${started}`);
for (const r of rows) console.log(' ', JSON.stringify(r));
