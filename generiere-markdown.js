// Erzeugt aus den Datendateien Markdown-Seiten (epochen/, laender/, politik/, biografien/) und die README.
// Aufruf: node generiere-markdown.js
const fs = require("fs");
const path = require("path");
process.chdir(__dirname);
const E = require("./daten.js"), L = require("./laender.js"), P = require("./politik.js"), B = require("./biografien.js");
[L, P, B].forEach(a => a.forEach(x => x.f = x.f || []));

const epName = (x, i) => `${String(i + 1).padStart(2, "0")}-${x.id}.md`;
const epFile = id => { const i = E.findIndex(x => x.id === id); return epName(E[i], i); };
const epN = id => E.find(x => x.id === id).n;
// Links relativ zu einem Unterordner (../ordner/datei.md)
const lnk = {
  ep: id => `[${epN(id)}](../epochen/${epFile(id)})`,
  land: id => `[${L.find(x => x.id === id).n}](../laender/${id}.md)`,
  pol: id => `[${P.find(x => x.id === id).n}](../politik/${id}.md)`,
  bio: id => `[${B.find(x => x.id === id).n}](../biografien/${id}.md)`
};
const forschung = f => f.length ? ["## Forschung", "", ...f.map(([t, au, y, j, u, k]) => `- [${t}](${u}) – ${au}, ${y}, *${j}*. ${k}`), ""] : [];
const stationen = (title, rows) => [`## ${title}`, "", "| Datum | Ereignis | Epoche |", "| --- | --- | --- |", ...rows.map(([d, t, ep]) => `| ${d} | ${t} | ${ep ? lnk.ep(ep) : ""} |`), ""];
const write = (dir, file, lines) => { fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(path.join(dir, file), lines.join("\n")); };
const bioLand = id => B.filter(b => b.l.includes(id) || (L.find(x => x.id === id).p || []).includes(b.id));

// Epochen
E.forEach((x, i) => {
  const ls = L.filter(l => l.e.some(e => e[2] === x.id)), bs = B.filter(b => b.ep === x.id);
  write("epochen", epName(x, i), [
    `# ${x.n}`, "", `**Zeitraum:** ${x.d}`, "", x.ov, "",
    "## Merkmale", "", ...x.m.map(m => `- ${m}`), "",
    "## Blick auf die Welt", "", x.w, "",
    "## Ereignisse", "", "| Datum | Ereignis |", "| --- | --- |", ...x.e.map(([d, t]) => `| ${d} | ${t} |`), "",
    "## Köpfe & Funde", "", ...x.p.map(([n, d, t]) => `- **${n}** (${d}): ${t}`), "",
    "## Begriffe", "", ...x.b.map(([n, t]) => `- **${n}**: ${t}`), "",
    ...(ls.length ? ["## Länder in dieser Epoche", "", ls.map(l => lnk.land(l.id)).join(" · "), ""] : []),
    ...(bs.length ? ["## Biografien", "", bs.map(b => lnk.bio(b.id)).join(" · "), ""] : []),
    ...forschung(x.f),
    "---", "",
    [i > 0 ? `← [${E[i - 1].n}](${epName(E[i - 1], i - 1)})` : "", i < E.length - 1 ? `[${E[i + 1].n}](${epName(E[i + 1], i + 1)}) →` : ""].filter(Boolean).join(" · "), ""
  ]);
});

// Länder
L.forEach(x => write("laender", x.id + ".md", [
  `# ${x.n}`, "", `**Region:** ${x.r}`, "", x.ov, "",
  ...stationen("Stationen", x.e),
  ...(bioLand(x.id).length ? ["## Personen", "", ...bioLand(x.id).map(b => `- ${lnk.bio(b.id)} (${b.d}): ${b.r}`), ""] : []),
  ...forschung(x.f),
  "---", "", "[Alle Länder](../README.md#länder)", ""
]));

// Politik
P.forEach(x => {
  const bs = B.filter(b => b.po.includes(x.id));
  write("politik", x.id + ".md", [
    `# ${x.n}`, "", x.ov, "",
    "## Kernbegriffe", "", ...x.k.map(([n, t]) => `- **${n}**: ${t}`), "",
    ...stationen("Meilensteine", x.e),
    ...(bs.length ? ["## Personen", "", bs.map(b => lnk.bio(b.id)).join(" · "), ""] : []),
    ...forschung(x.f),
    "---", "", "[Alle Themen](../README.md#politische-geschichte)", ""
  ]);
});

// Biografien
B.forEach(x => write("biografien", x.id + ".md", [
  `# ${x.n}`, "", `**${x.d}** · ${x.r}`, "", x.t, "",
  "## Lebensstationen", "", ...x.s.map(([d, t]) => `- **${d}**: ${t}`), "",
  "## Einordnung", "",
  `- **Epoche:** ${lnk.ep(x.ep)}`,
  ...(x.l.length ? [`- **Länder:** ${x.l.map(lnk.land).join(" · ")}`] : []),
  ...(x.po.length ? [`- **Themen:** ${x.po.map(lnk.pol).join(" · ")}`] : []), "",
  ...forschung(x.f),
  "---", "", "[Alle Biografien](../README.md#biografien)", ""
]));

// README
const all = [E, L, P, B].flat();
const studies = all.reduce((t, x) => t + x.f.length, 0);
const epOrder = Object.fromEntries(E.map((x, i) => [x.id, i]));
const readme = [
  "# Geschichte", "",
  "Ein wachsendes Gedächtnis der Weltgeschichte: eine Wissensdatenbank, gegliedert nach **Epochen**, **Ländern**, **politischer Geschichte** und **Biografien**. Alle Bereiche sind miteinander verknüpft und mit Fachliteratur belegt.", "",
  `**Stand:** ${E.length} Epochen · ${L.length} Länder · ${P.length} Themen · ${B.length} Biografien · ${studies} Studien`, "",
  "- **Webseite:** `index.html` im Browser öffnen – vier Bereiche, gemeinsame Suche und Filter.",
  "- **Markdown:** je Eintrag eine Seite in [`epochen/`](epochen/), [`laender/`](laender/), [`politik/`](politik/) und [`biografien/`](biografien/).",
  "- **Wiki:** verlinkte Seiten zu Epochen, Personen, Begriffen und Studien unter [`wiki/`](wiki/index.md).",
  "- **Wachstum:** Wie die Datenbank laufend erweitert wird, steht in [`PFLEGE.md`](PFLEGE.md).", "",
  "## Epochen", "",
  "| # | Epoche | Zeitraum |", "| --- | --- | --- |",
  ...E.map((x, i) => `| ${i + 1} | [${x.n}](epochen/${epName(x, i)}) | ${x.d} |`), "",
  "## Länder", "",
  "| Land | Region | Stationen |", "| --- | --- | --- |",
  ...L.map(x => `| [${x.n}](laender/${x.id}.md) | ${x.r} | ${x.e.length} |`), "",
  "## Politische Geschichte", "",
  ...P.map(x => `- [${x.n}](politik/${x.id}.md)`), "",
  "## Biografien", "",
  "| Person | Lebensdaten | Rolle |", "| --- | --- | --- |",
  ...[...B].sort((a, b) => epOrder[a.ep] - epOrder[b.ep]).map(x => `| [${x.n}](biografien/${x.id}.md) | ${x.d} | ${x.r} |`), "",
  "## Inhalte bearbeiten", "",
  "Die Inhalte stehen in `daten.js` (Epochen), `laender.js`, `politik.js` und `biografien.js`. Neue Literatur sortiert `ergaenze-literatur.js` ein. Nach Änderungen alles neu erzeugen und prüfen:", "",
  "```bash", "node generiere-markdown.js", "```", "",
  "```bash", "node generiere-wiki.js daten.js wiki 2026-12-20", "```", "",
  "```bash", "node pruefe-wiki.js wiki", "```", "",
  "Epochengrenzen sind Hilfskonstruktionen; die Gliederung folgt der in Deutschland üblichen, europäisch geprägten Periodisierung. Frühe Daten sind Näherungswerte. Die Fachliteratur wurde über Consensus, Bibliothekskataloge und Verlagsseiten gefunden; die deutschen Kernaussagen fassen Abstracts oder Verlagstexte knapp zusammen.", ""
].join("\n");
fs.writeFileSync("README.md", readme);
console.log(`${E.length} Epochen, ${L.length} Länder, ${P.length} Themen, ${B.length} Biografien, ${studies} Studien geschrieben.`);
