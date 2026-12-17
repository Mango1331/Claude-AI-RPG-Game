// Handel 11 §8 (OpenRouter-Vergleich der Freitextarchitektur): gemeinsame Teile von Material, Lauf und Auswertung.
// Korpus: die 51 echten Freitextsätze der persönlichen Läufe und 60 geschichtete Batch-Sätze (corpus_kinds.json,
// Liste "versucht"), dazu 40 gezielte Sätze auf rekonstruierten Zuständen (targets.json). Der Zustand vor dem Satz ist
// der Fold des Chat-Präfixes mit der aktuellen Engine.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

export const ENG = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const MAIN = process.env.AVERETH_MAIN || '/home/user/Claude-AI-RPG-Game';
export const KINDS = process.env.TRADE_KINDS || path.join(MAIN, 'recherche/AVERETH_HANDELSARCHITEKTUR/daten/corpus_kinds.json');
export const USER_CORPUS = process.env.TRADE_USER_CORPUS || path.join(MAIN, 'testrun_10b');
export const OUT = process.env.TRADE_OUT || path.join(ENG, 'out/trade_compare');

const { loadContentPack } = await import(ENG + '/src/content.js');
const { foldChat } = await import(ENG + '/src/host.js');
const { openOffers } = await import(ENG + '/src/v4/domain.js');
const { offerAvailability } = await import(ENG + '/src/v4/trade.js');
const { tradePartners, counterOffers } = await import(ENG + '/src/trade_input.js');
const { personLabel } = await import(ENG + '/src/v4/catalog.js');
const { wareKey } = await import(ENG + '/src/v4/items.js');

const { recording } = await import(ENG + '/tools/gold/convert.mjs');

export const content = await loadContentPack(async (name) => JSON.parse(fs.readFileSync(path.join(ENG, 'content', name), 'utf8')));

export const USER_RUNS = {
    U205: 'user-20261122-161817-205/originals/chat.jsonl', U207a: 'user-20261123-042623-207/originals/chat.jsonl',
    U207b: 'user-20261123-075443-207/originals/chat.jsonl', U208: 'user-20261124-014928-208/originals/chat.jsonl',
    U213: 'user-20261125-212154-213/originals/chat.jsonl', U215: 'user-20261126-010332-215/originals/chat.jsonl',
    U218: 'user-20261126-085419-218/originals/chat.jsonl', U220: 'user-20261126-233937-220/originals/chat.jsonl',
    U263: 'user-20261128-051828-263/originals/chat.jsonl', U268: 'user-20261129-004725-268/originals/chat.jsonl',
    U270: 'user-20261129-173129-270/originals/chat.jsonl', U276: 'user-20261130-143042-276/originals/chat.jsonl',
    U276f: 'user-20261130-143042-276/fortsetzung_2/originals/chat_M49_M78.jsonl', U277: 'user-20261130-195255-277/originals/chat.jsonl',
    U283a: 'user-20261202-141141-283/originals/chat.jsonl', U283b: 'user-20261202-204327-283/originals/chat.jsonl',
    U284: 'user-20261203-033638-284/originals/chat.jsonl', U286: 'user-20261207-020724-286/originals/chat.jsonl',
    U287a: 'user-20261212-025145-287/originals/chat_02.jsonl', U287b: 'user-20261212-092111-287/originals/chat_02.jsonl',
    U30: 'user-20261213-083903-288/snapshot_03/originals/chat.jsonl',
    U32: 'user-20261214-180151-290/snapshot_02/Avereth Engine Test v4 - 2026-12-14@18h01m51s270ms (1).jsonl',
    U33: 'user-20261215-024428-290/Avereth Engine Test v4 - 2026-12-15@02h44m28s303ms.jsonl',
};

const chats = new Map();
/** The chat of a run: a personal run (.jsonl, first line the header) or a batch chat of the replay corpus. */
export function chatOf(run) {
    if (chats.has(run)) return chats.get(run);
    let chat;
    if (USER_RUNS[run]) {
        const L = fs.readFileSync(path.join(USER_CORPUS, USER_RUNS[run]), 'utf8').trim().split('\n').filter(Boolean).map((l) => JSON.parse(l));
        chat = L[0]?.chat_metadata ? L.slice(1) : L;
    } else {
        chat = JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(ENG, 'tests/replay/corpus', run + '.json.gz'))).toString('utf8')).chat;
    }
    // Paket 1C (ENT-417): a recording of the former coin system (fields *_cp) is read value-equally as gold, exactly once,
    // as the replay and tools/corpus/run.mjs --gold read it (tools/gold/convert.mjs, 1 cp = 1 gold; the files stay as they are)
    if (JSON.stringify(chat).includes('_cp"')) chat = recording(chat);
    chats.set(run, chat);
    return chat;
}

/** Stratified batch quotas (§8: 60 batch sentences, by kind; the first kind of a sentence counts). */
export const BATCH_QUOTA = { Verkauf: 24, Unterkunft: 11, Gildengebuehr: 7, Kauf: 6, Dienst: 6, Mahlzeit: 3, Questabgabe: 1, 'freie Zahlung': 1, Geschenk: 1 };

/** The 51 real and 60 batch sentence ids, deterministically (evenly spaced within each kind, in id order). */
export function corpusIds() {
    const kinds = JSON.parse(fs.readFileSync(KINDS, 'utf8')).versucht;
    const user = kinds.filter((x) => x.corpus === 'user' && x.via === 'text').map((x) => ({ id: x.id, group: 'user', kinds: x.kinds }));
    const batch = [];
    const pool = kinds.filter((x) => x.corpus === 'batch' && x.via === 'text');
    for (const [kind, n] of Object.entries(BATCH_QUOTA)) {
        const all = pool.filter((x) => x.kinds[0] === kind).sort((a, b) => a.id.localeCompare(b.id, 'en', { numeric: true }));
        for (let k = 0; k < n && k < all.length; k++) {
            const x = all[Math.floor((k * all.length) / n)];
            batch.push({ id: x.id, group: 'batch', kinds: x.kinds });
        }
    }
    return [...user, ...batch];
}

/** The chat up to (not including) message i, and his message as a fresh input without the original record. */
export function prefixOf(run, i) {
    const chat = chatOf(run);
    return chat.slice(0, i);
}
export const input = (text) => ({ mes: text, is_user: true, is_system: false, name: 'You', send_date: '', extra: {} });

export function stateOf(prefix) {
    return foldChat(prefix).state;
}

// ------------------------------------------------------------------------------------------------ the book (R2)
/**
 * bookOf (Fachplan Handel 11 R2): the open lines at this place — the stored open offers the catalog lists (captured,
 * canon, gate) and the engine's counter projections of every trade partner here (shelf, special, Ankauf). One row per
 * line; side is Alaric's side (buy: he receives the ware, sell: he is paid).
 */
export function bookOf(s) {
    const rows = [];
    const seen = new Set();
    const add = (o, origin) => {
        if (seen.has(o.id)) return;
        seen.add(o.id);
        const seller = o.gate ? 'the gate' : o.canon ? 'Guild' : personLabel(s, content, o.seller);
        // a buyer's lot priced only as a whole (no line prices) is one line: the lot
        if (o.bid && (o.lines || []).length > 1 && o.lines.some((l) => !Number.isInteger(l.price_gold))) {
            rows.push({ ref: o.id, offer: o.id, line: null, lines: o.lines.map((l) => l.id), party: o.seller ?? null, seller, side: 'sell',
                what: 'the whole lot: ' + o.lines.map((l) => `${l.what || l.object} ×${l.qty ?? 1}`).join(', '), object: null,
                objects: o.lines.map((l) => ({ id: l.object, qty: l.qty ?? 1 })), qty: 1, left: 1, price: o.price_gold, each: o.price_gold,
                key: null, src: 'engine', stock: null, terms: 'firm', origin, canon: false, gate: false, lot: true });
            return;
        }
        for (const l of o.lines || []) {
            const qty = l.qty ?? 1;
            const sold = l.sold || 0;
            const left = Math.max(0, qty - sold);
            const price = Number.isInteger(l.price_gold) ? l.price_gold : o.bid && o.lines.length === 1 ? o.price_gold : null;
            rows.push({
                ref: `${o.id}/${l.id}`, offer: o.id, line: l.id, party: o.seller ?? null, seller, side: o.bid ? 'sell' : 'buy',
                what: l.what || l.object, object: l.object || null, qty, left, price, each: price !== null && qty ? price / qty : null,
                key: l.key || wareKey(content, l.profile || l, { offer: o }) || null, src: l.src || (o.bid || o.stock ? 'engine' : 'captured'),
                stock: l.stock ?? null, terms: l.terms ?? 'firm', origin, canon: !!o.canon, gate: !!o.gate,
            });
        }
    };
    for (const o of openOffers(s).filter((x) => !offerAvailability(s, x))) add(o, 'stored');
    for (const p of tradePartners(s)) for (const o of counterOffers(s, content, p)) add(o, 'counter');
    return rows;
}

/** The planner's BOOK line (Stage 3 contract): every row with its id, side, ware and the engine's price. */
export function bookText(rows, { ids = false } = {}) {
    if (!rows.length) return 'BOOK: no open trade lines here';
    const part = (r) => {
        const units = r.stock === 'ample' ? `${r.qty} on the shelf, more on request` : r.left < r.qty ? `${r.left} of ${r.qty} left` : r.qty > 1 ? `${r.qty} units` : '1 unit';
        const price = r.price === null ? 'price not named yet' : r.qty > 1 ? `${r.price} gold for ${r.qty} (${+(r.each).toFixed(2)} each)` : `${r.price} gold`;
        const firm = r.terms !== 'firm' ? '; price not binding yet' : '';
        return `${r.ref} (${ids && r.party ? `${r.party}: ` : ''}${r.seller} ${r.side === 'buy' ? 'SELLS to Alaric' : 'BUYS from Alaric'}: ${r.what}${r.object ? ` [${r.object}]` : ''}; ${units}; ${price}${firm})`;
    };
    return `BOOK (the open trade lines here; trade names ONE line id; the engine holds every price): ${rows.map(part).join(' · ')}`;
}

export function readJson(p, fallback = null) {
    try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch { return fallback; }
}
export function writeJson(p, x) {
    fs.mkdirSync(path.dirname(p), { recursive: true });
    fs.writeFileSync(p, JSON.stringify(x, null, 1));
}
