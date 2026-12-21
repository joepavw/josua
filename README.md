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

Der Ordner `dist/` enthält die statische Website. Es wird kein Node.js auf dem Webserver benötigt. Die GitHub Action prüft den Build bei Push und Pull Request. Änderungen auf `main` werden nach erfolgreichem Build automatisch veröffentlicht.

Die Website ist für `https://new.josua-rahn.com/` konfiguriert. Der Betreiber hat bestätigt, dass der FTP-Zugang direkt auf das Verzeichnis dieser Subdomain zeigt. Deshalb ist das Uploadziel `./` relativ zum FTP-Login. Ein anderer Ordner lässt sich über die Repository-Variable `FTP_SERVER_DIR` oder beim manuellen Start angeben (immer mit abschließendem `/`).

Benötigte GitHub Actions Secrets: `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`. Die Verbindung nutzt FTPS mit strenger Zertifikatsprüfung und Port 21. Abweichende Servereinstellungen können über die Repository-Variablen `FTP_PROTOCOL` und `FTP_PORT` angegeben werden. Der Workflow lädt ausschließlich `dist/` hoch und verwendet kein vollständiges Leeren des Zielverzeichnisses. Die Datei `.josua-deploy-state.json` merkt sich die zuvor veröffentlichten Dateien.

## Aufbau

- `src/data/site.ts`: zentral bearbeitbare Inhalte
- `src/pages/`: Startseite, Impressum und Datenschutz
- `src/layouts/Layout.astro`: Metadaten und gemeinsames HTML
- `src/styles/global.css`: responsive Darstellung
- `public/favicon.svg`: eigenes JR-Favicon

## Gestaltung und Bedienung

Semantische Bereiche, sichtbare Tastaturfokusse, Sprunglink und reduzierte Bewegung nach Systemeinstellung. Alle Navigationselemente führen zu vorhandenen Abschnitten oder Seiten. Projekteinträge sind als Beispiele gekennzeichnet und enthalten keine leeren Schaltflächen.
