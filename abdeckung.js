// Zeigt, welche Einträge die wenigste Fachliteratur haben – dort setzt die nächste Erweiterung an.
// Aufruf: node abdeckung.js [anzahl]
process.chdir(__dirname);
const n = +process.argv[2] || 10;
const bereiche = { epochen: require("./daten.js"), laender: require("./laender.js"), politik: require("./politik.js"), biografien: require("./biografien.js") };
const rows = Object.entries(bereiche).flatMap(([b, a]) => a.map(x => ({ bereich: b, id: x.id, name: x.n, studien: (x.f || []).length })));
rows.sort((a, b) => a.studien - b.studien || a.bereich.localeCompare(b.bereich));
console.log("Bereich      Studien  id");
rows.slice(0, n).forEach(r => console.log(r.bereich.padEnd(12), String(r.studien).padStart(7), " ", r.id, "–", r.name));
// Kapitel: Textumfang je Epoche und kürzeste Kapitel
const K = require("./kapitel.js"), E = bereiche.epochen;
const ids = new Set(E.map(x => x.id)), ep = k => ids.has(k.ue) ? k.ue : ep(K.find(x => x.id === k.ue));
const w = k => k.t.join(" ").split(/\s+/).length;
console.log("\nKapitel je Epoche (Anzahl, Wörter):");
E.forEach(e => { const ks = K.filter(k => ep(k) === e.id); console.log(" ", e.id.padEnd(18), String(ks.length).padStart(2), String(ks.reduce((t, k) => t + w(k), 0)).padStart(6)); });
// Warteschlange für /ausbauen: zuerst nie ausgebaute Kapitel, dann das am längsten nicht ausgebaute; bei Gleichstand das kürzere
let ST = {}; try { ST = require("./ausbau-stand.js"); } catch (e) {}
const stand = k => (ST[k.id] || {}).datum || "";
console.log("\nWarteschlange /ausbauen (je Kapitel 600–1000 Wörter und 10 neue Quellen):");
[...K].sort((a, b) => stand(a).localeCompare(stand(b)) || w(a) - w(b)).slice(0, n).forEach(k => console.log(" ", String(w(k)).padStart(5), "Wörter ", (stand(k) || "nie").padEnd(10), k.id, "–", k.n, k.k.length ? "" : "(noch keine Kontroversen)"));
console.log(`  Ausgebaut nach neuer Regel: ${K.filter(stand).length} von ${K.length} Kapiteln.`);
// Großer Ausbau: 2000 Wörter je Eintrag
{ const reihe = [["epochen", E], ["kapitel", K], ["laender", bereiche.laender], ["biografien", bereiche.biografien], ["politik", bereiche.politik]];
  const alle = reihe.flatMap(([b, a]) => a.map(x => b + "/" + x.id));
  const fertig = alle.filter(x => (ST[x] || {}).gross);
  console.log(`\nGroßer Ausbau (2000 Wörter, 15 Quellen je Eintrag): ${fertig.length} von ${alle.length} Einträgen.`);
  console.log("  Nächste:", alle.filter(x => !(ST[x] || {}).gross).slice(0, n).join(", ")); }
let BN = {}; try { BN = require("./bilder/nachweis.js"); } catch (e) {}
const ohneBild = K.filter(k => !BN[k.id]).length;
console.log(`\nBilder: ${Object.keys(BN).length} geladen; ${ohneBild} Kapitel ohne Bild.`);
// Ziele: Fachliteratur und Vertiefungstext je Eintrag
const ZIEL = { epochen: 10, laender: 10, biografien: 10, politik: 20 };
let VT = {}; try { VT = require("./vertiefung.js"); } catch (e) {}
console.log("\nZiel Fachliteratur (Epochen/Länder/Biografien 10, Politik 20) – noch offen:");
Object.entries(bereiche).forEach(([b, a]) => { const offen = a.filter(x => (x.f || []).length < ZIEL[b]); const ohneVt = a.filter(x => !((VT[b] || {})[x.id] || []).length).length;
  console.log(" ", b.padEnd(11), `${a.length - offen.length}/${a.length} erreicht, ${ohneVt} ohne Vertiefungstext`, offen.length ? "– offen: " + offen.map(x => `${x.id}(${(x.f || []).length})`).join(", ") : ""); });
const sum = Object.fromEntries(Object.entries(bereiche).map(([b, a]) => [b, `${a.length} Einträge, ${a.reduce((t, x) => t + (x.f || []).length, 0)} Studien`]));
console.log("\nGesamt:", JSON.stringify(sum, null, 1));
