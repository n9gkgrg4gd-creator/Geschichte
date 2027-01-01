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

## Großer Ausbau: 2000 Wörter je Eintrag (seit 31.12.2026)

Jeder der rund 110 Einträge (11 Epochen, 47 Kapitel, 14 Länder, 8 Themen, 30 Biografien) bekommt einmal 2000–2300 neue Wörter und 15 neue Quellen. Das sind etwa 220.000 Wörter und 1.650 Quellen und geht nur in vielen Durchgängen (8–12 Einträge je Durchgang). Reihenfolge: Epochen, Kapitel, Länder, Biografien, Politik. Erledigte Einträge stehen in `ausbau-stand.js` als `"<bereich>/<id>": {"datum", "woerter", "quellen", "gross": true}`.

### Auftrag für den großen Ausbau (ein Agent je Eintrag)

Dem Agenten den Eintrag, seine bisherigen Vertiefungsabsätze und die vorhandenen Werke mitgeben.

```text
AUFTRAG: Recherche UND Text für eine deutsche Wissensdatenbank zur Weltgeschichte.

1) RECHERCHE: Befolge alle Regeln aus /tmp/claude-0/s/455916276570/scratchpad/prompt-basis.txt (nur OpenAlex, get_work für jedes Werk, Befunde nur aus Abstracts, keine Rezensionen) – mit dieser ZIELZAHL: genau 15 neue Werke für den Eintrag, die NICHT in der Liste der vorhandenen Werke stehen. Decke viele Aspekte ab: Politik, Wirtschaft, Gesellschaft, Alltag, Kultur, Religion, Wissen/Technik, Geschlecht, Umwelt/Klima, Regionen außerhalb Europas, Erinnerung/Rezeption, neuere Revisionen alter Thesen.

2) TEXT: Schreibe daraus auf Deutsch einen NEUEN Vertiefungstext von 2000–2300 Wörtern in 12–16 Absätzen (je ca. 130–190 Wörter). Leserkreis: interessierte Laien; klare, sachliche Sprache, ganze Sätze, keine Aufzählungen, keine Überschriften. Jeder Absatz behandelt einen Aspekt und beginnt gern mit einer Leitfrage oder einer These.
   - Jedes der 15 Werke wird mindestens einmal zitiert, als [[Schlüssel]] direkt nach der Aussage.
   - Schlüssel-Format: ein Autor „Nachname Jahr“, zwei Autoren „Nachname & Nachname Jahr“, drei oder mehr „Nachname u. a. Jahr“ (Nachname des Erstautors, so wie in OpenAlex, lateinische Schrift). Haben zwei deiner Werke denselben Schlüssel, oder ist der Schlüssel schon in der Liste vorhanden, hänge ein Titelstichwort an: [[Nachname Jahr (Stichwort)]], Stichwort = ein markantes Wort aus dem Titel.
   - Inhaltliche Aussagen über Forschungsergebnisse NUR aus den Abstracts. Allgemeines Einordnungswissen (bekannte Daten, Namen) ist erlaubt, aber keine erfundenen Zahlen, Orte oder Zitate. Keine Übertreibungen über das Abstract hinaus.
   - Wo die Forschung eine verbreitete Annahme widerlegt oder relativiert, sag das ausdrücklich.
   - Wiederhole nicht, was in den bisherigen Vertiefungsabsätzen steht.
   - Zähle die Wörter (z. B. mit python) und stelle sicher, dass es mindestens 2000 sind.

AUSGABE: eine JSON-Datei (Pfad unten) mit
{ "<id>": { "werke": [ {Werk im Format aus prompt-basis.txt, zusätzlich "schluessel": "der im Text verwendete Schlüssel ohne Klammern-Stichwort"} ... ], "absaetze": ["Absatz 1", "Absatz 2", ...] } }
Schreibe die Datei zwischendurch (erst Werke, dann Text). Prüfe am Ende mit python, dass die Datei gültiges JSON ist und jedes Werk im Text zitiert wird.
Antworte am Ende nur kurz: Anzahl Werke, Wortzahl, Probleme.
```

## Feste Regel für jede Aktualisierung (seit 30.12.2026)

Jedes Kapitel und Unterkapitel, das bearbeitet wird, bekommt **600–1000 Wörter neuen Text** und **10 neue Quellen**, die im Kapitel noch nicht verwendet wurden und im neuen Text zitiert werden. Die Reihenfolge zeigt `node abdeckung.js 20` (Warteschlange); erledigte Kapitel stehen mit Datum in `ausbau-stand.js`. Ein Durchgang schafft etwa 8–12 Kapitel vollständig; nach rund fünf Durchgängen sind alle Kapitel einmal dran, danach beginnt die Runde von vorn.

### Auftrag für die Recherche-Agenten (OpenAlex)

Je Agent zwei Kapitel. Dem Auftrag die Kapitel-ids und die schon vorhandenen Werke (Autor Jahr) mitgeben, damit keine Doppelungen kommen.

```text
Du recherchierst mit den OpenAlex-MCP-Werkzeugen (mcp__OpenAlex__search_works, mcp__OpenAlex__get_work u. a.; lade sie bei Bedarf per ToolSearch mit "OpenAlex"). Benutze NUR OpenAlex, keine Websuche, nichts aus dem Gedächtnis. Ist die semantische Suche überlastet, nutze die Stichwortsuche.

Ausgabeformat (JSON-Datei, Pfad unten):
{ "<id>": [ { "titel": "...", "autoren": "Nachname, Vorname; ... (max. 3, sonst 'u. a.' anhängen)", "jahr": 2010, "ort": "Zeitschrift oder Verlag (leer, falls in OpenAlex nicht vorhanden)", "link": "https://doi.org/... (sonst https://openalex.org/W...)", "openalex": "W...", "zitiert": 123, "befunde": ["3–5 konkrete inhaltliche Befunde aus dem Abstract, auf Deutsch, je ein vollständiger Satz; Zahlen nur, wenn sie im Abstract stehen"], "kernaussage": "ein deutscher Satz, die Hauptthese" } ] }
Autorennamen immer in lateinischer Schrift.
Regeln: Titel, Autoren, Jahr, Ort und Link exakt aus OpenAlex. Für jedes Werk get_work aufrufen und das Abstract lesen; Befunde nur daraus. Keine Werke ohne aussagekräftiges Abstract (kein Inhaltsverzeichnis, kein Katalogtext), keine Rezensionen (Book Review), keine Editorials. Bevorzugt viel zitierte Werke der Geschichtswissenschaft; verschiedene Aspekte abdecken. Lieber weniger als unpassende Werke. Schreibe die Datei nach jedem Eintrag neu, damit nichts verloren geht.
Antworte am Ende nur kurz: Anzahl Werke pro id und Probleme.

FORTSETZUNG: Existiert die Ausgabedatei schon, lies sie zuerst ein und BEHALTE alle vorhandenen Einträge. Ergänze nur die fehlenden ids bzw. fülle ids mit zu wenigen Werken auf die Zielzahl auf (keine Dubletten). Schreibe die Datei nach jeder id neu.

ZIELZAHL DIESER RUNDE: genau 10 neue Werke je Kapitel-id (verschiedene Aspekte: Politik, Wirtschaft, Gesellschaft, Kultur, Religion, Alltag, Geschlecht, globale Bezüge, Erinnerung/Rezeption, neuere Revisionen). Je Werk 4–6 Befunde, möglichst konkret (Orte, Daten, Zahlen aus dem Abstract), damit daraus 600–1000 Wörter Text entstehen können.
```

## Kurzbefehl `/ausbauen` – der tägliche Ausbau

In Claude Code (Sitzung mit diesem Repository) einfach eingeben:

```text
/ausbauen
```

oder mit Schwerpunkt, z. B. `/ausbauen Antike`, `/ausbauen Polen`, `/ausbauen Bismarck`.

Der Befehl liegt in `.claude/commands/ausbauen.md` und führt einen vollständigen Durchgang aus:
Kapitel verlängern, neue Unterkapitel (Verzweigungen) anlegen, „Widerlegt & umstritten“ ergänzen,
vorhandene Quellen im Text auswerten, neue Fachliteratur einsortieren, Bilder laden, einen Eintrag
aus der Warteschlange anlegen, alles prüfen, committen und pushen.

### Als tägliche geplante Aufgabe

Wer ihn täglich automatisch laufen lassen will, legt in Claude Code eine geplante Aufgabe (täglich)
mit diesem Repository an und gibt als Anweisung ein:

```text
Hänge das Repository n9gkgrg4gd-creator/geschichte an (push), lies .claude/commands/ausbauen.md und führe genau diesen Ausbau-Durchgang ohne Rückfragen aus. Nichts erfinden; auf main pushen; am Ende kurzer Bericht auf Deutsch.
```

### Kapitel und Verzweigungen

- `kapitel.js` enthält die Teilabschnitte. `ue` ist die übergeordnete Epoche oder das übergeordnete Kapitel – so wächst ein Baum beliebiger Tiefe.
- `k` sammelt „Widerlegt & umstritten“: `[verbreitete Annahme, Forschungsbefund]`.
- `q` verknüpft Belege als `"Autor Jahr"` mit den Literaturlisten aller Bereiche.
- Bilder: Eintrag in `bilder.js`, dann `node lade-bilder.js` (nur freie Lizenzen von Wikimedia Commons, Nachweis in `bilder/nachweis.js`).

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
| 2026-12-21 | Kapitelbaum eingeführt: 47 Teilabschnitte (9 Unterkapitel zweiter Ebene, u. a. Hanse, Westfälischer Frieden, Wiener Kongress, Algerienkrieg), rund 6.750 Wörter, 76 Einträge „Widerlegt & umstritten“; Bilderverzeichnis und Ladeskript; Kurzbefehl `/ausbauen`. Bilder noch nicht geladen (Wikimedia im Netzwerk gesperrt). |
| 2026-12-21 | OpenAlex: 42 Werke für 14 Kapitel recherchiert (40 neu in den Epochen-Literaturlisten), 28 neue belegte Absätze; Kapitel jetzt rund 8.400 Wörter. Bereich „Vertiefung aus der Forschung“ für Epochen, Länder, Politik und Biografien angelegt. |
| 2026-12-21 | Epochen: Vertiefungstexte für alle 11 Epochen (rund 2.300 Wörter, 129 Belege); 39 weitere OpenAlex-Werke – jede Epoche hat jetzt mindestens 10 Werke. |
| 2026-12-21 | Länder: Vertiefungstexte für alle 14 Länder; 116 OpenAlex-Werke – jedes Land hat jetzt mindestens 10 Werke. Belegprüfung `pruefe-belege.js`. |
| 2026-12-21 | Biografien (Ramses II., Jeanne d’Arc, Gutenberg, Kolumbus) und Politik (Staatsformen, Imperien): Vertiefungstexte und OpenAlex-Literatur. Werke dürfen jetzt in mehreren Bereichen stehen. |
| 2026-12-21 | Politik: Vertiefungstexte für alle 8 Themen; 139 Werke aus OpenAlex (18–20 je Thema). |
| 2026-12-21 | Biografien: Vertiefungstexte für alle 30 Personen; 230 neue OpenAlex-Werke (26 Personen mit 10, 4 mit 9 Werken). Politik-Nachtrag: alle 8 Themen mit 20 Werken. Belege können ein Titelstichwort tragen, z. B. `[[Pflanze 1990 (Consolidation)]]`. |
| 2026-12-22 | Kapitel: 22 weitere Kapitel mit je zwei OpenAlex-belegten Absätzen (66 Werke), Biografien: alle 30 Personen mit mindestens 10 Werken. |
| 2026-12-22 | Kapitel: letzte 11 Kapitel mit OpenAlex-belegten Absätzen (33 Werke) – alle 47 Kapitel haben jetzt Forschungsabsätze mit Belegen. |
| 2026-12-30 | Neue Regel, erster Durchgang: 10 Kapitel (1848, Renaissance, Französische Revolution, Erster Weltkrieg, Industrialisierung, Punische Kriege, Absolutismus/Aufklärung, Reformation, Hellenismus, Frankenreich) mit je 600–650 neuen Wörtern und je 10 neuen OpenAlex-Quellen (100 Werke), 16 neue Einträge unter „Widerlegt & umstritten“. 37 Kapitel in der Warteschlange. |
| 2026-12-30 | Literaturlisten („Forschung“, „Belege“) aus den Kapitel- und Eintragsseiten entfernt – Belege bleiben im Text anklickbar. Neues Dashboard `dashboard.html` mit Zeitstrahl, Sinnbildern, Statistiken und Texten je Epoche; Ausbau-Stand jetzt in `ausbau-stand.js`. |
| 2026-12-31 | Ausbau nach Regel: Bauernkrieg, Mesopotamien, Zwei deutsche Staaten, Entdeckungen, Investiturstreit, Zweiter Weltkrieg, Zusammenbruch um 1200 v. Chr., Schwarzer Tod, Römische Republik, Weimarer Republik – je 603–629 neue Wörter und 10 neue OpenAlex-Quellen (100 Werke), 28 neue Widerlegt-Einträge. |
| 2026-12-31 | Großer Ausbau, Runde 1: alle 11 Epochen mit je 2.190–2.340 neuen Wörtern und 15 neuen OpenAlex-Quellen (165 Werke) in der „Vertiefung aus der Forschung“. Stand: 11 von 110 Einträgen. Neu: `generiere-dashboard-komplett.js`. |
| 2027-01-01 | Großer Ausbau, Runde 2: 12 Kapitel (Altsteinzeit bis Frankenreich) mit je 2.240–2.360 neuen Wörtern, 15 neuen Quellen und 3 Widerlegt-Einträgen. Stand: 23 von 110 Einträgen. Dashboard mit Kennzahl zum großen Ausbau. |
