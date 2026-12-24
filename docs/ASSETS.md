# Medien & Lizenzen

Der **Quellcode** steht unter der [MIT-Lizenz](../LICENSE). Das gilt seit Version 2.0 auch für die gesamte Szene (Kamin, Baum, Fenster, Lichterkette): Sie ist als eigener SVG-/CSS-Code in `src/components/scene/` umgesetzt – das frühere Hintergrundfoto wurde entfernt.

Für die Sounds in `src/assets/sounds/` gilt Folgendes:

## Sounds mit nachgewiesener Lizenz

Von Freesound bezogen (Vorhör-Fassung in 128 kbit/s), Stille am Anfang entfernt, auf 15 s gekürzt mit Ausblendung, Lautheit auf −17 LUFS angeglichen. Lizenz geprüft am 2026-12-24.

| Datei                                 | Dauer  | Titel / Urheber                           | Quelle                                                    | Lizenz                                                        |
| ------------------------------------- | ------ | ----------------------------------------- | --------------------------------------------------------- | ------------------------------------------------------------- |
| `sounds/winter-music.mp3`             | 15,0 s | „Skibka - Winter Music 3“ von SkibkaMusic | <https://freesound.org/people/SkibkaMusic/sounds/477591/> | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `sounds/deck-the-halls-music-box.mp3` | 15,0 s | „Deck The Halls Musicbox“ von csnmedia    | <https://freesound.org/people/csnmedia/sounds/663270/>    | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `sounds/christmas-bells.mp3`          | 5,9 s  | „Christmas Bells 1“ von Cloud-10          | <https://freesound.org/people/Cloud-10/sounds/536251/>    | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |

CC0 erlaubt jede Nutzung ohne Namensnennung; die Urheber sind hier trotzdem genannt.

### Mit Vorbehalt (auf ausdrücklichen Wunsch des Maintainers)

| Datei                                 | Dauer  | Titel / Urheber                                                  | Quelle                                                | Lizenz                                      |
| ------------------------------------- | ------ | ---------------------------------------------------------------- | ----------------------------------------------------- | ------------------------------------------- |
| `sounds/year-without-santa-claus.mp3` | 15,0 s | „The Year Without A Santa Claus (1974)“, hochgeladen von guidofm | <https://freesound.org/people/guidofm/sounds/717325/> | als CC0 markiert – **Freigabe zweifelhaft** |

Der Clip ist auf Freesound als Filmdialog verschlagwortet und stammt damit vermutlich aus dem gleichnamigen Fernsehfilm von 1974. Die Rechte daran liegen beim Rechteinhaber des Films, nicht beim Hochlader; dessen CC0-Angabe kann sie nicht freigeben. Für eine öffentliche oder kommerzielle Nutzung sollte die Datei entfernt werden (Datei löschen genügt, die App lädt Sounds automatisch).

## Ältere Sounds (Herkunft nicht dokumentiert)

Laut Maintainer wurden alle diese Sounds aus **lizenzfreien Quellen** bezogen. Die konkreten Quellen wurden zum Zeitpunkt der Aufnahme ins Repository (2025-11-06) **nicht dokumentiert**. Die Dateien enthalten keine Metadaten (ID3-Tags, EXIF) mit Herkunfts- oder Lizenzangaben.

| Datei                       | Typ   | Dauer / Größe | Quelle        | Lizenz                         |
| --------------------------- | ----- | ------------- | ------------- | ------------------------------ |
| `sounds/bells.mp3`          | Audio | 5,7 s         | nicht erfasst | lizenzfrei (Angabe Maintainer) |
| `sounds/deck-the-halls.mp3` | Audio | 8,0 s         | nicht erfasst | lizenzfrei (Angabe Maintainer) |
| `sounds/ho-ho-ho-1.mp3`     | Audio | 4,3 s         | nicht erfasst | lizenzfrei (Angabe Maintainer) |
| `sounds/ho-ho-ho-2.mp3`     | Audio | 5,1 s         | nicht erfasst | lizenzfrei (Angabe Maintainer) |
| `sounds/melody.mp3`         | Audio | 6,2 s         | nicht erfasst | lizenzfrei (Angabe Maintainer) |
| `sounds/music-box.mp3`      | Audio | 27,8 s        | nicht erfasst | lizenzfrei (Angabe Maintainer) |
| `sounds/outro.mp3`          | Audio | 7,7 s         | nicht erfasst | lizenzfrei (Angabe Maintainer) |
| `sounds/sleigh-bells-1.mp3` | Audio | 7,2 s         | nicht erfasst | lizenzfrei (Angabe Maintainer) |
| `sounds/sleigh-bells-2.mp3` | Audio | 31,1 s        | nicht erfasst | lizenzfrei (Angabe Maintainer) |

> **Hinweis für Weiterverwender:** Die MIT-Lizenz deckt diese Medien nicht ab. Wer das Projekt kommerziell oder in einem Umfeld mit Compliance-Anforderungen einsetzt, sollte die Medien durch Dateien mit nachweisbarer Lizenz ersetzen (siehe unten).

## Regel für neue oder ersetzte Medien

Jede neue Datei wird **im selben Commit** in der Tabelle oben eingetragen – mit Quelle (URL), Urheber und Lizenz. Empfohlene Quellen mit klaren Lizenzen:

- [Freesound](https://freesound.org) – Filter auf **CC0** (keine Namensnennung nötig)
- [Pixabay](https://pixabay.com) – Pixabay Content License (kommerziell nutzbar, keine Namensnennung nötig)
- [Unsplash](https://unsplash.com) – Unsplash License (Bilder)

Sounds werden automatisch aus `src/assets/sounds/*.mp3` geladen; zum Austausch genügt das Ersetzen der Datei (siehe [Konfiguration](CONFIGURATION.md#sounds)).
