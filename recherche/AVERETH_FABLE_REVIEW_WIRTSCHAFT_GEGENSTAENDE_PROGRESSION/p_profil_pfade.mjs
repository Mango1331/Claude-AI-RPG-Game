// Derselbe Artikelname ergibt je nach Aufrufer verschiedene F-Waffenwerte (Parameter "balance" von itemProfile).
import { mod } from './_engine.mjs';
const { loadProductContent } = await mod('tests/helpers.js');
const { itemProfile } = await mod('src/v4/items.js');
const content = await loadProductContent();
const row = (name) => {
    const a = itemProfile(content, { name, balance: true }), b = itemProfile(content, { name });
    return `${name.padEnd(28)} Markt/Fund/Belohnung (balance:true): ATK ${a?.atk} MATK ${a?.matk} Wert ${a?.value_cp} | NPC-Waffe, Altobjekt (ohne): ATK ${b?.atk} MATK ${b?.matk} Wert ${b?.value_cp}`;
};
for (const n of ['sword', 'fine sword', 'superior sword', 'fine staff', 'E-Rank fine sword', 'D-Rank fine sword', 'fine chain mail']) console.log(row(n));
// Fortschreibung über E hinaus (allgemeine Formel, Fachplan E C1 / PROG-13): D gegen E je Qualität
for (const q of ['crude', 'common', 'fine', 'superior', 'exceptional']) {
    const e = itemProfile(content, { name: `${q} E-Rank sword`, balance: true }), d = itemProfile(content, { name: `${q} D-Rank sword`, balance: true });
    console.log(`${q.padEnd(12)} E: ATK ${e?.atk} Wert ${e?.value_cp} | D: ATK ${d?.atk} Wert ${d?.value_cp}`);
}
