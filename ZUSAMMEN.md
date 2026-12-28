# Vier Apps auf einem Rechner

Styr führt Einkaufsliste und Vorrat. Pleje kennt die Geräte und ihre Batterien.
Vink meldet Alarme. Kvit liest Belege aus Paperless-ngx. Jede App hat ihre
eigene Datenbank und funktioniert auch allein. Wenn du erst einmal eine
App ausprobieren möchtest, hilft dir [die Auswahl](EINSTIEG.md).

Du brauchst Linux mit Docker Compose ab 2.24, Bash und curl. Für Kvit brauchst
du außerdem [Paperless-ngx ab 3.1](https://github.com/bryggers/kvit/blob/main/docs/betrieb.md).
Die Befehle sind für einen leeren Ordner und einen Rechner ohne frühere
Installationen dieser Apps gedacht. Führe sie in derselben Bash aus.

## HTTPS

Das Beispiel nutzt [Tailscale Serve](https://tailscale.com/kb/1312/serve)
auf dem Rechner selbst. Melde ihn und dein Telefon im selben privaten Netz an.
Aktiviere MagicDNS und HTTPS. Erlaube während der Einrichtung nur dir
den Zugriff. Unter demselben Namen teilt der Browser die Cookies über
Portgrenzen hinweg. Betreibe dort nur Dienste, denen du vertraust.
Die erste Person, die Styr, Pleje oder Vink öffnet, kann das erste Konto anlegen.

Setze `HAUS` auf den vollständigen DNS-Namen des Rechners. Wer bereits einen
HTTPS-Proxy hat, nimmt dessen Namen und überspringt den Tailscale-Block.
Die HTTPS-Ports in der Tabelle und in `ORIGIN` bleiben gleich.
Ohne Kvit streichst du im Tailscale-Block die 3400.

Läuft der Proxy direkt auf dem Rechner und lauscht nur auf dessen Netzadresse,
kann er jeden Port an denselben Port auf `127.0.0.1` weiterleiten. Lauscht er auf
allen Adressen, braucht Docker freie lokale Ports. Ändere dann vor dem Start
zum Beispiel in `styr/.env` nur `STYR_PORT=127.0.0.1:13000` und leite HTTPS auf
Port 3000 an `http://127.0.0.1:13000` weiter. Verfahre mit den anderen Apps genauso.
In einem Proxy-Container zeigt `127.0.0.1` auf den Proxy selbst. Verwende dort
ein gemeinsames Docker-Netz für den Proxy und die App-Dienste. Lass die
Datenbanken in den eigenen Netzen der jeweiligen App. Die App-Dienste
brauchen weiterhin auch ihr eigenes Netz.

```bash
read -rp 'DNS-Name des Rechners: ' HAUS
```

```bash tailscale
for port in 3000 3100 3300 3400; do
  sudo tailscale serve --bg --https="$port" "http://127.0.0.1:$port"
done
sudo tailscale serve status
```

## Ein Ordner je App

```bash
umask 077
vorbereiten() {
  local org=$1 app=$2 port=$3
  mkdir "$app" || return 1
  curl -fsSL "https://raw.githubusercontent.com/$org/$app/main/docker/docker-compose.yml" -o "$app/docker-compose.yml" || return 1
  printf 'ORIGIN=https://%s:%s\n%s_PORT=127.0.0.1:%s\n' "${HAUS:?}" "$port" "$(printf '%s' "$app" | tr '[:lower:]' '[:upper:]')" "$port" > "$app/.env"
}
vorbereiten sty-re styr 3000 &&
vorbereiten bryggers pleje 3100 &&
vorbereiten bryggers vink 3300
```

Wer kein Paperless hat, überspringt diesen Block und die Schritte für Kvit.
Lege für Kvit ein eigenes Dienstkonto in Paperless an. Gib ihm Zugriff auf die
Belege, die es verarbeiten soll. Die Adresse des Archivs
und den API-Token trägst du nach dem Start in Kvit ein. Falls der Browser für Paperless
eine andere Adresse braucht als der Container, trage sie nach diesem Block vor dem Start
als `PAPERLESS_LINK=https://papier.example.net` in `kvit/.env` ein.

```bash
vorbereiten bryggers kvit 3400
```

## Starten

Falls ein Download fehlgeschlagen ist, halte hier an. Prüfe zuerst die Datei
im betroffenen Ordner.

```bash
for app in styr pleje vink kvit; do
  if test -d "$app"; then
    (cd "$app" && docker compose up -d --wait --wait-timeout 240) || break
  fi
done
```

Für Kvit zeigt `(cd kvit && docker compose exec kvit cat /tmp/kvit-einrichten)`
den einmaligen Link. Öffne ihn nur selbst in einem neuen Tab. Trage die Adresse aus
Sicht des Containers und den API-Token aus dem Profil des Dienstkontos ein.
Auf demselben Rechner kann `http://host.docker.internal:8000` passen, wenn
Paperless auf Port 8000 auch vom Docker-Netz aus erreichbar ist. Eine Bindung
nur an `127.0.0.1` genügt dafür unter Linux nicht. Lass „Nur lesen“ zum Ausprobieren an.
[So erlaubst du Kvit später Änderungen](https://github.com/bryggers/kvit/blob/main/docs/betrieb.md#einrichten).

Öffne die Adressen mit deinem DNS-Namen anstelle von `haus.example.net`.

| Adresse | Erster Schritt |
|---|---|
| `https://haus.example.net:3000` | In Styr das erste Konto anlegen und etwas auf die Einkaufsliste setzen. |
| `https://haus.example.net:3100` | In Pleje ein Konto und ein Gerät anlegen. Für Batterien aus Home Assistant brauchst du Battery Notes. |
| `https://haus.example.net:3300` | In Vink das erste Konto anlegen. Ohne eigenes Monitoring kannst du „Quellen“ überspringen und unten mit Pleje den ersten Alarm ausprobieren. |
| `https://haus.example.net:3400` | In Kvit mit dem persönlichen Paperless-Konto anmelden. Suche unter „Ablage“ nach einem bekannten Beleg. „Neu“ kann anfangs leer sein. |

Für Mitteilungen auf dem iPhone die jeweilige App in Safari über „Teilen“ zum
Home-Bildschirm hinzufügen, dort öffnen und Mitteilungen erlauben.

## Eine zweite Person einladen

Öffne in Styr, Pleje und Vink jeweils **Profilbild › Personen › Person einladen**.
Gib der zweiten Person die drei Links direkt weiter. Jeder Link gilt sieben Tage
und lässt sich einmal verwenden. Die Person legt in jeder App ein eigenes Konto an.
In Styr dürfen alle mit einem lokalen Konto weitere Personen einladen. Eine
besondere Kinderrolle gibt es dort nicht.

Zum Ausprobieren setzt du in Styr Milch auf die Liste. Die zweite Person hakt
sie ab. Sobald du die Milch im Wagen siehst, ergänze Brot. Es sollte bei der
anderen Person ohne Neuladen erscheinen.

Für Kvit braucht jede Person ein eigenes Paperless-Konto. Erlaube in
Paperless das Ansehen von Dokumenten und UI-Einstellungen
(`view_document` und `view_uisettings`).
Kvit zeigt eigene Belege und solche ohne Besitzer. Einzelne Freigaben aus
Paperless übernimmt Kvit nicht. Behaltet den API-Token beim Dienstkonto.

## Verbinden

In Pleje auf das Profilbild tippen. Unter „Gefunden“ stehen Styr und Vink.
Vergleiche die Adresse mit der Tabelle. Auf „Verbinden“ tippen, in der
anderen App die Zahl vergleichen und bei Übereinstimmung erlauben.

**Kvit ohne KI.** Mit festen Regeln erkennt Kvit unter anderem Zahlungsdaten
aus E-Rechnungen und GiroCodes. Einzelne Artikel aus Kassenbons brauchen
eine KI, die Bilder lesen kann. Ohne sie kannst du die Verbindung zu Styr
überspringen. `KI_ANBIETER=aus` schaltet die KI aus. „Nur lesen“ regelt
unabhängig davon, ob Kvit das Archiv ändern darf.

Wer Kvit mit Styr verbinden möchte, findet Styr in den Einstellungen von Kvit.
Dafür muss die angemeldete Person in Paperless Superuser sein. Prüfe wie bei
Pleje die Adresse und die Zahl.

Fehlt ein Eintrag, müssen auch die Container den DNS-Namen erreichen und dem
HTTPS-Zertifikat vertrauen. Bei getrennten internen Adressen hilft
`EIGENE_ADRESSE` in der jeweiligen `.env`. `localhost` im Container meint nur
diesen Container. Hinter einem Proxy die Ports auf dem Rechner an
`127.0.0.1` gebunden lassen.

## Der erste Alarm ohne Alertmanager

1. Verbinde Pleje mit Vink. Prüfe in Pleje unter **Verbindungen › Vink**,
   ob **Überfälliges melden** eingeschaltet ist.
2. Lege in Pleje aus den Vorlagen eine Spülmaschine als Testgerät an.
   Tippe auf **Geräte**. Siehst du noch die Vorlagen, tippe erneut auf
   **Geräte**. Öffne die Spülmaschine, tippe auf **Sieb reinigen** und
   sichere eine letzte Reinigung vor etwa 80 Tagen.
3. Öffne **Sieb reinigen** erneut. Schalte unter **Aufgabe bearbeiten**
   den Schalter **Wichtig** ein und sichere die Aufgabe.
4. In Vink erscheint unter **Aktiv** der Alarm für das überfällige Sieb.
   Trage in Pleje die Reinigung für heute ein. Der Alarm verschwindet wieder.
   Sind keine weiteren Alarme aktiv, steht dort „Alles ruhig“.

## Sichern und aktualisieren

Jede App legt nachts eine Sicherung unter `sicherungen/` in ihrem Ordner an.
Kopiere sie zusammen mit der Compose-Datei und der privaten `.env` verschlüsselt
auf einen zweiten Rechner. Paperless braucht eine eigene Sicherung.
Zum Aktualisieren im jeweiligen Ordner `docker compose pull && docker compose up -d`
ausführen. Eine geänderte Compose-Datei lädst du separat herunter.
