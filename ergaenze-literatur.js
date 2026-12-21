// Sortiert neue Fachliteratur in einen Bereich der Datenbank ein, ohne Doppelungen.
// Aufruf: node ergaenze-literatur.js <bereich> <datei.json>
//   bereich: epochen | laender | politik | biografien
//   datei.json: { "<id>": [ ["Titel", "Autor(en)", Jahr, "Zeitschrift/Verlag", "Link", "Kernaussage"] ] }
// Unbekannte ids und Doppelungen (gleicher Titel oder Link im selben Bereich) werden gemeldet und übersprungen.
const fs = require("fs");
const path = require("path");
const B = {
  epochen: ["daten.js", "EPOCHEN", "FORSCHUNG"],
  laender: ["laender.js", "LAENDER", "FORSCHUNG_LAENDER"],
  politik: ["politik.js", "POLITIK", "FORSCHUNG_POLITIK"],
  biografien: ["biografien.js", "BIOGRAFIEN", "FORSCHUNG_BIOGRAFIEN"]
};
const [, , bereich, json] = process.argv;
if (!B[bereich] || !json) { console.error("Aufruf: node ergaenze-literatur.js <epochen|laender|politik|biografien> <datei.json>"); process.exit(1); }
const dir = __dirname;
const load = f => { const p = path.join(dir, f); delete require.cache[p]; return require(p); };
const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();

// Alles Vorhandene, für die Doppelungsprüfung über alle Bereiche
const seen = new Set();
// Doppelungen werden innerhalb des Zielbereichs geprüft; dasselbe Werk darf in mehreren Bereichen stehen.
load(B[bereich][0]).forEach(x => (x.f || []).forEach(r => { seen.add("t:" + norm(r[0])); seen.add("u:" + r[4]); }));

const [file, arrName, varName] = B[bereich];
const data = load(file);
const neu = JSON.parse(fs.readFileSync(json, "utf8"));
let added = 0;
for (const [id, rows] of Object.entries(neu)) {
  const x = data.find(e => e.id === id);
  if (!x) { console.warn("Unbekannte id übersprungen:", id); continue; }
  x.f = x.f || [];
  for (const r of rows) {
    const ok = Array.isArray(r) && r.length === 6 && typeof r[2] === "number" && /^https?:\/\//.test(r[4]);
    if (!ok) { console.warn("Ungültiger Eintrag übersprungen:", id, JSON.stringify(r).slice(0, 80)); continue; }
    const nt = norm(r[0]); if (seen.has("t:" + nt) || seen.has("u:" + r[4]) || [...seen].some(k => k.startsWith("t:") && Math.min(k.length - 2, nt.length) >= 30 && (nt.startsWith(k.slice(2)) || k.slice(2).startsWith(nt)))) { console.warn("Doppelt, übersprungen:", id, r[0].slice(0, 60)); continue; }
    seen.add("t:" + norm(r[0])); seen.add("u:" + r[4]);
    x.f.push(r); added++;
  }
}

// Literaturblock neu schreiben
const fmt = r => "    " + JSON.stringify(r);
const body = data.filter(x => x.f && x.f.length).map(x => "  " + JSON.stringify(x.id) + ": [\n" + x.f.map(fmt).join(",\n") + "\n  ]").join(",\n");
const block = "// FORSCHUNG-BEGINN – wird von ergaenze-literatur.js geschrieben\n" +
  "// [Titel, Autor(en), Jahr, Zeitschrift/Verlag, Link, Kernaussage auf Deutsch]\n" +
  `var ${varName} = {\n${body}\n};\n` +
  `${arrName}.forEach(function (x) { x.f = ${varName}[x.id] || []; });\n// FORSCHUNG-ENDE\n`;
const p = path.join(dir, file);
let s = fs.readFileSync(p, "utf8");
const a = s.indexOf("// FORSCHUNG-BEGINN"), e = s.indexOf("// FORSCHUNG-ENDE");
if (a > -1 && e > a) s = s.slice(0, a) + block + s.slice(s.indexOf("\n", e) + 1);
else s = s.replace(/if \(typeof module/, block + "if (typeof module");
fs.writeFileSync(p, s);
const check = load(file);
console.log(`${bereich}: ${added} neue Einträge; gesamt ${check.reduce((t, x) => t + (x.f || []).length, 0)} Studien.`);
