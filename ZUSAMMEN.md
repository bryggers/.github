# Fünf Apps auf einem Rechner

Styr führt Einkaufsliste und Vorrat. Pleje kennt die Geräte und ihre Batterien.
Vink meldet Alarme. Kvit liest Belege aus Paperless-ngx. Hus zeigt das Haus als
Grundriss und schaltet es über Home Assistant. Jede App hat ihre eigene Datenbank.
Du kannst jede einzeln installieren. Wenn du erst einmal eine App ausprobieren
möchtest, hilft dir [die Auswahl](EINSTIEG.md).

Du brauchst ein Linux mit 64 Bit, Docker Engine ab 24, Compose ab 2.20, Bash und
curl. `docker version` und `docker compose version` zeigen beide Fassungen. Fehlt ein
Befehl oder ist eine zu alt, nimm Docker aus dem
[Paketverzeichnis von Docker](https://docs.docker.com/engine/install/). Das Snap-Paket, das Ubuntu
beim Installieren anbietet, findet die Dateien nur im eigenen Home-Ordner. Woanders
heißt es „no configuration file provided: not found“. Geht `docker` nur mit `sudo`, nimm
deinen Benutzer
[in die Gruppe `docker` auf](https://docs.docker.com/engine/install/linux-postinstall/)
und melde dich neu an.
Der Rechner sollte 2 GB Arbeitsspeicher haben, Home Assistant und Paperless
nicht mitgerechnet. Mit 1 GB laufen Styr, Pleje, Vink und Kvit auch, aber ein PDF ab
etwa 40 MB bringt Kvit zum Absturz. Für Kvit brauchst du außerdem
[Paperless-ngx ab 3.1](https://github.com/bryggers/kvit/blob/main/docs/betrieb.md),
für Hus Home Assistant.
Die Befehle sind für einen leeren Ordner und einen Rechner ohne frühere
Installationen dieser Apps gedacht. Führe sie in derselben Bash aus.
Mit [Portainer oder Dockge](ZUSAMMEN.md#mit-portainer-oder-dockge) geht es auch, ebenso
[in Proxmox oder mit Podman](ZUSAMMEN.md#in-proxmox-oder-mit-podman). Was dort anders ist,
steht am Ende.

## Wenn du Home Assistant verwendest

Deine App läuft schon in Docker? [Installiere nur die Integration](ZUSAMMEN.md#docker-apps-mit-home-assistant-verbinden).

Entscheide vor dem Start für jeden Dienst, wo seine Daten liegen. Eine HA-App
bringt einen eigenen Server und eine eigene Datenbank mit. Die Integration
bindet einen laufenden Server in Home Assistant ein. Installiere jeden Server
nur einmal. HA Container kann Integrationen laden, hat aber keinen App-Store.
Aus einer HA-App ziehst du später noch nach Docker um
([Styr](https://docs.sty.re/home-assistant/#von-der-app-nach-docker-umziehen),
[Pleje](https://github.com/bryggers/pleje/blob/main/docs/installation.md#von-der-app-in-home-assistant-nach-docker),
[Hus](https://github.com/bryggers/hus/blob/main/docs/installation.md#von-der-app-in-home-assistant-nach-docker)),
umgekehrt nicht.

| Styr | Pleje | Vink | Vorgehen |
|---|---|---|---|
| Docker | Docker | Docker | Die Befehle unten ausführen. HA ist optional. |
| HA-App | Docker | Docker | Styr in den Befehlen auslassen. Den Styr-Port für Pleje erreichbar machen. |
| Docker | HA-App | Docker | Pleje auslassen. Den Pleje-Port für Styr und Vink erreichbar machen. |
| HA-App | HA-App | Docker | Nur Vink mit Docker starten. Styr und Pleje per Zahl verbinden. Für Vink nur Pleje direkt erreichbar machen. |
| HA-App | HA-App | HA-App | In Pleje unter **Gefunden** zuerst Styr, dann Vink verbinden. |

Lass für jede HA-App auch die entsprechende Portweiterleitung im
Tailscale-Block und den Aufruf von `vorbereiten` weg. Kvit bleibt optional.
Kassenbons nimmt Styr ab 0.3.0 an. Welche Fassung in der HA-App steckt, zeigt
ihre Versionsnummer im App-Store.

**Auf demselben Home Assistant** finden sich Styr und Pleje selbst. Öffne in Pleje
dein Profilbild und tippe unter **Gefunden** bei Styr auf **Verbinden**. Öffne
Styr, prüfe die Adresse und vergleiche die zweistellige Zahl. Stimmt sie in
beiden Apps überein, tippe auf **Erlauben**. Das geht auch von Styr aus unter
**Einstellungen › Verbindungen**. Eine bestehende Verbindung kannst du so lassen.

**Vink** kannst du auf Home Assistant OS [als App installieren](https://github.com/bryggers/vink-homeassistant#vink-als-app-installieren).
Lege vor dem Start unter **Konfiguration** das erste Konto an. Leere nach der Anmeldung
das Passwortfeld in der Konfiguration, speichere und bestätige den Neustart.

Laufen Vink ab 0.6.5 und Pleje ab 0.5.4 auf demselben Home Assistant, tippe in Vink
unter **Profilbild › Apps** bei Pleje auf **Verbinden**. Öffne Pleje in der
Seitenleiste. Zeigen beide Apps dieselbe Zahl, tippe in Pleje auf **Erlauben**.
Die Apps tauschen ihre Schlüssel selbst aus. Der Pleje-Port kann geschlossen bleiben.
[Hilfe für ältere Versionen](https://github.com/bryggers/vink-homeassistant/blob/main/vink/DOCS.md#pleje-auf-demselben-gerät)

Damit Home Assistant selbst Alarme meldet, richte auch die [Integration Vink](https://github.com/bryggers/vink-homeassistant#install-the-integration) ein.

**Kvit** kannst du auf Home Assistant OS [als App installieren](https://github.com/bryggers/kvit-homeassistant).
Läuft Paperless-ngx dort ebenfalls als App, findet Kvit das Archiv selbst.
Öffne nach dem Start die Benutzeroberfläche und melde dich einmal als Paperless-Administrator an.
Kvit richtet nach deiner Zustimmung ein eigenes Lesekonto für vorhandene und neue Dokumente ein.
Für den Alltag meldest du dich mit deinem persönlichen Paperless-Konto an.
Für Kassenbons tippst du mit einem Paperless-Administratorkonto in Kvit unter
**Einstellungen › Verbindungen** bei Styr auf **Verbinden**. Vergleiche die Zahl
und bestätige in Styr.

**Hus** verbindet sich nur mit Home Assistant. Auf Home Assistant OS kannst du
[Hus als App installieren](https://github.com/bryggers/hus-homeassistant#deutsch).
Dann ist Hus sofort mit Home Assistant verbunden. Für die Pflege richte dort
auch die [Pleje-Integration](https://github.com/bryggers/pleje-homeassistant) ein.
Öffne in Hus das Gerät und bestätige, welches Gerät in Pleje dazugehört.
Für Docker folgst du dieser Anleitung und
[verbindest Hus nach dem Start](ZUSAMMEN.md#hus-mit-home-assistant-verbinden).
Schloss und Tor öffnen, Mitteilungen und das Symbol auf dem Home-Bildschirm
brauchen in beiden Fällen eine eigene HTTPS-Adresse für Hus.

### HA-Apps und Docker verbinden

1. Auf HA OS die App-Repositories [Styr](https://github.com/sty-re/styr-homeassistant)
   und/oder [Pleje](https://github.com/bryggers/pleje-homeassistant) im App-Store
   hinzufügen. Gewünschte Apps installieren, **In Seitenleiste anzeigen**
   einschalten, starten und dort öffnen. Beim ersten Start legen sie ihre
   Integration selbst in Home Assistant ab. Danach HA einmal neu starten.
   Unter **Einstellungen › Geräte & Dienste** zuerst Styr, dann Pleje
   bestätigen. Hast du die Apps bereits per Zahl verbunden, bist du damit fertig.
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
   der HA-App aus funktionieren. Sonst gibst du sie zusätzlich
   [im Heimnetz frei](ZUSAMMEN.md#docker-dienste-im-heimnetz-freigeben). Der Link aus der
   HA-Seitenleiste gilt nur für deine Sitzung. Ein interner Supervisor-Name ist von Docker aus in der
   Regel unerreichbar. Überspringe in diesem Fall die automatische Kopplung
   im HA-Dialog und verbinde die Dienste direkt.
4. Steht die andere App in Pleje nicht unter [**Gefunden**](ZUSAMMEN.md#verbinden) oder
   fehlt dieser Abschnitt ganz, dort unter **Profilbild › Verbindungen › Schlüssel**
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

## Docker-Apps mit Home Assistant verbinden

Deine App und ihre Daten bleiben in Docker. In Home Assistant OS oder
Home Assistant Container installierst du nur die Integration. Melde dich dafür
in Home Assistant als Administrator und in deiner App mit deinem eigenen Konto an.

Für alle fünf Integrationen braucht der Marketplace ein GitHub-Konto.
Erscheint **GitHub verbinden**, wähle **Fortfahren**. Gib den angezeigten Code
auf [github.com/login/device](https://github.com/login/device) ein und bestätige
die Verbindung. Öffne danach den Marketplace-Link deiner App noch einmal.
Die Verbindung gilt auch für die anderen vier Apps.

### So geht es mit Pleje

1. Öffne [Pleje im Marketplace](https://my.home-assistant.io/redirect/marketplace_repository/?owner=bryggers&repository=pleje-homeassistant&category=integration).
   Bestätige die Adresse von Home Assistant und tippe auf **Installieren**.
2. Öffne **Einstellungen › Geräte & Dienste › Integration hinzufügen › Pleje**,
   falls die Einrichtung nicht von selbst startet.
3. Gib die Adresse ein, unter der Home Assistant Pleje erreicht, zum Beispiel
   `https://haus.example.net:3100`. Lass den API-Schlüssel leer.
4. Öffne den Link neben der sechsstelligen Zahl. Vergleiche die Zahl in Pleje
   mit der in Home Assistant. Stimmen beide überein, tippe in Pleje auf
   **Erlauben**. Die Zahl gilt fünf Minuten.
5. Kehre zu Home Assistant zurück und bestätige. Wähle, ob Pleje auch
   Geräte, Batterien und Zählerstände aus Home Assistant lesen darf.

Unter **Geräte & Dienste › Pleje** siehst du jetzt deine Integration.

### So geht es mit Kvit

1. Verbinde Kvit zuerst mit Paperless-ngx. Melde dich in Kvit mit einem Konto an,
   das in Paperless Superuser ist.
2. Öffne in Kvit **Einstellungen › Verbindungen › Home Assistant › Integration einrichten**.
   Tippe auf **Im Marketplace öffnen** und installiere [Kvit](https://my.home-assistant.io/redirect/marketplace_repository/?owner=bryggers&repository=kvit-homeassistant&category=integration).
3. Füge bei Bedarf unter **Einstellungen › Geräte & Dienste** die Integration **Kvit** hinzu.
   Gib die Adresse von Kvit ein, zum Beispiel `https://haus.example.net:3400`.
   Lass **Kvit-Schlüssel** leer und tippe auf **Weiter**.
4. Öffne den Link in Home Assistant. Vergleiche die sechsstellige Zahl in Kvit mit
   der in Home Assistant. Tippe nur auf **Erlauben**, wenn die Zahlen übereinstimmen
   und du die Einrichtung selbst gestartet hast.
5. Tippe innerhalb von fünf Minuten in Home Assistant auf **Weiter**.

Home Assistant sieht, wie viele gemeinsame Rechnungen und Antworten offen sind
und wann sie fällig werden. **Summen je Währung teilen** kannst du später in
Kvit einschalten. Persönliche und vertrauliche Belege bleiben privat.

### Die anderen Apps

Genauso geht es mit [Styr](https://my.home-assistant.io/redirect/marketplace_repository/?owner=sty-re&repository=styr-homeassistant&category=integration),
[Hus](https://my.home-assistant.io/redirect/marketplace_repository/?owner=bryggers&repository=hus-homeassistant&category=integration)
und [Vink](https://my.home-assistant.io/redirect/marketplace_repository/?owner=bryggers&repository=vink-homeassistant&category=integration).
In Hus bestätigt ein Erwachsener den Zugriff. Lass die Integration anschließend
den Zugang zu Home Assistant einrichten, damit Hus deine Geräte steuern kann.

### Wenn es hakt

- **Im Marketplace fehlt die Version.** Aktualisiere die Angaben zur Integration.
  Meldet Home Assistant, dass GitHub die Anfragen begrenzt, versuche es später erneut.
- **Der Link öffnet die App nicht.** Öffne sie wie gewohnt, wähle in den Einstellungen
  die Home-Assistant-Integration und gib dort die Zahl ein.
- **Home Assistant erreicht die App nicht.** Verwende die Serveradresse samt Port.
  Mit `localhost` erreicht Home Assistant nur sich selbst. Nutze HTTPS oder
  [eine Adresse im vertrauten Heimnetz](ZUSAMMEN.md#docker-dienste-im-heimnetz-freigeben).
- **Es erscheint keine Zahl.** Aktualisiere die App und die Integration. Bei älteren
  Versionen kannst du weiter einen eigenen Schlüssel für Home Assistant eintragen.

## HTTPS

Das Beispiel nutzt [Tailscale Serve](https://tailscale.com/kb/1312/serve)
auf dem Rechner selbst. Hast du schon einen HTTPS-Proxy wie Caddy, Traefik oder Nginx
Proxy Manager, brauchst du Tailscale nicht.
Sonst [installiere es](https://tailscale.com/download) dort und auf deinem Telefon und
melde beide im selben privaten Netz an.
Aktiviere MagicDNS und HTTPS. Schalte in der Tailscale-Verwaltung unter
**Machines** für diesen Rechner „Disable key expiry“ ein, sonst fällt er nach
180 Tagen aus dem Netz. Erlaube während der Einrichtung nur dir den Zugriff.
Unter demselben Namen teilt der Browser die Cookies über Portgrenzen hinweg.
Betreibe dort nur Dienste, denen du vertraust.
Die erste Person, die Styr, Pleje, Vink oder Hus öffnet, kann das erste Konto anlegen.

Setze `HAUS` auf den vollständigen DNS-Namen des Rechners. Bei Tailscale steht er in der
Verwaltung unter **Machines** auf der Seite des Rechners, etwa `haus.tail1234.ts.net`.
Wer bereits einen HTTPS-Proxy hat, nimmt dessen Namen und überspringt den Tailscale-Block.
Die HTTPS-Ports in der Tabelle und in `ORIGIN` bleiben gleich.
Ohne Kvit streichst du im Tailscale-Block die 3400, ohne Hus die 3200.

**Eigener Name je App auf Port 443:** Leite ihn an `127.0.0.1` und den Port aus der
Tabelle weiter. Die `.env` der Apps legt erst der nächste Abschnitt an. Trag dort vor dem
Start die Namen ein, etwa `ORIGIN=https://styr.example.net` in `styr/.env`, und öffne
später diese Adressen statt der aus der Tabelle.

**Namen, die nur ins Heimnetz zeigen,** etwa auf `192.168.1.20`: Der Proxy bekommt das
Zertifikat dann nur über die
[DNS-Challenge](https://caddyserver.com/docs/automatic-https#dns-challenge), denn von
außen ist der Rechner nicht zu erreichen. Eine FRITZ!Box verwirft solche Namen ab Werk,
und im WLAN findet kein Gerät die Apps. Trag jeden ganzen Namen dort unter
**Heimnetz › Netzwerk › Netzwerkeinstellungen** beim DNS-Rebind-Schutz als Ausnahme ein.
Je nach FRITZ!OS steckt der hinter „weitere Einstellungen“ oder „Erweiterte
Netzwerkeinstellungen ändern“.

**Proxy direkt auf dem Rechner:** Lauscht er nur auf der Netzadresse, leitet er jeden Port
an denselben Port auf `127.0.0.1` weiter. Lauscht er auf allen Adressen, braucht Docker
andere Ports. Ändere dann vor dem Start zum Beispiel in `styr/.env` nur
`STYR_PORT=127.0.0.1:13000` und leite HTTPS auf Port 3000 an `http://127.0.0.1:13000`
weiter, die anderen Apps genauso.

**Proxy in einem Container:** Dort zeigt `127.0.0.1` auf den Proxy selbst. Leite an
`http://styr:3000`, `http://pleje:3000`, `http://hus:3000`, `http://vink:3000` und
`http://kvit:3000` weiter und hänge den Proxy an das Docker-Netz `bryggers`, sobald es
der nächste Abschnitt angelegt hat: mit `docker network connect bryggers <Name des Containers>` und einem
Neustart des Containers. Steht er in einer Compose-Datei, bekommt er dort dieselben Zeilen
mit `networks` wie unter [Eine App läuft schon](#eine-app-läuft-schon). Belegt er die Ports
3000 bis 3400 selbst, brauchen die Apps vor dem Start andere, etwa
`STYR_PORT=127.0.0.1:13000` in `styr/.env`. Weitergeleitet wird trotzdem an
`http://styr:3000`. Traefik braucht an jeder App zusätzlich das Label
`traefik.docker.network=bryggers`, sonst nimmt es manchmal ihr anderes Netz und meldet
`Gateway Timeout`.

```bash
read -rp 'DNS-Name des Rechners: ' HAUS
```

```bash tailscale
for port in 3000 3100 3200 3300 3400; do
  sudo tailscale serve --bg --https="$port" "http://127.0.0.1:$port"
done
sudo tailscale serve status
```

## Ein Ordner je App

Der Block legt je App einen Ordner an und verbindet die Apps über ein
gemeinsames Docker-Netz namens `bryggers`. Dort heißen sie `styr`, `pleje`, `hus`,
`vink` und `kvit` und lauschen alle auf Port 3000. Untereinander brauchen sie
den HTTPS-Namen nicht. Lass die Zeile jeder App weg, die du nicht willst, ohne
Home Assistant also die mit `hus`. Ein zweiter Lauf lässt fertige Ordner in Ruhe.
Läuft eine App auf diesem Rechner schon in einem anderen Ordner, bleibt sie dort,
und der Block sagt, wo es weitergeht.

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
  local da; da=$(docker ps -a --filter "label=com.docker.compose.project=$app" --format '{{.Label "com.docker.compose.project.working_dir"}}' | head -n 1)
  if test -n "$da"; then echo "$app gibt es auf diesem Rechner schon, in $da. Weiter bei „Eine App läuft schon“. Fehlt der Ordner, zuerst: docker compose -p $app down"; return; fi
  mkdir -p "$app/sicherungen" || return 1
  test ! -e "$app/docker-compose.yml" || cp -p "$app/docker-compose.yml" "$app/docker-compose.yml.vorher"
  curl -fsSL "https://raw.githubusercontent.com/$org/$app/main/docker/docker-compose.yml" -o "$app/docker-compose.yml" || return 1
  printf 'services:\n  %s:\n    networks: [default, bryggers]\nnetworks:\n  bryggers:\n    external: true\n' "$app" > "$app/docker-compose.override.yml"
  printf 'ORIGIN=https://%s:%s\n%s_PORT=127.0.0.1:%s\nADDRESS_HEADER=x-forwarded-for\n' "${HAUS:?}" "$port" "$(printf '%s' "$app" | tr '[:lower:]' '[:upper:]')" "$port" > "$app/.env"
  if test "$app" != hus; then printf 'EIGENE_ADRESSE=http://%s:3000\n' "$app" >> "$app/.env"; fi
}
vorbereiten sty-re styr 3000
vorbereiten bryggers pleje 3100
vorbereiten bryggers hus 3200
vorbereiten bryggers vink 3300
```

Wer kein Paperless hat, überspringt diesen Block und die Schritte für Kvit.
Lege für Kvit ein eigenes Dienstkonto in Paperless an. Für „Nur lesen“ lässt du
„Superuser“ aus. Gib dem Konto die [nötigen Leserechte](https://github.com/bryggers/kvit/blob/main/docs/betrieb.md#einrichten).
Ergänze bei den vorhandenen Belegen das Recht „Anzeigen“ für dieses Konto.
Lass die Eigentümer und übrigen Freigaben stehen. Richte für neue Belege einen
Workflow ein, der das Leserecht beim Hinzufügen vergibt.

Die Adresse des Archivs
und den API-Token trägst du nach dem Start in Kvit ein. Falls der Browser für Paperless
eine andere Adresse braucht als der Container, trage sie nach diesem Block vor dem Start
als `PAPERLESS_LINK=https://papier.example.net` in `kvit/.env` ein.

```bash
vorbereiten bryggers kvit 3400
```

### Eine App läuft schon

Hast du eine App vorher einzeln installiert, hängst du sie von Hand an dasselbe Netz.
Beide Apps brauchen das, sonst fehlt der Rückweg. Das Beispiel gilt für Pleje, im
Ordner mit der `docker-compose.yml`. Für eine andere App setzt du überall deren Namen ein
und statt 3100 ihren Port: Styr 3000, Hus 3200, Vink 3300, Kvit 3400. Hus braucht
das Netz nur, wenn dein HTTPS-Proxy in einem Container steckt.

Läuft die App mit einem Container namens `pleje-ts`, dem alten Aufbau mit Tailscale,
gelten stattdessen die Schritte bei
[Styr](https://github.com/sty-re/styr/blob/main/docker/beispiele/tailscale/ALTE-FASSUNG.md#mit-den-anderen-apps-verbinden),
[Pleje](https://github.com/bryggers/pleje/blob/main/docker/beispiele/tailscale/ALTE-FASSUNG.md#mit-den-anderen-apps-verbinden),
[Vink](https://github.com/bryggers/vink/blob/main/docker/beispiele/tailscale/ALTE-FASSUNG.md#mit-den-anderen-apps-verbinden) oder
[Kvit](https://github.com/bryggers/kvit/blob/main/docker/beispiele/tailscale/ALTE-FASSUNG.md#mit-styr-verbinden).
Die `LIESMICH.md` in ihrem Ordner kann dafür zu alt sein. Unter „Gefunden“ stehen danach
nur Apps, die auch so einen Container haben. Die anderen verbindest du mit einem Schlüssel
und der Adresse `http://pleje-ts:3000`.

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

3. In `.env` die Zeile `EIGENE_ADRESSE=http://pleje:3000` ergänzen. Bei Hus entfällt
   diese Zeile. Soll die App wie die anderen über HTTPS laufen, kommen
   `PLEJE_PORT=127.0.0.1:3100` und
   `ADDRESS_HEADER=x-forwarded-for` dazu, und `ORIGIN` wird
   `https://haus.example.net:3100` mit deinem DNS-Namen. Unter der alten Adresse
   antwortet die App danach nicht mehr. Trag die neue überall ein, wo die alte steht:
   in Home Assistant, bei Vink auch in Alertmanager und Grafana. Löse dort danach
   einen Probealarm aus.
4. `docker compose up -d` ausführen.

## Starten

Falls ein Download fehlgeschlagen ist, führe zuerst den betroffenen Block noch
einmal aus. Er holt nur nach, was fehlt.

```bash
for app in styr pleje hus vink kvit; do
  if test -d "$app"; then
    (cd "$app" && docker compose up -d --wait --wait-timeout 420) || echo "$app läuft noch nicht. Warum, steht darüber."
  fi
done
```

Meldet Docker `port is already allocated` oder `address already in use`, ist der
Port belegt. Kommt das nach einem Stromausfall, starte zuerst den Rechner neu.
Sonst trag in die `.env` dieser App einen freien ein, etwa
`STYR_PORT=127.0.0.1:13000`, und führe den Block noch einmal aus. `ORIGIN` bleibt
gleich. HTTPS leitest du dann dorthin, bei Tailscale mit
`sudo tailscale serve --bg --https=3000 http://127.0.0.1:13000`. Ein Proxy in einem
Container bleibt, wie er ist.

Ging der Rechner beim allerersten Start aus und kommt eine App danach nicht hoch,
führst du den Block noch einmal aus. Hilft das nicht, startest du den Rechner neu und
versuchst es wieder. Bringt auch das nichts, nimmst du vorher
`(cd styr && docker compose down -v)` mit dem Namen dieser App. Das löscht, was in
dieser App schon steht.

Für Kvit zeigt `(cd kvit && docker compose exec kvit cat /tmp/kvit-einrichten)`
den einmaligen Link. Öffne ihn nur selbst in einem neuen Tab. Trage die Adresse aus
Sicht des Containers und den API-Token aus dem Profil des Dienstkontos ein.
Auf demselben Rechner kann `http://host.docker.internal:8000` passen, wenn
Paperless auf Port 8000 auch vom Docker-Netz aus erreichbar ist. Eine Bindung
nur an `127.0.0.1` genügt dafür unter Linux nicht. Sagt Kvit, dass Paperless unter
diesem Namen nicht antwortet,
[fehlt er dort](https://github.com/bryggers/kvit/blob/main/docs/betrieb.md#einrichten). Lass „Nur lesen“ zum Ausprobieren an.
Trägt in Paperless fast alles noch das Eingangs-Tag,
[nimm es vorher weg](https://github.com/bryggers/kvit/blob/main/docs/betrieb.md#einrichten).
[So erlaubst du Kvit später Änderungen](https://github.com/bryggers/kvit/blob/main/docs/betrieb.md#einrichten).

Öffne die Adressen mit deinem DNS-Namen anstelle von `haus.example.net`.

| Adresse | Erster Schritt |
|---|---|
| `https://haus.example.net:3000` | In Styr das erste Konto anlegen und etwas auf die Einkaufsliste setzen. |
| `https://haus.example.net:3100` | In Pleje ein Konto und ein Gerät anlegen. Batterien kommen dazu, sobald Home Assistant verbunden ist. |
| `https://haus.example.net:3200` | In Hus das erste Konto anlegen und [Home Assistant verbinden](ZUSAMMEN.md#hus-mit-home-assistant-verbinden). Hus rät den Grundriss aus den Namen der Zimmer. Unter **Einstellungen › Grundriss** schiebst du sie an ihren Platz. |
| `https://haus.example.net:3300` | In Vink das erste Konto anlegen. Ohne eigenes Monitoring kannst du „Quellen“ überspringen und unten mit Pleje den ersten Alarm ausprobieren. |
| `https://haus.example.net:3400` | In Kvit mit dem persönlichen Paperless-Konto anmelden. Suche unter „Ablage“ nach einem bekannten Beleg. „Neu“ kann anfangs leer sein. |

Für Mitteilungen auf dem iPhone die jeweilige App in Safari über „Teilen“ zum
Home-Bildschirm hinzufügen, dort öffnen und Mitteilungen erlauben.

## Eine zweite Person einladen

Mit Tailscale braucht die zweite Person zuerst Zugang. Lade sie in dein Netz ein oder
[gib ihr den Rechner frei](https://tailscale.com/kb/1084/sharing). Hast du den Zugriff im
Schritt [HTTPS](ZUSAMMEN.md#https) auf dich beschränkt, erlaube ihn jetzt auch ihr. Auf
ihrem Telefon muss Tailscale laufen.

Öffne in Styr, Pleje und Vink jeweils **Profilbild › Personen › Person einladen**.
Gib der zweiten Person die drei Links direkt weiter. Jeder Link gilt sieben Tage
und lässt sich einmal verwenden. Die Person legt in jeder App ein eigenes Konto an.
In Styr dürfen alle mit einem lokalen Konto weitere Personen einladen. Eine
besondere Kinderrolle gibt es dort nicht.

Zum Ausprobieren setzt du in Styr Milch auf die Liste. Die zweite Person hakt
sie ab. Sobald du die Milch im Wagen siehst, ergänze Brot. Es sollte bei der
anderen Person ohne Neuladen erscheinen.

In Hus tippst du unter **Einstellungen › Personen** auf **Darf alles** oder **Als Kind**
und bestätigst mit deinem Passkey oder Passwort. Kinder schalten nur Licht, Rollläden
und Szenen und sehen keine Kameras. Auch dieser Link gilt einmal und sieben Tage.
Für Schloss und Tor richtet jede erwachsene Person auf ihrem Telefon unter
**Einstellungen › Konto** einen eigenen Passkey ein.

Für Kvit braucht jede Person ein eigenes Paperless-Konto. Hake dort unter
„Benutzer & Gruppen“ in den Zeilen „Document“ und „UISettings“ die Spalte „Anzeigen“
an, die Zeilen heißen auch auf Deutsch so.
Kvit zeigt eigene Belege und solche ohne Besitzer. Einzelne Freigaben aus
Paperless übernimmt Kvit nicht. Was jemand in Paperless hochlädt, gehört dort dieser
Person. Soll es die andere auch sehen, leerst du am Dokument unter „Berechtigungen“ den
„Eigentümer“ oder fügst es gleich in Kvit hinzu. Behaltet den API-Token beim Dienstkonto.

## Verbinden

In Pleje auf das Profilbild tippen. Unter „Gefunden“ stehen Styr mit
`styr:3000` und Vink mit `vink:3000`. Das sind ihre Namen im Docker-Netz, die
Ports aus der Tabelle gelten für den Browser. Auf „Verbinden“ tippen, in der
anderen App die Zahl vergleichen und bei Übereinstimmung erlauben. Dort steht
`pleje:3000` dabei.

**Kvit ohne KI.** Mit festen Regeln erkennt Kvit unter anderem Zahlungsdaten
aus E-Rechnungen und GiroCodes. Ab Kvit 0.8.9 liest Kvit Artikel und Mengen direkt aus dem
Bontext von Paperless. Prüfe die Zuordnung in Kvit, bevor du den Bon in Styr einräumst.
Die zusätzliche Bilderkennung ist freiwillig,
[so schaltest du sie ein](https://github.com/bryggers/kvit/blob/main/docs/betrieb.md#lesen-mit-und-ohne-ki).
„Nur lesen“ regelt unabhängig davon, ob Kvit das Archiv ändern darf.

Wer Kvit mit Styr verbinden möchte, findet Styr in den Einstellungen von Kvit.
Dafür muss die angemeldete Person in Paperless Superuser sein. Prüfe wie bei
Pleje die Adresse und die Zahl.

Für die Pflege in Hus genügt die Pleje-Integration im selben
[Home Assistant](ZUSAMMEN.md#hus-mit-home-assistant-verbinden). Deshalb
erscheint Hus nicht unter **Gefunden**.

Fehlt unter **Gefunden** eine App, öffne die Einstellungen erneut, sobald beide
Apps laufen. Bei einer leeren Suche prüft die App dann sofort wieder. Fehlt der
Eintrag weiter, sieh in den Docker-Ordnern beider Apps nach. In
`docker-compose.override.yml` muss das Netz `bryggers` stehen und in `.env` die
`EIGENE_ADRESSE` mit dem Namen der App, etwa `http://pleje:3000`. Führe nach einer
Änderung dort `docker compose up -d` aus. Die Ports in `.env` bleiben an
`127.0.0.1` gebunden.

Eine App in Home Assistant erreicht das Docker-Netz nicht. Für sie gilt
[ein eigener Abschnitt](ZUSAMMEN.md#wenn-du-home-assistant-verwendest). Auch die
Integrationen dort bekommen die HTTPS-Adresse aus der Tabelle, nicht den Namen
aus dem Docker-Netz.

**Wenn jemand auszieht.** Entfernst du in Styr oder Pleje die Person, die
verbunden hat, enden ihre Verbindungen. So verbindest du neu:

- Pleje und Vink: in Pleje **Profilbild › Vink › Verbinden**, das Schlüsselfeld
  bleibt leer.
- Pleje und Styr: in Pleje **Profilbild › Styr › Verbindung trennen**. Öffne die
  Einstellungen neu, tippe unter „Gefunden“ auf **Verbinden** und erlaube es in Styr.
- Kvit und Styr: in Styr **Einstellungen › Verbindungen**, bei Kvit auf
  **Verbinden** tippen. In Kvit erlaubt es, wer in Paperless Superuser ist.

## Hus mit Home Assistant verbinden

Hus liest Räume, Etagen und Geräte aus Home Assistant. Am besten ordnest du dort
jedes Gerät einem Bereich zu und jeden Bereich einer Etage. Läuft Hus als App in
Home Assistant OS, ist es schon verbunden. Mit Docker hast du zwei Möglichkeiten.

**[Mit der Integration](ZUSAMMEN.md#docker-apps-mit-home-assistant-verbinden)**
legt Home Assistant ab 2026.12 Benutzer und Token selbst an. Außerdem erfährt es,
ob alles zu ist und was bei „Ins Bett gehen“ hängt. Dafür muss es Hus erreichen.
Kennt Home Assistant deinen Tailscale-Namen nicht,
[gibst du Hus im Heimnetz frei](ZUSAMMEN.md#docker-dienste-im-heimnetz-freigeben).

**Mit einem Token** muss nur Hus Home Assistant erreichen. Dafür brauchst du
Home Assistant ab 2022.9.

1. Lege in Home Assistant unter **Einstellungen › Personen › Benutzer** einen Benutzer
   „Hus“ ohne Administratorrechte an.
2. Melde dich in einem privaten Browserfenster als dieser Benutzer an. Tippe auf
   deinen Namen, dann auf **Sicherheit** und bei **Langlebige Zugriffstoken** auf
   **Token erstellen**. Kopiere den Token, er ist nur dieses eine Mal zu sehen.
3. Öffne in Hus **Einstellungen › Technik › Adresse und Token**, trage beides ein und
   tippe auf **Verbinden**. Als Adresse genügt meist die IP-Adresse im Heimnetz,
   etwa `192.168.1.10`. Hus probiert Port 8123 und 80 selbst aus. Mit `localhost`
   meint der Container sich selbst, Namen auf `.local` findet er nicht.
4. Melde den Benutzer „Hus“ im privaten Browserfenster wieder ab.

**Türen durchgehen.** Such in den Einstellungen von Hus nach **Türen durchgehen**.
Prüfe, was nach draußen führt, welcher Antrieb ein Tor ist und welche Tür zu welchem
Schloss gehört. Öffne jede Tür, jedes Tor und jedes Fenster einmal. Was unter
**Türen** fehlt, fehlt auch in „Alles zu“. Vor welcher Tür ein Rollladen hängt, sagst du im Raum unter
**Bearbeiten**. Sonst fährt er auch bei offener Terrassentür herunter.

**Schloss und Tor** öffnet Hus nur mit einem Passkey, etwa Face ID. Unter
**Einstellungen › Technik › Was Hus schaltet** kannst du das Öffnen für alle sperren.
Prüfe auch [Schalter und Skripte](https://github.com/bryggers/hus/blob/main/docs/einrichtung.md#in-der-app),
die eine Tür öffnen. Erkennt Hus sie nicht von selbst, such sie in den Einstellungen
und schalte dort **Nur mit Face ID** ein.

**Pflege aus Pleje.** Ist in Home Assistant auch die
[Integration von Pleje](https://github.com/bryggers/pleje-homeassistant) eingerichtet,
steht in Hus am Gerät, was daran zu tun ist. Abhaken geht gleich dort. Heißt ein
Gerät in beiden Apps gleich, fragt Hus einmal, ob es dasselbe ist. Heißt es anders,
wählst du es unter **Einstellungen › Raum › Gerät › Pflege** aus.

Startet der Rechner nach einem Stromausfall vor Home Assistant, zeigt Hus
„Home Assistant antwortet nicht“ und verbindet sich von selbst, sobald es wieder geht.

## Docker-Dienste im Heimnetz freigeben

Die Befehle oben öffnen jeden Dienst nur auf `127.0.0.1` und über HTTPS. Namen
aus Tailscale kennt Home Assistant OS ohne weitere Schritte nicht. Erreicht die
HA-App den Dienst so nicht, fehlt der Rückweg. Das Beispiel gibt dafür Vink auf
einem Rechner mit der festen Adresse `192.168.1.21` frei.

Laufen mehrere Apps in Docker, [verbinde](ZUSAMMEN.md#verbinden) sie vorher, das bleibt
danach bestehen. `EIGENE_ADRESSE` fasst nur eine Adresse. Was du erst nach Schritt 2
verbindest, braucht einen Schlüssel und den Namen im Docker-Netz, etwa `http://vink:3000`.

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
4. Nach einem Stromausfall ist der Rechner oft vor dem Router bereit. Fehlt ihm
   dann noch seine Adresse, startet Docker Vink nicht und versucht es auch später
   nicht. Das verhindert dauerhaft:

   ```sh
   echo 'net.ipv4.ip_nonlocal_bind = 1' | sudo tee /etc/sysctl.d/90-docker-adresse.conf
   sudo sysctl --system
   ```

Für Styr nimmst du Port 3000, für Pleje 3100, für Hus 3200. Bei Hus entfällt Schritt 2,
es hat keine `EIGENE_ADRESSE`. Das `:3000` am Ende der Zeile mit
`ports` bleibt immer gleich. Lauscht dein HTTPS-Proxy auf der Netzadresse schon
mit demselben Port, nimm an beiden Stellen einen anderen, etwa 13300. Dieser Weg
ist unverschlüsselt und gehört nur ins eigene Netz. Die Bremse gegen Passwortraten
greift dort nur je Benutzername.

Im Browser öffnest du Vink weiter unter der HTTPS-Adresse. Unter
`http://192.168.1.21:3300` geht das Anmelden nicht. Rät dir die Seite dort, `ORIGIN` zu
ändern, lass es, sonst geht es unter der HTTPS-Adresse nicht mehr. Ob die Freigabe
steht, zeigt `http://192.168.1.21:3300/gesundheit` mit `ok`. Bekommt der Rechner einmal
eine andere Adresse, meldet Docker das nach Schritt 4 nicht mehr, nur die Freigabe
antwortet nicht. Trag dann die neue an beiden Stellen ein und führe
`docker compose up -d` aus.

## Der erste Alarm ohne Alertmanager

1. Verbinde Pleje mit Vink. Prüfe in Pleje unter **Verbindungen › Vink**,
   ob **Überfälliges melden** eingeschaltet ist.
2. Lege in Pleje aus den Vorlagen eine Spülmaschine als Testgerät an. Öffne sie
   unter **Geräte**, tippe auf **Sieb reinigen** und sichere eine letzte Reinigung
   vor etwa 40 Tagen.
3. Öffne **Sieb reinigen** erneut. Schalte unter **Aufgabe bearbeiten**
   den Schalter **Wichtig** ein und sichere die Aufgabe.
4. In Vink erscheint unter **Aktiv** der Alarm für das überfällige Sieb.
   Trage in Pleje die Reinigung für heute ein. Der Alarm verschwindet wieder.
   Sind keine weiteren Alarme aktiv, steht dort „Alles ruhig“.

## Sichern und aktualisieren

Jede App legt nachts eine Sicherung unter `sicherungen/` in ihrem Ordner an. War
der Rechner da aus, holt sie es nach dem Einschalten nach. Sieh ab und zu nach, ob
es einen Stand von heute gibt.
Kopiere den Ordner `sicherungen` zusammen mit den beiden Compose-Dateien und der
privaten `.env` verschlüsselt auf einen zweiten Rechner. Paperless braucht eine
eigene Sicherung. In der Sicherung von Hus steht der Token für Home Assistant im
Klartext. Kommt sie abhanden, [ersetze sofort den Token](https://github.com/bryggers/hus/blob/main/docs/installation.md#eine-sicherung-ist-abhandengekommen).

Gibt es in einem Ordner eine `tailscale.yml`, kopierst du sie und die
`serve.json` mit. Läuft eine App mit einem Container namens `pleje-ts`, dem alten Aufbau
mit Tailscale, gilt für sie die `LIESMICH.md` in ihrem Ordner.

Zum Aktualisieren im jeweiligen Ordner. Steht in der `docker-compose.yml` noch kein
`ENV_DATEI`, holst du vorher einmal
[die neuen Compose-Dateien](#mit-einer-älteren-compose-datei).

```sh
docker compose run --rm sicherung jetzt &&
docker compose pull && docker compose up -d
```

Scheitert die Sicherung, ist nichts aktualisiert. Alte Abbilder bleiben liegen, etwa
250 MB je Runde. `docker image prune -f` löscht sie.

### Mit einer älteren Compose-Datei

Im Ordner über den Apps nennt `grep -L ENV_DATEI */docker-compose.yml` die alten. Das
ist der Stand bis Styr 0.3.1, Pleje 0.5.0, Vink 0.6.2 und Kvit 0.8.3. Steht da eine,
holst du einmal die neuen Compose-Dateien, bevor du aktualisierst, einen alten Stand
zurückholst oder umziehst. Erst mit ihnen holt die Sicherung eine verpasste Nacht nach,
geht mehrmals am Tag und lässt sich auf demselben Rechner zurückspielen. Hast du für
Styr OIDC nach der alten Anleitung in die `docker-compose.yml` geschrieben, überträgst
du die Werte vorher [in die `.env`](https://docs.sty.re/anmeldung-oidc/#in-styr), sonst
kommt danach niemand mehr hinein. Im selben Ordner:

```sh
for app in styr pleje vink kvit; do
  test -d "$app" || continue
  if grep -qs "^  $app-ts:" "$app/docker-compose.yml"; then echo "$app läuft mit Tailscale und bleibt, wie es ist."; continue; fi
  org=bryggers; test "$app" != styr || org=sty-re
  (cd "$app" && mkdir -p sicherungen && touch .env &&
    { test -e docker-compose.yml.vorher || cp docker-compose.yml docker-compose.yml.vorher; } &&
    curl -fsSLO "https://raw.githubusercontent.com/$org/$app/main/docker/docker-compose.yml" &&
    docker compose up -d && { test "$(id -u)" = 0 || sudo chown -R "$USER" sicherungen; } && chmod -R u+w sicherungen) || echo "$app ist noch nicht so weit."
done
```

Danach aktualisierst du wie oben. Was in `.env` und `docker-compose.override.yml` steht,
bleibt. Die alte Datei liegt als `docker-compose.yml.vorher` daneben.

### Einen alten Stand zurückholen

Datum und, wenn eine dabeisteht, Uhrzeit stehen in `sicherungen/`. Im Ordner der App:

```sh
docker compose run --rm sicherung zurueck 2026-12-28 ersetzen &&
docker compose up -d --force-recreate
```

Mit `ersetzen` sichert der erste Befehl zuerst, was jetzt da steht. Was jemand in diesen
Sekunden einträgt, geht verloren. Fällt dabei der Strom aus, führst du beide noch einmal
aus. Startet die Datenbank nicht mehr, steht in der Anleitung der App, was dann hilft.

Personen, Passwörter, Anmeldungen und Schlüssel sind danach wieder die von damals: Wen du
seitdem entfernt hast, den entfernst du noch einmal. In Hus sind danach alle abgemeldet,
offene Einladungen verfallen. Passt alles, sicherst du gleich noch einmal mit
`docker compose run --rm sicherung jetzt`. Sonst ist der jüngste Stand bis zur Nacht
der, den du gerade verworfen hast.

Ohne `ersetzen` sagt der Befehl nur, ob der Stand in Ordnung oder beschädigt ist, und
ändert nichts, solange dort Daten stehen. Probier ihn nicht in einem zweiten Ordner auf demselben
Rechner aus: Der Name der App steht fest in ihrer Compose-Datei. `docker compose up -d`
übernähme dort die echte Datenbank, `docker compose down -v` löschte sie.

### Auf einen neuen Rechner umziehen

Läuft der alte noch, führst du dort in jedem Ordner zuerst
`docker compose run --rm sicherung jetzt && docker compose down` aus. Sonst fehlt, was seit
der Nacht dazukam, und beide schicken Mitteilungen. Kopiere dann die Ordner vor dem ersten
Start auf den neuen und leg mit `docker network create bryggers` das Netz an. Heißt der
Rechner anders, änderst du in jeder `.env` die Zeile `ORIGIN`. Richte dort auch
[HTTPS](ZUSAMMEN.md#https) ein, mit Tailscale also den Block mit `tailscale serve`. Eine Freigabe im
Heimnetz braucht in `docker-compose.override.yml` die neue Netzadresse. Außer bei Hus
änderst du auch `EIGENE_ADRESSE`. Erreicht Kvit Paperless von dort nicht mehr unter
der alten Adresse, trägst du in `kvit/.env` auch `PAPERLESS_URL` und `PAPERLESS_TOKEN` ein.

Dann in jedem Ordner, statt `2026-12-28` mit dem jüngsten Stand aus `sicherungen/`, samt
Uhrzeit, wenn eine dabeisteht:

```sh
docker compose run --rm sicherung zurueck 2026-12-28 &&
docker compose up -d --force-recreate
```

Hast du nur die Ordner `sicherungen`, folgst du dieser Anleitung bis vor
[Starten](ZUSAMMEN.md#starten) und legst sie dann hinein. Was sonst in der `.env` stand, trägst
du neu ein. Dann kommen die beiden Befehle darüber.

Die Apps melden sich untereinander von selbst mit der neuen Adresse. Nur Kvit
trennst du in Styr einmal und verbindest es neu, sonst führt **Kvit öffnen**
weiter zum alten Namen. Dorthin führen auch Alarme, die in Vink schon behoben sind.

Heißt der Rechner anders, trägst du die neue Adresse auch in Home Assistant ein und
überall, wo jemand Alarme an Vink schickt, etwa in Alertmanager und Grafana. Löse dort
danach einen Probealarm aus. Auf jedem Telefon legst du die Apps unter der neuen Adresse
neu auf den Home-Bildschirm und schaltest dort die Mitteilungen wieder ein.
Ändert sich der Name von Hus, richtet jede Person auch ihren Passkey neu ein.
Zieht Home Assistant um, trägst du in Hus unter **Einstellungen › Technik › Adresse
und Token** die neue Adresse und den Token ein.

## Mit Portainer oder Dockge

Leg je App einen Stack an, der wie sie heißt, und füg ihre Compose-Datei ein:
[Styr](https://raw.githubusercontent.com/sty-re/styr/main/docker/docker-compose.yml),
[Pleje](https://raw.githubusercontent.com/bryggers/pleje/main/docker/docker-compose.yml),
[Hus](https://raw.githubusercontent.com/bryggers/hus/main/docker/docker-compose.yml),
[Vink](https://raw.githubusercontent.com/bryggers/vink/main/docker/docker-compose.yml),
[Kvit](https://raw.githubusercontent.com/bryggers/kvit/main/docker/docker-compose.yml).
Damit sich die Apps finden, kommt in jeder unter die Zeile mit `env_file`, gleich weit
eingerückt, `networks: [default, bryggers]` und ganz ans Ende ohne Einrückung:

```yaml
networks:
  bryggers:
    name: bryggers
```

Gibt es das Netz schon aus der Anleitung oben, schreibst du dort `external: true` statt
`name: bryggers`.

Die Werte trägst du in Portainer unter **Environment variables › Advanced mode** ein, in
Dockge unter `.env`. Für Pleje sind es diese, die letzte Zeile nur in Portainer:

```env
ORIGIN=https://haus.example.net:3100
PLEJE_PORT=127.0.0.1:3100
ADDRESS_HEADER=x-forwarded-for
EIGENE_ADRESSE=http://pleje:3000
SICHERUNGEN=/srv/sicherungen/pleje
ENV_DATEI=stack.env
```

Für die anderen Apps setzt du überall deren Namen ein und statt 3100 ihren Port: Styr
3000, Hus 3200, Vink 3300, Kvit 3400. Für Hus lässt du `EIGENE_ADRESSE` weg.

Ohne HTTPS-Proxy lässt du die zweite und dritte Zeile weg und trägst als `ORIGIN` die
Adresse des Rechners ein, etwa `http://192.168.1.20:3100`. Den Ordner für die
Sicherungen legst du vorher an, dann gehören sie dir. Ohne `SICHERUNGEN` löscht
**Delete** in Dockge sie mit, und in Portainer findet ein neu angelegter Stack sie nicht.

- **Sichern:** Öffne am Container `pleje-sicherung-1` **Console › Connect**, in Dockge
  **Bash**, und gib `sh /nachtprogramm jetzt` ein.
- **Zurückspielen:** dort `sh /nachtprogramm zurueck 2026-12-28 ersetzen`, danach
  `pleje-pleje-1` neu starten. Ohne Datum nennt der Befehl alle Stände.
- **Aktualisieren:** erst sichern, dann in Portainer **Editor › Update the stack** mit
  **Re-pull image**, in Dockge **Update**. Stacks ohne `ENV_DATEI` bekommen dabei einmal
  die neue Compose-Datei samt den Zeilen für das Netz und in Portainer die Zeile mit
  `ENV_DATEI`. Was du in der alten selbst eingetragen hast, etwa OIDC, überträgst du vorher
  in die Werte wie oben. Sonst ist es weg.
- **Der Link zum Einrichten von Kvit:** `cat /tmp/kvit-einrichten` in `kvit-kvit-1`, aber
  mit `/bin/sh` statt `/bin/bash`.

## In Proxmox oder mit Podman

**Proxmox:** Ein unprivilegierter LXC-Container reicht. Unter **Optionen › Features** muss
**Nesting** an sein, `keyctl` nicht. Ohne Nesting sehen `docker version` und
`docker compose version` gut aus, aber beim Starten endet die Meldung mit
`err: permission denied`. Schalte es ein und starte den LXC-Container neu. In der Vorlage
für Debian 13 fehlen zwei Programme: `apt install -y sudo curl`. Tailscale braucht im
Container [`/dev/net/tun`](https://tailscale.com/kb/1130/lxc-unprivileged). Schalte unter
**Optionen** auch **Beim Booten starten** ein, sonst bleibt nach einem Stromausfall alles aus.

**Sicherungen auf dem Proxmox-Rechner:** Ein eingebundener Ordner gehört im Container
`nobody`, dann meldet die Sicherung „In den Ordner sicherungen lässt sich nichts
schreiben“. Einmal auf dem Proxmox-Rechner hilft `chown 100000:100000 /srv/sicherungen`.
Eine Samba-Freigabe hängst du dort mit `uid=100000,gid=100000` ein.

**Podman:** Unter Debian 13 geht es als root mit allen Befehlen dieser Anleitung, wenn du
vorher einmal das hier ausführst. `podman-compose` reicht nicht: Es kennt `--wait` nicht
und setzt Vorgaben aus der Compose-Datei nicht ein.

```sh
apt install -y podman podman-docker docker-compose
mkdir -p /etc/systemd/system/podman-restart.service.d
printf '[Service]\nExecStart=/usr/bin/podman start --all --filter restart-policy=unless-stopped\n' > /etc/systemd/system/podman-restart.service.d/apps.conf
systemctl enable --now podman.socket podman-restart.service
```

Ohne die Datei startet nach dem Einschalten des Rechners keine App.
