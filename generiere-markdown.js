// Erzeugt aus daten.js je Epoche eine Markdown-Datei in epochen/ und ein Inhaltsverzeichnis.
// Aufruf: node generiere-markdown.js
const fs = require("fs");
const E = require("./daten.js");
fs.mkdirSync("epochen", { recursive: true });
const name = (x, i) => `${String(i + 1).padStart(2, "0")}-${x.id}.md`;
E.forEach((x, i) => {
  const md = [
    `# ${x.n}`, "", `**Zeitraum:** ${x.d}`, "", x.ov, "",
    "## Merkmale", "", ...x.m.map(m => `- ${m}`), "",
    "## Blick auf die Welt", "", x.w, "",
    "## Ereignisse", "", "| Datum | Ereignis |", "| --- | --- |", ...x.e.map(([d, t]) => `| ${d} | ${t} |`), "",
    "## Köpfe & Funde", "", ...x.p.map(([n, d, t]) => `- **${n}** (${d}): ${t}`), "",
    "## Begriffe", "", ...x.b.map(([n, t]) => `- **${n}**: ${t}`), "",
    ...(x.f.length ? ["## Forschung", "", ...x.f.map(([t, au, y, j, u, k]) => `- [${t}](${u}) – ${au}, ${y}, *${j}*. ${k}`), "", "*Studien gefunden über [Consensus](https://consensus.app).*", ""] : []),
    "---", "",
    [i > 0 ? `← [${E[i - 1].n}](${name(E[i - 1], i - 1)})` : "", i < E.length - 1 ? `[${E[i + 1].n}](${name(E[i + 1], i + 1)}) →` : ""].filter(Boolean).join(" · "), ""
  ].join("\n");
  fs.writeFileSync("epochen/" + name(x, i), md);
});
const readme = [
  "# Geschichte", "",
  "Eine Wissensdatenbank über die Weltgeschichte, geordnet nach Epochen – von der Urgeschichte bis zur Gegenwart.", "",
  "- **Webseite:** `index.html` im Browser öffnen – mit Suche, Filtern und Zeitschichten.",
  "- **Markdown:** eine Datei je Epoche im Ordner [`epochen/`](epochen/).",
  "- **Wiki:** verlinkte Seiten zu allen Epochen, Personen, Begriffen und Studien unter [`wiki/`](wiki/index.md).",
  "- **Forschung:** zu jeder Epoche 5–6 begutachtete Fachstudien, auch deutschsprachige, gefunden über [Consensus](https://consensus.app).", "",
  "## Epochen", "",
  "| # | Epoche | Zeitraum |", "| --- | --- | --- |",
  ...E.map((x, i) => `| ${i + 1} | [${x.n}](epochen/${name(x, i)}) | ${x.d} |`), "",
  "## Inhalte bearbeiten", "",
  "Alle Inhalte stehen in `daten.js`. Nach Änderungen die Markdown-Dateien neu erzeugen:", "",
  "```bash", "node generiere-markdown.js", "node generiere-wiki.js daten.js wiki 2026-12-20", "node pruefe-wiki.js wiki", "```", "",
  "Epochengrenzen sind Hilfskonstruktionen; die Gliederung folgt der in Deutschland üblichen, europäisch geprägten Periodisierung. Frühe Daten sind Näherungswerte.", ""
].join("\n");
fs.writeFileSync("README.md", readme);
console.log(`${E.length} Epochen geschrieben.`);
