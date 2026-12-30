# Welche App brauche ich?

Fehlt Milch, reicht Styr. Vergisst du, wann du zuletzt den Filter gewechselt
hast, reicht Pleje. Du kannst mit einer App anfangen und die anderen später
dazunehmen. Bryggers ist der Name für die ganze Familie. Ein zentrales Konto
brauchst du dafür nicht.

| Was du vorhast | Womit du anfängst | Erste Probe |
|---|---|---|
| Gemeinsam einkaufen, Vorrat und Essen planen | [Styr installieren](https://docs.sty.re/installation/) | Milch auf die Liste setzen und auf einem zweiten Gerät abhaken. |
| An Wartung und Filterwechsel denken | [Pleje installieren](https://github.com/bryggers/pleje/blob/main/docs/installation.md) | Aus der Vorlage eine Spülmaschine anlegen und die letzte Siebreinigung eintragen. |
| Alarme sehen und gemeinsam erledigen | [Vink installieren](https://github.com/bryggers/vink/blob/main/docs/installation.md) | Eine wichtige überfällige Aufgabe aus Pleje melden lassen oder [eine eigene Quelle anschließen](https://github.com/bryggers/vink/blob/main/docs/quellen.md). |
| Briefe und offene Rechnungen im Blick behalten | [Kvit einrichten](https://github.com/bryggers/kvit/blob/main/docs/betrieb.md#einrichten) | „Nur lesen“ eingeschaltet lassen und in der Ablage nach einem bekannten Beleg suchen. |

## Was schon da sein muss

Für die [gemeinsame Installation](ZUSAMMEN.md) brauchst du einen Rechner mit
Linux, Docker Engine ab 24 und Compose ab 2.20. Die Standarddateien bringen je eine
Datenbank und eine nächtliche Sicherung mit. Die Apps laufen im Browser.
Für Mitteilungen auf dem Handy brauchst du HTTPS. Auf dem iPhone öffnest du
die App vom Home-Bildschirm aus und erlaubst dort die Mitteilungen.

- **Ohne Home Assistant** kannst du einkaufen und Geräte nach Datum warten.
  Vink braucht jemanden, der Alarm schlägt. Das kann schon Pleje sein.
- **Mit Home Assistant OS** kannst du [Styr](https://docs.sty.re/home-assistant/)
  und [Pleje](https://github.com/bryggers/pleje-homeassistant) auch als Apps
  installieren. Welche Zelle in ein Gerät gehört, weiß Pleje mit Battery Notes.
  [Vink](https://github.com/bryggers/vink-homeassistant) kann Meldungen aus
  Home Assistant entgegennehmen. [Docker und HA-Apps kombinieren](ZUSAMMEN.md#wenn-du-home-assistant-verwendest).
- **Für Kvit** brauchst du ein bestehendes Paperless-ngx ab 3.1. Ohne KI
  erkennt Kvit unter anderem Zahlungsdaten aus E-Rechnungen und GiroCodes.
  Für die einzelnen Artikel auf einem Kassenbon braucht es ein Modell, das
  Bilder lesen kann. [Welche Daten der Anbieter erhält](https://github.com/bryggers/kvit/blob/main/docs/betrieb.md#lesen-mit-und-ohne-ki)

## Wenn ihr mehrere seid

Halte die Apps im privaten Netz. Richte zuerst die eigenen Konten ein.
Wer Styr, Pleje oder Vink auf einer leeren Installation zuerst öffnet, kann
das erste Konto anlegen. Lade jede weitere Person in Styr, Pleje und Vink
[einzeln ein](ZUSAMMEN.md#eine-zweite-person-einladen). In Kvit meldet sich
jede Person mit ihrem eigenen Paperless-Konto an.

Styr hat keine Kinderrolle. Auch Kinder mit einem lokalen Konto dürfen
einladen. In Vink sehen und verwalten alle angemeldeten Personen alle
Alarme. Kvit zeigt eigene Belege und solche ohne Besitzer. Prüfe deshalb
vor dem Einladen, wem die Dokumente in Paperless gehören.

## Wie die Apps zusammenarbeiten

Wenn die Reinigung der Spülmaschine überfällig ist, kann Pleje das an
Vink melden. Sobald jemand die Reinigung einträgt, verschwindet der Alarm.
[So probierst du das ohne eigene Überwachung aus](ZUSAMMEN.md#der-erste-alarm-ohne-alertmanager).

Fehlen Batterien, kann Pleje sie auf die Einkaufsliste in Styr setzen.
Kvit kann Artikel von Kassenbons in den Vorrat von Styr einräumen.
[Apps verbinden](ZUSAMMEN.md#verbinden)

## Wenn etwas schiefgeht

- **Die andere App fehlt unter „Gefunden“.** Prüfe zuerst, ob beide Apps laufen
  und am gemeinsamen Docker-Netz hängen. Dass eine Adresse im Browser aufgeht,
  heißt noch nicht, dass die andere App sie erreicht. [Apps verbinden](ZUSAMMEN.md#verbinden)
- **Das Handy bleibt still.** Sieh zuerst in der App nach, ob der Alarm oder die
  Aufgabe dort angekommen ist. Prüfe dann die Mitteilungen in der App und im
  Betriebssystem. [Mitteilungen am Beispiel von Styr](https://docs.sty.re/mitteilungen/)
- **Überall steht „Internal Error“.** Oft ist die Platte voll, das zeigt `df -h`.
  Schaffe Platz, alte Docker-Abbilder löscht `docker image prune -f`. Die Apps
  kommen danach in etwa einer Minute von selbst zurück. Bricht
  `docker compose logs` noch mit „invalid character“ ab, hilft im Ordner der App
  `docker compose up -d --force-recreate`.
- **Ein neuer Rechner soll übernehmen.** Sichere vorab auch die privaten
  Einstellungen. Wie du jede App wiederherstellst, steht bei
  [Styr](https://docs.sty.re/sicherung/),
  [Pleje](https://github.com/bryggers/pleje/blob/main/docs/installation.md#sicherung),
  [Vink](https://github.com/bryggers/vink/blob/main/docs/betrieb.md#sicherung) und
  [Kvit](https://github.com/bryggers/kvit/blob/main/docs/betrieb.md#sicherung).
  Nach der gemeinsamen Anleitung gehören auch die zweite Compose-Datei und das
  Docker-Netz dazu. [Sichern und aktualisieren](ZUSAMMEN.md#sichern-und-aktualisieren)
  Für Paperless brauchst du eine eigene Sicherung.

## Fehler oder Wunsch melden

Wähle die betroffene App und öffne ein Issue bei
[Styr](https://github.com/sty-re/styr/issues/new/choose),
[Pleje](https://github.com/bryggers/pleje/issues/new/choose),
[Vink](https://github.com/bryggers/vink/issues/new/choose) oder
[Kvit](https://github.com/bryggers/kvit/issues/new/choose).
Für die [gemeinsame Anleitung](https://github.com/bryggers/.github/issues/new/choose)
gibt es einen eigenen Ort.

Schreib dazu, welche Version du wie installiert hast, was du getan hast
und an welcher Stelle es anders lief als erwartet. Ein Beispiel mit
erfundenen Daten genügt. Issues sind öffentlich. Lass echte Belege,
private Adressen, Einladungslinks, Zugangsdaten und vollständige Protokolle
weg. [Sicherheitslücken bitte vertraulich melden.](SECURITY.md)
