// User29 P18 (Fachplan §6 P18): check of the curated NPC name pool content/names/npc_names.json.
//   sizes        male 300–500, female 300–500, family 200–300
//   duplicates   none within or across the lists (normalized: case, diacritics, hyphen)
//   exclusions   Alaric; every capitalised word of the canon and lore content (people, places, deities, factions,
//                Dungeons: lore.json, campaign_start.json, narrator.json, monsters.json, the narrator contracts); the
//                technical list of known fiction and canon names and of the names the narrator model already overuses
//                (EXCLUDED below); offensive words (as a word or inside a name)
// No guarantee to exclude every name of a real person (GPT-FP06). Usage: node tools/names/check_npc_names.mjs [file]
// Exit code 1 and a list of problems when a check fails.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const SIZES = { male: [300, 500], female: [300, 500], family: [200, 300] };
export const norm = (n) => String(n || '').normalize('NFD').replace(/\p{M}+/gu, '').toLowerCase().replace(/[-’']/g, ' ').replace(/\s+/g, ' ').trim();

// known fiction, myth and canon names (Tolkien, Arthurian, sagas, well-known fantasy series and games) and the names the
// narrator model already gives too often (User29: Tam, Bren, Marta)
export const EXCLUDED = `alaric tam tamsin tamar bren brenna marta marthe martha hobb
aragorn arwen bilbo frodo gandalf legolas gimli boromir faramir eowyn galadriel elrond samwise merry pippin peregrin
sauron saruman thorin balin dwalin dain beorn drogo eorl theoden underhill baggins
arthur lancelot guinevere gawain gareth percival morgana merlin emrys tristan tristram isolde iseult ysolde yseult
ector bors kay mordred uther urien ywain drustan brangwen branwen rhiannon pwyll taran
geralt ciri yennefer triss jaskier dandelion
arya sansa tyrion cersei jaime daenerys jon robb bran rickon theon brienne joffrey gregor sandor khal
drizzt elminster raistlin caramon tanis sturm tasslehoff rand egwene nynaeve moiraine perrin kvothe elric corwin
conan harry hermione dumbledore snape hagrid godric hedwig luke leia zelda link ganon cloud tifa aerith lara kratos
ulfric lydia varian leoric jareth yvaine lyra lenore leda cordelia rowena godiva brunhild sieglinde siegfried sigurd
sigmund ragnar loki odin thor freya frigg baldur tyr hector achilles yorick tybalt tibalt bardolph cadfael gaston
fiona ursula harker loxley potter thane`.split(/\s+/).filter(Boolean);

const OFFENSIVE = ['fuck', 'shit', 'cunt', 'whore', 'slut', 'rape', 'nigg', 'fag', 'twat', 'piss', 'cock', 'dick', 'kike', 'spic', 'coon', 'wank', 'bitch', 'bastard', 'nazi', 'hitler'];

function canonWords() {
    const files = ['lore.json', 'campaign_start.json', 'narrator.json', 'monsters.json', 'narrator/Avereth_Narrator_Contract_v4.txt', 'narrator/Avereth_Narrator_Contract_v3.txt'];
    const words = new Set();
    for (const f of files) {
        const p = path.join(ROOT, 'content', f);
        if (!fs.existsSync(p)) continue;
        for (const m of fs.readFileSync(p, 'utf8').matchAll(/\b\p{Lu}[\p{Ll}’']{2,}\b/gu)) words.add(norm(m[0]));
    }
    return words;
}

/** The problems of a pool, [] when it passes. */
export function checkPool(pool) {
    const problems = [];
    const canon = canonWords();
    const excluded = new Set(EXCLUDED.map(norm));
    const seen = new Map();
    for (const [cat, [lo, hi]] of Object.entries(SIZES)) {
        const list = pool?.[cat];
        if (!Array.isArray(list)) { problems.push(`${cat}: missing`); continue; }
        if (list.length < lo || list.length > hi) problems.push(`${cat}: ${list.length} names, wanted ${lo}–${hi}`);
        for (const name of list) {
            const n = norm(name);
            if (typeof name !== 'string' || !/^\p{Lu}[\p{Ll}]+$/u.test(name)) problems.push(`${cat}: "${name}" is no single capitalised word`);
            if (seen.has(n)) problems.push(`${cat}: "${name}" duplicates ${seen.get(n)}`);
            seen.set(n, `${cat}/${name}`);
            if (excluded.has(n)) problems.push(`${cat}: "${name}" is on the exclusion list`);
            if (canon.has(n)) problems.push(`${cat}: "${name}" is a canon or lore word`);
            const bad = OFFENSIVE.find((w) => n.includes(w));
            if (bad) problems.push(`${cat}: "${name}" contains "${bad}"`);
        }
    }
    return problems;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    const file = process.argv[2] || path.join(ROOT, 'content/names/npc_names.json');
    const pool = JSON.parse(fs.readFileSync(file, 'utf8'));
    const problems = checkPool(pool);
    for (const cat of Object.keys(SIZES)) console.log(`${cat}: ${pool[cat]?.length ?? 0}`);
    if (problems.length) { console.log(problems.join('\n')); process.exit(1); }
    console.log('npc_names: OK');
}
