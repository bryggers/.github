# Welche App brauche ich?

Fehlt Milch, reicht Styr. Vergisst du, wann du zuletzt den Filter gewechselt
hast, reicht Pleje. Willst du vom Sofa aus sehen, ob unten noch Licht brennt,
reicht Hus. Du kannst mit einer App anfangen und die anderen später
dazunehmen. Bryggers ist der Name für die ganze Familie. Ein zentrales Konto
brauchst du dafür nicht.

| Was du vorhast | Womit du anfängst | Erste Probe |
|---|---|---|
| Gemeinsam einkaufen, Vorrat und Essen planen | [Styr installieren](https://docs.sty.re/installation/) | Milch auf die Liste setzen und auf einem zweiten Gerät abhaken. |
| An Wartung und Filterwechsel denken | [Pleje installieren](https://github.com/bryggers/pleje/blob/main/docs/installation.md) | Aus der Vorlage eine Spülmaschine anlegen und die letzte Siebreinigung eintragen. |
| Alarme sehen und gemeinsam erledigen | [Vink installieren](https://github.com/bryggers/vink/blob/main/docs/installation.md) | Eine wichtige überfällige Aufgabe aus Pleje melden lassen oder [eine eigene Quelle anschließen](https://github.com/bryggers/vink/blob/main/docs/quellen.md). |
| Briefe und offene Rechnungen im Blick behalten | [Kvit einrichten](https://github.com/bryggers/kvit/blob/main/docs/betrieb.md#einrichten) | „Nur lesen“ eingeschaltet lassen und in der Ablage nach einem bekannten Beleg suchen. |
| Licht schalten und sehen, welche Türen offen sind | [Hus installieren](https://github.com/bryggers/hus/blob/main/docs/installation.md) | Home Assistant verbinden, im Grundriss ein Zimmer antippen und dort eine Lampe einschalten. |

## Was schon da sein muss

Für die [gemeinsame Installation](ZUSAMMEN.md) brauchst du einen Rechner mit
Linux, Docker Engine ab 24 und Compose ab 2.20. Die Standarddateien bringen je eine
Datenbank und eine nächtliche Sicherung mit. Die Apps laufen im Browser.
Für Mitteilungen auf dem Handy brauchst du HTTPS. Auf dem iPhone öffnest du
die App vom Home-Bildschirm aus und erlaubst dort die Mitteilungen.

- **Ohne Home Assistant** kannst du einkaufen und Geräte nach Datum warten.
  Vink braucht jemanden, der Alarm schlägt. Das kann schon Pleje sein.
- **Deine App läuft in Docker?** [Verbinde sie über die Integration mit Home Assistant](ZUSAMMEN.md#docker-apps-mit-home-assistant-verbinden).
- **Mit Home Assistant OS** kannst du [Styr](https://docs.sty.re/home-assistant/),
  [Pleje](https://github.com/bryggers/pleje-homeassistant),
  [Vink](https://github.com/bryggers/vink-homeassistant#vink-als-app-installieren),
  [Kvit](https://github.com/bryggers/kvit-homeassistant) und
  [Hus](https://github.com/bryggers/hus-homeassistant) auch als Apps
  installieren. Welche Zelle in ein Gerät gehört, weiß Pleje mit Battery Notes.
  Für Alarme aus Home Assistant brauchst du zusätzlich die
  [Integration Vink](https://github.com/bryggers/vink-homeassistant#install-the-integration). [Docker und HA-Apps kombinieren](ZUSAMMEN.md#wenn-du-home-assistant-verwendest).
- **Für Kvit** brauchst du ein bestehendes Paperless-ngx ab 3.1. Ohne KI
  erkennt Kvit unter anderem Zahlungsdaten aus E-Rechnungen und GiroCodes.
  Für die einzelnen Artikel auf einem Kassenbon braucht es ein Modell, das
  Bilder lesen kann. [Welche Daten der Anbieter erhält](https://github.com/bryggers/kvit/blob/main/docs/betrieb.md#lesen-mit-und-ohne-ki)
- **Für Hus** brauchst du Home Assistant. Am besten ordnest du dort jedes Gerät
  einem Bereich zu. Schloss und Tor öffnet Hus nur mit einem Passkey wie Face ID
  oder Fingerabdruck. Dafür brauchst du HTTPS.

## Wenn ihr mehrere seid

Halte die Apps im privaten Netz. Richte zuerst die eigenen Konten ein.
Wer Styr, Pleje, Vink oder Hus auf einer leeren Installation zuerst öffnet, kann
das erste Konto anlegen. Lade jede weitere Person in diesen vier Apps
[einzeln ein](ZUSAMMEN.md#eine-zweite-person-einladen). In Kvit meldet sich
jede Person mit ihrem eigenen Paperless-Konto an.

In Hus legst du beim Einladen fest, ob jemand alles darf oder als Kind nur
Licht, Rollläden und Szenen schalten kann. Kinder sehen keine Kameras.
Styr hat keine Kinderrolle. Auch Kinder mit einem lokalen Konto dürfen
einladen. In Vink sehen und verwalten alle angemeldeten Personen alle
Alarme. Kvit zeigt eigene Belege und solche ohne Besitzer. Prüfe deshalb
vor dem Einladen, wem die Dokumente in Paperless gehören.

## Wie die Apps zusammenarbeiten

Jede App hat ihre eigene Aufgabe. Was dazukommt, wenn du sie
[verbindest](ZUSAMMEN.md#verbinden), zeigen ein paar Fälle aus dem Alltag.

### Eine Batterie wird leer

1. Der Fensterkontakt im Bad hat noch 6 %. Home Assistant meldet das an Vink,
   und auf dem Handy steht „Fensterkontakt Bad 6 % · CR2032, keine im Vorrat“.
2. Tippe am Alarm auf **Auf die Einkaufsliste**. Die Batterie steht dann in Styr.
3. Tippe nach dem Wechsel am Alarm auf **Batterie gewechselt**. Pleje trägt den
   Tag ein, und Styr nimmt die Zelle aus dem Vorrat.
4. Vink gibt Ruhe, bis der Fensterkontakt seinen neuen Stand meldet, höchstens
   einen Tag.

Dafür brauchst du die drei Apps und Home Assistant. Schalte dort in der
[Integration von Vink](https://github.com/bryggers/vink-homeassistant)
**Schwache Batterien melden** ein. Welche Zelle in ein Gerät gehört, weiß
[Battery Notes](https://github.com/andrew-codechimp/HA-Battery-Notes). In Styr
muss der Typ im Namen stehen, etwa „Batterien CR2032“, gezählt in Stück. Ohne Vink
geht beides auch in Pleje, unter **Batterien**.

### Das Sieb ist wieder sauber

Die Reinigung der Spülmaschine ist überfällig, und Pleje meldet das an Vink.
Sobald jemand die Reinigung einträgt, in Pleje oder gleich am Alarm, verschwindet
er für alle.

Dafür genügen Pleje und Vink. Gemeldet wird, was in Pleje als **Wichtig** markiert ist.
[So probierst du das ohne eigene Überwachung aus](ZUSAMMEN.md#der-erste-alarm-ohne-alertmanager).

### Der Einkauf ist eingeräumt

Den Kassenbon scannst du wie jeden anderen Beleg. Kvit liest die Artikel und fragt
nach, wenn eine Menge fehlt. Ein Tipp auf **Einräumen**, und der Einkauf steht in Styr
im Vorrat. Von der Einkaufsliste ist er dann auch weg. Preise bekommt Styr nicht.

Dafür brauchst du Kvit mit Paperless-ngx, Styr und eine KI, die Bilder lesen kann.
[Kassenbons in den Vorrat räumen](https://github.com/bryggers/kvit/blob/main/docs/betrieb.md#kassenbons-in-den-vorrat-styr)

### Noch fünf Spültabs

Nach jedem Spülgang zählt Pleje einen Tab weniger. Sind nur noch fünf da, erinnert
es ans Nachkaufen. Ab wie vielen, legst du selbst fest. Ein Tipp auf **Auf die
Einkaufsliste**, und die Tabs stehen in Styr.

Dafür brauchst du Pleje, Styr und in Home Assistant einen Zähler, der mit jedem
Spülgang um eins steigt.
[So trägst du ihn ein](https://github.com/bryggers/pleje/blob/main/docs/verbindungen.md#was-pleje-daraus-macht)

### Frost ab Donnerstag

Pleje liest die Vorhersage aus Home Assistant. Ist für Donnerstag Frost angesagt, muss
der Außenwasserhahn bis Mittwoch abgedreht sein. In Styr steht dann auf **Heute**
„1 zu pflegen“, und ein Tipp darauf führt zu Pleje.

Dafür brauchst du Pleje, Styr und Home Assistant. Die Vorlage „Außenwasserhahn“ in
Pleje bringt die Regel schon mit.

### Die Milch ist alle

„Füge Milch zur Einkaufsliste hinzu“, sagst du zu Home Assistant. Die Milch steht
sofort in Styr. Wer gerade im Laden ist, sieht sie auch.

Dafür brauchst du Styr und seine Integration für Home Assistant. Wie die Liste dort
heißen muss, steht [in der Doku von Styr](https://docs.sty.re/home-assistant/#assist).

### Die Wäsche läuft noch

In Hus steht auf der Seite der Waschmaschine, seit wann sie läuft, und darunter, was
Pleje über sie weiß: Trommel reinigen, seit 6 Tagen überfällig. Hakst du es dort ab,
ist es in Pleje erledigt.

Hus liest das über die Integration von Pleje in Home Assistant.
[Hus mit Home Assistant verbinden](ZUSAMMEN.md#hus-mit-home-assistant-verbinden)

### Noch mehr mit Home Assistant

- **„Was gibt es heute zu essen?“** Home Assistant antwortet aus dem Essensplan in
  Styr und nennt, was noch fehlt.
- **Die Kaffeemaschine ist entkalkt.** Ihr Zähler springt zurück. Pleje hakt die
  Aufgabe ab und zieht den Entkalker vom Bestand ab.
- **Morgen kommt die Müllabfuhr.** Die Termine stehen im Kalender von Home
  Assistant. „Müll rausbringen“ steht am Tag davor in Pleje.
- **Nachts um drei kommen Updates.** Eine Automation schaltet in Vink vorher die
  Wartung ein. So lange meldet sich nur Kritisches.
- **Im Keller steht Wasser.** Vink weckt euch dann auch in der Nachtruhe, und eine
  Automation macht das Licht im Flur an.

### Wer wem was schickt

Ein Pfeil zeigt, wohin die Daten gehen, und hat die Farbe der App, von der sie
kommen. Grau kommt von den anderen Programmen.

[Zum Schaubild](https://github.com/bryggers#wie-sie-zusammenarbeiten)

## Wenn etwas schiefgeht

- **Die andere App fehlt unter „Gefunden“.** Prüfe zuerst, ob beide Apps laufen
  und am gemeinsamen Docker-Netz hängen. Dass eine Adresse im Browser aufgeht,
  heißt noch nicht, dass die andere App sie erreicht. Hus steht dort nie. Es
  verbindet sich nur mit Home Assistant. [Apps verbinden](ZUSAMMEN.md#verbinden)
- **In Hus fehlt eine Lampe.** Sieh in den Einstellungen unter **Ohne Raum**
  nach und gib ihr dort einen. Ordnest du sie in Home Assistant einem Bereich zu,
  gilt das überall. Schalter, Skripte und Kameras blendest du in Hus selbst ein.
  Tippe im Raum auf **Bearbeiten** und scrolle ganz nach unten.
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
  [Hus](https://github.com/bryggers/hus/blob/main/docs/installation.md#sicherung),
  [Vink](https://github.com/bryggers/vink/blob/main/docs/betrieb.md#sicherung) und
  [Kvit](https://github.com/bryggers/kvit/blob/main/docs/betrieb.md#sicherung).
  Nach der gemeinsamen Anleitung gehören auch die zweite Compose-Datei und das
  Docker-Netz dazu. [Sichern und aktualisieren](ZUSAMMEN.md#sichern-und-aktualisieren)
  Für Paperless brauchst du eine eigene Sicherung.

## Fehler oder Wunsch melden

Wähle die betroffene App und öffne ein Issue bei
[Styr](https://github.com/sty-re/styr/issues/new/choose),
[Pleje](https://github.com/bryggers/pleje/issues/new/choose),
[Hus](https://github.com/bryggers/hus/issues/new/choose),
[Vink](https://github.com/bryggers/vink/issues/new/choose) oder
[Kvit](https://github.com/bryggers/kvit/issues/new/choose).
Für die [gemeinsame Anleitung](https://github.com/bryggers/.github/issues/new/choose)
gibt es einen eigenen Ort.

Schreib dazu, welche Version du wie installiert hast, was du getan hast
und an welcher Stelle es anders lief als erwartet. Ein Beispiel mit
erfundenen Daten genügt. Issues sind öffentlich. Lass echte Belege,
private Adressen, Einladungslinks, Zugangsdaten und vollständige Protokolle
weg. [Sicherheitslücken bitte vertraulich melden.](SECURITY.md)
