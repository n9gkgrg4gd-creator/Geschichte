---
description: Geschichts-Datenbank ausbauen – mehr Text, neue Verzweigungen, neue Quellen, Bilder, Widerlegtes
argument-hint: "[Schwerpunkt, z. B. Antike, Polen, Bismarck – leer = automatisch]"
---

# Täglicher Ausbau der Wissensdatenbank Geschichte

Führe einen vollständigen Ausbau-Durchgang für diese Datenbank durch. Schwerpunkt: **$ARGUMENTS**. Ist kein Schwerpunkt angegeben, wählst du ihn selbst nach `node abdeckung.js 10`, also die schwächsten Stellen zuerst. Grundlage ist `PFLEGE.md`; lies die Datei zuerst. Arbeite auf Deutsch.

## 0. Stand holen

- `git pull` auf `main`.
- `node abdeckung.js 10` ausführen und den Ausgangsstand notieren: Kapitel, Wörter, Studien, Bilder.

## 1. Text ausbauen (Schwerpunkt des Durchgangs)

- **Bestehende Kapitel vertiefen:** Die 3–4 kürzesten Kapitel in `kapitel.js`, oder die des Schwerpunkts, um je 1–3 Absätze erweitern, mit Ursachen, Abläufen, Folgen, Alltag, Wirtschaft und Kultur. Ziel sind mindestens 250 Wörter je Kapitel.
- **Neue Verzweigungen:** 2–3 neue Unterkapitel anlegen. Feld `ue` = Kapitel-id, damit der Baum tiefer wird; oder `ue` = Epochen-id für einen fehlenden Teilabschnitt. Jedes neue Kapitel bekommt `id`, `n`, `d`, `t` (mindestens 2 Absätze), `k` und `q`.
- **Widerlegt & umstritten:** In jedem bearbeiteten Kapitel mindestens einen Eintrag `[Verbreitete Annahme, Forschungsbefund]` ergänzen. Mythen, die die Forschung widerlegt hat, und offene Debatten mit beiden Positionen. Nur Befunde, die gesichert sind oder in der Literatur der Datenbank stehen.
- **Vorhandene Quellen nutzen:** Passende Werke aus den `FORSCHUNG`-Blöcken im Text auswerten und als `q: ["Autor Jahr"]` verknüpfen. Der Beleg muss eindeutig auf genau ein Werk passen. Prüfen mit:

  ```bash
  node -e 'require("./generiere-markdown.js")'
  ```

  Danach in der Webseite prüfen, ob der Link erscheint.
- Bei Bedarf auch Länder (`laender.js`), Politik (`politik.js`) und Biografien (`biografien.js`) um Stationen, Begriffe und Lebensstationen erweitern.

## 2. Neue Quellen einbeziehen

- Für die bearbeiteten Kapitel und die Einträge mit der wenigsten Literatur 5–10 neue wissenschaftliche Werke suchen. Bevorzugt deutschsprachige; Fachartikel, Monographien, wissenschaftliche Biografien.
- Werkzeuge: Consensus (falls Kontingent), die Websuche (Verlage, Bibliothekskataloge, DNB, H-Soz-Kult, Perlentaucher), die Plugins research-superpowers (literature-scout) und research-desk (Prüfung), falls erreichbar.
- **Nichts erfinden:** Titel, Autor, Jahr und Verlag oder Zeitschrift müssen in einem Suchergebnis gesehen worden sein. Keine Rezension statt des Buches, keine selbst gebildeten DOIs. Kernaussage auf Deutsch in einem Satz, nur aus Abstract oder Verlagstext.
- Einsortieren je Bereich:

  ```bash
  node ergaenze-literatur.js <epochen|laender|politik|biografien> datei.json
  ```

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
- Welche Kapitel vertieft wurden und welche neu sind.
- Neue Quellen.
- Neu widerlegte Annahmen.
- Probleme, z. B. gesperrte Quellen oder unsichere Angaben.
