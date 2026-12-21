// Wandelt OpenAlex-Rechercheergebnisse in das Format von ergaenze-literatur.js um.
// Aufruf: node oa-literatur.js <openalex.json> <ausgabe.json> [kapitel]
//   openalex.json: { "<id>": [ { titel, autoren: "Nachname, Vorname; ...", jahr, ort, link, kernaussage } ] }
//   Mit "kapitel" werden Kapitel-ids auf ihre Epoche abgebildet (Literatur landet bei der Epoche).
// Gibt außerdem den Beleg-Schlüssel ("Nachname Jahr") je Werk aus.
const fs = require("fs");
const [, , inp, out, modus] = process.argv;
const d = JSON.parse(fs.readFileSync(inp, "utf8"));
let K = [], E = [];
if (modus === "kapitel") { K = require("./kapitel.js"); E = require("./daten.js").map(e => e.id); }
const ep = id => E.includes(id) ? id : ep(K.find(k => k.id === id).ue);
const nach = a => a.split(",")[0].trim().replace(/\u2010/g, "-");
const autoren = s => { const teile = s.replace(/;?\s*u\. a\.$/, "").split(";").map(x => x.trim()).filter(Boolean); const viele = /u\. a\./.test(s) || teile.length > 2;
  return viele ? nach(teile[0]) + " u. a." : teile.map(nach).join(" & "); };
const res = {};
for (const [id, ws] of Object.entries(d)) {
  const ziel = modus === "kapitel" ? ep(id) : id;
  for (const w of ws) {
    const ort = w.ort && w.ort.trim() ? w.ort.replace(/ eBooks$/, "") : "OpenAlex";
    (res[ziel] = res[ziel] || []).push([w.titel, autoren(w.autoren), +w.jahr, ort, w.link, w.kernaussage]);
    console.log(id.padEnd(24), `${nach(w.autoren.split(";")[0])} ${w.jahr}`);
  }
}
fs.writeFileSync(out, JSON.stringify(res, null, 1));
