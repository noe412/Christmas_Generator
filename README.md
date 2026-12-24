<p align="center">
  <img src="docs/assets/banner.svg" alt="Christmas Gift Generator" width="100%" />
</p>

<p align="center">
  <a href="https://github.com/noe412/Christmas_Generator/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/noe412/Christmas_Generator/actions/workflows/ci.yml/badge.svg" /></a>
  <a href="https://github.com/noe412/Christmas_Generator/actions/workflows/deploy.yml"><img alt="Deploy" src="https://github.com/noe412/Christmas_Generator/actions/workflows/deploy.yml/badge.svg" /></a>
  <a href="https://github.com/noe412/Christmas_Generator/actions/workflows/codeql.yml"><img alt="CodeQL" src="https://github.com/noe412/Christmas_Generator/actions/workflows/codeql.yml/badge.svg" /></a>
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-blue.svg" /></a>
  <img alt="TypeScript strict" src="https://img.shields.io/badge/TypeScript-strict-3178c6.svg" />
</p>

<p align="center">
  <b>Faire, festliche Zufallsauslosung, wer dieses Jahr die Geschenke verteilt.</b><br />
  100 % im Browser · keine Server · keine Tracker · präsentationsfertig für Beamer &amp; TV.
</p>

<p align="center">
  <a href="https://noe412.github.io/Christmas_Generator/"><b>▶ Live-Demo</b></a> ·
  <a href="https://noe412.github.io/Christmas_Generator/v2/"><b>✨ Vorschau Version 2.0</b></a> ·
  <a href="docs/USER_GUIDE.md">Benutzerhandbuch</a> ·
  <a href="docs/ARCHITECTURE.md">Architektur</a> ·
  <a href="docs/DEPLOYMENT.md">Deployment</a>
</p>

---

## Versionen

| Version                          | Stand    | Adresse                                            | Branch                                                                                                              |
| -------------------------------- | -------- | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| 1.1 (diese README)               | stabil   | <https://noe412.github.io/Christmas_Generator/>    | `main`                                                                                                              |
| **2.0** – Cozy Winter Wonderland | Vorschau | <https://noe412.github.io/Christmas_Generator/v2/> | [`claude/christmas-generator-v2`](https://github.com/noe412/Christmas_Generator/tree/claude/christmas-generator-v2) |

Version 2.0 bringt ein komplett neues Design (animierter Kamin, Weihnachtsbaum, Panoramafenster mit Weihnachtsmann), eine Offline-App und Runden. Dokumentation und Changelog dazu liegen im 2.0-Branch.

## Screenshots

| Einrichtung                                 | Ergebnis                                        |
| ------------------------------------------- | ----------------------------------------------- |
| ![Setup](docs/assets/screenshot-setup.webp) | ![Gewinner](docs/assets/screenshot-winner.webp) |

## Features

- 🎲 **Faire Auslosung** – Web Crypto API mit Rejection Sampling, kein Modulo-Bias.
- 🔁 **Jede Person genau einmal** – Gewinner werden automatisch aus dem Pool entfernt.
- 💾 **Persistenz & Austausch** – Liste bleibt lokal gespeichert; Import/Export als JSON.
- 🖼️ **Slideshow** – eigene Fotos im verzierten Bilderrahmen, Auto-Wechsel und manuelle Navigation.
- 🖥️ **Präsentationsmodus** – Vollbild mit automatischer Skalierung auf jede Bildschirmgröße.
- 🎵 **Jingles** – zufälliger Weihnachtssound während der Auslosung.
- ⌨️ **Tastatursteuerung** – Start mit `Enter` / `Leertaste`.
- ♿ **Barrierearm** – Labels, Live-Regionen, Fokus-Styles, `prefers-reduced-motion`.
- 🔒 **Privacy by Design** – strikte CSP, selbst gehostete Schriften, keine externen Requests.

## Ablauf

![Ablauf](docs/assets/user-flow.svg)

## Schnellstart

```bash
git clone https://github.com/noe412/Christmas_Generator.git
cd Christmas_Generator
npm ci
npm run dev
```

Anschließend <http://localhost:8080> öffnen. Voraussetzung: Node.js 26 LTS (empfohlen, siehe `.nvmrc`), mindestens 22.12.

## Scripts

| Befehl                  | Beschreibung                              |
| ----------------------- | ----------------------------------------- |
| `npm run dev`           | Entwicklungsserver mit HMR                |
| `npm run build`         | Typecheck + Production-Build nach `dist/` |
| `npm run preview`       | Production-Build lokal ausliefern         |
| `npm test`              | Unit- & Integrationstests (Vitest)        |
| `npm run test:coverage` | Tests mit Coverage-Report                 |
| `npm run lint`          | ESLint (0 Warnungen erlaubt)              |
| `npm run typecheck`     | TypeScript im `strict`-Modus              |
| `npm run format`        | Code mit Prettier formatieren             |
| `npm run ci`            | Komplette Pipeline wie in GitHub Actions  |

## Tech-Stack

| Bereich     | Technologie                                            |
| ----------- | ------------------------------------------------------ |
| Framework   | React 18 · TypeScript (strict)                         |
| Build       | Vite 7 · SWC                                           |
| Styling     | Tailwind CSS 4 · Radix Slot · class-variance-authority |
| Icons/Fonts | lucide-react · @fontsource (self-hosted)               |
| Qualität    | Vitest · Testing Library · ESLint · Prettier · CodeQL  |
| Delivery    | GitHub Actions · GitHub Pages · Dependabot             |

## Architektur

![Architektur](docs/assets/architecture.svg)

Details: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) · Konfiguration: [docs/CONFIGURATION.md](docs/CONFIGURATION.md)

## Sicherheit & Datenschutz

Die Anwendung verarbeitet Daten ausschließlich lokal im Browser. Es gibt kein Backend, keine Cookies und kein Tracking. Sicherheitslücken bitte gemäß [SECURITY.md](SECURITY.md) melden.

## Mitwirken

Beiträge sind willkommen – siehe [CONTRIBUTING.md](CONTRIBUTING.md). Änderungen werden im [CHANGELOG](CHANGELOG.md) dokumentiert.

## Lizenz

Veröffentlicht unter der [MIT-Lizenz](LICENSE). Für Medien in `src/assets/` (Bild, Sounds) gelten ggf. eigene Rechte – siehe [docs/ASSETS.md](docs/ASSETS.md).
