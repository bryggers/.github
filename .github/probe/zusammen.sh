#!/usr/bin/env bash
# Nur auf einem neuen GitHub-Runner ohne Zugang zu einem privaten Netz.
set -euo pipefail
test "${GITHUB_ACTIONS:-}" = true
hier=$PWD
cd "$(mktemp -d)"
export HAUS=$(ip -4 route get 192.0.2.1 | awk '/src/ {for(i=1;i<=NF;i++) if($i=="src") print $(i+1); exit}')
test -n "$HAUS"
openssl req -x509 -newkey rsa:2048 -nodes -days 1 -subj '/CN=Installationsprobe' \
  -addext "subjectAltName=IP:$HAUS" -keyout probe.key -out probe.crt 2>/dev/null
export NODE_EXTRA_CA_CERTS="$PWD/probe.crt"
node "$hier/.github/probe/https.mjs" &
proxy=$!
trap 'kill "$proxy" 2>/dev/null || true' EXIT

# Ein neuer Haushalt lädt die öffentlichen Abbilder mit der Compose-Datei.
# Die Quellen dienen nur zum Abgleich und für das nachgestellte Paperless.
apps=(styr pleje hus vink)
seiten=(styr:3000 pleje:3100 hus:3200 vink:3300)
wege=(styr:pleje pleje:styr pleje:vink vink:pleje)
if test "$MIT_PAPERLESS" = ja; then
  apps+=(kvit)
  seiten+=(kvit:3400)
  wege+=(kvit:styr styr:kvit)
fi
mkdir quellen
for app in "${apps[@]}"; do
  org=bryggers
  if test "$app" = styr; then org=sty-re; fi
  repo="https://github.com/$org/$app.git"
  git clone --quiet --depth 1 --branch main "$repo" "quellen/$app"
  git -C "quellen/$app" rev-parse HEAD
done
if test "$MIT_PAPERLESS" = ja; then
  (
    cd quellen/kvit/app
    exec env WELT_ADRESSE=0.0.0.0 node --experimental-strip-types werkzeuge/probewelt/server.ts
  ) > welt.log 2>&1 &
  papier=$!
  trap 'kill "$proxy" "$papier" 2>/dev/null || true' EXIT
fi
# Der lokale HTTPS-Proxy übernimmt die Rolle von Tailscale Serve.
# Dessen Block wird auf Syntax geprüft, aber nicht mit einem Konto verbunden.
awk '/^```bash tailscale$/ {an=1; next} /^```$/ {an=0} an' "$hier/ZUSAMMEN.md" > tailscale.sh
test -s tailscale.sh
bash -n tailscale.sh
awk '/^```bash$/ {an=1; n++; next} /^```$/ {an=0} an {print > ("schritt" n)} END {exit n!=4}' "$hier/ZUSAMMEN.md"
source schritt1 <<< "$HAUS"
source schritt2
if test "$MIT_PAPERLESS" = ja; then
  source schritt3
fi
for app in "${apps[@]}"; do
  cmp "$app/docker-compose.yml" "quellen/$app/docker/docker-compose.yml"
done
source schritt4
# Ein zweiter Lauf lässt fertige Ordner und laufende Apps in Ruhe.
vorher=$(cat -- */.env */docker-compose*.yml | sha256sum)
source schritt2
if test "$MIT_PAPERLESS" = ja; then
  source schritt3
fi
source schritt4
test "$vorher" = "$(cat -- */.env */docker-compose*.yml | sha256sum)"

for paar in "${seiten[@]}"; do
  app=${paar%:*}
  port=${paar#*:}
  url="https://$HAUS:$port"
  seite=$(curl --cacert probe.crt -fsSL -o /dev/null -w '%{url_effective}' "$url/")
  if test "$app" = kvit; then
    [[ "$seite" = "$url/einrichten" ]]
    link=$(cd kvit && docker compose exec -T kvit cat /tmp/kvit-einrichten)
    test "${link%#*}" = "$seite"
    seite=$(curl --cacert probe.crt -fsSL -o /dev/null -w '%{url_effective}' \
      -H "Origin: $url" -H 'Accept: text/html' --data-urlencode "code=${link#*#}" \
      --data 'adresse=http://host.docker.internal:59110&token=probewelt&lesen=an' "$seite")
    unset link
    [[ "$seite" = "$url/anmelden"* ]] || { echo 'Kvit zeigt die Anmeldung nicht.'; exit 1; }
    echo 'Kvit zeigt die Anmeldung.'
    # Wie das Formular im Browser HTML anfordern. Bei JSON liefert
    # SvelteKit die Weiterleitung als Ergebnis der Aktion zurück.
    ziel=$(curl --cacert probe.crt -sSL -b '' -o /dev/null -w '%{http_code} %{url_effective}' \
      -H "Origin: $url" -H 'Accept: text/html' --data 'benutzername=anna&passwort=probewelt&weiter=/neu' "$url/anmelden")
    [[ "$ziel" = "200 $url/neu" ]] || { echo "Kvit erreicht Neu nicht (HTTP ${ziel%% *})."; exit 1; }
  else
    [[ "$seite" = "$url/einrichten"* ]] || { echo "$app zeigt die Einrichtung nicht."; exit 1; }
  fi
  echo "$app erreicht die erste Seite."
done

# Untereinander nur über das Docker-Netz. Dem Zertifikat der Probe trauen die Container nicht.
for paar in "${wege[@]}"; do
  (cd "${paar%:*}" && docker compose exec -T "${paar%:*}" node --input-type=module -e '
    const r = await fetch("http://" + process.argv[1] + ":3000/api/v1/anklopfen?von=" + encodeURIComponent(process.env.EIGENE_ADRESSE));
    if (!r.ok || !(await r.json()).nachbar) throw Error("Rückweg fehlt");
  ' "${paar#*:}")
  echo "$paar in beiden Richtungen erreichbar."
done
node "$hier/.github/probe/rennen.mjs"

# Die Sicherung gehört, wer installiert hat. Kopieren geht ohne sudo.
for app in "${apps[@]}"; do
  # Der Dienst sichert nach fünf Minuten auch von selbst, dann sind es zwei.
  (cd "$app" && docker compose stop sicherung && docker compose run --rm -T sicherung jetzt < /dev/null && cp -a sicherungen "../kopie-$app")
  for stand in "kopie-$app/$app-"*; do test -s "$stand/daten.dump"; done
done
