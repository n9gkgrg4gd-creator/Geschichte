# Geschichte

Eine Wissensdatenbank über die Weltgeschichte, geordnet nach Epochen – von der Urgeschichte bis zur Gegenwart.

- **Webseite:** `index.html` im Browser öffnen – mit Suche, Filtern und Zeitschichten.
- **Markdown:** eine Datei je Epoche im Ordner [`epochen/`](epochen/).
- **Wiki:** verlinkte Seiten zu allen Epochen, Personen, Begriffen und Studien unter [`wiki/`](wiki/index.md).
- **Forschung:** zu jeder Epoche 5–6 begutachtete Fachstudien, auch deutschsprachige, gefunden über [Consensus](https://consensus.app).

## Epochen

| # | Epoche | Zeitraum |
| --- | --- | --- |
| 1 | [Ur- und Frühgeschichte](epochen/01-urgeschichte.md) | ca. 2,6 Mio. – ca. 3200 v. Chr. |
| 2 | [Frühe Hochkulturen](epochen/02-hochkulturen.md) | ca. 3200 – ca. 800 v. Chr. |
| 3 | [Antike](epochen/03-antike.md) | ca. 800 v. Chr. – ca. 500 n. Chr. |
| 4 | [Frühmittelalter](epochen/04-fruehmittelalter.md) | ca. 500 – 1050 |
| 5 | [Hochmittelalter](epochen/05-hochmittelalter.md) | ca. 1050 – 1250 |
| 6 | [Spätmittelalter](epochen/06-spaetmittelalter.md) | ca. 1250 – 1500 |
| 7 | [Frühe Neuzeit](epochen/07-fruehe-neuzeit.md) | ca. 1500 – 1789 |
| 8 | [Zeitalter der Revolutionen](epochen/08-revolutionen.md) | 1789 – 1914 |
| 9 | [Zeitalter der Weltkriege](epochen/09-weltkriege.md) | 1914 – 1945 |
| 10 | [Kalter Krieg](epochen/10-kalter-krieg.md) | 1945 – 1991 |
| 11 | [Zeitgeschichte seit 1991](epochen/11-gegenwart.md) | 1991 – heute |

## Inhalte bearbeiten

Alle Inhalte stehen in `daten.js`. Nach Änderungen die Markdown-Dateien neu erzeugen:

```bash
node generiere-markdown.js
node generiere-wiki.js daten.js wiki 2026-12-20
node pruefe-wiki.js wiki
```

Epochengrenzen sind Hilfskonstruktionen; die Gliederung folgt der in Deutschland üblichen, europäisch geprägten Periodisierung. Frühe Daten sind Näherungswerte.
