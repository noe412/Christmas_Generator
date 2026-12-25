# Changelog

Alle relevanten Änderungen werden hier dokumentiert. Format nach [Keep a Changelog](https://keepachangelog.com/de/1.1.0/), Versionierung nach [SemVer](https://semver.org/lang/de/).

## [Unreleased] – 2.0.0

Vorschau unter <https://noe412.github.io/Christmas_Generator/v2/>; die stabile Version 1.1 bleibt unter <https://noe412.github.io/Christmas_Generator/>.

### Hinzugefügt

- **Cozy Winter Wonderland** – neues Design als eigene SVG/CSS-Illustration: animierter Kamin (Flammen, Glut, Kerzen, Strümpfe), geschmückter Weihnachtsbaum auf Baumdecke mit Geschenken, Lichterkette und ein großes Panoramafenster mit Vorhängen, Polarlicht, Sternschnuppen, Bergen, Tannenwald und Hütte mit rauchendem Schornstein.
- Weihnachtsmann mit Rentierschlitten, der regelmäßig vorbeifliegt.
- Schneemann im Fenster, der winkt und bei jedem Gewinner jubelt (Hüpfer, Arme hoch, Hut-Salto).
- Dichter Schneefall in drei Tiefenebenen vor dem Fenster, dezenter im Raum; Schnee liegt auf Bühne und Werkzeugleiste und lässt sich per Klick abschütteln.
- Schneepflug: Am unteren Bildschirmrand wächst eine Schneewehe, die ein Räumwagen regelmäßig wegschiebt.
- Moderne Oberfläche: Milchglas-Bühne, schwebende Werkzeugleiste, Einstellungs-Schublade mit Tabs, Fortschrittsbalken beim Mischen, goldener Gewinnername mit Konfetti.
- Runden: Liste „Already drawn“ und „New round“; Gezogene werden gespeichert.
- Schalter für Ton und Animationen (beide gespeichert); Animationen folgen standardmäßig „Bewegung reduzieren“ des Systems.
- Offline-App (PWA): installierbar, nach dem ersten Besuch ohne Internet nutzbar; „Install“-Button und Offline-Anzeige.
- Acht neue Sounds (insgesamt 17): vier von Freesound, vier von Pixabay; Quellen und Lizenzen in `docs/ASSETS.md`. Einer davon ist ein Filmdialog-Clip mit zweifelhafter Freigabe, siehe dort.
- Schriften Fraunces und Inter (selbst gehostet).

### Geändert

- **Grummel, der Winter-Troll** (eigene Figur): erscheint bei jeder 5. Auslosung und nach 3 Minuten Ruhe mit einem von fünf Streichen (Geschenkedieb, Gesicht am Fenster, Lichterketten-Sabotage, Rußwolke im Kamin, Möchtegern-Gewinner); drei CC0-Geräusche; abschaltbar.
- Präsentationsmodus ohne Skalierungs-Hack: kompakte Bühne unten, das Fenster bleibt sichtbar, Steuerung oben rechts.
- Für Tablets und Fernseher optimiert: Die Höhen passen sich der Bildschirmhöhe an (iPad im Querformat, auch mit Safari-Leiste, ohne Scrollen); Fotos in der Slideshow werden vollständig statt beschnitten gezeigt; Vollbild auch auf älteren iPadOS-Versionen.
- Design-Tokens nativ in Tailwind 4 (`@theme`); `tailwind.config.ts` entfällt.
- Abhängigkeiten: React 19, lucide-react 1.x, ESLint 10 und aktuelle Minor-/Patch-Versionen.
- Animationen laufen überwiegend auf der Grafikkarte (Ebenen statt Neuzeichnen, Schnee als Kachel-Schichten); gemessen rund ⅔ weniger Arbeit im Hauptthread als im ersten Entwurf.

### Entfernt

- Hintergrundfoto (durch die Code-Illustration ersetzt), alte Schriften und nicht mehr benötigte Komponenten (`FitToViewport`, `AppHeader`, `Card`).

## [1.1.0] – 2026-11-18

### Hinzugefügt

- `docs/ASSETS.md`: Herkunft und Lizenzstatus der Medien dokumentiert.
- Tests für `useSlideshow`.

### Geändert

- Laufzeit auf Node.js 26 LTS umgestellt (`.nvmrc`, CI, Deployment) und `@types/node` auf 26 angehoben; Mindestversion 22.12.
- Upgrade auf Tailwind CSS 4 (Vite-Plugin statt PostCSS) und tailwind-merge 3; `tailwindcss-animate`, `autoprefixer` und `postcss` entfallen.
- Upgrade auf eslint-plugin-react-hooks 7; Hooks an die neuen Regeln angepasst (keine Ref-Zuweisungen im Render, kein synchrones `setState` in Effects).
- GitHub Actions aktualisiert (checkout v7, setup-node v7, codeql-action v4, upload-pages-artifact v5, deploy-pages v5).

### Entfernt

- Versehentlich eingecheckte `*.tsbuildinfo`-Build-Artefakte.

## [1.0.0] – 2026-11-18

### Hinzugefügt

- Modulare Architektur: reine Logik (`src/lib`), Hooks (`src/hooks`), UI-Komponenten (`src/components`), zentrale Konfiguration (`src/config.ts`).
- Kryptografisch faire, unverzerrte Auslosung über die Web Crypto API.
- Eingabevalidierung und Limits (Namenslänge, Listengröße, Import- und Bildgröße).
- Unit- und Integrationstests (Vitest, Testing Library), Coverage-Report.
- CI-Pipeline (Format, Lint, Typecheck, Tests, Build, `npm audit`), CodeQL, Dependabot.
- Content-Security-Policy im Production-Build; selbst gehostete Schriften (keine Drittanbieter-Requests).
- Barrierefreiheit: Labels, `aria-live`-Ansagen, Fokus-Styles, `prefers-reduced-motion`.
- ErrorBoundary, Logo, Favicon, Projektgrafiken und vollständige Dokumentation.
- MIT-Lizenz, Security Policy, Contributing Guide, Issue-/PR-Templates.

### Geändert

- Upgrade auf Vite 7 / Vitest 5; TypeScript `strict`-Modus aktiviert.
- Schneefall-Animation über `transform` statt `top` (GPU-beschleunigt, kein Layout-Thrashing).
- Slideshow-Bilder als Object-URLs statt Base64 (deutlich geringerer Speicherbedarf, sauberes Freigeben).
- JS-Bundle von 327 kB auf ca. 195 kB reduziert.

### Behoben

- Dreifach gerenderter „Beenden“-Button im Präsentationsmodus.
- Mehrfachstart der Auslosung per Tastatur während einer laufenden Auslosung.
- Enter/Leertaste auf fokussierten Buttons löste zusätzlich die Auslosung aus.
- Gewinnername ohne Slideshow (weiß auf weiß) nicht lesbar.
- Fehlende Schriftdateien und Favicon (404-Requests).

### Entfernt

- 46 ungenutzte UI-Komponenten, Router, React Query, Toast-Systeme und ca. 135 ungenutzte npm-Pakete.
- Generator-Reste (`lovable-tagger`, `bun.lockb`, Platzhalter-Dateien, Debug-Schritte im Deployment).
