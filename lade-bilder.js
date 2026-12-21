// Lädt die Bilder aus bilder.js von Wikimedia Commons nach bilder/ und schreibt Urheber und Lizenz
// nach bilder/nachweis.js. Bereits geladene Bilder werden übersprungen.
// Aufruf: node lade-bilder.js            (alle fehlenden)
//         node lade-bilder.js --neu id   (ein Bild neu laden)
// Voraussetzung: commons.wikimedia.org und upload.wikimedia.org sind im Netzwerk erreichbar.
const fs = require("fs");
const path = require("path");
process.chdir(__dirname);
const BILDER = require("./bilder.js");
const DIR = "bilder", NACHWEIS = path.join(DIR, "nachweis.js");
fs.mkdirSync(DIR, { recursive: true });
let N = {};
try { N = (0, eval)(fs.readFileSync(NACHWEIS, "utf8") + ";BILDNACHWEIS"); } catch (e) {}
const neu = process.argv[2] === "--neu" ? process.argv[3] : null;
const FREI = /^(public domain|pd|cc0|cc[ -]by(-sa)?( \d\.\d)?)/i;
const strip = s => String(s || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
const { execFileSync } = require("child_process");
// curl statt fetch: curl nutzt den Proxy der Umgebung (HTTPS_PROXY) zuverlässig
const UA = "geschichte-wissensdatenbank/1.0 (Bildimport)";
const curl = (u, out) => execFileSync("curl", ["-sSfL", "--max-time", "60", "-A", UA, ...(out ? ["-o", out] : []), u], { maxBuffer: 64 << 20 });

async function api(params) {
  const u = "https://commons.wikimedia.org/w/api.php?" + new URLSearchParams({ format: "json", formatversion: "2", origin: "*", ...params });
  return JSON.parse(curl(u).toString("utf8"));
}
const info = { prop: "imageinfo", iiprop: "url|extmetadata|mime", iiurlwidth: "960" };

async function finde(b) {
  if (b.datei) {
    const j = await api({ titles: "File:" + b.datei, ...info });
    const p = j.query && j.query.pages && j.query.pages[0];
    if (p && p.imageinfo) return { p, genau: true };
  }
  const j = await api({ generator: "search", gsrsearch: "filetype:bitmap " + b.suche, gsrnamespace: "6", gsrlimit: "8", ...info });
  const pages = ((j.query && j.query.pages) || []).sort((a, c) => a.index - c.index);
  for (const p of pages) {
    const m = p.imageinfo && p.imageinfo[0].extmetadata || {};
    if (FREI.test(strip(m.LicenseShortName && m.LicenseShortName.value)) && /jpeg|png/.test(p.imageinfo[0].mime)) return { p, genau: false };
  }
  return null;
}

(async () => {
  let ok = 0, fehl = 0;
  for (const [id, b] of Object.entries(BILDER)) {
    if (N[id] && fs.existsSync(N[id].src) && id !== neu) continue;
    if (neu && id !== neu) continue;
    try {
      const f = await finde(b);
      if (!f) { console.warn("Kein freies Bild gefunden:", id); fehl++; continue; }
      const ii = f.p.imageinfo[0], m = ii.extmetadata || {};
      const lic = strip(m.LicenseShortName && m.LicenseShortName.value);
      if (!FREI.test(lic)) { console.warn("Lizenz nicht frei, übersprungen:", id, lic); fehl++; continue; }
      const ext = /png/.test(ii.mime) ? ".png" : ".jpg";
      const src = path.join(DIR, id + ext).replace(/\\/g, "/");
      curl(ii.thumburl || ii.url, src);
      N[id] = {
        src, u: b.u, datei: f.p.title.replace(/^File:/, ""),
        autor: strip(m.Artist && m.Artist.value).slice(0, 160) || "unbekannt",
        lizenz: lic, quelle: ii.descriptionurl,
        pruefen: !f.genau
      };
      console.log((f.genau ? "geladen   " : "gefunden* ") + id + " ← " + N[id].datei + " (" + lic + ")");
      ok++;
    } catch (e) { console.warn("Fehler bei", id + ":", String(e.message).split("\n")[0]); fehl++; if (fehl >= 3 && !ok) break; }
  }
  fs.writeFileSync(NACHWEIS, "// Bildnachweise – geschrieben von lade-bilder.js. pruefen: true = über Suche gefunden, Motiv bitte prüfen.\nvar BILDNACHWEIS = " + JSON.stringify(N, null, 1) + ";\nif (typeof module !== \"undefined\") module.exports = BILDNACHWEIS;\n");
  console.log(`${ok} Bilder geladen, ${fehl} fehlgeschlagen, ${Object.keys(N).length} insgesamt.` + (ok ? " * = über Suche gefunden: Motiv prüfen." : ""));
  if (fehl && !ok) console.log("Hinweis: Ist commons.wikimedia.org/upload.wikimedia.org im Netzwerk freigegeben?");
})();
