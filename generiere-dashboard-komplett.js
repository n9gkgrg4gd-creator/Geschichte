// Baut dashboard-komplett.html: das Dashboard als einzelne Datei mit allen Daten eingebettet.
// Aufruf: node generiere-dashboard-komplett.js
const fs = require("fs"); process.chdir(__dirname);
let s = fs.readFileSync("dashboard.html", "utf8");
s = s.replace(/<script src="([^"]+)"><\/script>/g, (m, src) => "<script>/* " + src + " */\n" + fs.readFileSync(src, "utf8").replace(/<\/script/g, "<\\/script") + "\n</script>");
s = s.replace(/href="index\.html/g, 'href="https://raw.githack.com/n9gkgrg4gd-creator/geschichte/main/index.html');
fs.writeFileSync("dashboard-komplett.html", s);
console.log("dashboard-komplett.html geschrieben (" + Math.round(s.length / 1024) + " KB).");
