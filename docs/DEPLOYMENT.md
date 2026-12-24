# Deployment & Betrieb

## Voraussetzungen

- Node.js **26 LTS** (Version aus `.nvmrc`, in CI und Deployment verwendet); mindestens 22.12
- npm ≥ 10

## Browser-Unterstützung

Aktuelle Versionen von Chrome/Edge (≥ 111), Firefox (≥ 128) und Safari (≥ 16.4) – Voraussetzung von Tailwind CSS 4. Ältere Smart-TV-Browser werden ggf. nicht korrekt dargestellt; für Präsentationen einen Laptop mit aktuellem Browser verwenden.

## Lokaler Build

```bash
npm ci
npm run build      # Typecheck + Production-Build nach dist/
npm run preview    # http://localhost:4173/Christmas_Generator/
```

## GitHub Pages (Standard)

Der Workflow [`deploy.yml`](../.github/workflows/deploy.yml) veröffentlicht **zwei Versionen auf einer Seite**:

| Version        | Quelle                                                             | Adresse                                            |
| -------------- | ------------------------------------------------------------------ | -------------------------------------------------- |
| Stabil (1.1)   | `main`                                                             | <https://noe412.github.io/Christmas_Generator/>    |
| Vorschau (2.0) | `claude/christmas-generator-v2` (`PREVIEW_BRANCH` in `deploy.yml`) | <https://noe412.github.io/Christmas_Generator/v2/> |

Ablauf, ausgelöst durch einen Push auf `main` **oder** eine grüne CI auf dem Vorschau-Branch:

1. `main` auschecken, Quality Gate (Lint, Typecheck, Tests) und Build.
2. Vorschau-Branch auschecken und mit `BASE_PATH=/Christmas_Generator/v2/` bauen. Existiert der Branch nicht (mehr), wird nur die stabile Version veröffentlicht.
3. Beide Builds zusammensetzen, `404.html` (SPA-Fallback) und `.nojekyll` erzeugen, als Pages-Artefakt hochladen und veröffentlichen.

Der Auslöser für den Vorschau-Branch ist `workflow_run`. Diese Läufe starten immer aus `main`, deshalb erfüllen sie die Schutzregel der `github-pages`-Umgebung (Veröffentlichung nur aus `main`).

**Einmalige Einrichtung:** _Settings → Pages → Source: GitHub Actions_.

### Umstieg auf Version 2.0

<<<<<<< HEAD
Soll 2.0 die Hauptversion werden: den Vorschau-Branch per Pull Request nach `main` mergen. Danach liefert die Hauptadresse 2.0 aus. Wird der Vorschau-Branch anschließend gelöscht, entfällt `/v2/` beim nächsten Deploy automatisch.
=======
Der Workflow veröffentlicht neben der stabilen Version aus `main` auch die Vorschau-Version aus dem Branch `claude/christmas-generator-v2` (einstellbar über `PREVIEW_BRANCH` in `deploy.yml`):

| Version         | Adresse                                          |
| --------------- | ------------------------------------------------ |
| Stabil (`main`) | https://noe412.github.io/Christmas_Generator/    |
| Vorschau        | https://noe412.github.io/Christmas_Generator/v2/ |

Ein Push auf `main` oder eine grüne CI auf dem Vorschau-Branch baut und veröffentlicht beide. Existiert der Vorschau-Branch nicht (mehr), wird nur die stabile Version veröffentlicht.
>>>>>>> origin/main

## Andere Hosts (Netlify, Nginx, S3, Azure Static Web Apps …)

```bash
BASE_PATH=/ npm run build
```

Den Inhalt von `dist/` ausliefern. Empfohlene HTTP-Header (zusätzlich zur eingebetteten CSP):

```nginx
add_header X-Content-Type-Options "nosniff" always;
add_header Referrer-Policy "no-referrer" always;
add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;
add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
add_header X-Frame-Options "DENY" always;

location /assets/ {
  add_header Cache-Control "public, max-age=31536000, immutable";
}
location = /index.html {
  add_header Cache-Control "no-cache";
}
location = /sw.js {
  add_header Cache-Control "no-cache";
}
```

> **Service Worker:** `sw.js` muss unter dem App-Pfad liegen (Scope) und darf nicht lange gecacht werden. GitHub Pages erfüllt das automatisch. Die eingebettete CSP erlaubt `worker-src 'self'` und `manifest-src 'self'`.

## CI/CD-Übersicht

| Workflow     | Auslöser                                                | Zweck                                                         |
| ------------ | ------------------------------------------------------- | ------------------------------------------------------------- |
| `ci.yml`     | Pull Requests, Push auf `main` und den Vorschau-Branch  | Format, Lint, Typecheck, Tests + Coverage, Build, `npm audit` |
| `deploy.yml` | Push auf `main`, grüne CI des Vorschau-Branchs, manuell | Build beider Versionen & Deployment auf GitHub Pages          |
| `codeql.yml` | PRs, `main`, wöchentlich                                | Statische Sicherheitsanalyse                                  |
| Dependabot   | wöchentlich / monatlich                                 | Updates für npm und GitHub Actions                            |

## Empfohlene Repository-Einstellungen

- Branch Protection für `main`: PR-Pflicht, Status-Check **CI** erforderlich, keine Force-Pushes.
- _Settings → Code security_: Dependabot Alerts, Secret Scanning und Push Protection aktivieren.
- Private Vulnerability Reporting aktivieren (siehe [SECURITY.md](../SECURITY.md)).
- Beschreibung, Website und Topics gemäß [`.github/settings.yml`](../.github/settings.yml) setzen.

## Rollback

Über _Actions → Deploy to GitHub Pages → Re-run_ eines früheren erfolgreichen Laufs oder per `git revert` auf `main`.

## Lizenzen von Medien

Code steht unter der MIT-Lizenz. Herkunft und Lizenzstatus der Sounds sind in [ASSETS.md](ASSETS.md) dokumentiert.
