// Erzeugt aus den Datendateien Markdown-Seiten (epochen/, laender/, politik/, biografien/) und die README.
// Aufruf: node generiere-markdown.js
const fs = require("fs");
const path = require("path");
process.chdir(__dirname);
const E = require("./daten.js"), L = require("./laender.js"), P = require("./politik.js"), B = require("./biografien.js"), K = require("./kapitel.js");
let BN = {}; try { BN = require("./bilder/nachweis.js"); } catch (e) {}
[L, P, B].forEach(a => a.forEach(x => x.f = x.f || []));

const epName = (x, i) => `${String(i + 1).padStart(2, "0")}-${x.id}.md`;
const epFile = id => { const i = E.findIndex(x => x.id === id); return epName(E[i], i); };
const epN = id => E.find(x => x.id === id).n;
// Links relativ zu einem Unterordner (../ordner/datei.md)
const lnk = {
  ep: id => `[${epN(id)}](../epochen/${epFile(id)})`,
  land: id => `[${L.find(x => x.id === id).n}](../laender/${id}.md)`,
  pol: id => `[${P.find(x => x.id === id).n}](../politik/${id}.md)`,
  bio: id => `[${B.find(x => x.id === id).n}](../biografien/${id}.md)`,
  kap: id => `[${K.find(x => x.id === id).n}](../kapitel/${id}.md)`
};
// Kapitelbaum
const kids = id => K.filter(k => k.ue === id);
const epIds = new Set(E.map(x => x.id));
const kEp = k => epIds.has(k.ue) ? k.ue : kEp(K.find(x => x.id === k.ue));
const baum = (id, lvl = 0) => kids(id).flatMap(k => [`${"  ".repeat(lvl)}- ${lnk.kap(k.id)} (${k.d})`, ...baum(k.id, lvl + 1)]);
const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const allF = () => [E, L, P, B].flat().flatMap(x => x.f);
const beleg = q => { const m = q.match(/^(.*?) (\d{4})(?: \((.+)\))?$/); const hint = r => !m[3] || norm(r[0]).includes(norm(m[3])); const r = m && (allF().find(r => norm(r[1]) === norm(m[1]) && r[2] == +m[2] && hint(r)) || allF().find(r => norm(r[1]).startsWith(norm(m[1])) && r[2] == +m[2] && hint(r))); return r ? `[${m[1]} ${m[2]}](${r[4]} "${r[0].replace(/"/g, "'")}")` : q; };
let VT = {}; try { VT = require("./vertiefung.js"); } catch (e) {}
const mitBelegMd = p => p.replace(/\[\[(.+?)\]\]/g, (_, q) => "(" + beleg(q) + ")");
const vtMd = (bereich, x) => { const t = (VT[bereich] || {})[x.id] || []; return t.length ? ["## Vertiefung aus der Forschung", "", ...t.flatMap(p => [mitBelegMd(p), ""])] : []; };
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
    ...(kids(x.id).length ? ["## Teilabschnitte", "", ...baum(x.id).map(l => l.replace("../kapitel/", "../kapitel/")), ""] : []),
    ...(ls.length ? ["## Länder in dieser Epoche", "", ls.map(l => lnk.land(l.id)).join(" · "), ""] : []),
    ...(bs.length ? ["## Biografien", "", bs.map(b => lnk.bio(b.id)).join(" · "), ""] : []),
    ...vtMd("epochen", x),
    "---", "",
    [i > 0 ? `← [${E[i - 1].n}](${epName(E[i - 1], i - 1)})` : "", i < E.length - 1 ? `[${E[i + 1].n}](${epName(E[i + 1], i + 1)}) →` : ""].filter(Boolean).join(" · "), ""
  ]);
});

// Kapitel
K.forEach(x => {
  const ep = kEp(x), up = x.ue !== ep ? K.find(k => k.id === x.ue) : null, b = BN[x.id];
  write("kapitel", x.id + ".md", [
    `# ${x.n}`, "", `**Zeitraum:** ${x.d} · **Epoche:** ${lnk.ep(ep)}${up ? ` · **Teil von:** ${lnk.kap(up.id)}` : ""}`, "",
    ...(b ? [`![${b.u}](../${b.src})`, "", `*${b.u}* – Bild: ${b.autor}, ${b.lizenz}, [Wikimedia Commons](${b.quelle})`, ""] : []),
    ...x.t.flatMap(p => [mitBelegMd(p), ""]),
    ...(x.k.length ? ["## Widerlegt & umstritten", "", ...x.k.flatMap(([a, c]) => [`- ~~${a}~~  `, `  ${c}`]), ""] : []),
    ...(kids(x.id).length ? ["## Unterkapitel", "", ...baum(x.id), ""] : []),
    "---", "", `[Zurück zur Epoche](../epochen/${epFile(ep)})`, ""
  ]);
});

// Länder
L.forEach(x => write("laender", x.id + ".md", [
  `# ${x.n}`, "", `**Region:** ${x.r}`, "", x.ov, "",
  ...stationen("Stationen", x.e),
  ...(bioLand(x.id).length ? ["## Personen", "", ...bioLand(x.id).map(b => `- ${lnk.bio(b.id)} (${b.d}): ${b.r}`), ""] : []),
  ...vtMd("laender", x),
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
    ...vtMd("politik", x),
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
  ...vtMd("biografien", x),
  "---", "", "[Alle Biografien](../README.md#biografien)", ""
]));

// README
const all = [E, L, P, B].flat();
const studies = all.reduce((t, x) => t + x.f.length, 0);
const epOrder = Object.fromEntries(E.map((x, i) => [x.id, i]));
const readme = [
  "# Geschichte", "",
  "Ein wachsendes Gedächtnis der Weltgeschichte: eine Wissensdatenbank, gegliedert nach **Epochen**, **Ländern**, **politischer Geschichte** und **Biografien**. Alle Bereiche sind miteinander verknüpft und mit Fachliteratur belegt.", "",
  `**Stand:** ${E.length} Epochen · ${K.length} Kapitel (${K.reduce((t, k) => t + k.t.join(" ").split(/\s+/).length, 0).toLocaleString("de-DE")} Wörter) · ${L.length} Länder · ${P.length} Themen · ${B.length} Biografien · ${studies} Studien`, "",
  "- **Webseite:** `index.html` im Browser öffnen – vier Bereiche, gemeinsame Suche und Filter.", "- **Dashboard:** `dashboard.html` – Zeitstrahl, Epochen-Sinnbilder, Statistiken zur Datenbank und ausführliche Texte je Epoche. `dashboard-komplett.html` ist dieselbe Seite als einzelne Datei mit allen Daten.",
  "- **Markdown:** je Eintrag eine Seite in [`epochen/`](epochen/), [`kapitel/`](kapitel/), [`laender/`](laender/), [`politik/`](politik/) und [`biografien/`](biografien/).",
  "- **Wiki:** verlinkte Seiten zu Epochen, Personen, Begriffen und Studien unter [`wiki/`](wiki/index.md).",
  "- **Wachstum:** Wie die Datenbank laufend erweitert wird, steht in [`PFLEGE.md`](PFLEGE.md).", "",
  "## Epochen", "",
  "| # | Epoche | Zeitraum |", "| --- | --- | --- |",
  ...E.map((x, i) => `| ${i + 1} | [${x.n}](epochen/${epName(x, i)}) | ${x.d} |`), "",
  "## Kapitel", "",
  ...E.flatMap((x, i) => kids(x.id).length ? [`**${x.n}**`, "", ...baum(x.id).map(l => l.replace(/\.\.\/kapitel\//g, "kapitel/")), ""] : []),
  "## Länder", "",
  "| Land | Region | Stationen |", "| --- | --- | --- |",
  ...L.map(x => `| [${x.n}](laender/${x.id}.md) | ${x.r} | ${x.e.length} |`), "",
  "## Politische Geschichte", "",
  ...P.map(x => `- [${x.n}](politik/${x.id}.md)`), "",
  "## Biografien", "",
  "| Person | Lebensdaten | Rolle |", "| --- | --- | --- |",
  ...[...B].sort((a, b) => epOrder[a.ep] - epOrder[b.ep]).map(x => `| [${x.n}](biografien/${x.id}.md) | ${x.d} | ${x.r} |`), "",
  "## Inhalte bearbeiten", "",
  "**Täglicher Ausbau:** In Claude Code den Kurzbefehl `/ausbauen` ausführen (optional mit Schwerpunkt, z. B. `/ausbauen Antike`). Was er tut, steht in [`PFLEGE.md`](PFLEGE.md).", "",
  "Die Inhalte stehen in `daten.js` (Epochen), `kapitel.js` (Teilabschnitte), `bilder.js` (Bilder), `laender.js`, `politik.js` und `biografien.js`. Neue Literatur sortiert `ergaenze-literatur.js` ein. Nach Änderungen alles neu erzeugen und prüfen:", "",
  "```bash", "node generiere-markdown.js", "```", "",
  "```bash", "node generiere-wiki.js daten.js wiki 2026-12-20", "```", "",
  "```bash", "node pruefe-wiki.js wiki", "```", "",
  "Epochengrenzen sind Hilfskonstruktionen; die Gliederung folgt der in Deutschland üblichen, europäisch geprägten Periodisierung. Frühe Daten sind Näherungswerte. Die Fachliteratur wurde über Consensus, Bibliothekskataloge und Verlagsseiten gefunden; die deutschen Kernaussagen fassen Abstracts oder Verlagstexte knapp zusammen.", ""
].join("\n");
fs.writeFileSync("README.md", readme);
console.log(`${E.length} Epochen, ${K.length} Kapitel, ${L.length} Länder, ${P.length} Themen, ${B.length} Biografien, ${studies} Studien geschrieben.`);
