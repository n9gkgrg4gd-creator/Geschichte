// Zeigt, welche Einträge die wenigste Fachliteratur haben – dort setzt die nächste Erweiterung an.
// Aufruf: node abdeckung.js [anzahl]
process.chdir(__dirname);
const n = +process.argv[2] || 10;
const bereiche = { epochen: require("./daten.js"), laender: require("./laender.js"), politik: require("./politik.js"), biografien: require("./biografien.js") };
const rows = Object.entries(bereiche).flatMap(([b, a]) => a.map(x => ({ bereich: b, id: x.id, name: x.n, studien: (x.f || []).length })));
rows.sort((a, b) => a.studien - b.studien || a.bereich.localeCompare(b.bereich));
console.log("Bereich      Studien  id");
rows.slice(0, n).forEach(r => console.log(r.bereich.padEnd(12), String(r.studien).padStart(7), " ", r.id, "–", r.name));
const sum = Object.fromEntries(Object.entries(bereiche).map(([b, a]) => [b, `${a.length} Einträge, ${a.reduce((t, x) => t + (x.f || []).length, 0)} Studien`]));
console.log("\nGesamt:", JSON.stringify(sum, null, 1));
