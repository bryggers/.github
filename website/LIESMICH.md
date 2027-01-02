# Fünf Apps, ein Haus

Der Quelltext von [brygge.rs](https://brygge.rs/) und [docs.brygge.rs](https://docs.brygge.rs/). Eine statische Startseite und die Doku. Die zwei Markdown-Dateien [Welche App brauche ich?](../EINSTIEG.md) und [Fünf Apps auf einem Rechner](../ZUSAMMEN.md) sind die Quelle. Neue Überschriften in der Zuordnung in [bauen.mjs](bauen.mjs) ergänzen. Dort stehen auch die kurzen Beispiele der Apps und die für das Zusammenspiel. Jedes davon braucht im Kapitel „Wie die Apps zusammenarbeiten“ dieselbe Überschrift, sonst stoppt der Bau.

Auf GitHub stehen die Kapitel untereinander, hier hat jedes seine Seite. Drei Dinge regelt deshalb [bauen.mjs](bauen.mjs):

- **`verweise`** gibt Sätzen wie „die Befehle oben“ ein Ziel. Steht eine Stelle nicht mehr in der Anleitung, stoppt der Bau. Neue Sätze dieser Art findet `npm test`.
- **`vorher` und `nachher`** sagen, was eine Seite voraussetzt und wie es weitergeht.
- **„Je nach Aufbau“** heißt die Gruppe für Kapitel, die nicht jeder braucht. „Weiter“ führt daran vorbei, `daneben` sagt, von wo man kommt und wohin es danach geht.

Mit Node 26 im Ordner dieses Dokuments ausführen.

```sh
npm ci --ignore-scripts
npm test
```

- [Lokale Startseite](lokal/brygge.rs/index.html) und [lokale Doku](lokal/docs.brygge.rs/index.html) funktionieren auch ohne Server. Die Links nach außen brauchen eine Internetverbindung.
- `dist/` enthält die beiden öffentlichen Seiten, `beta/` die Testfassungen mit eigenen Adressen und gesperrter Indexierung. Beide Ordner enthalten jeweils `brygge.rs/` und `docs.brygge.rs/`.
- Suche und Kopieren nutzen JavaScript. Alle Inhalte und Links funktionieren ohne JavaScript. Die Suche läuft im Browser.
- Symbole, Wortmarke, Albert Sans und Lizenztexte stammen aus dem [Styleguide](https://github.com/bryggers/styleguide). Die fünf App-Bilder, der Küchenmonitor und der Echo Show im Flur kommen aus [dem Profil](../profile/grafik/). Der Grundriss und das Bild zum Teilen liegen als fertige Dateien unter `grafik/`.
- Die App-Icons von Home Assistant und Paperless-ngx sind die der Projekte. Um das nackte Logo von Home Assistant kommt keine eigene Kachel, das verbieten [seine Regeln](https://contributors.home-assistant.io/brand/name-and-logo/).
- Das Schaubild „Wer wem was schickt“ steht als `schaubild-breit.svg` und `schaubild-schmal.svg` hier im Ordner, [bauen.mjs](bauen.mjs) setzt es in die Seite. Die Logos von VictoriaMetrics und Prometheus darin sind unverändert, das schwarze ist auf dunklem Grund weiß. Kommt ein fremdes Logo dazu, gehören Quelle und Regeln in [LOGOS.txt](grafik/LOGOS.txt).

Der [Workflow](../.github/workflows/webseiten.yml) prüft Änderungen. Einspielen ist erst aktiv, wenn `WEB_ENABLED` auf `true` gesetzt ist. Ein Push auf main aktualisiert dann die Beta. Live ist eine ausdrückliche Auswahl im manuellen Lauf auf main. Vorher braucht der Lauf noch den Schritt, der die Kontaktdaten einsetzt. Der Server erwartet getrennte, auf das jeweilige Ziel beschränkte rsync-Schlüssel. Dazu gehören die Secrets `WEB_DEPLOY_KEY_BETA` und `WEB_DEPLOY_KEY_LIVE` sowie die Variablen `WEB_HOST` und `WEB_KNOWN_HOSTS`.

## Docker und Home Assistant

Unter [/einrichten/](https://brygge.rs/einrichten/) führen getrennte Links zu den Apps für Home Assistant OS und zu den fünf Integrationen. Die [Anleitung für laufende Docker-Apps](https://docs.brygge.rs/integrationen/) stammt aus ZUSAMMEN.md.

Für die Downloads setze vor dem Bau `BRYGGERS_PAKETE` auf den absoluten Pfad zum Ausgabeordner des Linux-Assistenten. Der Bau prüft die SHA-256-Prüfsummen und übernimmt nur diese vier Dateien.

- `bryggers-linux-amd64.tar.gz`
- `bryggers-linux-arm64.tar.gz`
- `bryggers-quellcode.tar.gz`
- `SHA256SUMS`

Ohne Paketpfad zeigt die Website die Anleitungen für Docker Compose und die Integrationen. Beim Einspielen muss der Paketpfad gesetzt sein, damit die Linux-Downloads erhalten bleiben.

## Lokaler Webserver

Nach `npm test` startet `node vorfuehren.mjs` im Ordner der Website die [Startseite](http://127.0.0.1:4323/) und die [Doku](http://127.0.0.1:4324/). Der Server liest beim Start den aktuellen Stand aus `dist/` und passt die Adressen im Speicher an. Nach Änderungen neu bauen und den Server neu starten. Im Terminal beendet Strg+C den Prozess.

## Impressum und Datenschutz

[Impressum](http://127.0.0.1:4323/impressum/) und [Datenschutz](http://127.0.0.1:4323/datenschutz/) liegen auf der Hauptseite. Auch die Doku und die Fehlerseiten verlinken beide im Fuß. Die Texte stehen in [recht.mjs](recht.mjs). Die Beschreibung der Protokolle gilt für die Auslieferung mit nginx.

Die optionale Datei `betreiber.lokal.json` neben dem Skript enthält die Felder `name`, `strasse`, `ort` (mit Postleitzahl), `land` und `mail`. Sie ist von Git ausgenommen. Der lokale Webserver fügt die Angaben beim Start im Arbeitsspeicher ein. In `lokal/` stehen sie nach dem Bau im HTML. Diese Fassung nicht weitergeben.

In `dist/` und `beta/` steht an ihrer Stelle ein Entwurfshinweis, damit die Anschrift weder im Repo noch in einem Bau auf GitHub landet. Eingesetzt wird sie erst beim Einspielen, in einer Kopie für den Server. Ohne sie nicht veröffentlichen, der Workflow hält dann an. In den Suchindex und in die Textfassungen für Sprachmodelle gehören die Kontaktdaten nicht.

## Lizenz

[AGPL-3.0-or-later](grafik/AGPL.txt), wie die Apps. Die Schrift Albert Sans steht unter der [OFL](grafik/OFL.txt). Für die fremden Icons und Logos gilt, was in [LOGOS.txt](grafik/LOGOS.txt) steht.
