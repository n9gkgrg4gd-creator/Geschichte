---
title: "Schema & Konventionen"
type: schema
---

# Schema & Konventionen

Dieses Wiki wird aus [`daten.js`](../daten.js) gespeist (Arrays `EPOCHEN` und `FORSCHUNG`). `daten.js`, `index.html`, `README.md`, `epochen/` und `generiere-markdown.js` sind die Quellschicht und werden vom Wiki nie verändert. Zurück zur [Startseite](index.md).

## Ordner und Seitentypen

Die Ordner sind deutsch benannt; sie entsprechen den Standardtypen des Wiki-Formats:

| Ordner | `type` | entspricht | Inhalt |
| --- | --- | --- | --- |
| `epochen/` | `epoch` | (zusätzlicher Typ) | je Epoche eine Seite: Überblick, Merkmale, Weltblick, Ereignisse, Köpfe & Funde, Begriffe, Forschung |
| `personen/` | `entity` | `entities/` | je Kopf oder Fund eine Seite; `subtype`: `person`, `fund` oder `menschenart` |
| `begriffe/` | `concept` | `concepts/` | je Begriff eine Seite |
| `quellen/` | `source` | `sources/` | je Studie aus `FORSCHUNG` eine Seite |

Navigationsdateien: `index.md` (Katalog und Register), `log.md` (nur vorne ergänzen), `overview.md` (Synthese), `config.md`.

## Frontmatter

- Alle Seiten: `title`, `slug`, `type`, `tags`, `original_file`.
- `epoch`: zusätzlich `reihenfolge`, `zeitraum`, `von`, `bis` (negativ = v. Chr.), `related_entities`, `related_concepts`, `related_sources`.
- `entity`: `subtype`, `epoche`, `daten`, `related_sources`, `related_entities`, `related_concepts`.
- `concept`: `epoche`, `related_sources`, `related_entities`, `related_concepts`.
- `source`: `date_ingested`, `authors`, `year`, `journal`, `url`, `epoche`, `related_concepts`, `related_entities`.
- Verweise im Frontmatter stehen als Pfad-Slug relativ zu `wiki/` ohne Endung, z. B. `begriffe/reformation`.

## Links

- Im Text werden relative Markdown-Links verwendet (`[Reformation](../begriffe/reformation.md)`). Sie funktionieren auf GitHub und in Obsidian.
- Slugs: Kleinbuchstaben, Bindestriche, Umlaute transkribiert (ä → ae, ß → ss). Abweichend von der Konvention „nachname-vorname“ folgen Personen-Slugs dem Namen, wie er in `daten.js` steht (z. B. `karl-der-grosse`, `martin-luther`), weil viele historische Namen keinen Nachnamen haben.
- Querverweise zwischen Personen und Begriffen gibt es nur, wenn der Text in `daten.js` sie trägt. Jeder Querverweis nennt seinen **Beleg** (Zitat aus `daten.js`). Zusätzlich führt jede Seite unter „Kontext der Epoche“ alle Köpfe und Begriffe derselben Epoche auf; das ist eine Navigationshilfe und keine inhaltliche Aussage.
- „Erwähnungen in der Wissensdatenbank“ listet wörtliche Fundstellen aus Überblick, Merkmalen, Weltblick und Ereignissen aller Epochen.

## Callouts

- `> [!contradiction]` – widersprüchliche Aussagen (z. B. Studien, die `daten.js` selbst als Gegenposition kennzeichnet).
- `> [!outdated]`, `> [!gap]`, `> [!deprecated]` – wie im Standardformat. Seiten werden nie gelöscht.
