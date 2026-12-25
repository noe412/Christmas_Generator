# Benutzerhandbuch

![Ablauf](assets/user-flow.svg)

## App öffnen

| Version               | Adresse                                            |
| --------------------- | -------------------------------------------------- |
| **2.0** (neuer Look)  | <https://noe412.github.io/Christmas_Generator/v2/> |
| 1.1 (bisheriger Look) | <https://noe412.github.io/Christmas_Generator/>    |

Beide laufen in jedem aktuellen Browser auf Handy, Tablet, Rechner oder Smart-TV. Dieses Handbuch beschreibt Version 2.0.

## Überblick

Die Oberfläche besteht aus drei Bereichen:

- **Bühne** in der Mitte – zeigt Status, Auslosung und Gewinner (optional mit Foto-Slideshow im Hintergrund).
- **Start-Button** darunter – „Start the draw“, nach dem ersten Gewinner „Draw the next helper“.
- **Werkzeugleiste** unten – **Names**, **Photos**, ✨ Animationen, 🔊 Ton und **Present**. Wo der Browser es anbietet, erscheint zusätzlich **Install**; ohne Internet zeigt sie **Offline**.

Die Einstellungen öffnen sich als Schublade von rechts und schließen mit `Esc`, dem ✕ oder einem Klick daneben.

## 1. Namen hinzufügen

- In der Werkzeugleiste **Names** öffnen, Namen in **„Add a name…“** eingeben und mit **Enter** oder **+** bestätigen.
- Doppelte Namen werden abgelehnt; Leerzeichen werden bereinigt (max. 60 Zeichen, max. 500 Namen).
- Die Liste wird automatisch im Browser gespeichert (`localStorage`) und ist beim nächsten Besuch wieder da.
- Über das ✕ am Namen wird eine Person entfernt.

### Import / Export

- **Export** lädt alle Namen (im Hut und bereits gezogen) als `names.json` herunter.
- **Import** liest eine JSON-Datei ein und ergänzt die vorhandene Liste (Duplikate werden zusammengeführt).

Unterstützte Formate:

```json
["Anna", "Ben", "Clara"]
```

```json
{ "names": ["Anna", "Ben", "Clara"] }
```

## 2. Fotos für die Slideshow (optional)

- In der Werkzeugleiste **Photos** öffnen; **Add photos** akzeptiert beliebig viele Bilddateien (max. 15 MB pro Bild, max. 100 Bilder).
- Die Bilder wechseln automatisch alle 4 Sekunden und können über Pfeile bzw. Punkte manuell gewechselt werden.
- Bilder werden **nicht** gespeichert oder hochgeladen – sie existieren nur im aktuellen Browser-Tab.

## 3. Präsentationsmodus (optional)

- **Present** schaltet in den Vollbildmodus: Überschrift und Werkzeugleiste treten zurück, Bühne und Gewinnername werden größer – ideal für Beamer und TV.
- ✨ Animationen, 🔊 Ton und **Exit** bleiben oben rechts erreichbar; alternativ mit **Esc** beenden.

## 4. Auslosung starten

- **Start the draw** klicken oder **Enter** / **Leertaste** drücken (solange die Schublade geschlossen ist).
- Die Namen werden ca. 6 Sekunden gemischt; ein Fortschrittsbalken zeigt die verbleibende Zeit. Ist der Ton an, spielt ein zufälliger Jingle.
- Der Gewinner erscheint mit Konfetti, der Schneemann im Fenster jubelt, und der Name wechselt in die Liste **Already drawn** – so kommt jede Person pro Runde genau einmal dran.

## 5. Neue Runde

- Sind alle gezogen, zeigt die Bühne **Start a new round**.
- Jederzeit möglich über **Names → Already drawn → New round**: Alle Gezogenen kommen zurück in den Hut.

## Schnee abschütteln

Auf der Bühne und der Werkzeugleiste liegt Schnee. Ein Klick (oder Tipp) darauf schüttelt ihn ab: Die Karte wackelt, der Schnee rieselt herunter und setzt sich in den nächsten Sekunden langsam wieder. Per Tastatur: mit `Tab` den Schnee fokussieren und `Enter` drücken.

## Animationen

Das ✨-Symbol in der Werkzeugleiste schaltet alle Animationen (Feuer, Schnee, Weihnachtsmann, Schneepflug …) an oder aus.

- Standardmäßig folgt die App der System-Einstellung **„Bewegung reduzieren“** (Windows: Einstellungen → Barrierefreiheit → Visuelle Effekte → _Animationseffekte_; macOS/iOS: Bedienungshilfen → Bewegung). Ist sie aktiv, startet die App ohne Animationen.
- Mit dem Schalter lässt sich das jederzeit überstimmen; die Wahl wird gespeichert.

## Grummel, der Winter-Troll

Ab und zu schleicht sich **Grummel** in die Stube, ein lila Troll mit Strickmütze, der gerne Unfug treibt. Er erscheint **bei jeder 5. Auslosung** (kurz nach dem Gewinner) und **nach 3 Minuten ohne Auslosung**. Jedes Mal wählt er zufällig einen dieser Streiche:

| Streich                    | Was passiert                                                                                                                                                                     |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Geschenkedieb**          | Das Licht flackert, ein langer Arm greift unter den Baum und zieht das blaue Geschenk weg. Zurück bleibt ein Zettel „Just borrowing!“, kurz danach liegt das Geschenk wieder da. |
| **Gesicht am Fenster**     | Draußen leuchten Augen auf, dann taucht Grummel am Fenster auf, haucht die Scheibe an und malt ein Grummel-Gesicht. Der Schneemann zittert.                                      |
| **Lichterketten-Sabotage** | Grummel schwingt sich an der Lichterkette herunter, und alle Lichter gehen aus, bis er wieder verschwindet.                                                                      |
| **Rußwolke im Kamin**      | Aus dem Kamin pufft eine Rußwolke, das Feuer wird klein, und im Dunkeln blinzeln zwei Augen. Dazu ein Husten.                                                                    |
| **Möchtegern-Gewinner**    | Beim Mischen blitzt plötzlich „Grummel?“ auf: „Nice try!“. Der echte Gewinner steht da schon fest und wird ganz normal gezogen.                                                  |

Grummel lässt sich unter **Names → „Grummel visits“** ausschalten. Ist „Animationen aus“ gewählt, bleibt er automatisch weg. Seine Geräusche laufen nur bei eingeschaltetem Ton.

## Ton

Das Lautsprecher-Symbol in der Werkzeugleiste schaltet die Jingles an oder aus. Die Einstellung wird gespeichert.

## Als App installieren & offline nutzen

Der Generator ist eine Progressive Web App. Nach dem ersten Besuch liegen alle Dateien (inkl. Schriften und Jingles) im Browser – danach funktioniert er auch ohne Internet, z. B. am Fernseher bei der Familienfeier.

| Gerät / Browser         | So geht's                                                                |
| ----------------------- | ------------------------------------------------------------------------ |
| Chrome / Edge (Desktop) | **Install** in der Werkzeugleiste oder Install-Symbol in der Adresszeile |
| Android (Chrome)        | **Install** in der Werkzeugleiste oder Menü ⋮ → „App installieren“       |
| iPhone / iPad (Safari)  | Teilen-Symbol → „Zum Home-Bildschirm“                                    |
| macOS (Safari 17+)      | Ablage → „Zum Dock hinzufügen“                                           |

- Ohne Verbindung zeigt die Werkzeugleiste **Offline** – alles funktioniert weiter.
- Updates werden beim nächsten Start mit Internet automatisch geladen.

## Vom iPad auf den Fernseher

So wirkt das Bild auf dem Fernseher am besten:

1. **Als App starten:** In Safari einmal Teilen → „Zum Home-Bildschirm“ und den Generator dann über das neue Symbol öffnen. So fallen Adress- und Tableiste weg, und der ganze Bildschirm gehört der Szene.
2. **Querformat:** Das iPad quer halten und die Ausrichtungssperre im Kontrollzentrum aktivieren, damit sich nichts versehentlich dreht.
3. **Übertragen:** Kontrollzentrum → „Bildschirmsynchronisierung“ → Apple TV bzw. AirPlay-fähigen Fernseher wählen. Der Ton läuft mit.
4. **Präsentieren:** Namen eintragen, dann **Present** antippen. Die Bühne sitzt unten, das Fenster mit Weihnachtsmann und Schneemann bleibt oben sichtbar.
5. Damit das iPad während der Feier nicht in den Ruhezustand geht: Einstellungen → Anzeige & Helligkeit → Automatische Sperre → „Nie“ (danach zurückstellen).

Die Darstellung passt sich der Bildschirmhöhe an. Auch mit eingeblendeter Safari-Leiste und auf dem iPad mini passen Überschrift, Bühne, Start-Button und Werkzeugleiste ohne Scrollen ins Bild. Fotos werden immer vollständig gezeigt, auch im Hochformat; freie Flächen füllt eine unscharfe Kopie desselben Fotos.

## Tastenkürzel

| Taste             | Aktion                                                 |
| ----------------- | ------------------------------------------------------ |
| `Enter` / `Space` | Auslosung starten                                      |
| `Enter` im Feld   | Namen hinzufügen                                       |
| `Esc`             | Schublade schließen bzw. Vollbild/Präsentation beenden |

## Fairness

Die Auswahl verwendet die Web Crypto API (`crypto.getRandomValues`) mit Rejection Sampling. Jede Person hat exakt die gleiche Wahrscheinlichkeit – ohne den Modulo-Bias einfacher Zufallsfunktionen.

## Datenschutz

Es werden keine Daten an Server übertragen. Es gibt kein Tracking, keine Cookies und keine externen Schriften oder Skripte. Zum Löschen aller Daten genügt es, die Websitedaten im Browser zu entfernen.

## Fehlerbehebung

| Problem                      | Lösung                                                                                                                 |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Keine Animationen            | System-Einstellung „Bewegung reduzieren“ ist aktiv – ✨ in der Werkzeugleiste antippen.                                |
| Kein Ton                     | Ton-Symbol in der Werkzeugleiste prüfen; Browser blockieren Autoplay bis zur ersten Interaktion.                       |
| Vollbild startet nicht       | Manche Browser (z. B. iOS Safari) unterstützen die Fullscreen-API nicht; der Präsentationsmodus funktioniert trotzdem. |
| Liste nach Neustart leer     | Privater Modus oder blockierter Speicher – Liste vorher exportieren.                                                   |
| „Start the draw“ deaktiviert | Es ist kein Name (mehr) im Hut – Namen hinzufügen oder eine neue Runde starten.                                        |
