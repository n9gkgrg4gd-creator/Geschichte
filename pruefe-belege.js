// Prüft alle Belege [[Autor Jahr]] bzw. [[Autor Jahr (Titelstichwort)]] in vertiefung.js und kapitel.js: jeder muss genau ein Werk treffen.
process.chdir(__dirname);
const F = [...new Map([require("./daten.js"), require("./laender.js"), require("./politik.js"), require("./biografien.js")].flat().flatMap(x => x.f || []).map(r => [r[0].toLowerCase().replace(/[^a-z0-9]/g, "") + r[2], r])).values()];
const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const V = require("./vertiefung.js"), K = require("./kapitel.js");
const texte = [...Object.entries(V).flatMap(([b, o]) => Object.entries(o).map(([id, t]) => [b + "/" + id, t.join(" ")])), ...K.map(k => ["kapitel/" + k.id, k.t.join(" ") + k.q.map(q => " [[" + q + "]]").join("")])];
let n = 0, w = 0; const bad = [];
for (const [wo, t] of texte) { w += t.replace(/\[\[.+?\]\]/g, "").split(/\s+/).length;
  for (const m of t.matchAll(/\[\[(.+?)\]\]/g)) { n++; const mm = m[1].match(/^(.*?) (\d{4})(?: \((.+)\))?$/); const hint = r => !mm[3] || norm(r[0]).includes(norm(mm[3])); const ex = mm ? F.filter(r => norm(r[1]) === norm(mm[1]) && r[2] == +mm[2] && hint(r)) : []; const r = ex.length ? ex : mm ? F.filter(r => norm(r[1]).startsWith(norm(mm[1])) && r[2] == +mm[2] && hint(r)) : []; if (r.length !== 1) bad.push(`${wo}: ${m[1]} -> ${r.length} Treffer`); } }
console.log(`${n} Belege, ${w} Wörter Text in Kapiteln und Vertiefungen.`);
if (bad.length) { console.log(bad.join("\n")); process.exit(1); } else console.log("Alle Belege eindeutig.");
