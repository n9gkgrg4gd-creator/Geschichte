// Erzeugt das verlinkte Markdown-Wiki in geschichte/wiki/ aus einem Snapshot von daten.js.
// Aufruf: node generiere-wiki.js daten.js wiki <datum, z. B. 2026-12-20>   – Prüfung: node pruefe-wiki.js wiki
const fs = require("fs");
const path = require("path");
const [, , DATA, OUT, TODAY] = process.argv;
const E = require(path.resolve(DATA));

const slugify = s => s.toLowerCase()
  .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
  .replace(/[’'„“"]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const Y = v => JSON.stringify(v);
const cmp = (a, b) => a.localeCompare(b, "de", { sensitivity: "base" });

// ---------- Modell aufbauen ----------
const pages = {}; // key "typ/slug" -> page
const epochs = E.map((x, i) => ({ ...x, idx: i, key: "epochen/" + x.id, slug: x.id }));
const persons = [], terms = [], sources = [];
const FUNDE = { "Venus vom Hohle Fels": "fund", "Göbekli Tepe": "fund", "Ötzi": "fund", "Homo erectus": "menschenart", "Neandertaler": "menschenart" };
epochs.forEach(ep => {
  ep.persons = ep.p.map(([n, d, t]) => { const o = { name: n, dates: d, desc: t, ep, slug: slugify(n), key: "personen/" + slugify(n), subtype: FUNDE[n] || "person" }; persons.push(o); return o; });
  ep.terms = ep.b.map(([n, t]) => { const o = { name: n, desc: t, ep, slug: slugify(n), key: "begriffe/" + slugify(n) }; terms.push(o); return o; });
  ep.sources = ep.f.map(([t, au, yr, j, u, k], i) => {
    const firstAuthor = au.split(/[ ,&]/)[0];
    const s = slugify(firstAuthor + "-" + yr + "-" + t.split(/\s+/).slice(0, 6).join(" "));
    const o = { title: t, authors: au, year: yr, journal: j, url: u, claim: k, ep, slug: s, key: "quellen/" + s, fid: ep.id + "#" + i };
    sources.push(o); return o;
  });
});
const byName = {};
persons.forEach(p => { if (byName[p.name]) throw new Error("Dublette " + p.name); byName[p.name] = p; });
terms.forEach(t => { if (byName[t.name]) throw new Error("Dublette " + t.name); byName[t.name] = t; });
const allKeys = new Set([...epochs, ...persons, ...terms, ...sources].map(o => o.key));
if (allKeys.size !== epochs.length + persons.length + terms.length + sources.length) throw new Error("Slug-Kollision");
const N = n => { const o = byName[n]; if (!o) throw new Error("Unbekannt: " + n); return o; };

// ---------- Kuratierte Querverweise (jeweils mit Beleg aus daten.js) ----------
const REL = [
  // Personen <-> Begriffe
  ["Karl der Große", "Karolingische Renaissance", "Kopf-Eintrag: „förderte Bildung und Kirche (Karolingische Renaissance)“; Begriff: „Bildungsreform am Hof Karls des Großen“."],
  ["Martin Luther", "Reformation", "Ereignis 1517: „Martin Luther veröffentlicht seine 95 Thesen – Beginn der Reformation.“"],
  ["Otto von Bismarck", "Soziale Frage", "Ereignis 1883–1889: „Bismarcks Sozialgesetze: Kranken-, Unfall-, Alters- und Invaliditätsversicherung.“ – Merkmal der Epoche: „Soziale Frage und Arbeiterbewegung; erste Sozialversicherungen.“"],
  ["Papst Gregor VII.", "Investiturstreit", "Kopf-Eintrag Heinrich IV.: „Gegenspieler Gregors im Investiturstreit“."],
  ["Heinrich IV.", "Investiturstreit", "Kopf-Eintrag: „Gegenspieler Gregors im Investiturstreit“."],
  ["Ludwig XIV.", "Absolutismus", "Kopf-Eintrag: „Inbegriff des Absolutismus“."],
  ["Friedrich II. von Preußen", "Absolutismus", "Kopf-Eintrag: „aufgeklärter Absolutist“."],
  ["Friedrich II. von Preußen", "Aufklärung", "Kopf-Eintrag: „aufgeklärter Absolutist“."],
  ["Immanuel Kant", "Aufklärung", "Kopf-Eintrag: „Philosoph der Aufklärung“."],
  ["Aristoteles", "Scholastik", "Begriff: „christliche Lehre mit der Logik des Aristoteles durchdringt“."],
  ["Alexander der Große", "Hellenismus", "Begriff: „Zeit von Alexander bis zur römischen Eroberung Ägyptens“; Merkmal: „Hellenismus: Alexanders Feldzüge verbreiten die griechische Kultur“."],
  ["Augustus", "Pax Romana", "Begriff: „Rund 200 Jahre relativen Friedens im Römischen Reich ab Augustus.“"],
  ["Perikles", "Demokratie", "Kopf-Eintrag: „Blüte der Demokratie“."],
  ["Konstantin der Große", "Byzanz", "Kopf-Eintrag: „gründete Konstantinopel als neue Hauptstadt“; Begriff: „Oströmische Reich mit der Hauptstadt Konstantinopel“."],
  ["Justinian I.", "Byzanz", "Ereignis 527–565: „Kaiser Justinian erneuert Byzanz“."],
  ["Mehmed II.", "Byzanz", "Kopf-Eintrag: „eroberte 1453 Konstantinopel“; Ereignis 1453: „Ende des Byzantinischen Reiches“."],
  ["Mohammed", "Kalifat", "Begriff: „der Kalif gilt als Nachfolger des Propheten“; Kopf-Eintrag: „Prophet und Begründer des Islam“."],
  ["Friedrich I. Barbarossa", "Kreuzzüge", "Kopf-Eintrag: „ertrank auf dem Dritten Kreuzzug“."],
  ["Saladin", "Kreuzzüge", "Kopf-Eintrag: „eroberte Jerusalem 1187“; Begriff: Kriegszüge „vor allem zur Eroberung Jerusalems (1096–1291)“."],
  ["Hildegard von Bingen", "Kloster", "Kopf-Eintrag: „Äbtissin“; Begriff: „Gemeinschaft von Mönchen oder Nonnen nach einer Regel“."],
  ["Karl V.", "Reformation", "Kopf-Eintrag: „scheiterte an der Glaubensspaltung“; Überblick der Epoche: „Die Reformation spaltet die Christenheit“."],
  ["Klemens von Metternich", "Restauration", "Kopf-Eintrag: „Architekt der Restauration“."],
  ["Adolf Hitler", "Nationalsozialismus", "Begriff: „Ideologie und Bewegung um Hitler“."],
  ["Adolf Hitler", "Holocaust / Shoah", "Kopf-Eintrag: „verantwortlich für Krieg und Holocaust“."],
  ["Adolf Hitler", "Appeasement", "Begriff: „Beschwichtigungspolitik … gegenüber Hitler bis 1939“."],
  ["Josef Stalin", "Totalitarismus", "Kopf-Eintrag: „Diktator der Sowjetunion; Terror“; Merkmal der Weltkriegsepoche: „totalitäre Diktaturen (Sowjetunion, Faschismus, Nationalsozialismus)“."],
  ["Winston Churchill", "Eiserner Vorhang", "Begriff: „Bild Churchills für die Grenze zwischen Ost- und Westeuropa“."],
  ["Gustav Stresemann", "Weimarer Republik", "Kopf-Eintrag: „Außenminister der Weimarer Republik“."],
  ["Wilhelm II.", "Weimarer Republik", "Kopf-Eintrag: „dankte im November 1918 ab“; Ereignis 9.–11. November 1918: „Ausrufung der Republik in Deutschland“."],
  ["Mahatma Gandhi", "Dekolonisation", "Kopf-Eintrag: „Führte Indien … in die Unabhängigkeit“; Begriff: „Unabhängigkeit der Kolonien“."],
  ["Willy Brandt", "Entspannungspolitik", "Kopf-Eintrag: „Neue Ostpolitik“; Begriff: „Phase der Annäherung zwischen Ost und West in den 1970er-Jahren“."],
  ["Helmut Kohl", "Europäische Union", "Kopf-Eintrag: „trieb die europäische Währungsunion voran“."],
  ["Angela Merkel", "Europäische Union", "Kopf-Eintrag: „prägte die EU in mehreren Krisen“."],
  ["Gilgamesch", "Stadtstaat", "Kopf-Eintrag: „König von Uruk“; Begriff: Stadtstaat „etwa Ur oder Uruk“."],
  ["Hatschepsut", "Pharao", "Kopf-Eintrag: „Eine der wenigen Frauen, die als Pharao herrschten“."],
  ["Echnaton", "Pharao", "Kopf-Eintrag: „Pharao, der den Sonnengott Aton zum alleinigen Gott erhob“."],
  ["Ramses II.", "Pharao", "Kopf-Eintrag: „Pharao mit gewaltiger Bautätigkeit“."],
  ["Göbekli Tepe", "Neolithische Revolution", "Ereignis ca. 9600 v. Chr.: „Monumentale Kultanlage Göbekli Tepe – noch vor dem Ackerbau“."],
  ["Johannes Gutenberg", "Humanismus", "Merkmal des Spätmittelalters: „Humanismus und Buchdruck bereiten die Neuzeit vor.“"],
  // Personen <-> Personen
  ["Aristoteles", "Alexander der Große", "Kopf-Eintrag Aristoteles: „Lehrer Alexanders“."],
  ["Papst Gregor VII.", "Heinrich IV.", "Kopf-Eintrag Heinrich IV.: „Gegenspieler Gregors“; Ereignis 1077: „Gang nach Canossa“."],
  ["Winston Churchill", "Adolf Hitler", "Kopf-Eintrag Churchill: „führte den Widerstand gegen Hitler“."],
  // Begriffe <-> Begriffe
  ["Paläolithikum", "Mesolithikum", "Überblick der Epoche: Gliederung „in Alt-, Mittel- und Jungsteinzeit“."],
  ["Mesolithikum", "Neolithikum", "Überblick der Epoche: Gliederung „in Alt-, Mittel- und Jungsteinzeit“."],
  ["Neolithikum", "Neolithische Revolution", "Neolithikum: „Zeit der ersten Bauern“; Neolithische Revolution: Übergang „durch Ackerbau und Viehzucht“."],
  ["Polis", "Stadtstaat", "Begriff Polis: „Griechischer Stadtstaat“."],
  ["Polis", "Demokratie", "Merkmal der Antike: „unabhängige Stadtstaaten (Poleis), in Athen entsteht die Demokratie“."],
  ["Lehnswesen", "Grundherrschaft", "Merkmal des Frühmittelalters: „Lehnswesen und Grundherrschaft ordnen Gesellschaft und Wirtschaft.“"],
  ["Grundherrschaft", "Stadtluft macht frei", "Begriff: „wurde frei von seinem Grundherrn“."],
  ["Renaissance", "Humanismus", "Renaissance: „Wiedergeburt“ der Antike; Humanismus: orientiert „an antiken Texten“; Überblick des Spätmittelalters: „in Italien beginnt die Renaissance“."],
  ["Kolonialismus", "Dekolonisation", "Begriff Dekolonisation: „Auflösung der Kolonialreiche“."],
  ["Kolonialismus", "Imperialismus", "Merkmal: „Imperialismus: Wettlauf um Kolonien, besonders in Afrika.“"],
  ["Industrielle Revolution", "Soziale Frage", "Begriff Soziale Frage: „Elend der Arbeiterschaft in der Industrialisierung“."],
  ["Totalitarismus", "Nationalsozialismus", "Merkmal: „totalitäre Diktaturen (Sowjetunion, Faschismus, Nationalsozialismus)“."],
  ["Nationalsozialismus", "Holocaust / Shoah", "Überblick: „Der Nationalsozialismus … ermordet im Holocaust rund sechs Millionen europäische Juden.“"],
  ["Weimarer Republik", "Demokratie", "Begriff: „Erste deutsche Demokratie“."],
  ["Kreuzzüge", "Rittertum", "Überblick des Hochmittelalters: „Ritter ziehen auf Kreuzzüge.“"]
];
const rels = {}; // key -> [{other, beleg}]
REL.forEach(([a, b, beleg]) => {
  const A = N(a), B = N(b);
  (rels[A.key] = rels[A.key] || []).push({ o: B, beleg });
  (rels[B.key] = rels[B.key] || []).push({ o: A, beleg });
});

// Quellen <-> Personen/Begriffe (nur wo Titel/Kernaussage es klar tragen)
const SREL = {
  "urgeschichte#0": ["Neolithische Revolution"], "urgeschichte#1": ["Neolithische Revolution"], "urgeschichte#2": ["Neolithische Revolution"],
  "hochkulturen#0": ["Bronzezeit"], "hochkulturen#1": ["Bronzezeit"], "hochkulturen#2": ["Bronzezeit"],
  "fruehmittelalter#1": ["Justinian I."], "fruehmittelalter#2": ["Justinian I."],
  "spaetmittelalter#0": ["Schwarzer Tod"], "spaetmittelalter#1": ["Schwarzer Tod"], "spaetmittelalter#2": ["Schwarzer Tod"],
  "fruehe-neuzeit#0": ["Reformation", "Johannes Gutenberg"], "fruehe-neuzeit#1": ["Reformation", "Johannes Gutenberg"],
  "revolutionen#0": ["Industrielle Revolution"], "revolutionen#2": ["Industrielle Revolution"],
  "weltkriege#0": ["Nationalsozialismus"], "weltkriege#1": ["Nationalsozialismus", "Adolf Hitler"],
  "kalter-krieg#1": ["Eiserner Vorhang"],
  "gegenwart#0": ["Globalisierung"], "gegenwart#1": ["Globalisierung", "Nationalismus"]
};
// Zweite Studienrunde (vom parallelen Prozess ergänzt)
Object.assign(SREL, {
  "urgeschichte#4": ["Paläolithikum"], "urgeschichte#5": ["Paläolithikum"],
  "hochkulturen#3": ["Keilschrift"], "hochkulturen#4": ["Stadtstaat"], "hochkulturen#5": ["Pharao", "Bronzezeit"],
  "antike#3": ["Res publica"], "antike#4": ["Res publica"], "antike#5": ["Demokratie"],
  "fruehmittelalter#3": ["Karl der Große"], "fruehmittelalter#4": ["Karl der Große"], "fruehmittelalter#5": ["Mohammed", "Kalifat"],
  "hochmittelalter#2": ["Investiturstreit"], "hochmittelalter#3": ["Kreuzzüge"],
  "spaetmittelalter#3": ["Schwarzer Tod"], "spaetmittelalter#4": ["Schwarzer Tod"], "spaetmittelalter#5": ["Hanse"],
  "fruehe-neuzeit#4": ["Aufklärung"],
  "revolutionen#5": ["Kolonialismus"],
  "weltkriege#3": ["Holocaust / Shoah", "Adolf Hitler"], "weltkriege#4": ["Holocaust / Shoah", "Nationalsozialismus"],
  "kalter-krieg#2": ["Dekolonisation"], "kalter-krieg#3": ["Friedliche Revolution"], "kalter-krieg#4": ["Friedliche Revolution"],
  "gegenwart#3": ["Europäische Union"], "gegenwart#4": ["Digitalisierung", "Populismus"]
});
Object.keys(SREL).forEach(k => { if (!sources.some(s => s.fid === k)) { console.warn("SREL ohne Studie:", k); delete SREL[k]; } });
// Gegenpositionen, die daten.js selbst als solche kennzeichnet
const CONTRA = [
  ["antike#2", ["antike#0", "antike#1"], "Rolle von Klima und Seuchen beim Untergang Roms („Kritische Gegenstimme: Klima und Seuchen allein erklären den Untergang Roms nicht“)"],
  ["fruehmittelalter#2", ["fruehmittelalter#1"], "Ausmaß und Bedeutung der Justinianischen Pest („Gegenposition: Genetische Befunde bestätigen die Reichweite der Pandemie“)"]
];
const srcById = Object.fromEntries(sources.map(s => [s.fid, s]));
sources.forEach(s => { s.links = (SREL[s.fid] || []).map(N); s.links.forEach(o => (o.srcs = o.srcs || []).push(s)); s.contra = []; });
CONTRA.forEach(([a, bs, topic]) => bs.forEach(b => { srcById[a].contra.push({ o: srcById[b], topic }); srcById[b].contra.push({ o: srcById[a], topic }); }));

// ---------- Erwähnungen in den Epochentexten ----------
const AL = {
  "Karl der Große": [/Karl der Große|Karl den Großen|Karls des Großen|Karls Enkeln/],
  "Konstantin der Große": [/Konstantin der Große/], "Gaius Julius Caesar": [/Caesar/], "Alexander der Große": [/Alexander/],
  "Otto I.": [/Ottos? I\./], "Papst Gregor VII.": [/Gregor VII\./], "Friedrich I. Barbarossa": [/Barbarossa/],
  "Friedrich II.": [/Friedrich II\.(?! von)/], "Jan Hus": [/\bHus\b/], "Martin Luther": [/Martin Luther(?! King)/],
  "Otto von Bismarck": [/Bismarck/], "Adolf Hitler": [/Hitler/], "Josef Stalin": [/Stalin(?!grad)/],
  "Michail Gorbatschow": [/Gorbatschow/], "Mahatma Gandhi": [/Gandhi/], "Napoleon Bonaparte": [/Napoleon/],
  "Johannes Gutenberg": [/Gutenberg/], "Ramses II.": [/Ramses/], "Sargon von Akkad": [/Sargon/], "Justinian I.": [/Justinian/],
  "Chlodwig I.": [/Chlodwig/], "Neandertaler": [/Neandertaler/], "Nelson Mandela": [/Mandela/],
  "Paläolithikum": [/Altsteinzeit|Paläolithikum/], "Mesolithikum": [/Mittelsteinzeit|Mesolithikum/], "Neolithikum": [/Jungsteinzeit|Neolithikum/],
  "Polis": [/\bPol(is|eis)\b/], "Res publica": [/von der Republik/], "Kloster": [/Kloster|Klöster/], "Byzanz": [/Byzanz|Byzantinisch/],
  "Kreuzzüge": [/Kreuzz|Kreuzfahrer/], "Rittertum": [/Ritter/], "Gotik": [/Gotik|Gotische/i], "Schwarzer Tod": [/Schwarze Tod/],
  "Konziliarismus": [/Konzil/], "Renaissance": [/(?<!Karolingische )Renaissance/], "Absolutismus": [/absolutistisch|Absolutismus/i],
  "Kolonialismus": [/Kolonial|Kolonien/i], "Restauration": [/(?<!Meiji-)Restauration/], "Industrielle Revolution": [/Industrielle Revolution|Industrialisierung/i],
  "Totalitarismus": [/totalitär/i], "Weimarer Republik": [/Weimarer/], "Holocaust / Shoah": [/Holocaust|Shoah/],
  "Containment": [/Containment|Eindämmung/], "Friedliche Revolution": [/friedlich zusammenbricht|Friedliche Revolution/i],
  "Digitalisierung": [/Digitale Revolution|Digitalisierung/i], "Europäische Union": [/Europäische Union|Europäischen Union|\bEU\b/],
  "Multipolarität": [/multipolar/i], "Nationalismus": [/Nationalismus/], "Bronzezeit": [/Bronzezeit/], "Stadtstaat": [/Stadtstaat/],
  "Hochkultur": [/Hochkultur/], "Imperialismus": [/Imperialismus/], "Soziale Frage": [/Soziale Frage/i], "Klimawandel": [/Klimawandel/],
  "Globalisierung": [/Globalisierung/], "Dekolonisation": [/Dekolonisation/], "Wirtschaftswunder": [/Wirtschaftswunder/]
};
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const patterns = o => AL[o.name] || [new RegExp(esc(o.name))];
function mentions(o) {
  const out = [];
  epochs.forEach(ep => {
    const test = t => patterns(o).some(r => r.test(t));
    if (test(ep.ov)) out.push({ ep, kind: "Überblick", text: ep.ov });
    ep.m.forEach(m => test(m) && out.push({ ep, kind: "Merkmal", text: m }));
    if (test(ep.w)) out.push({ ep, kind: "Blick auf die Welt", text: ep.w });
    ep.e.forEach(([d, t]) => test(t) && out.push({ ep, kind: "Ereignis " + d, text: t }));
  });
  return out;
}

// ---------- Link-Helfer ----------
const rel = (from, to) => { // from/to: Schlüssel "ordner/slug" relativ zu wiki/
  const r = path.relative(path.dirname(from), to + ".md").split(path.sep).join("/");
  return r.startsWith(".") ? r : "./" + r;
};
const L = (fromKey, o, text) => `[${text || o.name || o.n || o.title}](${rel(fromKey, o.key)})`;
const epName = ep => ep.n;
const fm = obj => "---\n" + Object.entries(obj).map(([k, v]) => `${k}: ${Array.isArray(v) ? "[" + v.map(Y).join(", ") + "]" : Y(v)}`).join("\n") + "\n---\n";
const write = (key, content) => { const f = path.join(OUT, key + ".md"); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, content); };
const quote = s => "„" + s + "“";
const KONTRAST = {
  "personen/friedrich-ii": "personen/friedrich-ii-von-preussen", "personen/friedrich-ii-von-preussen": "personen/friedrich-ii",
  "personen/martin-luther": "personen/martin-luther-king", "personen/martin-luther-king": "personen/martin-luther"
};
const objByKey = Object.fromEntries([...epochs, ...persons, ...terms, ...sources].map(o => [o.key, o]));
const SUBLABEL = { person: "Person", fund: "Fund", menschenart: "Menschenart" };

// ---------- Epochenseiten ----------
epochs.forEach(ep => {
  const k = ep.key, prev = epochs[ep.idx - 1], next = epochs[ep.idx + 1];
  const md = [
    fm({ title: ep.n, slug: ep.slug, type: "epoch", reihenfolge: ep.idx + 1, zeitraum: ep.d, von: ep.von, bis: ep.bis,
      tags: ["epoche"], original_file: "daten.js", related_entities: ep.persons.map(p => p.key), related_concepts: ep.terms.map(t => t.key), related_sources: ep.sources.map(s => s.key) }),
    `# ${ep.n}`, "",
    `**Zeitraum:** ${ep.d} · Epoche ${ep.idx + 1} von ${epochs.length} · [Startseite](../index.md)`, "",
    "## Überblick", "", ep.ov, "",
    "## Merkmale", "", ...ep.m.map(m => `- ${m}`), "",
    "## Blick auf die Welt", "", ep.w, "",
    "## Ereignisse", "", "| Datum | Ereignis |", "| --- | --- |", ...ep.e.map(([d, t]) => `| ${d} | ${t.replace(/\|/g, "\\|")} |`), "",
    "## Köpfe & Funde", "", ...ep.persons.map(p => `- ${L(k, p)} (${p.dates}) – ${p.desc}`), "",
    "## Begriffe", "", ...ep.terms.map(t => `- ${L(k, t)} – ${t.desc}`), "",
    "## Forschung", "", ...(ep.sources.length ? ep.sources.map(s => `- ${L(k, s, s.title)} – ${s.authors} (${s.year}), *${s.journal}*. ${s.claim}`) : ["_Keine Studien hinterlegt._"]), "",
    "---", "",
    [prev ? `← ${L(k, prev, prev.n)}` : "", "[Startseite](../index.md)", next ? `${L(k, next, next.n)} →` : ""].filter(Boolean).join(" · "), ""
  ].join("\n");
  write(k, md);
});

// ---------- Personen- und Begriffsseiten ----------
function relSection(o) {
  const rs = (rels[o.key] || []).slice().sort((a, b) => cmp(a.o.name, b.o.name));
  if (!rs.length) return ["## Verknüpfungen", "", "_Keine direkten Querverweise, die der Text der Wissensdatenbank trägt; siehe Kontext der Epoche._", ""];
  return ["## Verknüpfungen", "", ...rs.map(r => `- ${L(o.key, r.o)} (${r.o.key.startsWith("personen") ? "Kopf/Fund" : "Begriff"}, ${epName(r.o.ep)}) – Beleg: ${r.beleg}`), ""];
}
function mentionSection(o) {
  const ms = mentions(o);
  if (!ms.length) return [];
  return ["## Erwähnungen in der Wissensdatenbank", "", ...ms.map(m => `- ${L(o.key, m.ep, m.ep.n)}, ${m.kind}: ${quote(m.text)}`), ""];
}
function srcSection(o) {
  if (!o.srcs || !o.srcs.length) return [];
  return ["## Forschung", "", ...o.srcs.map(s => `- ${L(o.key, s, s.title)} (${s.authors}, ${s.year}) – ${s.claim}`), ""];
}
function contextSection(o, isPerson) {
  const ep = o.ep, k = o.key;
  const others = ep.persons.filter(p => p !== o), ts = ep.terms.filter(t => t !== o);
  return ["## Kontext der Epoche", "",
    `Gehört zur Epoche ${L(k, ep, ep.n)} (${ep.d}).`, "",
    `- **${isPerson ? "Weitere " : ""}Köpfe & Funde:** ${(isPerson ? others : ep.persons).map(p => L(k, p)).join(" · ")}`,
    `- **${isPerson ? "" : "Weitere "}Begriffe:** ${(isPerson ? ep.terms : ts).map(t => L(k, t)).join(" · ")}`, ""];
}
function disamb(o) {
  const other = KONTRAST[o.key];
  return other ? [`> Nicht zu verwechseln mit ${L(o.key, objByKey[other])} (${epName(objByKey[other].ep)}).`, ""] : [];
}
persons.forEach(p => {
  const relEnt = (rels[p.key] || []).filter(r => r.o.key.startsWith("personen")).map(r => r.o.key);
  const relCon = (rels[p.key] || []).filter(r => r.o.key.startsWith("begriffe")).map(r => r.o.key);
  const md = [
    fm({ title: p.name, slug: p.slug, type: "entity", subtype: p.subtype, epoche: p.ep.key, daten: p.dates, tags: [p.ep.id, SUBLABEL[p.subtype].toLowerCase()],
      original_file: "daten.js", related_sources: (p.srcs || []).map(s => s.key), related_entities: relEnt, related_concepts: relCon }),
    `# ${p.name}`, "",
    `**${SUBLABEL[p.subtype]}** · ${p.dates} · Epoche: ${L(p.key, p.ep, p.ep.n)}`, "",
    ...disamb(p),
    "## Kurzbeschreibung", "", p.desc, "",
    ...mentionSection(p), ...relSection(p), ...srcSection(p), ...contextSection(p, true),
    "---", "", `[Startseite](../index.md) · ${L(p.key, p.ep, p.ep.n)}`, ""
  ].join("\n");
  write(p.key, md);
});
terms.forEach(t => {
  const relEnt = (rels[t.key] || []).filter(r => r.o.key.startsWith("personen")).map(r => r.o.key);
  const relCon = (rels[t.key] || []).filter(r => r.o.key.startsWith("begriffe")).map(r => r.o.key);
  const md = [
    fm({ title: t.name, slug: t.slug, type: "concept", epoche: t.ep.key, tags: [t.ep.id, "begriff"], original_file: "daten.js",
      related_sources: (t.srcs || []).map(s => s.key), related_entities: relEnt, related_concepts: relCon }),
    `# ${t.name}`, "",
    `**Begriff** · Epoche: ${L(t.key, t.ep, t.ep.n)} (${t.ep.d})`, "",
    "## Definition", "", t.desc, "",
    ...mentionSection(t), ...relSection(t), ...srcSection(t), ...contextSection(t, false),
    "---", "", `[Startseite](../index.md) · ${L(t.key, t.ep, t.ep.n)}`, ""
  ].join("\n");
  write(t.key, md);
});

// ---------- Quellenseiten ----------
sources.forEach(s => {
  const k = s.key;
  const md = [
    fm({ title: s.title, slug: s.slug, type: "source", date_ingested: TODAY, original_file: "daten.js (FORSCHUNG." + s.ep.id + ")",
      authors: [s.authors], year: s.year, journal: s.journal, url: s.url, epoche: s.ep.key, tags: [s.ep.id, "forschung", "consensus"],
      related_concepts: s.links.filter(o => o.key.startsWith("begriffe")).map(o => o.key), related_entities: s.links.filter(o => o.key.startsWith("personen")).map(o => o.key) }),
    `# ${s.title}`, "",
    `**Studie** · ${s.authors} (${s.year}) · *${s.journal}* · Epoche: ${L(k, s.ep, s.ep.n)}`, "",
    "## Zusammenfassung", "",
    `Fachstudie von ${s.authors} aus dem Jahr ${s.year}, erschienen in *${s.journal}*. Sie ist in der Wissensdatenbank der Epoche ${L(k, s.ep, s.ep.n)} zugeordnet und wurde über Consensus gefunden. Die Wissensdatenbank fasst ihre Kernaussage so zusammen: ${s.claim}`, "",
    "## Kernaussagen", "", `- ${s.claim}`, "",
    "## Verbindungen zum Wiki", "",
    `- Epoche: ${L(k, s.ep, s.ep.n)}`,
    ...s.links.map(o => `- ${o.key.startsWith("personen") ? "Kopf/Fund" : "Begriff"}: ${L(k, o)}`),
    ...s.ep.sources.filter(x => x !== s && !s.contra.some(c => c.o === x)).map(x => `- Weitere Studie zur Epoche: ${L(k, x, x.title)}`),
    "",
    ...s.contra.flatMap(c => [`> [!contradiction] Gegenposition zu ${L(k, c.o, c.o.title)} – Thema: ${c.topic}. Die Wissensdatenbank nennt beide Positionen; das Wiki entscheidet den Streit nicht.`, ""]),
    "## Offene Fragen", "",
    "- Die Wissensdatenbank enthält nur die Kernaussage. Methode, Datengrundlage und Einschränkungen der Studie sind im Original nachzulesen.",
    ...(s.contra.length ? ["- Wie ist die Gegenposition innerhalb der Forschung zu gewichten? (siehe Callout oben)"] : []), "",
    "## Original", "", `- [${s.title}](${s.url}) (Consensus)`, "",
    "---", "", `[Startseite](../index.md) · ${L(k, s.ep, s.ep.n)}`, ""
  ].join("\n");
  write(k, md);
});

// ---------- Startseite ----------
const register = (items, label) => {
  const groups = {};
  items.slice().sort((a, b) => cmp(a.name, b.name)).forEach(o => {
    let ch = o.name[0].toUpperCase().normalize("NFD")[0];
    (groups[ch] = groups[ch] || []).push(o);
  });
  return Object.keys(groups).sort(cmp).flatMap(ch => [`**${ch}** – ` + groups[ch].map(o => `${L("index", o)} <small>(${epName(o.ep)})</small>`).join(" · "), ""]);
};
const total = epochs.length + persons.length + terms.length + sources.length;
const index = [
  "# Index – Wissensdatenbank Geschichte", "",
  `_${total} Seiten – ${epochs.length} Epochen, ${persons.length} Köpfe & Funde, ${terms.length} Begriffe, ${sources.length} Quellen. Zuletzt aktualisiert: ${TODAY}._`, "",
  "Verlinktes Wiki zur Weltgeschichte, gespeist aus [`daten.js`](../daten.js). Synthese: [Überblick](overview.md) · Aktivität: [Log](log.md) · Konventionen: [Schema](SCHEMA.md)", "",
  "## Epochen", "", "| # | Epoche | Zeitraum | Köpfe & Funde | Begriffe | Quellen |", "| --- | --- | --- | --- | --- | --- |",
  ...epochs.map(ep => `| ${ep.idx + 1} | ${L("index", ep, ep.n)} | ${ep.d} | ${ep.persons.length} | ${ep.terms.length} | ${ep.sources.length} |`), "",
  "## Register: Köpfe & Funde", "", ...register(persons),
  "## Register: Begriffe", "", ...register(terms),
  "## Quellen", "",
  ...epochs.flatMap(ep => ep.sources.length ? [`**${ep.n}**`, "", ...ep.sources.map(s => `- ${L("index", s, s.title)} – ${s.authors} (${s.year}). ${s.claim}`), ""] : []),
  "## Sonstige Seiten", "", "- [Überblick (Synthese)](overview.md)", "- [Log](log.md)", "- [Schema & Konventionen](SCHEMA.md)", "- [Konfiguration](config.md)", ""
].join("\n");
fs.writeFileSync(path.join(OUT, "index.md"), index);

// Statistik für weitere Schritte
fs.writeFileSync(path.join(path.dirname(path.resolve(DATA)), "stats.json"), JSON.stringify({
  epochs: epochs.length, persons: persons.length, terms: terms.length, sources: sources.length, rels: REL.length,
  srels: Object.values(SREL).reduce((a, b) => a + b.length, 0),
  noRel: [...persons, ...terms].filter(o => !rels[o.key]).map(o => o.name)
}, null, 1));
console.log("ok", total);
