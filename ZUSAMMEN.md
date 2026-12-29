# Vier Apps auf einem Rechner

Styr führt Einkaufsliste und Vorrat. Pleje kennt die Geräte und ihre Batterien.
Vink meldet Alarme. Kvit liest Belege aus Paperless-ngx. Jede App hat ihre
eigene Datenbank und funktioniert auch allein. Wenn du erst einmal eine
App ausprobieren möchtest, hilft dir [die Auswahl](EINSTIEG.md).

Du brauchst Linux mit Docker Engine ab 25 und Compose ab 2.24, Bash und curl.
Für Kvit brauchst du außerdem
[Paperless-ngx ab 3.1](https://github.com/bryggers/kvit/blob/main/docs/betrieb.md).
Die Befehle sind für einen leeren Ordner und einen Rechner ohne frühere
Installationen dieser Apps gedacht. Führe sie in derselben Bash aus.

## Wenn du Home Assistant verwendest

Entscheide vor dem Start für jeden Dienst, wo seine Daten liegen. Eine HA-App
bringt einen eigenen Server und eine eigene Datenbank mit. Die Integration
bindet einen laufenden Server in Home Assistant ein. Installiere jeden Server
nur einmal. HA Container kann Integrationen laden, hat aber keinen App-Store.

| Styr | Pleje | Vink | Vorgehen |
|---|---|---|---|
| Docker | Docker | Docker | Die Befehle unten ausführen. HA ist optional. |
| HA-App | Docker | Docker | Styr in den Befehlen auslassen. Den Styr-Port für Pleje erreichbar machen. |
| Docker | HA-App | Docker | Pleje auslassen. Den Pleje-Port für Styr und Vink erreichbar machen. |
| HA-App | HA-App | Docker | Nur Vink mit Docker starten. Styr und Pleje über HA verbinden. Für Vink nur Pleje direkt erreichbar machen. |

Lass für jede HA-App auch die entsprechende Portweiterleitung im
Tailscale-Block und den Aufruf von `vorbereiten` weg. Kvit bleibt optional.
Kassenbons nimmt Styr ab 0.3.0 an. Welche Fassung in der HA-App steckt, zeigt
ihre Versionsnummer im App-Store.
Vink läuft separat und hat eine [Integration](https://github.com/bryggers/vink-homeassistant).

### HA-Apps und Docker verbinden

1. Auf HA OS die App-Repositories [Styr](https://github.com/sty-re/styr-homeassistant)
   und/oder [Pleje](https://github.com/bryggers/pleje-homeassistant) im App-Store
   hinzufügen. Gewünschte Apps installieren, **In Seitenleiste anzeigen**
   einschalten, starten und dort öffnen. Nach dem Kopieren der Integrationen
   HA einmal neu starten.
   Unter **Einstellungen › Geräte & Dienste** zuerst Styr, dann Pleje
   bestätigen. Sind beide HA-Apps, die Verbindung zu Styr in Pleje auswählen.
2. Für jeden Zugriff von Docker auf eine HA-App unter **Konfiguration › Netzwerk**
   den internen Port `3000/tcp` einem freien Host-Port zuordnen, etwa 3000
   für Styr oder 3100 für Pleje. Bei **Öffentliche Adresse (ORIGIN, optional)**
   die direkte Adresse eintragen und die App neu starten. Die Felder erscheinen
   erst mit den Schaltern **Deaktivierte Ports einblenden** und
   **Nicht verwendete optionale Konfigurationsoptionen einblenden**.
   Beispiel im vertrauten LAN: `http://192.168.1.20:3100`.
   Bei einem HTTPS-Proxy seine Adresse verwenden.
   Den Port nur für das eigene Netz oder den Proxy öffnen.
3. Die Docker-Dienste unten einrichten. Ihre HTTPS-Adressen müssen auch von
   der HA-App aus funktionieren. Sonst gibst du sie zusätzlich im Heimnetz
   frei, wie es unter dieser Liste steht. Der Link aus der HA-Seitenleiste gilt nur
   für deine Sitzung. Ein interner Supervisor-Name ist von Docker aus in der
   Regel unerreichbar. Überspringe in diesem Fall die automatische Kopplung
   im HA-Dialog und verbinde die Dienste direkt.
4. Fehlt **Gefunden**, in Pleje unter **Profilbild › Verbindungen › Schlüssel**
   für jeden Partner einen eigenen Schlüssel mit allen Rechten erzeugen.
   Die direkte Pleje-Adresse und den jeweiligen Schlüssel in Styr unter
   **Einstellungen › Verbindungen** bzw. in Vink unter **Profilbild › Apps › Pleje**
   einsetzen. Bietet Pleje neben dem Schlüssel `pleje:3000` oder
   `58ade7f9-pleje:3000` zum Kopieren an, ist das der interne Name. Er gilt nur
   im selben Docker-Netz oder innerhalb von Home Assistant.
   Für ein bereits über HA verbundenes Paar entfällt dieser Schritt.
5. Prüfe jede Richtung in beiden Apps und noch einmal nach einem Neustart.
   Bei einseitiger Verbindung die Rückadresse und die Erreichbarkeit aus dem
   anderen Netz prüfen. Vink erhält Vorratsdaten über Pleje. Es braucht keinen
   eigenen Styr-Schlüssel.

### Docker-Dienste im Heimnetz freigeben

Die Befehle unten öffnen jeden Dienst nur auf `127.0.0.1` und über HTTPS. Namen
aus Tailscale kennt Home Assistant OS ohne weitere Schritte nicht. Erreicht die
HA-App den Dienst so nicht, fehlt der Rückweg. Das Beispiel gibt dafür Vink auf
einem Rechner mit der festen Adresse `192.168.1.21` frei.

1. In `vink/docker-compose.override.yml` die Zeile mit `ports` ergänzen:

   ```yaml
   services:
     vink:
       networks: [default, bryggers]
       ports: ["192.168.1.21:3300:3000"]
   networks:
     bryggers:
       external: true
   ```

2. In `vink/.env` die vorhandene Zeile ändern in
   `EIGENE_ADRESSE=http://192.168.1.21:3300`.
3. Im Ordner `vink` `docker compose up -d` ausführen.

Für Styr nimmst du Port 3000, für Pleje 3100. Das `:3000` am Ende der Zeile mit
`ports` bleibt immer gleich. Lauscht dein HTTPS-Proxy auf der Netzadresse schon
mit demselben Port, nimm an beiden Stellen einen anderen, etwa 13300. Dieser Weg
ist unverschlüsselt und gehört nur ins eigene Netz. Wer ihn nutzt, kann in der
Kopfzeile aus `ADDRESS_HEADER` jede Adresse nennen. Die Sperre nach zu vielen falschen
Passwörtern greift dann nur noch je Benutzername.

`EIGENE_ADRESSE` fasst nur eine Adresse. Verbinde deshalb die Docker-Apps
untereinander, bevor du die Zeile änderst. Danach brauchen sie füreinander einen
Schlüssel und den Namen im Docker-Netz, etwa `http://vink:3000`.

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
In einem Proxy-Container zeigt `127.0.0.1` auf den Proxy selbst. Hänge ihn an
das Docker-Netz `bryggers`, das im nächsten Abschnitt entsteht, und leite an
`http://styr:3000`, `http://pleje:3000`, `http://vink:3000` und
`http://kvit:3000` weiter.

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

Der Block legt je App einen Ordner an und verbindet die Apps über ein
gemeinsames Docker-Netz namens `bryggers`. Dort heißen sie `styr`, `pleje`,
`vink` und `kvit` und lauschen alle auf Port 3000. Untereinander brauchen sie
den HTTPS-Namen nicht. Lass die Zeile jeder App weg, die du nicht willst. Ein
zweiter Lauf lässt fertige Ordner in Ruhe.

`ADDRESS_HEADER` sagt den Apps, in welcher Kopfzeile dein HTTPS-Proxy die Adresse
des Geräts nennt. Ohne sie sperrt, wer sich zu oft vertippt, alle anderen mit aus.

```bash
umask 077
docker network inspect bryggers >/dev/null 2>&1 || docker network create bryggers
vorbereiten() {
  local org=$1 app=$2 port=$3
  if test -e "$app/.env"; then
    if test -e "$app/docker-compose.override.yml"; then echo "$app ist schon vorbereitet."
    else echo "$app läuft schon, aber noch ohne das gemeinsame Netz. Weiter bei „Eine App läuft schon“."; fi
    return
  fi
  mkdir -p "$app" || return 1
  curl -fsSL "https://raw.githubusercontent.com/$org/$app/main/docker/docker-compose.yml" -o "$app/docker-compose.yml" || return 1
  printf 'services:\n  %s:\n    networks: [default, bryggers]\nnetworks:\n  bryggers:\n    external: true\n' "$app" > "$app/docker-compose.override.yml"
  printf 'ORIGIN=https://%s:%s\n%s_PORT=127.0.0.1:%s\nADDRESS_HEADER=x-forwarded-for\nEIGENE_ADRESSE=http://%s:3000\n' "${HAUS:?}" "$port" "$(printf '%s' "$app" | tr '[:lower:]' '[:upper:]')" "$port" "$app" > "$app/.env"
}
vorbereiten sty-re styr 3000
vorbereiten bryggers pleje 3100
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

### Eine App läuft schon

Hast du eine App vorher einzeln installiert, hängst du sie von Hand an dasselbe Netz.
Beide Apps brauchen das, sonst fehlt der Rückweg. Das Beispiel gilt für Pleje, im
Ordner mit der `docker-compose.yml`. Für eine andere App setzt du überall deren Namen ein.
Läuft die App nach dem Beispiel mit Tailscale, gelten stattdessen die Schritte in der
Anleitung dort.

1. Gibt es das Netz noch nicht, `docker network create bryggers` ausführen.
2. Die Datei `docker-compose.override.yml` anlegen:

   ```yaml
   services:
     pleje:
       networks: [default, bryggers]
   networks:
     bryggers:
       external: true
   ```

3. In `.env` die Zeile `EIGENE_ADRESSE=http://pleje:3000` ergänzen.
4. `docker compose up -d` ausführen.

## Starten

Falls ein Download fehlgeschlagen ist, führe zuerst den betroffenen Block noch
einmal aus. Er holt nur nach, was fehlt.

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

In Pleje auf das Profilbild tippen. Unter „Gefunden“ stehen Styr mit
`styr:3000` und Vink mit `vink:3000`. Das sind ihre Namen im Docker-Netz, die
Ports aus der Tabelle gelten für den Browser. Auf „Verbinden“ tippen, in der
anderen App die Zahl vergleichen und bei Übereinstimmung erlauben. Dort steht
`pleje:3000` dabei.

**Kvit ohne KI.** Mit festen Regeln erkennt Kvit unter anderem Zahlungsdaten
aus E-Rechnungen und GiroCodes. Einzelne Artikel aus Kassenbons brauchen
eine KI, die Bilder lesen kann. Ohne sie kannst du die Verbindung zu Styr
überspringen. `KI_ANBIETER=aus` schaltet die KI aus. „Nur lesen“ regelt
unabhängig davon, ob Kvit das Archiv ändern darf.

Wer Kvit mit Styr verbinden möchte, findet Styr in den Einstellungen von Kvit.
Dafür muss die angemeldete Person in Paperless Superuser sein. Prüfe wie bei
Pleje die Adresse und die Zahl.

Fehlt ein Eintrag, sieh in den Ordnern beider Apps nach. In
`docker-compose.override.yml` muss das Netz `bryggers` stehen und in `.env` die
`EIGENE_ADRESSE` mit dem Namen der App, etwa `http://pleje:3000`. Führe nach einer
Änderung dort `docker compose up -d` aus. Die Apps suchen höchstens einmal in der
Minute. Die Ports in `.env` bleiben an `127.0.0.1` gebunden.

Eine App in Home Assistant erreicht das Docker-Netz nicht. Für sie gilt
[ein eigener Abschnitt](ZUSAMMEN.md#wenn-du-home-assistant-verwendest). Auch die
Integrationen dort bekommen die HTTPS-Adresse aus der Tabelle, nicht den Namen
aus dem Docker-Netz.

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
Kopiere sie zusammen mit den beiden Compose-Dateien und der privaten `.env`
verschlüsselt auf einen zweiten Rechner. Paperless braucht eine eigene Sicherung.
Auf einem neuen Rechner legst du vor dem Zurückspielen mit
`docker network create bryggers` das Netz an.
Zum Aktualisieren im jeweiligen Ordner `docker compose pull && docker compose up -d`
ausführen. Eine geänderte `docker-compose.yml` lädst du separat herunter.
