# Vier Apps auf einem Rechner

Styr führt Einkaufsliste und Vorrat. Pleje kennt die Geräte und ihre Batterien.
Vink meldet Alarme. Kvit liest Belege aus Paperless-ngx. Jede App hat ihre
eigene Datenbank und funktioniert auch allein.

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
HTTPS-Proxy hat, nimmt dessen Namen und leitet die vier Ports unten jeweils an
denselben Port auf `127.0.0.1` weiter. In diesem Fall entfällt der Tailscale-Block.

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
  printf 'ORIGIN=https://%s:%s\n%s_PORT=127.0.0.1:%s\n' "${HAUS:?}" "$port" "${app^^}" "$port" > "$app/.env"
}
vorbereiten sty-re styr 3000 &&
vorbereiten bryggers pleje 3100 &&
vorbereiten bryggers vink 3300
```

Wer kein Paperless hat, überspringt diesen Block. Für Kvit brauchst du ein eigenes Konto
in Paperless mit Zugriff auf die Belege, die es verarbeiten soll. Die Adresse des Archivs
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
den einmaligen Link. Öffne ihn nur selbst. Trage die Adresse aus Sicht des Containers
und den API-Token aus dem Paperless-Profil ein. Auf demselben Rechner erreicht Kvit
Paperless beispielsweise unter `http://host.docker.internal:8000`. Lass „Nur lesen“ zum Ausprobieren an.
[So erlaubst du Kvit später Änderungen](https://github.com/bryggers/kvit/blob/main/docs/betrieb.md#einrichten).

Öffne die Adressen mit deinem DNS-Namen anstelle von `haus.example.net`.

| Adresse | Erster Schritt |
|---|---|
| `https://haus.example.net:3000` | In Styr das erste Konto anlegen und etwas auf die Einkaufsliste setzen. |
| `https://haus.example.net:3100` | In Pleje ein Konto und ein Gerät anlegen. Für Batterien aus Home Assistant brauchst du Battery Notes. |
| `https://haus.example.net:3300` | In Vink das Konto anlegen und unter Quellen einen Meldeweg einrichten. |
| `https://haus.example.net:3400` | In Kvit mit dem Konto aus Paperless anmelden. Das Archiv bleibt in Paperless. |

Für Mitteilungen auf dem iPhone die jeweilige App in Safari über „Teilen“ zum
Home-Bildschirm hinzufügen, dort öffnen und Mitteilungen erlauben.

## Verbinden

In Pleje auf das Profilbild tippen. Unter „Gefunden“ stehen Styr und Vink.
Kvit findet Styr in den Einstellungen. Dafür musst du mit einem Konto
angemeldet sein, das in Paperless Superuser ist. Vergleiche die Adresse mit der Tabelle.
Auf „Verbinden“ tippen, in der anderen App die Zahl vergleichen und erlauben.

Fehlt ein Eintrag, müssen auch die Container den DNS-Namen erreichen und dem
HTTPS-Zertifikat vertrauen. Bei getrennten internen Adressen hilft
`EIGENE_ADRESSE` in der jeweiligen `.env`. `localhost` im Container meint nur
diesen Container. Hinter einem Proxy die Ports auf dem Rechner an
`127.0.0.1` gebunden lassen.

## Sichern und aktualisieren

Jede App legt nachts eine Sicherung unter `sicherungen/` in ihrem Ordner an.
Kopiere sie zusammen mit der Compose-Datei und der privaten `.env` verschlüsselt
auf einen zweiten Rechner. Paperless braucht eine eigene Sicherung.
Zum Aktualisieren im jeweiligen Ordner `docker compose pull && docker compose up -d`
ausführen. Eine geänderte Compose-Datei lädst du separat herunter.
