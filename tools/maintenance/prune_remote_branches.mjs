#!/usr/bin/env node
// Sichere einmalige Bereinigung der Remote-Branches auf die drei dauerhaften Branches (Node-Port von
// prune_remote_branches.ps1, Repository-Konsolidierung 02.12.2026; läuft unter Windows, Linux und macOS mit Node >= 20).
//
//   node tools/maintenance/prune_remote_branches.mjs            DRY RUN: prüft Inventur und zeigt den Plan, ändert nichts
//   node tools/maintenance/prune_remote_branches.mjs --apply    erstellt/verifiziert Archiv-Tags, löscht danach die Branches
//   ... --log <datei.json>                                      schreibt Branch, SHA, Archiv-Tag und Ergebnis als Beleg
//
// Sicherungen (unverändert gegenüber dem PowerShell-Werkzeug):
// - origin muss Mango1331/Claude-AI-RPG-Game sein;
// - die Remote-Branchliste muss exakt der geprüften Inventur EXPECTED entsprechen (kein unbekannter, kein fehlender Branch),
//   jeder zu löschende Branch muss exakt auf seinem erwarteten SHA stehen (sonst STOPP, nichts wird verändert);
// - Archiv-Tags archive/heads/<branch> (und archive/product-200-frozen) werden nie überschrieben: ein vorhandener Tag mit
//   anderem Ziel ist ein STOPP;
// - erst wenn ALLE Tags remote auf ihrem SHA bestätigt sind, beginnt das Löschen;
// - jedes Löschen ist an den erwarteten SHA gebunden (--force-with-lease=<ref>:<sha> mit leerer Quelle: nur ein
//   Compare-and-Delete, keine Umschreibung von Historie); ein inzwischen bewegter Branch wird nicht gelöscht.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';

// Geprüfte Inventur vom 02.12.2026 (git ls-remote --heads origin; keine offenen Pull Requests).
const EXPECTED = {
    'Testrun-v1': '06b53578e6bd9548540704e858b03a96d5acf102',
    'chatgpt/narrator-gm-tools-2026-10-02': '717e2f7a12c5d2d11963aa7cc50a497ca6bad751',
    'claude/c-planner-prototype-2026-10-02-gpt-c666': '0cd14806cd0c7fe2ab0d54b8463c486ee572714b',
    'claude/exciting-cray-8hwydz': 'f3f863765be8275a69cda6d64f248d63c23708d6',
    'claude/pulse-package-a': '60682c842b90e5dca287ca9bc7d5439a6818f530',
    'experiment/211-openrouter-helper-single-runner': '920d1d7b8e4e5bcf0927bbdf91431c52473b4310',
    'experiment/211-scene-continuity': 'c2ddc780d4c57b219f9cd7a1d134efceca7e459d',
    'experiment/architecture-prototype-201': '80d5fcb8cf799061b7f8ab1842f1258ce9d94f1c',
    'experiment/dynamic-gm-model': 'd8baa91ffa595ecf6076266ceed9e04ef164778e',
    'main': 'd5707a88ac8ef0fe29cbc9b34376a0b475171f1c',
};
const MAIN = 'main';
const CURRENT = 'experiment/211-openrouter-helper-single-runner';
const BASELINE = 'experiment/211-scene-continuity';
const PRODUCT_200 = 'claude/c-planner-prototype-2026-10-02-gpt-c666';
const KEEP = [MAIN, BASELINE, CURRENT];
// main und der Entwicklungsbranch dürfen nach der Inventur weiterwachsen; sie werden nie gelöscht.
const MAY_ADVANCE = new Set([MAIN, CURRENT]);
// Zusätzliche dauerhafte Sicherungstags ohne Branchlöschung: die Ausgangsstände vor der Repository-Konsolidierung
// (Dokumentation main und Produkt .282 mit GPT-282-R1/R2, vollständiger historischer Testbestand und Replay-Kette .126)
const SNAPSHOT_TAGS = {
    'archive/pre-consolidation-20261202/main': 'd5707a88ac8ef0fe29cbc9b34376a0b475171f1c',
    'archive/pre-consolidation-20261202/dev': '920d1d7b8e4e5bcf0927bbdf91431c52473b4310',
};

const args = process.argv.slice(2);
const APPLY = args.includes('--apply');
const LOG = args.includes('--log') ? args[args.indexOf('--log') + 1] : null;

function git(...a) {
    return execFileSync('git', a, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
}
function lsRemote(kind) {
    const out = git('ls-remote', `--${kind}`, 'origin');
    const found = {};
    for (const row of out.split('\n').filter(Boolean)) {
        const m = row.match(/^([0-9a-f]{40})\s+refs\/(?:heads|tags)\/(.+)$/);
        // annotated tags erscheinen zusätzlich als <tag>^{}; Archiv-Tags sind leichtgewichtig und zeigen direkt auf den Commit
        if (m && !m[2].endsWith('^{}')) found[m[2]] = m[1];
    }
    return found;
}
function stop(msg) {
    console.error(`STOP: ${msg}`);
    process.exit(1);
}

const origin = git('remote', 'get-url', 'origin');
if (!/github\.com[:/]Mango1331\/Claude-AI-RPG-Game(?:\.git)?$/i.test(origin)) stop(`unerwarteter origin ${origin}`);

const heads = lsRemote('heads');
const unknown = Object.keys(heads).filter((b) => !(b in EXPECTED)).sort();
const missing = Object.keys(EXPECTED).filter((b) => !(b in heads)).sort();
if (unknown.length || missing.length) stop(`Remote-Branchinventur geändert. Unbekannt: ${unknown.join(', ') || '-'}; fehlend: ${missing.join(', ') || '-'}. Prüfen.`);
for (const [b, sha] of Object.entries(EXPECTED)) {
    if (!MAY_ADVANCE.has(b) && heads[b] !== sha) stop(`Branch ${b} steht auf ${heads[b]} statt ${sha}. Nicht überschreiben.`);
}
const toDelete = Object.keys(heads).filter((b) => !KEEP.includes(b)).sort();
const tags = Object.fromEntries(toDelete.map((b) => [`archive/heads/${b}`, heads[b]]));
tags['archive/product-200-frozen'] = heads[PRODUCT_200];
Object.assign(tags, SNAPSHOT_TAGS);

console.log(`origin ${origin}`);
console.log(`Remote-Branches jetzt: ${Object.keys(heads).length}; behalten ${KEEP.length}, entfernen ${toDelete.length}.`);
console.log(`Dauerhaft: ${KEEP.join(', ')}`);
const existingBefore = lsRemote('tags');
for (const b of toDelete) {
    const t = `archive/heads/${b}`;
    const state = existingBefore[t] ? (existingBefore[t] === heads[b] ? 'Tag vorhanden' : 'TAG ZEIGT WOANDERS HIN') : 'Tag neu';
    console.log(`  ENTFERNEN: ${b}  ${heads[b]}  -> ${t} (${state})`);
}
console.log(`  PRODUKT .200: ${heads[PRODUCT_200]} -> archive/product-200-frozen (${existingBefore['archive/product-200-frozen'] ? 'Tag vorhanden' : 'Tag neu'})`);
for (const [t, sha] of Object.entries(SNAPSHOT_TAGS)) console.log(`  SICHERUNG: ${t} -> ${sha} (${existingBefore[t] ? (existingBefore[t] === sha ? 'Tag vorhanden' : 'TAG ZEIGT WOANDERS HIN') : 'Tag neu'})`);
const log = { at: new Date().toISOString(), origin, apply: APPLY, before: heads, keep: KEEP, tags: {}, deleted: {}, after: null };

if (!APPLY) {
    console.log('DRY RUN. Keine Änderung. Mit --apply ausführen.');
    if (LOG) fs.writeFileSync(LOG, `${JSON.stringify({ ...log, plan: { delete: toDelete, tags } }, null, 1)}\n`);
    process.exit(0);
}

const current = git('branch', '--show-current');
if (toDelete.includes(current)) stop(`Der lokale Checkout ${current} gehört zu den zu löschenden Branches. Erst auf main oder den Entwicklungsbranch wechseln.`);
// die Zielcommits lokal verfügbar machen, damit git push sie als bekannte Objekte referenziert (ohne --depth: ein
// vollständiger lokaler Klon soll nicht teilweise flach werden)
for (const b of toDelete) git('fetch', '--no-tags', 'origin', `+refs/heads/${b}:refs/archive-check/${b}`);
for (const sha of Object.values(SNAPSHOT_TAGS)) {
    try { git('cat-file', '-e', `${sha}^{commit}`); } catch { stop(`Sicherungscommit ${sha} lokal nicht vorhanden: erst main und den Entwicklungsbranch holen (git fetch origin)`); }
}
const again = lsRemote('heads');
for (const b of toDelete) if (again[b] !== heads[b]) stop(`Branch ${b} hat sich während der Sicherung bewegt.`);
for (const b of toDelete) {
    const local = git('rev-parse', `refs/archive-check/${b}`);
    if (local !== heads[b]) stop(`lokal geholter Stand von ${b} ist ${local}, erwartet ${heads[b]}`);
}

const existing = lsRemote('tags');
for (const [t, sha] of Object.entries(tags).sort()) {
    if (existing[t]) {
        if (existing[t] !== sha) stop(`Archiv-Tag ${t} zeigt bereits auf ${existing[t]} statt ${sha}. Nicht überschreiben.`);
        log.tags[t] = { sha, result: 'vorhanden' };
    } else {
        git('push', 'origin', `${sha}:refs/tags/${t}`);
        log.tags[t] = { sha, result: 'erstellt' };
    }
}
const confirmed = lsRemote('tags');
for (const [t, sha] of Object.entries(tags)) {
    if (confirmed[t] !== sha) stop(`Remote-Tag ${t} fehlt oder zeigt falsch (${confirmed[t]}). Keine Löschung begonnen.`);
    log.tags[t].verified = confirmed[t];
}
console.log(`Alle ${Object.keys(tags).length} Archiv-Tags auf origin verifiziert. Beginne SHA-gebundene Löschung.`);
for (const b of toDelete) {
    try {
        git('push', `--force-with-lease=refs/heads/${b}:${heads[b]}`, 'origin', `:refs/heads/${b}`);
        log.deleted[b] = { sha: heads[b], tag: `archive/heads/${b}`, result: 'gelöscht' };
        console.log(`Gelöscht: ${b} (archive/heads/${b} bewahrt ${heads[b]})`);
    } catch (err) {
        log.deleted[b] = { sha: heads[b], tag: `archive/heads/${b}`, result: 'behalten', reason: String(err.stderr || err.message).trim().slice(0, 400) };
        console.error(`NICHT gelöscht: ${b}: ${log.deleted[b].reason}`);
    }
    try { git('update-ref', '-d', `refs/archive-check/${b}`); } catch { /* lokaler Hilfsref */ }
}
const after = lsRemote('heads');
log.after = after;
if (LOG) fs.writeFileSync(LOG, `${JSON.stringify(log, null, 1)}\n`);
for (const b of KEEP) if (!(b in after)) stop(`dauerhafter Branch ${b} fehlt nach der Bereinigung`);
console.log(`FERTIG: ${Object.keys(after).length} Remote-Branches: ${Object.keys(after).sort().join(', ')}`);
if (Object.keys(after).length !== KEEP.length) process.exitCode = 1;
