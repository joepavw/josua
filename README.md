# Josua Rahn · Astro-Website

Responsive persönliche Website mit Astro, TypeScript und eigenem CSS. Creme, Waldgrün und geometrische Illustrationen, ohne externe Schriftarten, Tracking oder clientseitiges JavaScript.

## Lokal starten

Node.js 22.12+ (oder aktuelles Node.js 24 LTS) und npm verwenden.

```sh
npm install
npm run dev
```

## Inhalte anpassen

Name, Texte, Interessen, Projekte und E-Mail stehen in `src/data/site.ts`. Die Inhalte sind ausdrücklich Beispiele, keine bestätigte Biografie. Sobald `email` ausgefüllt ist, erscheint ein funktionierender E-Mail-Link statt des Kontaktplatzhalters.

Vor der öffentlichen Nutzung die tatsächlichen Betreiber- und Datenschutzangaben in `src/pages/impressum.astro` und `src/pages/datenschutz.astro` ergänzen. Anschließend `isTemplate` auf `false` setzen, um die Hinweise und `noindex, nofollow` zu entfernen.

## Build und Veröffentlichung

```sh
npm run build
npm run preview
```

Der Ordner `dist/` enthält die statische Website. Dessen **Inhalt** auf den Webspace hochladen, nicht den Quellcode. Es wird kein Node.js auf dem Webserver benötigt. Die GitHub Action prüft den Build bei Push und Pull Request; eine automatische FTP-Veröffentlichung ist noch nicht eingerichtet.

Standardmäßig ist die Website für eine eigene Domain oder Subdomain (`/`) konfiguriert. Für eine Veröffentlichung unter `https://joepavw.github.io/josua/` mit `BASE_PATH=/josua/ npm run build` bauen und GitHub Pages separat einrichten. Alle internen Seiten- und Favicon-Links berücksichtigen diesen Basispfad.

## Aufbau

- `src/data/site.ts`: zentral bearbeitbare Inhalte
- `src/pages/`: Startseite, Impressum und Datenschutz
- `src/layouts/Layout.astro`: Metadaten und gemeinsames HTML
- `src/styles/global.css`: responsive Darstellung
- `public/favicon.svg`: eigenes JR-Favicon

## Gestaltung und Bedienung

Semantische Bereiche, sichtbare Tastaturfokusse, Sprunglink und reduzierte Bewegung nach Systemeinstellung. Alle Navigationselemente führen zu vorhandenen Abschnitten oder Seiten. Projekteinträge sind als Beispiele gekennzeichnet und enthalten keine leeren Schaltflächen.
