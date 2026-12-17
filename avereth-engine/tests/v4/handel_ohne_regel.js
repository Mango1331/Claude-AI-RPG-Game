// Handel Stufe 1.5 (Fachplan Handel 11 §7.2, R3; HF2-A; GPT-Korrektur 4): Ware mit Engine-Wert hat am Ankauf den Preis der
// Engine, ein erzähltes Gebot dafür wird nicht erfasst (tests/v4/handel_stufe1_ankauf.test.js). Der Gebotspfad bleibt für
// Ware ohne Regel (world.js bid). Die Alttests der Gebotsmechanik (Alternativen, Bedingungen, Lose, zwei Käufer) laufen
// darum auf denselben Mitschnitten mit Beute ohne Engine-Wert: dieser Helfer nimmt im Speicher den Wert aus den
// erzeugten Beutestücken; die Referenzdateien bleiben unverändert.
import { rec } from '../../src/host.js';

export function withoutRule(chat) {
    for (const m of chat) {
        const r = m?.extra ? rec(m) : null;
        for (const e of r?.events || []) {
            if (e.t === 'object.created' && e.d?.object && (e.d.object.kind === 'resource' || e.d.object.source?.how === 'loot')) delete e.d.object.value_gold;
        }
    }
    return chat;
}
