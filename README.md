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
  <a href="https://noe412.github.io/Christmas_Generator/v2/"><b>▶ Version 2.0 öffnen</b></a> ·
  <a href="https://noe412.github.io/Christmas_Generator/">Version 1.1</a> ·
  <a href="docs/USER_GUIDE.md">Benutzerhandbuch</a> ·
  <a href="docs/ARCHITECTURE.md">Architektur</a> ·
  <a href="docs/DEPLOYMENT.md">Deployment</a>
</p>

---

## Versionen

| Version                          | Stand               | Adresse                                            | Branch                          |
| -------------------------------- | ------------------- | -------------------------------------------------- | ------------------------------- |
| **2.0** – Cozy Winter Wonderland | Vorschau, in Arbeit | <https://noe412.github.io/Christmas_Generator/v2/> | `claude/christmas-generator-v2` |
| 1.1                              | stabil              | <https://noe412.github.io/Christmas_Generator/>    | `main`                          |

Beide Adressen funktionieren auf jedem Gerät im Browser. Version 2.0 lässt sich außerdem als App installieren und offline nutzen (siehe [Benutzerhandbuch](docs/USER_GUIDE.md#als-app-installieren--offline-nutzen)). Änderungen am 2.0-Branch erscheinen nach grüner CI automatisch unter `/v2/`.

## Screenshots

![Gemütliches Wohnzimmer mit Kamin und Weihnachtsbaum](docs/assets/screenshot-stage.webp)

| Gewinner                                        | Einrichtung                                 | Mobil                                                                    |
| ----------------------------------------------- | ------------------------------------------- | ------------------------------------------------------------------------ |
| ![Gewinner](docs/assets/screenshot-winner.webp) | ![Setup](docs/assets/screenshot-setup.webp) | <img src="docs/assets/screenshot-mobile.webp" width="200" alt="Mobil" /> |

## Features

- 🔥 **Cozy Winter Wonderland** – animierter Kamin mit Glut und Kerzen, geschmückter Baum mit Lichterkette, großes Panoramafenster mit Bergen, Polarlicht, Hütte und Schneefall – komplett als eigene SVG/CSS-Illustration.
- 🛷 **Weihnachtsmann** – fliegt regelmäßig mit seinem Rentierschlitten am Fenster vorbei.
- ❄️ **Schnee abschütteln** – ein Klick auf den Schnee lässt Bühne oder Werkzeugleiste wackeln; der Schnee rieselt herunter und setzt sich langsam neu.
- ✨ **Animationen an/aus** – folgt der System-Einstellung „Bewegung reduzieren“, lässt sich aber per Schalter überstimmen.
- ⛄ **Schneemann & Schneepflug** – ein winkender Schneemann im Fenster, der bei jedem Gewinner jubelt (Hüpfer, Arme hoch, Hut-Salto); am Bildschirmrand sammelt sich Schnee, den ab und zu ein kleiner Räumwagen wegschiebt.
- 📲 **Offline-App (PWA)** – installierbar auf Desktop, Android und iOS; nach dem ersten Besuch komplett ohne Internet nutzbar.
- 🎲 **Faire Auslosung** – Web Crypto API mit Rejection Sampling, kein Modulo-Bias.
- 🔁 **Runden** – Gezogene landen unter „Already drawn“; „New round“ legt alle zurück in den Hut.
- 🎉 **Großer Auftritt** – Namens-Shuffle mit Fortschrittsbalken, goldener Gewinnername und Konfetti.
- 💾 **Persistenz & Austausch** – Teilnehmer, Runde und Ton-Einstellung bleiben lokal gespeichert; Import/Export als JSON.
- 🖼️ **Slideshow** – eigene Fotos laufen hinter der Auslosung.
- 👹 **Grummel, der Winter-Troll** – taucht ab und zu auf und treibt einen von fünf Streichen (abschaltbar).
- 🖥️ **Präsentationsmodus** – Vollbild mit großer Bühne und kompakter Steuerung; für iPad und Übertragung auf den Fernseher optimiert (siehe [Anleitung](docs/USER_GUIDE.md#vom-ipad-auf-den-fernseher)).
- 🎵 **Jingles** – zufällig einer von 17 Weihnachtssounds, per Klick stummschaltbar.
- ⌨️ **Tastatursteuerung** – Start mit `Enter` / `Leertaste`.
- ♿ **Barrierearm** – fokussierbare Schublade (Radix Dialog), Live-Regionen, `prefers-reduced-motion`.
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

| Bereich     | Technologie                                                   |
| ----------- | ------------------------------------------------------------- |
| Framework   | React 19 · TypeScript (strict)                                |
| Build       | Vite 7 · SWC · Node.js 26 LTS                                 |
| Styling     | Tailwind CSS 4 · Radix Dialog/Slot · class-variance-authority |
| Icons/Fonts | lucide-react · Fraunces & Inter (@fontsource, self-hosted)    |
| Qualität    | Vitest · Testing Library · ESLint 10 · Prettier · CodeQL      |
| Delivery    | GitHub Actions · GitHub Pages · Dependabot                    |

## Architektur

![Architektur](docs/assets/architecture.svg)

Details: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) · Konfiguration: [docs/CONFIGURATION.md](docs/CONFIGURATION.md)

## Sicherheit & Datenschutz

Die Anwendung verarbeitet Daten ausschließlich lokal im Browser. Es gibt kein Backend, keine Cookies und kein Tracking. Sicherheitslücken bitte gemäß [SECURITY.md](SECURITY.md) melden.

## Mitwirken

Beiträge sind willkommen – siehe [CONTRIBUTING.md](CONTRIBUTING.md). Änderungen werden im [CHANGELOG](CHANGELOG.md) dokumentiert.

## Lizenz

Veröffentlicht unter der [MIT-Lizenz](LICENSE). Für die Sounds in `src/assets/sounds/` gelten ggf. eigene Rechte – siehe [docs/ASSETS.md](docs/ASSETS.md).
