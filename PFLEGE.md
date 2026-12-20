# Pflege und Wachstum der Datenbank

Die Datenbank soll laufend wachsen: um neue Einträge (Länder, Themen, Biografien) und vor allem um belegte Fachliteratur. Diese Datei beschreibt das Verfahren für jeden Erweiterungsdurchgang – für Menschen wie für die automatische, tägliche Erweiterung.

## Aufbau

| Datei | Inhalt |
| --- | --- |
| `daten.js` | Epochen (`EPOCHEN`) |
| `laender.js` | Ländergeschichte (`LAENDER`) |
| `politik.js` | Politische Geschichte (`POLITIK`) |
| `biografien.js` | Biografien (`BIOGRAFIEN`) |

Jede Datei endet mit einem Literaturblock zwischen `// FORSCHUNG-BEGINN` und `// FORSCHUNG-ENDE`. Diesen Block nie von Hand bearbeiten, sondern mit `ergaenze-literatur.js` schreiben.

Querverweise:
- Stationen von Ländern und Meilensteine der Politik tragen eine Epochen-id als drittes Feld.
- Biografien haben `ep` (Epoche), `l` (Länder) und `po` (Themen).
- Länder haben `p` (Biografie-ids).

## Ein Erweiterungsdurchgang

1. **Lücken finden:** `node abdeckung.js 8` zeigt die Einträge mit der wenigsten Literatur.
2. **Literatur suchen** für die 6–8 Einträge oben auf der Liste, je 1–2 neue Werke. Dazu gehört:
   - Nur wissenschaftliche Werke: Fachartikel, Monographien und Biografien aus Wissenschaftsverlagen.
   - Bevorzugt deutschsprachig, wo es passende Werke gibt.
   - **Nichts erfinden:** Titel, Autor, Jahr und Verlag bzw. Zeitschrift müssen in einem Suchergebnis (Datenbank, Bibliothekskatalog, Verlagsseite) gesehen worden sein.
   - Keine Rezension anstelle des Buches und keine selbst gebildeten DOIs.
   - Als Link einen DOI-Link nehmen, wenn er belegt ist; sonst einen Katalog- oder Verlagslink.
   - Die Kernaussage auf Deutsch in einem Satz, nur aus Abstract oder Verlagstext.
3. **Einsortieren:** Für jeden Bereich eine JSON-Datei im Format `{ "<id>": [["Titel", "Autor(en)", Jahr, "Zeitschrift/Verlag", "Link", "Kernaussage"]] }` anlegen und dann ausführen:

   ```bash
   node ergaenze-literatur.js biografien neue.json
   ```

   Das Skript überspringt Doppelungen und unbekannte ids und meldet sie.
4. **Einen neuen Eintrag anlegen** aus der Warteschlange unten, im Wechsel Land → Biografie → Thema:
   - Nur gesicherte, allgemein anerkannte Fakten.
   - Querverweise zu Epochen, Ländern, Themen und Biografien setzen.
   - Der neue Eintrag braucht im selben Durchgang mindestens eine Studie.
   - Danach den Eintrag in der Warteschlange abhaken.
5. **Neu erzeugen und prüfen:**

   ```bash
   node generiere-markdown.js
   ```

   ```bash
   node generiere-wiki.js daten.js wiki 2026-12-20
   ```

   ```bash
   node pruefe-wiki.js wiki
   ```

   `index.html` im Browser öffnen; es darf keine Skriptfehler geben.
6. **Festhalten:** im Protokoll unten eine Zeile ergänzen, dann committen und auf `main` pushen.

## Automatische, tägliche Erweiterung

Diese Anweisung lässt sich als geplante Aufgabe in Claude Code einrichten (täglich, jeweils in einer neuen Sitzung):

```text
Erweitere die deutschsprachige Geschichts-Wissensdatenbank im GitHub-Repository n9gkgrg4gd-creator/geschichte um einen Durchgang.
1. Hänge das Repository mit add_repo (access push) an und klone es nach /home/user/geschichte.
2. Lies PFLEGE.md und befolge das Verfahren für genau einen Erweiterungsdurchgang: Literatur für die 6–8 Einträge mit der wenigsten Literatur (node abdeckung.js 8), ein neuer Eintrag aus der Warteschlange, Markdown und Wiki neu erzeugen und prüfen, index.html mit Playwright auf Skriptfehler testen, Protokollzeile ergänzen.
3. Nichts erfinden: Titel, Autor, Jahr und Verlag müssen in einem Suchergebnis gesehen worden sein; keine Rezensionen statt Büchern, keine selbst gebildeten DOIs. Ist keine Quelle erreichbar, keine Literatur hinzufügen und das sagen.
4. Auf main committen und pushen.
5. Am Ende auf Deutsch in 3–5 Zeilen zusammenfassen, was hinzugekommen ist und welche Probleme es gab.
```

## Warteschlange neuer Einträge

**Länder:**
- [ ] Niederlande
- [ ] Schweiz
- [ ] Schweden
- [ ] Ukraine
- [ ] Ungarn
- [ ] Griechenland
- [ ] Iran
- [ ] Israel
- [ ] Mexiko
- [ ] Brasilien
- [ ] Südafrika
- [ ] Nigeria
- [ ] Korea
- [ ] Kanada
- [ ] Argentinien

**Biografien:**
- [ ] Kleopatra VII.
- [ ] Konfuzius
- [ ] Siddhartha Gautama (Buddha)
- [ ] Saladin
- [ ] Friedrich I. Barbarossa
- [ ] Maria Theresia
- [ ] Immanuel Kant
- [ ] Voltaire
- [ ] Simón Bolívar
- [ ] Rosa Luxemburg
- [ ] Josef Stalin
- [ ] Franklin D. Roosevelt
- [ ] Mustafa Kemal Atatürk
- [ ] Mao Zedong
- [ ] Sophie Scholl
- [ ] Martin Luther King
- [ ] Willy Brandt
- [ ] Marie Curie
- [ ] Bertha von Suttner

**Politische Geschichte:**
- [ ] Sozialstaat
- [ ] Frauenrechte und Emanzipation
- [ ] Sklaverei und Abolition
- [ ] Nationalstaatsbildung
- [ ] Europäische Integration
- [ ] Diktatur, Widerstand und Opposition

## Protokoll

| Datum | Änderung |
| --- | --- |
| 2026-12-20 | Gliederung um Länder (14), Politik (8) und Biografien (30) erweitert; Literatur für alle Bereiche. |
