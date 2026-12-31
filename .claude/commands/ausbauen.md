---
description: Geschichts-Datenbank ausbauen – mehr Text, neue Verzweigungen, neue Quellen, Bilder, Widerlegtes
argument-hint: "[Schwerpunkt, z. B. Antike, Polen, Bismarck – leer = automatisch]"
---

# Täglicher Ausbau der Wissensdatenbank Geschichte

Führe einen vollständigen Ausbau-Durchgang für diese Datenbank durch. Schwerpunkt: **$ARGUMENTS**. Ist kein Schwerpunkt angegeben, wählst du ihn selbst nach `node abdeckung.js 10`, also die schwächsten Stellen zuerst. Grundlage ist `PFLEGE.md`; lies die Datei zuerst. Arbeite auf Deutsch.

## 0. Stand holen

- `git pull` auf `main`.
- `node abdeckung.js 10` ausführen und den Ausgangsstand notieren: Kapitel, Wörter, Studien, Bilder.

## 0. Großer Ausbau: 2000 Wörter je Eintrag (seit 31.12.2026)

Jeder Eintrag der Datenbank – Epoche, Kapitel, Unterkapitel, Land, politisches Thema und Biografie (rund 110 Einträge) – bekommt **einmal 2000–2300 Wörter neuen Text** mit **15 neuen Quellen** aus OpenAlex. Bei Epochen, Ländern, Themen und Biografien landet der Text in `vertiefung.js`, bei Kapiteln in `kapitel.js`.

- Reihenfolge: Epochen → Kapitel → Länder → Biografien → Politik.
- Je Eintrag ein Agent, der recherchiert und schreibt; der Auftrag steht in `PFLEGE.md` („Auftrag für den großen Ausbau“). Ergebnis einfügen, dann `node pruefe-belege.js`; Schlüssel, die doppelt sind, bekommen ein Titelstichwort.
- Stand: `ausbau-stand.js`, Schlüssel `"<bereich>/<id>"` mit `"gross": true`. `node abdeckung.js` zählt den Fortschritt.
- Ein Durchgang schafft etwa 8–12 Einträge.
- Am Ende immer `node generiere-dashboard-komplett.js`, damit die Einzeldatei des Dashboards aktuell ist.

## 1. Feste Regel je Kapitel und Unterkapitel

Jedes Kapitel und Unterkapitel, das in einem Durchgang bearbeitet wird, bekommt **immer**:

- **600–1000 Wörter neuen Text**, aufgeteilt auf mehrere Absätze, zu Ursachen, Abläufen, Folgen, Alltag, Wirtschaft, Kultur, Geschlecht, globalen Bezügen und Erinnerung.
- **10 neue Quellen**, die in diesem Kapitel noch nicht verwendet wurden. Jede wird im neuen Text mindestens einmal als `[[Autor Jahr]]` zitiert und in `q` des Kapitels eingetragen.
- Mindestens einen neuen Eintrag unter **Widerlegt & umstritten**, wenn die neuen Quellen eine verbreitete Annahme korrigieren.

**Reihenfolge:** `node abdeckung.js 20` zeigt die Warteschlange. Zuerst kommen Kapitel, die nach dieser Regel noch nie ausgebaut wurden, danach das am längsten nicht ausgebaute. So kommen nach und nach alle Kapitel und Unterkapitel dran. Nach dem Ausbau trägt man das Kapitel in `ausbau-stand.js` ein: `{"<id>": {"datum": "JJJJ-MM-TT", "woerter": <neu>, "quellen": 10}}`.

**Umfang eines Durchgangs:** So viele Kapitel aus der Warteschlange, wie sich vollständig nach der Regel ausbauen lassen, in der Regel 8–12. Kein Kapitel wird nur halb ausgebaut. Alle 47 Kapitel in einem Durchgang wären rund 470 Quellen und 40.000 Wörter; dafür sind mehrere Durchgänge nötig. Ist ein Schwerpunkt angegeben (`/ausbauen Antike`), nimmt man die Kapitel dieses Schwerpunkts.

**Neue Verzweigungen:** Pro Durchgang 1–2 neue Unterkapitel anlegen (`ue` = Kapitel- oder Epochen-id). Für sie gilt dieselbe Regel: 600–1000 Wörter, 10 Quellen.

## 2. Quellen suchen

- **Werkzeug:** OpenAlex über Hilfsagenten (je Agent 2 Kapitel × 10 Werke), Vorlage für den Auftrag: Regeln wie in `PFLEGE.md`. Daneben Consensus, falls Kontingent, und research-desk zur Prüfung, falls erreichbar.
- **Nichts erfinden:** Titel, Autor, Jahr und Ort exakt aus der Datenbank. Befunde und Kernaussage nur aus dem Abstract. Keine Rezensionen, keine Werke ohne aussagekräftiges Abstract.
- Verschiedene Aspekte abdecken, neuere Forschung und Revisionen bevorzugen.
- Einsortieren mit `node oa-literatur.js <oa.json> <aus.json> kapitel` und dann `node ergaenze-literatur.js epochen <aus.json>`.
- `node pruefe-belege.js` muss „Alle Belege eindeutig“ melden.

## 3. Bilder

- Für neue Kapitel Einträge in `bilder.js` anlegen: `datei`, wenn der genaue Commons-Name bekannt ist, sonst `suche`, dazu die Bildunterschrift `u`.
- `node lade-bilder.js` ausführen. Bei Netzwerksperre zu commons.wikimedia.org/upload.wikimedia.org: überspringen und im Bericht nennen.
- Über die Suche gefundene Bilder (`pruefen: true` in `bilder/nachweis.js`) anschauen. Passt das Motiv nicht, einen besseren `datei`-Namen setzen und mit `node lade-bilder.js --neu <id>` neu laden.
- Bei jedem Bild einen Satz zur Bildbeschreibung in den Kapiteltext aufnehmen, wo es inhaltlich passt.

## 4. Ein neuer Eintrag aus der Warteschlange

Den nächsten offenen Eintrag aus der Warteschlange in `PFLEGE.md` anlegen, im Wechsel Land → Biografie → Thema. Dabei Querverweise setzen, mindestens eine Studie hinzufügen und den Eintrag abhaken.

## 5. Erzeugen, prüfen, festhalten

```bash
node generiere-markdown.js
```

```bash
node generiere-wiki.js daten.js wiki $(date +%F)
```

```bash
node pruefe-wiki.js wiki
```

- `index.html` mit Playwright laden: keine Skriptfehler; die Ansichten `#kapitel`, `#laender` und `#biografien` öffnen; bei 390 px Breite kein seitliches Scrollen.
- Relative Links in den Markdown-Dateien prüfen; es darf keine kaputten geben.
- `node abdeckung.js 10` erneut ausführen und mit dem Ausgangsstand vergleichen.
- Eine Zeile im Protokoll in `PFLEGE.md` ergänzen.
- Committen mit einer deutschen Nachricht, die nennt, was hinzukam, und auf `main` pushen.

## 6. Bericht

Kurz auf Deutsch, höchstens 8 Zeilen:
- Vorher und nachher: Wörter, Kapitel, Studien, Bilder.
- Welche Kapitel ausgebaut wurden (je Wörter und Quellen) und wie viele noch in der Warteschlange stehen.
- Neue Quellen.
- Neu widerlegte Annahmen.
- Probleme, z. B. gesperrte Quellen oder unsichere Angaben.
