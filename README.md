# Handwerker & Blitz

Mehrsprachiger, mehrseitiger statischer Website-Ordner für GitHub Pages **project site**.

## Wichtig zu den Pfaden

Dieses Projekt ist für eine GitHub-Pages-Project-Site gebaut. Deshalb verwenden alle Dateien **nur relative Pfade** wie `./assets/...` oder `../assets/...` und **keine** absoluten Pfade mit `/assets/...`.

## Deployment auf GitHub Pages

1. Repository auf GitHub anlegen.
2. Den kompletten Projektordner in das Repository hochladen.
3. In GitHub unter **Settings → Pages** als Quelle den Hauptbranch wählen.
4. Ordner `/root` veröffentlichen.
5. Nach dem Build die Project-Site-URL testen, zum Beispiel `https://USERNAME.github.io/REPO/`.

## Domain `blitzhandwerk.de` verbinden

1. In GitHub Pages unter **Custom domain** `blitzhandwerk.de` eintragen.
2. Beim Domain-Anbieter die nötigen DNS-Einträge für GitHub Pages setzen.
3. Nach der Umstellung `sitemap.xml`, `robots.txt` und gegebenenfalls Analytics-Domain prüfen.

## Google-Bewertungen ersetzen

In `assets/config.js` steht aktuell ein Platzhalter in `reviewUrl`.
Dort die echte URL des Google-Business-Profils eintragen.

## Analyse einschalten

Standardmäßig ist keine Analyse aktiv.
Zum Einschalten in `assets/config.js` unter `analytics`:

- `enabled: true`
- `provider: 'umami'` oder `provider: 'plausible'`
- `scriptUrl` eintragen
- je nach Anbieter `websiteId` oder `domain` ergänzen

## Formspree

Das Kontaktformular sendet an den bereits hinterlegten Endpoint in `assets/config.js`.

## PWA

- `manifest.webmanifest` ist eingebunden.
- `sw.js` cached die wichtigsten Seiten und Assets.

## Sprachen und Themes

- Sprachen: DE / RU / EN
- Standard: DE
- Theme: Light / Dark / System
- Sprache und Theme werden in `localStorage` gespeichert.
